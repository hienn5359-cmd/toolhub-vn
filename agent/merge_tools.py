"""Approve pending tools into tools.json and sync static web data & sitemap."""

from __future__ import annotations

import argparse
import json
from datetime import date
from pathlib import Path
from xml.sax.saxutils import escape

from .config import (
    PENDING_JSON_PATH,
    SITEMAP_PATH,
    TOOLS_DATA_JS_PATH,
    TOOLS_JSON_PATH,
)
from .sources import normalize_url


def sync_static_assets(
    tools_json_path: Path = TOOLS_JSON_PATH,
    tools_data_js_path: Path = TOOLS_DATA_JS_PATH,
    sitemap_path: Path = SITEMAP_PATH,
    site_url: str = "https://example.com",
) -> dict:
    """Regenerate data/tools-data.js (for file:// support) and sitemap.xml (for SEO)."""
    data = json.loads(tools_json_path.read_text(encoding="utf-8"))
    js_content = (
        "// Auto-generated from data/tools.json by agent/merge_tools.py\n"
        f"window.GAMERHUB_DATA = {json.dumps(data, ensure_ascii=False, indent=2)};\n"
    )
    tools_data_js_path.write_text(js_content, encoding="utf-8")

    base = site_url.rstrip("/")
    updated_at = data.get("updated_at") or date.today().isoformat()
    url_entries = [
        f"  <url><loc>{escape(base)}/</loc><lastmod>{escape(updated_at)}</lastmod><priority>1.0</priority></url>"
    ]
    for tool in data.get("tools", []):
        tid = tool.get("id", "")
        if tid:
            tdate = tool.get("added_at") or updated_at
            url_entries.append(
                f"  <url><loc>{escape(base)}/?tool={escape(tid)}</loc><lastmod>{escape(tdate)}</lastmod><priority>0.8</priority></url>"
            )

    sitemap_xml = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "\n".join(url_entries)
        + "\n</urlset>\n"
    )
    sitemap_path.write_text(sitemap_xml, encoding="utf-8")
    return data


def merge_pending(
    tools_json_path: Path = TOOLS_JSON_PATH,
    pending_json_path: Path = PENDING_JSON_PATH,
    tools_data_js_path: Path = TOOLS_DATA_JS_PATH,
    sitemap_path: Path = SITEMAP_PATH,
    approve_ids: set[str] | None = None,
    site_url: str = "https://example.com",
) -> int:
    """Merge approved tools from pending_tools.json into tools.json without duplicates."""
    catalog = json.loads(tools_json_path.read_text(encoding="utf-8"))
    pending = json.loads(pending_json_path.read_text(encoding="utf-8"))

    existing_tools = list(catalog.get("tools", []))
    seen_ids = {t.get("id") for t in existing_tools}
    seen_urls = {normalize_url(t.get("url", "")) for t in existing_tools}

    merged_count = 0
    remaining_pending = []
    for item in pending.get("items", []):
        item_id = item.get("id")
        if approve_ids is not None and item_id not in approve_ids:
            remaining_pending.append(item)
            continue
        norm = normalize_url(item.get("url", ""))
        if item_id in seen_ids or norm in seen_urls:
            continue
        existing_tools.append(item)
        seen_ids.add(item_id)
        seen_urls.add(norm)
        merged_count += 1

    if merged_count > 0:
        catalog["tools"] = existing_tools
        catalog["updated_at"] = date.today().isoformat()
        tools_json_path.write_text(
            json.dumps(catalog, ensure_ascii=False, indent=2) + "\n",
            encoding="utf-8",
        )

    pending["items"] = remaining_pending
    pending_json_path.write_text(
        json.dumps(pending, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )

    sync_static_assets(tools_json_path, tools_data_js_path, sitemap_path, site_url=site_url)
    return merged_count


def main() -> None:
    parser = argparse.ArgumentParser(description="Duyệt và gộp tool từ pending_tools.json lên web chính.")
    parser.add_argument("--ids", nargs="*", help="Chỉ gộp các ID cụ thể (mặc định: gộp tất cả).")
    parser.add_argument("--sync-only", action="store_true", help="Chỉ đồng bộ lại tools-data.js và sitemap.xml.")
    parser.add_argument("--site-url", default="https://example.com", help="Domain thật của web để tạo sitemap.xml.")
    args = parser.parse_args()

    if args.sync_only:
        sync_static_assets(site_url=args.site_url)
        print("Đã đồng bộ lại data/tools-data.js và sitemap.xml.")
        return

    approve_set = set(args.ids) if args.ids else None
    count = merge_pending(approve_ids=approve_set, site_url=args.site_url)
    print(f"Đã gộp {count} công cụ mới vào data/tools.json và cập nhật web.")


if __name__ == "__main__":
    main()
