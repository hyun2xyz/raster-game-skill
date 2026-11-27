"""Prepare the pinned Tweego and Harlowe tools for a new local Twine project."""

import argparse
import hashlib
import os
import platform
import subprocess
import sys
from io import BytesIO
from pathlib import Path
from tempfile import NamedTemporaryFile
from urllib.request import urlopen
from zipfile import ZipFile

TWEEGO_VERSION = "2.1.1"
HARLOWE_ID = "harlowe-3.3.9"
HARLOWE_URL = (
    "https://raw.githubusercontent.com/klembot/twinejs/2.12.1/"
    "public/story-formats/harlowe-3.3.9/format.js"
)
HARLOWE_SHA256 = "803a0d9d4fb8c3c1c99eaf16f37db6feaad72e36fc7e5f6c5a168465419895f3"

# SHA-256 of the tagged release ZIP and its compiler executable.
RELEASE_HASHES = {
    "windows-x64": (
        "38102cc40906ae90b43f5ed1d97985d7c395376f54a14438e3fda63c1c8fd28b",
        "50cb7609ee46872b594647ba7083c4fc0e5bc81ceb86ba7a7fe3684c7ae984fb",
    ),
    "windows-x86": (
        "37f51797e9804e8293531e11a9beb1ca1038b224420b7e5f42a7a3fcd701661a",
        "7806a4a043f05f1069ccc497651135355d6982b17cd8c3368ac74fa68af2b022",
    ),
    "macos-x64": (
        "93d8da9df25e6b08d9011175ecebe67bef76a639f3aa3b20b5deefb691316ef1",
        "0a15739fd971fb0e50917d6c8c5f917283311cca4e6aaed5d910782730582824",
    ),
    "macos-x86": (
        "2204225ce6ef47db8e0f0bd4d9a34bd199dc07471ad4b071f09a2b6f8421f8d7",
        "7a9b029f87b23c8ad14715f39deeef711b59b25e9b214ac455a352122895da5c",
    ),
    "linux-x64": (
        "2ed11c3aa66c88ec5382b51061c7782152632b88916777428ab57a66feb7e5aa",
        "7270b8827c6f079d4429d328af347714bb226dc42a4b7a1f4a3afaf41d833066",
    ),
    "linux-x86": (
        "789bbd77c322c77d3978c2d38733b159c9d4d8fa82609c9a99993a63b9ce14da",
        "2b4b3cf5f90332e92bf08e8c2765781dddb463707a9cf157a476a34a323c8ba0",
    ),
}


def release_target(system, machine):
    system = {"Windows": "windows", "Darwin": "macos", "Linux": "linux"}.get(system, system)
    architecture = {
        "amd64": "x64",
        "x86_64": "x64",
        "x64": "x64",
        "x86": "x86",
        "i386": "x86",
        "i486": "x86",
        "i586": "x86",
        "i686": "x86",
    }.get(machine.lower(), machine.lower())
    target = f"{system}-{architecture}"
    if target not in RELEASE_HASHES:
        raise RuntimeError(
            f"Official Tweego {TWEEGO_VERSION} binaries are unavailable for {target}. "
            "Use the official Twine editor or build Tweego with a native Go toolchain."
        )
    return target


def platform_machine(system):
    machine = platform.machine()
    if system == "Windows":
        return os.environ.get("PROCESSOR_ARCHITEW6432") or machine
    if system == "Darwin" and machine == "x86_64":
        result = subprocess.run(
            ["sysctl", "-n", "hw.optional.arm64"], capture_output=True, text=True, timeout=5,
        )
        if result.stdout.strip() == "1":
            return "arm64"
    return machine


def download(url, expected_hash):
    with urlopen(url, timeout=30) as response:
        content = response.read()
    if hashlib.sha256(content).hexdigest() != expected_hash:
        raise RuntimeError(f"The SHA-256 checksum of {url} did not match.")
    return content


def matches_hash(path, expected_hash):
    return (
        not path.is_symlink()
        and path.is_file()
        and hashlib.sha256(path.read_bytes()).hexdigest() == expected_hash
    )


def write_atomic(path, content, executable=False):
    path.parent.mkdir(parents=True, exist_ok=True)
    staging = None
    try:
        with NamedTemporaryFile(dir=path.parent, delete=False) as temporary:
            staging = Path(temporary.name)
            temporary.write(content)
        if executable and os.name != "nt":
            staging.chmod(0o755)
        staging.replace(path)
    finally:
        if staging is not None:
            staging.unlink(missing_ok=True)


def install(cache, target):
    archive_hash, compiler_hash = RELEASE_HASHES[target]
    package_name = f"tweego-{TWEEGO_VERSION}-{target}"
    tools = cache / package_name
    windows = target.startswith("windows-")
    compiler = tools / ("tweego.exe" if windows else "tweego")
    notice = tools / ("LICENSE.txt" if windows else "LICENSE")
    format_file = tools / "storyformats" / HARLOWE_ID / "format.js"

    if not matches_hash(compiler, compiler_hash) or not notice.is_file():
        release = f"https://github.com/tmedwards/tweego/releases/download/v{TWEEGO_VERSION}/{package_name}.zip"
        with ZipFile(BytesIO(download(release, archive_hash))) as archive:
            write_atomic(notice, archive.read(notice.name))
            if not matches_hash(compiler, compiler_hash):
                write_atomic(compiler, archive.read(compiler.name), executable=True)
    if not matches_hash(format_file, HARLOWE_SHA256):
        write_atomic(format_file, download(HARLOWE_URL, HARLOWE_SHA256))

    if not windows and not os.access(compiler, os.X_OK):
        compiler.chmod(0o755)
    result = subprocess.run(
        [str(compiler), "--list-formats"], cwd=tools, capture_output=True,
        encoding="utf-8", errors="replace", timeout=15,
        env={**os.environ, "TWEEGO_PATH": str(tools / "storyformats")},
    )
    formats = result.stdout + result.stderr
    # Tweego 2.1.1 prints this informational list to stderr and exits with 1.
    if result.returncode not in (0, 1) or not any(
        line.split()[:3] == [HARLOWE_ID, "Harlowe", "(3.3.9)"]
        for line in formats.splitlines()
    ):
        raise RuntimeError(f"Tweego could not load Harlowe 3.3.9.\n{formats}")
    return compiler


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("tools_directory", type=Path, help="Writable cache directory outside story sources")
    args = parser.parse_args()
    if sys.version_info < (3, 8):
        parser.exit(1, "Twine setup requires Python 3.8 or later.\n")
    try:
        system = platform.system()
        target = release_target(system, platform_machine(system))
        print(install(args.tools_directory.expanduser().resolve(), target))
    except (KeyError, OSError, RuntimeError, subprocess.SubprocessError, ValueError) as error:
        parser.exit(1, f"Twine setup: {error}\n")


if __name__ == "__main__":
    main()
