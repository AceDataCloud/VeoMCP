---
name: veo-fixture-review
description: Create Veo clips from text or images and check existing clips for video playback fixtures. Use when the user asks for a Veo workflow.
---

# Veo

Choose the action for the supplied text or frames and preserve frame order. For a playback fixture, use the original completed video result and verify the local clip against the player requirements.

Start with `veo_list_actions` for service options. Use the actual schema of the selected tool for its inputs. Media processing uses the user's Ace account when requested. For asynchronous operations, return the original task ID, query that task for completion and use the final result link. Retain upstream failures and pending states.

For a saved receipt, run the [fixture checker](scripts/validate_media_fixture.py) from this skill directory. The [example](examples/finished.json) contains a synthetic completed record.

```sh
python3 scripts/validate_media_fixture.py veo example-task examples/finished.json
```

## Local regression check

Install Python 3 and FFmpeg with ffprobe on PATH. The [stream check](scripts/check_playback.py) compares the first video stream’s codec, pixel format and dimensions with the player contract. Match these options to the actual player or transcoder configuration. The [sample asset](examples/player.mp4) runs offline without a service account. From this skill directory:

```sh
python3 scripts/check_playback.py examples/player.mp4 --width 160 --height 90
```

The example is a locally generated H.264/yuv420p MP4 at 160×90. Repeat with an expected VP9 codec to reproduce a player pipeline mismatch. A matching stream header can then be followed by a decode or browser playback test.

## Available tools

- `veo_list_actions`
- `veo_list_models`
- `veo_text_to_video`
- `veo_image_to_video`
- `veo_get_task`
