"""Gemini-powered curation of gaming tools and Vietnamese traffic drafts."""

from __future__ import annotations

import json
import os
import re
import urllib.error
import urllib.request
from datetime import date
from pathlib import Path
from typing import Any

from .config import DEFAULT_MODEL, PRICING_LABELS, VALID_CATEGORIES
from .sources import CandidateItem, is_safe_candidate, normalize_url

CURATION_SCHEMA: dict[str, Any] = {
    "type": "object",
    "properties": {
        "approved_tools": {
            "type": "array",
            "description": "Danh sách các tool/tài nguyên gaming miễn phí, sạch, đáng đưa lên GamerHub VN.",
            "items": {
                "type": "object",
                "properties": {
                    "id": {"type": "string", "description": "Slug ASCII chữ thường nối bằng dấu gạch ngang."},
                    "name": {"type": "string"},
                    "category": {"type": "string", "enum": list(VALID_CATEGORIES)},
                    "pricing": {"type": "string", "enum": ["free", "open-source", "freemium"]},
                    "platforms": {"type": "array", "items": {"type": "string"}},
                    "tagline": {"type": "string", "description": "1 câu tiếng Việt ngắn gọn nêu lợi ích chính."},
                    "games_or_use": {"type": "array", "items": {"type": "string"}},
                    "url": {"type": "string"},
                    "rating": {"type": "number"},
                    "guide_steps": {"type": "array", "items": {"type": "string"}},
                    "pros": {"type": "array", "items": {"type": "string"}},
                    "cons": {"type": "array", "items": {"type": "string"}},
                },
                "required": [
                    "id",
                    "name",
                    "category",
                    "pricing",
                    "platforms",
                    "tagline",
                    "games_or_use",
                    "url",
                    "rating",
                    "guide_steps",
                    "pros",
                    "cons",
                ],
            },
        },
        "facebook_post": {
            "type": "string",
            "description": "Bài chia sẻ giá trị thật (không spam) cho Group Facebook gamer VN.",
        },
        "tiktok_scripts": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "title": {"type": "string"},
                    "hook_3s": {"type": "string"},
                    "body_25s": {"type": "string"},
                    "cta_5s": {"type": "string"},
                },
                "required": ["title", "hook_3s", "body_25s", "cta_5s"],
            },
        },
        "discord_snippet": {"type": "string"},
    },
    "required": ["approved_tools", "facebook_post", "tiktok_scripts", "discord_snippet"],
}

SLUG_RE = re.compile(r"[^a-z0-9-]+")


def slugify(text: str) -> str:
    cleaned = SLUG_RE.sub("-", text.lower().strip()).strip("-")
    return cleaned or "gaming-tool"


def _build_prompt(candidates: list[CandidateItem], existing_names: list[str]) -> str:
    candidate_lines = [
        f"- Tiêu đề: {c.title}\n  URL: {c.url}\n  Nguồn: {c.source}\n  Tóm tắt: {c.summary}"
        for c in candidates[:20]
    ]
    return (
        "Bạn là biên tập viên kỹ thuật cho ToolHub VN — trang tổng hợp công cụ và tài nguyên "
        "MIỄN PHÍ, AN TOÀN (không bẻ khóa, không cheat, không malware) cho mọi đối tượng tại Việt Nam "
        "(học sinh, sinh viên, dân văn phòng, designer, lập trình viên, sáng tạo nội dung và game thủ).\n\n"
        "Nhiệm vụ 1: Từ danh sách ứng viên bên dưới, chọn tối đa 5 công cụ/tài nguyên THỰC SỰ HỮU ÍCH, "
        "có bản miễn phí hoặc mã nguồn mở, không trùng với các công cụ đã có sẵn: "
        f"{', '.join(existing_names[:40])}.\n"
        "Mỗi công cụ viết tiếng Việt tự nhiên, dễ hiểu, có 3 bước hướng dẫn ngắn gọn.\n\n"
        "Nhiệm vụ 2: Viết sẵn bộ nội dung kéo traffic tuần này (dựa trên các tool vừa chọn hoặc top tool của kho):\n"
        "- 1 bài Facebook Group chia sẻ hữu ích (không văn mẫu AI, để chỗ [LINK_WEB] ở cuối).\n"
        "- 2 kịch bản TikTok/Shorts 30-40 giây (Hook 3s đánh đúng nỗi đau thực tế, Body 25s demo công cụ, CTA 5s).\n"
        "- 1 đoạn tin ngắn gọn cho Discord.\n\n"
        "Danh sách ứng viên thu thập tuần này:\n"
        + "\n".join(candidate_lines)
    )


