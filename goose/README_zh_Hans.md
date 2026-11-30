# 在 Goose 中使用 Veo

[English](README.md) · [MCP 工具列表](../README.md#tool-reference) · [官方 MCP Registry 条目](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.AceDataCloud%2Fmcp-veo/versions/latest)

任选一种接入方式。以下命令使用 [Goose 1.61.1](https://github.com/aaif-goose/goose/releases/tag/v1.61.1) 的 `server.json` 导入功能，以及 `curl` 和 `jq`。

## 使用应用 API Key 运行本地扩展

安装 [uv](https://docs.astral.sh/uv/getting-started/installation/)，以便 Goose 运行 `uvx`。Registry API 将 `server.json` 放在 `server` 字段内。导入前用 `jq` 提取该字段。

```bash
curl -fsSL 'https://registry.modelcontextprotocol.io/v0.1/servers/io.github.AceDataCloud%2Fmcp-veo/versions/latest' |
  jq -e '.server' |
  goose plugin import-server - --package 0 --yes
```

在启动 Goose 的环境中，将 `ACEDATACLOUD_API_TOKEN` 设置为原始的 [应用 API Key](https://platform.acedata.cloud/console/applications)。如果密钥限制了 API，请为下面的操作允许 `/veo/videos` and `/veo/tasks`。请通过安全的配置方式管理密钥，避免将其放入提示词或共享配置。

## 使用 OAuth 连接托管扩展

```bash
curl -fsSL 'https://registry.modelcontextprotocol.io/v0.1/servers/io.github.AceDataCloud%2Fmcp-veo/versions/latest' |
  jq -e '.server' |
  goose plugin import-server - --remote 0 --yes
```

扩展会连接 `https://veo.mcp.acedata.cloud/mcp`。Goose 连接时，按浏览器提示完成 Ace Data Cloud 的 `mcp:access` 授权。账号需要开通 Veo 的使用权限。

## 查看工具

扩展提供 `veo_list_models` 和 `veo_get_task`。生成后保存返回的任务 ID，再用同一 ID 查询视频。

[Goose 扩展设置](https://goose-docs.ai/docs/getting-started/using-extensions/)
