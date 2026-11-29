"""Central configuration for ToolHub VN agent pipeline."""

from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = PROJECT_ROOT / "data"
DRAFTS_DIR = PROJECT_ROOT / "drafts"

TOOLS_JSON_PATH = DATA_DIR / "tools.json"
TOOLS_DATA_JS_PATH = DATA_DIR / "tools-data.js"
PENDING_JSON_PATH = DATA_DIR / "pending_tools.json"
DRAFTS_MD_PATH = DRAFTS_DIR / "social_drafts.md"
SITEMAP_PATH = PROJECT_ROOT / "sitemap.xml"
INBOX_URLS_PATH = Path(__file__).resolve().parent / "inbox_urls.txt"

DEFAULT_MODEL = "gemini-4-hydrogen"

VALID_CATEGORIES = (
    "ai-assistant",
    "office-study",
    "design-media",
    "dev-tech",
    "pc-utilities",
    "gaming-entertainment",
)

PRICING_LABELS = {
    "free": "Free 100%",
    "open-source": "Mã nguồn mở",
    "freemium": "Có bản Free",
}

BLOCKED_KEYWORDS = (
    "crack",
    "keygen",
    "repack",
    "aimbot",
    "wallhack",
    "cheat engine",
    "spoofer",
    "warez",
    "pirated",
)

# Nguồn RSS/Atom uy tín về phần mềm open-source, công cụ gaming & creator
DEFAULT_FEEDS = [
    {
        "name": "OBS Project Blog",
        "url": "https://obsproject.com/blog/rss",
    },
    {
        "name": "AlternativeTo Gaming",
        "url": "https://alternativeto.net/news/feed/",
    },
    {
        "name": "GitHub Releases - Playnite",
        "url": "https://github.com/JosefNemec/Playnite/releases.atom",
    },
    {
        "name": "GitHub Releases - FanControl",
        "url": "https://github.com/Rem0o/FanControl.Releases/releases.atom",
    },
]
