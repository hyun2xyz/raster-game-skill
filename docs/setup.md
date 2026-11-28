# 환경에 맞춰 게임 제작 시작하기

사용자가 준 프로젝트나 원고부터 연다. 프로젝트 없이 처음 Twine을 시험할 때는 준비된 다섯 장면을 별도 이야기로 열어 본다. 에이전트가 아래 순서로 환경을 확인하고 필요한 설치와 첫 실행까지 맡는다.

## 현재 컴퓨터 확인하기

1. 명령이 실제로 실행되는 환경을 확인한다. Windows에서 Linux 도구로 빌드하는 WSL 프로젝트라면, Linux 안에서 운영체제와 CPU를 확인한다. 편집하는 컴퓨터와 플레이할 컴퓨터가 다르면 각각의 요구사항을 확인한다.
2. 프로젝트의 빌드 명령과 지정 버전, 설치된 앱과 실행 파일을 찾는다. 발견한 CLI는 버전이나 포맷 목록 명령으로 실행 가능한지 확인한다. 명령줄에서 Twine이 검색되지 않으면 OS의 앱 목록도 확인한다. 현재 선택한 작업에 쓸 도구가 없을 때만 설치한다.
3. 새로 받아야 하는 도구는 공식 배포에서 운영체제·CPU·지원 버전을 확인한다. 가능하면 쓰기 가능한 도구 보관 폴더에 압축을 풀고 절대 경로로 호출한다. 새 설치, 업데이트, 배포에 필요한 권한은 실제 작업 범위를 따른다.

**Windows PowerShell**

```powershell
[Environment]::OSVersion.VersionString
[System.Runtime.InteropServices.RuntimeInformation]::OSArchitecture
Get-Command git,tweego,python,py,go,node -ErrorAction SilentlyContinue
```

**macOS와 Linux**

```sh
uname -srm
for tool in git tweego python3 go node; do command -v "$tool"; done
```

macOS에서는 `sw_vers`로 버전을 확인한다. Intel용 터미널로 실행 중인 Apple Silicon의 경우 `sysctl -n hw.optional.arm64`로 실제 CPU를 확인할 수 있다. Linux는 `/etc/os-release`로 배포판을 확인한다.

## 지금 필요한 것만 준비하기

| 하려는 작업 | 시작 방법 |
| --- | --- |
| Canvas 게임이나 이미 만든 Twine HTML 플레이 | 기존 브라우저에서 로컬 HTML을 연다. 저장소의 `index.html`과 `compare.html`은 파일로 바로 열 수 있다. |
| Twine 편집기에서 이야기 편집 | 이미 설치된 Twine을 쓰거나, 운영체제와 CPU에 맞는 공식 데스크톱 버전을 사용한다. 프로그램 설치가 어려우면 브라우저에서 Twine을 연다. |
| 에이전트가 `.twee`를 수정하고 HTML 생성 | 프로젝트의 기존 빌드 명령과 포맷 버전을 먼저 사용한다. 새 프로젝트에서 명령줄 빌드가 필요하면 아래 Tweego 경로를 선택한다. |
| 별도 엔진이나 에셋 도구를 쓰는 게임 | 선택한 도구의 공식 설치 안내와 현재 프로젝트의 버전을 확인한다. 편집기 설치 대상과 플레이 파일의 실행 환경을 각각 검증한다. [도구 원본 주소](game-tool-catalog.md) |

