# Veo MCP

Google Veo video generation — Veo 2, Veo 3, Veo 3.1 (incl. fast variants and upscale).

## Setup

1. Install [Veo MCP](https://marketplace.visualstudio.com/items?itemName=acedatacloud.mcp-veo) from publisher **acedatacloud** in VS Code 1.101 or later.
2. Open [Applications](https://platform.acedata.cloud/console/applications?utm_source=vscode&utm_medium=referral&utm_campaign=evergreen) and sign in. On **General application**, choose **Create API Key** if you have no key, then use **① Copy**. For a separate key, select **② Manage Keys → Create**.

   ![Copy the masked application key or open Manage Keys](https://raw.githubusercontent.com/AceDataCloud/NanoBananaDify/2522b2f57210597af2db866445319334a1677a23/_assets/tutorial/get-api-key-en.png)

3. In the Command Palette, run **Veo MCP: Set Ace Data Cloud API Key** and paste the raw api key. VS Code stores it in SecretStorage.
4. In **Chat → Agent**, choose a tool-capable model. Open **Configure Tools**, enable **Veo MCP**, and ask: “Call `veo_list_models`.” List all available Veo models and their capabilities.

Check pricing before generating. If a request returns a task ID, keep it and query that same task for the result.

[Documentation](https://platform.acedata.cloud/documents/veo-mcp?utm_source=vscode&utm_medium=referral&utm_campaign=evergreen)

## Tools

| Tool | Purpose |
|---|---|
| `veo_get_1080p` | Get the 1080p high-resolution version of a generated video. |
| `veo_get_prompt_guide` | Get guidance on writing effective prompts for Veo video generation. |
| `veo_get_task` | Query the status and result of a video generation task. |
| `veo_get_tasks_batch` | Query multiple video generation tasks at once. |
| `veo_image_to_video` | Generate AI video from one or more reference images using Veo. |
| `veo_list_actions` | List all available Veo API actions and corresponding tools. |
| `veo_list_models` | List all available Veo models and their capabilities. |
| `veo_text_to_video` | Generate AI video from a text prompt using Veo. |

### Alternative: manual `mcp.json`

Use **MCP: Open User Configuration** or a workspace's `.vscode/mcp.json` instead of enabling the same server twice.

```json
{
  "servers": {
    "veo": {
      "type": "http",
      "url": "https://veo.mcp.acedata.cloud/mcp",
      "headers": {
        "Authorization": "Bearer ${input:acedatacloud_api_token}"
      }
    }
  },
  "inputs": [
    {
      "type": "promptString",
      "id": "acedatacloud_api_token",
      "description": "Ace Data Cloud API Key",
      "password": true
    }
  ]
}
```
