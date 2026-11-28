"""Ask TypeSafe Jev which part of a Twine story a request refers to."""

import argparse
import json
import os
import re
from http.client import HTTPException, HTTPSConnection
from pathlib import Path


CHANGE_TYPES = {
    "passage": "Edit dialogue, narration or choice wording in an existing passage.",
    "state": "Edit choices' destinations, conditions, variables or immediate outcomes.",
    "new_scene": "Write one new story event after an existing scene or as an opening.",
    "stylesheet": "Edit the visual presentation in the story stylesheet.",
    "script": "Edit story JavaScript for requested shared browser behavior.",
    "asset": "Create, replace or place a background, sprite, sound or other media asset.",
    "map": "Change card positions or the layout of the editor's story map.",
    "unclear": "The request needs multiple unrelated edits or lacks a clear change.",
}
STORY_LOCATIONS = {
    "story": "A story-wide change or an opening without a preceding scene.",
    "unclear": "No single listed scene or story scope matches the request.",
}
MODEL = "jev-latest"
MAX_CANDIDATES = 24
MAX_RESPONSE_BYTES = 256 * 1024


def choice(instructions, criteria):
    return {"type": "choice", "instructions": instructions, "criteria": criteria}


def build_request(data):
    if not isinstance(data, dict) or set(data) - {"brief", "scenes", "target"}:
        raise ValueError("Supply only brief, scenes, and an optional target.")
    brief = data.get("brief")
    if not isinstance(brief, str) or not brief.strip() or len(brief) > 600:
        raise ValueError("Use a short brief of 1 to 600 characters.")
    scenes = data.get("scenes")
    if not isinstance(scenes, dict) or len(scenes) > MAX_CANDIDATES:
        raise ValueError(f"Supply an object with up to {MAX_CANDIDATES} candidate scenes.")
    for number, summary in scenes.items():
        if not re.fullmatch(r"#(?:[0-9]{3}|[1-9][0-9]{3,})", number) or number == "#000":
            raise ValueError("Use scene numbers such as #003 as candidate keys.")
        if not isinstance(summary, str) or not summary.strip() or len(summary) > 160:
            raise ValueError("Use a label or summary of 1 to 160 characters per candidate.")
    target = data.get("target")
    if target is not None and (not isinstance(target, str) or target not in scenes):
        raise ValueError("The user's exact target must be a verified scene in the list.")

    state = {"requested_change": brief.strip()}
    questions = {
        "change": choice("What kind of Twine edit does the author request?", CHANGE_TYPES),
    }
    if target is None:
        scene_locations = {f"scene_{number[1:]}": f"{number} · {summary}" for number, summary in scenes.items()}
        questions["location"] = choice(
            "Which listed scene is the target, or which scene should a new event follow? "
            "For a story-wide change, choose story. If the location is ambiguous, choose unclear.",
            {**scene_locations, **STORY_LOCATIONS},
        )
    else:
        state["author_scene"] = target
    return {"model": MODEL, "state": state, "questions": questions}


def ask_jev(payload, api_key):
    connection = HTTPSConnection("api.typesafe.ai", timeout=8)
    try:
        connection.request(
            "POST",
            "/v1/systemone",
            body=json.dumps(payload, ensure_ascii=False).encode("utf-8"),
            headers={"Authorization": f"Bearer {api_key}", "Content-Type": "application/json"},
        )
        response = connection.getresponse()
        if response.status != 200:
            raise RuntimeError(f"TypeSafe returned HTTP {response.status}.")
        body = response.read(MAX_RESPONSE_BYTES + 1)
    except (HTTPException, OSError, ValueError) as error:
        raise RuntimeError("Could not connect to the TypeSafe API.") from error
    finally:
        connection.close()

    if len(body) > MAX_RESPONSE_BYTES:
        raise RuntimeError("TypeSafe returned an unexpectedly large response.")
    try:
        return json.loads(body)
    except (UnicodeError, ValueError) as error:
        raise RuntimeError("TypeSafe returned invalid JSON.") from error


def read_choices(response, payload, target):
    try:
        result = {}
        for name, question in payload["questions"].items():
            answer = response["answers"][name]
            selected = answer["choice"]
            probability = answer["probabilities"][selected]
            confidence = answer["confidence"]
            if answer["type"] != "choice" or selected not in question["criteria"]:
                raise ValueError
            if any(
                type(value) not in (int, float) or not 0 <= value <= 1
                for value in (probability, confidence)
            ):
                raise ValueError
            if name == "location" and selected.startswith("scene_"):
                selected = f"#{selected[6:]}"
            result[name] = {
                "choice": selected,
                "probability": probability,
                "confidence": confidence,
                "source": "jev",
            }
    except (KeyError, TypeError, ValueError) as error:
        raise RuntimeError("TypeSafe returned a decision outside the listed choices.") from error
    if target is not None:
        result["location"] = {"choice": target, "source": "author"}
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("request", type=Path, help="UTF-8 JSON with the brief and scene candidates")
    parser.add_argument("--dry-run", action="store_true", help="Show the request without sending it")
    args = parser.parse_args()
    try:
        data = json.loads(args.request.read_text(encoding="utf-8-sig"))
    except (OSError, UnicodeError, ValueError):
        parser.exit(2, "Read the route request from a UTF-8 JSON file.\n")

    try:
        payload = build_request(data)
        if args.dry_run:
            print(json.dumps(payload, indent=2))
            return
        api_key = os.environ.get("TYPESAFE_API_KEY", "").strip()
        if not api_key:
            raise RuntimeError("Set TYPESAFE_API_KEY in this process to use Jev.")
        result = read_choices(ask_jev(payload, api_key), payload, data.get("target"))
        print(json.dumps(result, indent=2))
    except (RuntimeError, ValueError) as error:
        parser.exit(2, f"{error}\n")


if __name__ == "__main__":
    main()