Git이 있으면 저장소를 클론한다. 파일만 내려받아도 되는 작업에서는 **Download ZIP**으로 받아 압축을 푼 폴더를 Codex나 Claude Code에서 연다. 버전 관리가 필요한 작업에서 Git이 없으면 해당 OS의 공식 Git 패키지를 확인한다. [저장소 ZIP](https://github.com/hyun2xyz/raster-game-skill/archive/refs/heads/main.zip) · [Git 공식 다운로드](https://git-scm.com/downloads/)

## Twine 편집기에서 빌드

Twine 2.12.1 공식 데스크톱 릴리스는 Windows x64, Intel과 Apple Silicon을 지원하는 macOS Universal, Linux x64와 ARM64를 제공한다. Windows ARM64·32비트나 설치 제한이 있는 환경에서는 브라우저 편집기를 먼저 확인한다. 사용할 버전의 배포 파일과 운영체제 요구사항은 설치할 때 확인한다. [Twine 릴리스](https://github.com/klembot/twinejs/releases) · [Twine 브라우저 편집기](https://twinery.org/2/)

온라인 편집기 접속이 제한된 환경에서 로컬 서버를 쓸 수 있다면 공식 웹 ZIP을 사용한다. 압축을 푼 폴더에서 `index.html`이 있는 디렉터리를 기존 HTTP 서버로 제공한다. Python이 있으면 `python -m http.server 8123 --bind 127.0.0.1 --directory <웹-폴더>`로 열 수 있다. 같은 컴퓨터의 브라우저에서 `http://127.0.0.1:8123/`에 접속한다. [Twine 웹 ZIP 릴리스](https://github.com/klembot/twinejs/releases/tag/2.12.1)

1. 기존 이야기가 있는 경우 편집 원본과 스토리 포맷 버전을 확인한다. 편집기의 **Library → Import**로 `.twee` 또는 기존 Twine HTML을 가져온다. 같은 이름의 이야기를 가져오기 전에 기존 파일을 내보내 보관한다.
2. **Build → Publish to File**로 사용자 프로젝트의 플레이용 HTML을 저장한다. **Export as Twee**로 편집 원본을 파일로 보관한다. 브라우저 편집기를 쓰더라도 원본과 HTML을 작업 폴더에 남긴다.
3. 저장한 HTML을 실제로 열어서 시작 장면과 이번에 추가·수정한 경로를 플레이한다. [Twine 가져오기](https://twinery.org/reference/en/story-library/creating.html) · [HTML 내보내기](https://twinery.org/reference/en/publishing/publishing.html)

첫 실행을 시험하는 경우, **Library → Import**로 `00-live-test.twee`를 가져와 이야기 지도에서 `#001`부터 `#005`까지 다섯 장면을 확인한다. 이미 가져온 테스트 이야기는 라이브러리에서 그대로 연다. 현재 컴퓨터의 Twine 편집 화면을 조작할 수 있으면 열린 창에서 자연어 수정을 적용하고, 파일로 작업하는 환경에서는 같은 번호로 편집 원본과 HTML을 갱신한다. Jev를 함께 쓸 때만 Python과 TypeSafe 계정 설정이 필요하다. [첫 실행 파일](../samples/twine/00-live-test.twee) · [실시간 편집 설정](twine-live.md)

## Tweego로 빌드

기존 프로젝트는 예전 포맷 버전도 사용자와 합의한 그대로 쓴다. 새 프로젝트에서 특별한 요구사항이 없으면 이 저장소에서 검증한 **Tweego 2.1.1과 Harlowe 3.3.9**를 선택할 수 있다. Tweego 2.1.1은 Windows·macOS·Linux의 Intel/AMD용 x64·x86 배포를 제공한다. 실제 OS에서 실행 가능한 파일을 고른다. [Tweego 배포](https://github.com/tmedwards/tweego/releases/tag/v2.1.1) · [Tweego 설명서](https://www.motoslave.net/tweego/docs/)

설치된 Tweego가 작동하고 스토리 포맷만 빠져 있으면, 도구 보관 폴더에 그 포맷만 추가한다. 필요하면 현재 명령 환경의 `TWEEGO_PATH`를 포맷 디렉터리들의 상위 폴더로 지정한다.

- **Python 3.8 이상이 이미 있는 경우** 저장소 루트에서 `python scripts/setup_twine.py <도구-보관-폴더>`를 실행한다. 해당 환경의 명령이 `python3` 또는 `py -3`이면 그 명령을 사용한다. 도구는 이야기 소스 밖의 쓰기 가능한 폴더에 보관한다. 스크립트는 받은 파일을 저장소에 기록된 체크섬과 대조하고, 이미 준비된 파일을 재사용하며, 실행 가능한 컴파일러의 경로를 출력한다. [설치 스크립트](../scripts/setup_twine.py)
- **처음부터 운영체제 기본 도구로 준비하는 경우** 맞는 Tweego ZIP을 내려받아 풀고, 컴파일러 옆 `storyformats/harlowe-3.3.9/format.js`에 공식 파일을 둔다. Windows에서는 PowerShell 다운로드와 압축 풀기 기능, macOS·Linux에서는 설치된 `curl`·`unzip`이나 시스템의 압축 앱을 사용할 수 있다. [Harlowe 3.3.9 원본](https://raw.githubusercontent.com/klembot/twinejs/2.12.1/public/story-formats/harlowe-3.3.9/format.js)
- **ARM64에서 자체 명령줄 빌드가 필요한 경우** 이미 설치된 호환 CLI를 먼저 사용한다. Go가 필요하면 해당 OS를 지원하는 ARM64 패키지를 고른다. `go env GOOS GOARCH`로 대상을 확인한 뒤, 별도 작업 폴더에 푼 공식 Tweego 태그 소스에서 `go build -mod=mod -buildvcs=false -o <실행파일-경로> .`를 실행한다. 위와 같은 경로로 스토리 포맷을 추가한다. 빌드 도구를 준비할 수 없는 환경에서는 공식 Twine 편집기로 가져오기와 내보내기를 진행한다. [Tweego 소스](https://github.com/tmedwards/tweego/tree/v2.1.1) · [Go 배포](https://go.dev/dl/)

`tweego --list-formats`가 표시하는 목록에서 포맷의 ID와 버전을 확인한다. Tweego 2.1.1은 목록을 표시한 뒤 종료 코드 `1`을 반환한다. 아래 명령은 새 프로젝트에서 Harlowe 3.3.9를 선택한 경우이며, `tweego` 자리에 설치 경로를 쓸 수 있다. 다른 포맷이나 버전의 기존 프로젝트는 해당 포맷 ID를 사용한다.

```sh
tweego -f harlowe-3.3.9 -o story.html story.twee
```

컴파일된 HTML의 `format`과 `format-version`을 프로젝트와 대조한 뒤 게임을 플레이한다. 같은 메이저 버전의 포맷이 여럿 있으면 `-f`로 원하는 버전의 ID를 선택한다. 브라우저에서 열리는 파일 경로와 실제로 확인한 경로를 사용자에게 알려 준다. [Tweego 포맷 버전 규칙](https://www.motoslave.net/tweego/docs/#special-passages-storydata)

설치와 브라우저 경로가 모두 막히면 편집 원본을 보관하고, 확인한 환경과 HTML을 만들기 위해 남은 조건을 정확히 알린다.