def _call_gemini_structured(prompt: str, api_key: str, model: str = DEFAULT_MODEL) -> dict[str, Any]:
    """Call Gemini Interactions API via google-genai SDK or REST fallback."""
    response_format = {
        "type": "text",
        "mime_type": "application/json",
        "schema": CURATION_SCHEMA,
    }

    try:
        from google import genai  # type: ignore

        client = genai.Client(api_key=api_key)
        interaction = client.interactions.create(
            model=model,
            input=prompt,
            response_format=response_format,
        )
        return json.loads(interaction.output_text)
    except ImportError:
        pass

    payload = json.dumps(
        {
            "model": model,
            "input": prompt,
            "response_format": response_format,
        }
    ).encode("utf-8")
    req = urllib.request.Request(
        "https://generativelanguage.googleapis.com/v1beta/interactions",
        data=payload,
        headers={
            "x-goog-api-key": api_key,
            "Content-Type": "application/json",
            "Api-Revision": "2026-05-20",
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=45) as resp:
            body = json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        detail = exc.read().decode("utf-8", errors="replace")
        raise RuntimeError(f"Gemini API HTTP {exc.code}: {detail}") from exc

    text = body.get("output_text")
    if not text:
        for step in reversed(body.get("steps", [])):
            if step.get("type") == "model_output":
                parts = [c.get("text", "") for c in step.get("content", []) if c.get("type") == "text"]
                text = "".join(parts)
                if text:
                    break
    if not text:
        raise RuntimeError("Gemini API không trả về nội dung văn bản hợp lệ.")
    return json.loads(text)


def _demo_curation() -> dict[str, Any]:
    """Deterministic offline sample output so the user can test the full flow at 0 cost."""
    return {
        "approved_tools": [
            {
                "id": "discord-krisp-guide",
                "name": "Equalizer APO + RNNoise",
                "category": "design-media",
                "pricing": "open-source",
                "platforms": ["Windows"],
                "tagline": "Lọc tiếng quạt và phím cơ siêu nhẹ cho mọi mic USB/3.5mm mà không cần card RTX.",
                "games_or_use": ["Discord", "Valorant Voice", "Máy không có RTX"],
                "url": "https://github.com/werman/noise-suppression-for-voice",
                "rating": 4.8,
                "guide_steps": [
                    "Cài Equalizer APO và chọn đúng micro của bạn trong Configurator.",
                    "Tải plugin VST RNNoise từ GitHub chính thức của werman.",
                    "Thêm VST Plugin vào Equalizer APO để lọc ồn hệ thống ngay lập tức với ~1% CPU.",
                ],
                "pros": ["Chạy trên mọi CPU, không đòi hỏi card RTX", "Miễn phí mã nguồn mở", "Độ trễ cực thấp"],
                "cons": ["Cần cài Equalizer APO trước khi gắn plugin"],
            },
            {
                "id": "borderless-gaming",
                "name": "Borderless Gaming",
                "category": "gaming-entertainment",
                "pricing": "open-source",
                "platforms": ["Windows"],
                "tagline": "Ép mọi game cũ hoặc game không hỗ trợ sang chế độ toàn màn hình không viền để Alt-Tab mượt.",
                "games_or_use": ["Game cũ/Indie", "Chơi 2 màn hình", "Stream OBS Window Capture"],
                "url": "https://github.com/Codeusa/Borderless-Gaming/releases",
                "rating": 4.7,
                "guide_steps": [
                    "Tải bản miễn phí từ mục Releases trên GitHub chính thức của dự án.",
                    "Chỉnh game sang chế độ Windowed (Cửa sổ) ở độ phân giải màn hình.",
                    "Chọn cửa sổ game trong danh sách bên trái và bấm mũi tên sang Favorites.",
                ],
                "pros": ["Alt-Tab tức thì không bị đen màn hình", "Hoàn toàn miễn phí trên GitHub", "Nhẹ, ít tốn RAM"],
                "cons": ["Bản trên Steam có tính phí ủng hộ tác giả (nhưng bản GitHub Releases miễn phí)"],
            },
        ],
        "facebook_post": (
            "Anh em hay chơi game mà mic bị lọt tiếng quạt hay Alt-Tab bị văng/đen màn hình thì lưu lại 2 món miễn phí siêu nhẹ này:\n\n"
            "1. Equalizer APO + RNNoise: Lọc tiếng ồn mic cho máy KHÔNG có card RTX, ăn chưa tới 1% CPU.\n"
            "2. Borderless Gaming (bản GitHub): Biến game cũ thành tràn viền để vừa chơi vừa lướt Discord ở màn phụ cực mượt.\n\n"
            "Mình gom sẵn link chính chủ (không crack, không link rút gọn) kèm hướng dẫn 3 bước tiếng Việt tại đây cho anh em cần: [LINK_WEB]"
        ),
        "tiktok_scripts": [
            {
                "title": "Cách lọc ồn mic free không cần card RTX",
                "hook_3s": "Mic rè tiếng quạt mà máy không có card RTX thì đừng vội mua mic mới!",
                "body_25s": "Dùng combo Equalizer APO + plugin RNNoise mã nguồn mở này. Cài đúng 3 bước, nó cắt sạch tiếng quạt máy và tiếng gõ phím cơ mà ăn chưa tới 1% CPU.",
                "cta_5s": "Link tải chính chủ không virus và hướng dẫn chi tiết mình để sẵn trên web ở bio nhé!",
            },
            {
                "title": "Quay highlight game không tụt FPS cho máy yếu",
                "hook_3s": "Quay cả trận game nặng máy tụt FPS nhưng chỉ lấy đúng 30 giây pha hay?",
                "body_25s": "Bật ngay Replay Buffer trong OBS Studio. Nó chỉ giữ 30 giây gần nhất trong RAM, khi nào bắn pha đẹp mới bấm 1 phím lưu lại, nhẹ hơn quay full trận rất nhiều.",
                "cta_5s": "Xem bảng tổng hợp 15+ tool gaming sạch 100% ở link đầu trang cá nhân nha!",
            },
        ],
        "discord_snippet": (
            "**[Cập nhật tuần mới - GamerHub VN]**\n"
            "• `Equalizer APO + RNNoise`: Lọc ồn mic siêu nhẹ cho máy không dùng RTX.\n"
            "• `Borderless Gaming`: Ép game cũ sang không viền Alt-Tab mượt.\n"
            "Xem hướng dẫn 3 bước & link chính chủ tại: [LINK_WEB]"
        ),
    }


def sanitize_tool(raw: dict[str, Any], today_str: str) -> dict[str, Any] | None:
    """Validate and normalize a curated tool dictionary against web schema."""
    name = str(raw.get("name", "")).strip()
    url = str(raw.get("url", "")).strip()
    tagline = str(raw.get("tagline", "")).strip()
    if not name or not url or not is_safe_candidate(name, tagline, url):
        return None

    category = raw.get("category", "ai-assistant")
    if category not in VALID_CATEGORIES:
        category = "ai-assistant"

    pricing = raw.get("pricing", "free")
    if pricing not in PRICING_LABELS:
        pricing = "free"

    rating = float(raw.get("rating", 4.6))
    rating = max(3.5, min(5.0, round(rating, 1)))
    try:
        downloads = max(0, int(raw.get("downloads", 1500)))
    except (TypeError, ValueError):
        downloads = 1500

    return {
        "id": slugify(str(raw.get("id") or name)),
        "name": name,
        "category": category,
        "pricing": pricing,
        "pricing_label": PRICING_LABELS[pricing],
        "platforms": [str(p).strip() for p in raw.get("platforms", ["Windows"]) if str(p).strip()] or ["Windows"],
        "tagline": tagline,
        "games_or_use": [str(g).strip() for g in raw.get("games_or_use", []) if str(g).strip()][:5],
        "url": url,
        "affiliate_url": "",
        "rating": rating,
        "downloads": downloads,
        "featured": False,
        "verified_clean": True,
        "added_at": today_str,
        "guide_steps": [str(s).strip() for s in raw.get("guide_steps", []) if str(s).strip()][:4],
        "pros": [str(p).strip() for p in raw.get("pros", []) if str(p).strip()][:4],
        "cons": [str(c).strip() for c in raw.get("cons", []) if str(c).strip()][:3],
    }


def curate_candidates(
    candidates: list[CandidateItem],
    existing_tools: list[dict[str, Any]],
    api_key: str | None = None,
    demo: bool = False,
    model: str = DEFAULT_MODEL,
) -> dict[str, Any]:
    """Curate candidates into structured tools and social growth drafts."""
    if demo:
        raw_result = _demo_curation()
    else:
        resolved_key = api_key or os.environ.get("GEMINI_API_KEY", "").strip()
        if not resolved_key:
            raise RuntimeError(
                "Thiếu GEMINI_API_KEY. Hãy đặt biến môi trường GEMINI_API_KEY hoặc chạy với cờ --demo."
            )
        if not candidates:
            return {
                "approved_tools": [],
                "facebook_post": "Tuần này chưa có ứng viên mới nào từ nguồn RSS.",
                "tiktok_scripts": [],
                "discord_snippet": "Tuần này chưa có cập nhật mới.",
            }
        existing_names = [t.get("name", "") for t in existing_tools]
        prompt = _build_prompt(candidates, existing_names)
        raw_result = _call_gemini_structured(prompt, resolved_key, model=model)

    today_str = date.today().isoformat()
    existing_ids = {t.get("id") for t in existing_tools}
    existing_urls = {normalize_url(t.get("url", "")) for t in existing_tools}

    cleaned_tools: list[dict[str, Any]] = []
    for item in raw_result.get("approved_tools", []):
        tool = sanitize_tool(item, today_str)
        if not tool:
            continue
        if tool["id"] in existing_ids or normalize_url(tool["url"]) in existing_urls:
            continue
        existing_ids.add(tool["id"])
        existing_urls.add(normalize_url(tool["url"]))
        cleaned_tools.append(tool)

    return {
        "approved_tools": cleaned_tools,
        "facebook_post": str(raw_result.get("facebook_post", "")).strip(),
        "tiktok_scripts": list(raw_result.get("tiktok_scripts", [])),
        "discord_snippet": str(raw_result.get("discord_snippet", "")).strip(),
    }


def save_curation_outputs(
    result: dict[str, Any],
    pending_path: Path,
    drafts_path: Path,
) -> int:
    """Save new curated tools into pending_tools.json and write social_drafts.md."""
    pending_path.parent.mkdir(parents=True, exist_ok=True)
    drafts_path.parent.mkdir(parents=True, exist_ok=True)

    existing_pending: list[dict[str, Any]] = []
    if pending_path.exists():
        data = json.loads(pending_path.read_text(encoding="utf-8"))
        existing_pending = list(data.get("items", []))

    seen_ids = {t.get("id") for t in existing_pending}
    seen_urls = {normalize_url(t.get("url", "")) for t in existing_pending}

    added_count = 0
    for tool in result.get("approved_tools", []):
        if tool["id"] in seen_ids or normalize_url(tool["url"]) in seen_urls:
            continue
        existing_pending.append(tool)
        seen_ids.add(tool["id"])
        seen_urls.add(normalize_url(tool["url"]))
        added_count += 1

    pending_payload = {
        "generated_at": date.today().isoformat(),
        "items": existing_pending,
    }
    pending_path.write_text(
        json.dumps(pending_payload, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )

    lines = [
        f"# Bản Nháp Kéo Traffic Tuần ({date.today().isoformat()})",
        "",
        "Thay `[LINK_WEB]` bằng đường dẫn web của bạn (ví dụ `https://gamerhub-vn.pages.dev`) trước khi đăng.",
        "",
        "## 1. Bài đăng Facebook Group",
        "",
        result.get("facebook_post") or "(Chưa có nội dung)",
        "",
        "## 2. Kịch bản TikTok / YouTube Shorts (30–40 giây)",
        "",
    ]

    for idx, script in enumerate(result.get("tiktok_scripts", []), start=1):
        lines.extend(
            [
                f"### Kịch bản {idx}: {script.get('title', 'Video ngắn')}",
                f"- **Hook (0–3s):** {script.get('hook_3s', '')}",
                f"- **Nội dung (3–28s):** {script.get('body_25s', '')}",
                f"- **CTA (28–35s):** {script.get('cta_5s', '')}",
                "",
            ]
        )

    lines.extend(
        [
            "## 3. Tin nhắn thông báo Discord",
            "",
            result.get("discord_snippet") or "(Chưa có nội dung)",
            "",
        ]
    )

    drafts_path.write_text("\n".join(lines), encoding="utf-8")
    return added_count
