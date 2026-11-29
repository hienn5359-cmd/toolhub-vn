"""Weekly orchestrator for GamerHub VN: fetch feeds -> curate with Gemini -> output drafts."""

from __future__ import annotations

import argparse
import json

from .config import (
    DEFAULT_FEEDS,
    DEFAULT_MODEL,
    DRAFTS_MD_PATH,
    INBOX_URLS_PATH,
    PENDING_JSON_PATH,
    TOOLS_JSON_PATH,
)
from .curator import curate_candidates, save_curation_outputs
from .merge_tools import merge_pending, sync_static_assets
from .sources import collect_candidates


def main() -> None:
    parser = argparse.ArgumentParser(description="Chạy Agent cập nhật GamerHub VN hàng tuần.")
    parser.add_argument("--demo", action="store_true", help="Chạy thử offline không cần GEMINI_API_KEY.")
    parser.add_argument("--auto-merge", action="store_true", help="Tự động gộp luôn vào web chính sau khi duyệt.")
    parser.add_argument("--model", default=DEFAULT_MODEL, help=f"Tên model Gemini (mặc định: {DEFAULT_MODEL}).")
    parser.add_argument("--site-url", default="https://example.com", help="Domain thật để cập nhật sitemap.xml.")
    args = parser.parse_args()

    catalog = json.loads(TOOLS_JSON_PATH.read_text(encoding="utf-8"))
    existing_tools = list(catalog.get("tools", []))
    existing_urls = [t.get("url", "") for t in existing_tools]

    if PENDING_JSON_PATH.exists():
        pending_data = json.loads(PENDING_JSON_PATH.read_text(encoding="utf-8"))
        existing_urls.extend(t.get("url", "") for t in pending_data.get("items", []))

    if args.demo:
        candidates = []
        feed_errors = []
        print("[1/3] Chế độ --demo: bỏ qua tải RSS từ mạng.")
    else:
        print("[1/3] Đang thu thập ứng viên mới từ RSS/GitHub/Inbox...")
        candidates, feed_errors = collect_candidates(
            DEFAULT_FEEDS,
            existing_urls=existing_urls,
            inbox_path=INBOX_URLS_PATH,
        )
        print(f"      Thu được {len(candidates)} ứng viên chưa có trong kho.")
        for err in feed_errors:
            print(f"      (Cảnh báo nguồn) {err}")

    print("[2/3] Đang phân loại, lọc an toàn và viết bài nháp bằng Agent...")
    result = curate_candidates(
        candidates,
        existing_tools=existing_tools,
        demo=args.demo,
        model=args.model,
    )

    added = save_curation_outputs(result, PENDING_JSON_PATH, DRAFTS_MD_PATH)
    print(f"[3/3] Đã thêm {added} tool vào {PENDING_JSON_PATH.name} và tạo {DRAFTS_MD_PATH.name}.")

    if args.auto_merge:
        merged = merge_pending(site_url=args.site_url)
        print(f"      Auto-merge: đã đưa {merged} tool lên web chính.")
    else:
        sync_static_assets(site_url=args.site_url)


if __name__ == "__main__":
    main()
