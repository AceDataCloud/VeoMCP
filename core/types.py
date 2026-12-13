"""Type definitions for Veo MCP server."""

from typing import Literal

# Veo model versions
VeoModel = Literal[
    "veo31-lite",
    "veo3",
    "veo3-fast",
    "veo31",
    "veo31-fast",
    "veo31-fast-ingredients",
]

# Aspect ratio options
AspectRatio = Literal["16:9", "9:16"]

# Default model
DEFAULT_MODEL: VeoModel = "veo31-fast"

# Video resolution options
VideoResolution = Literal["720p", "1080p"]

# Default aspect ratio
DEFAULT_ASPECT_RATIO: AspectRatio = "16:9"
