# Veo in Kiro

Read the available Veo video models and look up a Veo video task. The hosted connection runs through your Ace Data Cloud application.

[![Add Veo to Kiro](https://kiro.dev/images/add-to-kiro.svg)](https://kiro.dev/launch/mcp/add?name=acedatacloud-veo&config=%7B%22url%22%3A%22https%3A%2F%2Fveo.mcp.acedata.cloud%2Fmcp%22%2C%22headers%22%3A%7B%22Authorization%22%3A%22Bearer%20%24%7BACEDATACLOUD_API_TOKEN%7D%22%7D%2C%22disabled%22%3Afalse%2C%22autoApprove%22%3A%5B%5D%7D)

## Connect the hosted server

1. Copy your application API key from [Ace Data Cloud Applications](https://platform.acedata.cloud/console/applications?utm_source=kiro&utm_medium=referral&utm_campaign=evergreen). Set `ACEDATACLOUD_API_TOKEN` in the environment that launches Kiro. Keep the key out of the config file and shared workspaces.
2. Open the link, review `https://veo.mcp.acedata.cloud/mcp`, and add the server in Kiro. If the launcher does not open your IDE, add the following object to your user MCP configuration.

```json
{
  "mcpServers": {
    "acedatacloud-veo": {
      "url": "https://veo.mcp.acedata.cloud/mcp",
      "headers": {
        "Authorization": "Bearer ${ACEDATACLOUD_API_TOKEN}"
      },
      "disabled": false,
      "autoApprove": []
    }
  }
}
```

Start with `veo_list_models`. To retrieve a result, call `veo_get_task` with the same task ID. Veo video creation can consume Ace Credits. Tool auto-approval is empty in both configurations.

## Run with the pinned local package

With `uvx` installed, use this configuration instead of the hosted one. The local process uses your Ace application key and connects to the Ace API.

```json
{
  "mcpServers": {
    "acedatacloud-veo": {
      "command": "uvx",
      "args": [
        "--from",
        "mcp-veo==2026.11.30.2",
        "mcp-veo"
      ],
      "env": {
        "ACEDATACLOUD_API_TOKEN": "${ACEDATACLOUD_API_TOKEN}"
      },
      "disabled": false,
      "autoApprove": []
    }
  }
}
```

[Published stdio package](https://pypi.org/project/mcp-veo/2026.11.30.2/) · [Kiro MCP configuration](https://kiro.dev/docs/mcp/configuration/) · [Kiro install-link format](https://kiro.dev/docs/mcp/share/)
