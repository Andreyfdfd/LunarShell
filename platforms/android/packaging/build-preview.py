"""Build an isolated Android preview without installing anything."""

import argparse
import shutil
from pathlib import Path


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("output")
    args = parser.parse_args()

    platform_root = Path(__file__).resolve().parents[1]
    repo = platform_root.parents[1]
    output = Path(args.output).resolve()

    if output.exists():
        raise FileExistsError(output)

    print("[1/3] Creating preview")
    output.mkdir(parents=True)

    print("[2/3] Copying active runtime")
    shutil.copy2(platform_root / "src" / "lunar.py", output)

    print("[3/3] Copying shared resources")
    shutil.copytree(repo / "shared", output / "shared")

    print("[OK] Android preview:", output)


if __name__ == "__main__":
    main()