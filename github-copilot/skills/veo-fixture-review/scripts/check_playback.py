"""Check the first local video stream against the consuming player's requirements."""

import argparse
import json
import subprocess
from pathlib import Path


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("clip", type=Path)
    parser.add_argument("--width", required=True, type=int)
    parser.add_argument("--height", required=True, type=int)
    parser.add_argument("--codec", default="h264")
    parser.add_argument("--pixel-format", default="yuv420p")
    args = parser.parse_args()
    if min(args.width, args.height) < 1 or not args.clip.is_file():
        parser.error("supply a local video file and positive dimensions")
    command = [
        "ffprobe",
        "-v",
        "error",
        "-protocol_whitelist",
        "file",
        "-select_streams",
        "V:0",
        "-show_entries",
        "stream=codec_name,pix_fmt,width,height",
        "-of",
        "json",
        str(args.clip.resolve()),
    ]
    try:
        result = subprocess.run(command, check=True, capture_output=True, text=True, timeout=30)
    except FileNotFoundError:
        parser.exit(2, "install FFmpeg with ffprobe on PATH\n")
    except (subprocess.SubprocessError, OSError) as error:
        parser.exit(1, f"{args.clip}: ffprobe failed: {error}\n")
    streams = json.loads(result.stdout)["streams"]
    if not streams:
        parser.exit(1, f"{args.clip}: no video stream\n")
    actual = streams[0]
    expected = {
        "width": args.width,
        "height": args.height,
        "codec_name": args.codec,
        "pix_fmt": args.pixel_format,
    }
    errors = [
        f"{key}: expected {value}, got {actual.get(key)}"
        for key, value in expected.items()
        if actual.get(key) != value
    ]
    if errors:
        parser.exit(1, f"{args.clip}: {', '.join(errors)}\n")
    print(json.dumps(actual))


if __name__ == "__main__":
    main()
