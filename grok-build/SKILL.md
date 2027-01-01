---
name: veo
description: Create Veo videos from text or image references and upscale a finished clip in Grok Build.
---

# Veo

Use the plugin’s `veo` MCP at `https://veo.mcp.acedata.cloud/mcp`. It uses the Ace application key saved in **Customize → Plugins → Veo → Configure**.

Choose the model with `veo_list_models`. For new generation requests, explicitly set `model: "veo31-lite"` with `veo_text_to_video` and a scene description, or `veo_image_to_video` with the prompt and `image_urls`. Lite generates 8-second videos at `720p` or `1080p`; use one image for a first frame, two for first/last frames or three for reference ingredients. Explicit Lite costs 0.90 Credits per successful video. Older public model IDs also execute Lite but retain their own tariffs; do not silently rewrite an existing requested alias.

Retrieve the original task with `veo_get_task`. If the user requests a 1080p upscale, pass the finished clip’s `video_id` to `veo_get_1080p`. Use the new task ID to track the upscale.

[Veo service guide](https://github.com/AceDataCloud/Skills/blob/main/skills/veo-video/SKILL.md)
