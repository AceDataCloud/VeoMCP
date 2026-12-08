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

## Available tools

- `veo_list_actions`
- `veo_list_models`
- `veo_text_to_video`
- `veo_image_to_video`
- `veo_get_task`
