#!/usr/bin/env python3
"""Lunar Shell Android foundation. Standard library only."""

import argparse
import json
import os
import platform
import tempfile
from pathlib import Path

VERSION = "2.0.0-alpha1"

DEFAULTS = {
    "language": "ru",
    "color": True,
    "animations": False,
    "startup": "minimal",
}


def shared_root():
    here = Path(__file__).resolve().parent
    for candidate in (
        here / "shared",
        here.parent / "shared",
        here.parent.parent.parent / "shared",
    ):
        if (candidate / "design" / "design_tokens.json").is_file():
            return candidate
    raise FileNotFoundError("Lunar shared assets not found")


def state_root():
    base = os.environ.get("XDG_CONFIG_HOME")
    return (Path(base) if base else Path.home() / ".config") / "lunar-shell"


def read_json(path):
    with path.open(encoding="utf-8-sig") as stream:
        return json.load(stream)


def validate_settings(data):
    if not isinstance(data, dict):
        raise ValueError("Invalid settings object")

    result = DEFAULTS.copy()

    for key in DEFAULTS:
        if key in data:
            result[key] = data[key]

    if result["language"] not in ("ru", "en"):
        raise ValueError("Invalid language")

    for key in ("color", "animations"):
        if type(result[key]) is not bool:
            raise ValueError("Invalid boolean: " + key)

    if result["startup"] not in ("minimal", "silent"):
        raise ValueError("Invalid startup mode")

    return result


def load_settings():
    path = state_root() / "settings.json"
    if not path.exists():
        return DEFAULTS.copy()
    return validate_settings(read_json(path))


def save_settings(data):
    data = validate_settings(data)
    root = state_root()
    root.mkdir(mode=0o700, parents=True, exist_ok=True)

    target = root / "settings.json"
    fd, temporary = tempfile.mkstemp(
        prefix=".settings-", dir=root
    )

    try:
        with os.fdopen(fd, "w", encoding="utf-8") as stream:
            json.dump(data, stream, ensure_ascii=False, indent=2)
            stream.flush()
            os.fsync(stream.fileno())
        os.replace(temporary, target)
    finally:
        if os.path.exists(temporary):
            os.unlink(temporary)


def locale(language):
    return read_json(
        shared_root() / "locales" / (language + ".json")
    )


def status():
    return {
        "Name": "Lunar Shell",
        "Version": VERSION,
        "Platform": platform.system(),
        "Python": platform.python_version(),
        "AIExecutionEnabled": False,
    }


def main():
    parser = argparse.ArgumentParser(prog="lunar")
    parser.add_argument(
        "command",
        nargs="?",
        default="help",
        choices=("help", "status", "theme", "ecosystem", "settings", "welcome"),
    )
    parser.add_argument("--language", choices=("ru", "en"))
    parser.add_argument("--search", default="")
    parser.add_argument("--color", choices=("on", "off"))
    parser.add_argument("--animations", choices=("on", "off"))
    parser.add_argument("--startup", choices=("minimal", "silent"))
    args = parser.parse_args()

    try:
        settings = load_settings()

        changed = False
        for key in ("language", "startup"):
            value = getattr(args, key)
            if value is not None:
                settings[key] = value
                changed = True

        for key in ("color", "animations"):
            value = getattr(args, key)
            if value is not None:
                settings[key] = value == "on"
                changed = True

        if changed:
            save_settings(settings)

        words = locale(settings["language"])

        if args.command == "status":
            output = status()
        elif args.command == "theme":
            output = read_json(
                shared_root() / "design" / "design_tokens.json"
            )
        elif args.command == "ecosystem":
            output = read_json(
                shared_root() / "contracts" / "ecosystem.json"
            )
        elif args.command == "settings":
            output = settings
        else:
            if args.command == "welcome":
                print("LUNAR SHELL " + VERSION)

            catalog = read_json(
                shared_root() / "contracts" / "commands.json"
            )

            search = args.search.casefold()
            for item in catalog["commands"]:
                name = item["id"]
                description = item[settings["language"]]

                if search in (name + " " + description).casefold():
                    print(f"  lunar {name} - {description}")

            return 0

        print(json.dumps(output, ensure_ascii=False, indent=2))
        return 0

    except (OSError, ValueError) as error:
        parser.exit(1, f"Lunar: {error}\n")


if __name__ == "__main__":
    raise SystemExit(main())