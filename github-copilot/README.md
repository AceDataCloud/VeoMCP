# Veo

![Veo](assets/icon.png)

Create Veo clips from text or images and check existing clips for video playback fixtures. [简体中文](README.zh-CN.md)

## Install

```sh
copilot plugin marketplace add AceDataCloud/MCPs
copilot plugin install veo@acedatacloud
```

Install Python 3.10+ and [uv](https://docs.astral.sh/uv/). Set your application key as `ACEDATACLOUD_VEO_API_TOKEN` in the shell that starts Copilot. The plugin runs the published `mcp-veo==2026.12.6.4` MCP with a service-specific tool list. The metadata tool `veo_list_actions` displays options. Requested processing sends the selected input to Ace Data Cloud and may spend credits. [Application keys](https://platform.acedata.cloud/console/applications) · [Pricing](https://platform.acedata.cloud/models) · [Privacy](https://platform.acedata.cloud/privacy)

## Use in Copilot

Choose the action for the supplied text or frames and preserve frame order. For a playback fixture, use the original completed video result and verify the local clip against the player requirements. [Skill and tools](skills/veo-fixture-review/SKILL.md)

## Test a local fixture

The example is a locally generated H.264/yuv420p MP4 at 160×90. Repeat with an expected VP9 codec to reproduce a player pipeline mismatch. A matching stream header can then be followed by a decode or browser playback test. The [runnable check and requirements](skills/veo-fixture-review/SKILL.md#local-regression-check) work without an API key.

## Existing installations

Run `copilot plugin uninstall veo-by-ace-data-cloud@ace-data-cloud` before installing this version. The service-specific environment key remains the same. Check `copilot mcp list` for one `ace-veo` connection.
The old fixture plugin exposed lookup and metadata only. The new package also exposes the generation tools listed in the skill.

Maintained by Ace Data Cloud. [Releases](https://github.com/AceDataCloud/VeoMCP/releases) · [Support](mailto:support@acedata.cloud)
