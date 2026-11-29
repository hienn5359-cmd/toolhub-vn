---
name: update-gamerhub
description: Cập nhật công cụ mới và viết bài kéo traffic hàng tuần cho GamerHub VN theo Cách 1 (0đ API, sử dụng trực tiếp Antigravity).
---

# Quy trình cập nhật GamerHub VN hàng tuần (0đ)

1. Chạy `python -c "from agent.sources import collect_candidates; from agent.config import DEFAULT_FEEDS, INBOX_URLS_PATH, TOOLS_JSON_PATH; import json; tools = json.loads(TOOLS_JSON_PATH.read_text('utf-8'))['tools']; c, e = collect_candidates(DEFAULT_FEEDS, [t['url'] for t in tools], INBOX_URLS_PATH); print(len(c), c)"` để lấy ứng viên mới từ RSS/GitHub và `agent/inbox_urls.txt`.
2. Lọc bỏ công cụ trả phí 100%, crack, cheat; chuẩn hóa thành JSON theo schema của `data/tools.json` (gồm `id`, `name`, `category`, `pricing`, `pricing_label`, `platforms`, `tagline`, `games_or_use`, `url`, `affiliate_url`, `rating`, `downloads`, `guide_steps`, `pros`, `cons`).
3. Ghi vào `data/pending_tools.json` và cập nhật `drafts/social_drafts.md` (1 bài Facebook Group + 2 kịch bản TikTok/Shorts + 1 tin Discord, thay sẵn link `https://hienn5359-cmd.github.io/toolhub-vn/`).
4. Khi người dùng duyệt xong, chạy `python -m agent.merge_tools --site-url "https://hienn5359-cmd.github.io/toolhub-vn"` và kiểm thử bằng `python -m unittest discover -s tests -v`.
