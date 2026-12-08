# Veo

![Veo](assets/icon.png)

用 Veo 从文本或图片创建视频，并验证已有播放测试素材。 工作流内附可离线运行的原任务回执检查器。 [English](README.md)

```sh
copilot plugin marketplace add AceDataCloud/MCPs
copilot plugin install veo@acedatacloud
```

安装 Python 3.10+ 和 [uv](https://docs.astral.sh/uv/)，在启动 Copilot 的环境中设置应用密钥 `ACEDATACLOUD_VEO_API_TOKEN`。用 `veo_list_actions` 查看可用操作。请求处理媒体时，所选输入会发到 Ace Data Cloud，可能消耗 Credits。[应用密钥](https://platform.acedata.cloud/console/applications) · [工具和工作流](skills/veo-fixture-review/SKILL.md) · [正式发行](https://github.com/AceDataCloud/VeoMCP/releases)

使用 FFmpeg 的 ffprobe 检查本地视频流的编码、像素格式和宽高。样例为 160×90 的 H.264 MP4；要求 VP9 会触发失败。 [离线检查与样例](skills/veo-fixture-review/SKILL.md#local-regression-check)

旧合集用户先用 `copilot plugin uninstall veo-by-ace-data-cloud@ace-data-cloud` 移除旧包，再安装短 ID。原应用密钥可继续使用。
新包保留素材回执检查，并增加工作流中列出的生成工具。
