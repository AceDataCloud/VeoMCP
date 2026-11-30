# Veo for Goose

[简体中文](README_zh_Hans.md) · [MCP tool reference](../README.md#tool-reference) · [Official MCP Registry record](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.AceDataCloud%2Fmcp-veo/versions/latest)

Choose one installation route. Both examples use the `server.json` importer from [Goose 1.61.1](https://github.com/aaif-goose/goose/releases/tag/v1.61.1) with `curl` and `jq`.

## Local extension with an application API key

Install [uv](https://docs.astral.sh/uv/getting-started/installation/) so Goose can run `uvx`. The Registry API wraps `server.json` inside `server`. Extract it before importing the PyPI package configuration.

```bash
curl -fsSL 'https://registry.modelcontextprotocol.io/v0.1/servers/io.github.AceDataCloud%2Fmcp-veo/versions/latest' |
  jq -e '.server' |
  goose plugin import-server - --package 0 --yes
```

Set `ACEDATACLOUD_API_TOKEN` to the raw [application API key](https://platform.acedata.cloud/console/applications) in the environment that starts Goose. For a restricted key, allow `/veo/videos` and `/veo/tasks` for the workflow described below. Keep the key out of prompts and shared configuration.

## Hosted extension with OAuth

```bash
curl -fsSL 'https://registry.modelcontextprotocol.io/v0.1/servers/io.github.AceDataCloud%2Fmcp-veo/versions/latest' |
  jq -e '.server' |
  goose plugin import-server - --remote 0 --yes
```

The extension connects to `https://veo.mcp.acedata.cloud/mcp`. When Goose connects, complete the Ace Data Cloud browser authorization for the `mcp:access` scope. Your account needs access to Veo.

## Find the tools

The extension exposes `veo_list_models` and `veo_get_task`. Save the task ID from generation and query that same ID for the video.

[Goose extension settings](https://goose-docs.ai/docs/getting-started/using-extensions/)
