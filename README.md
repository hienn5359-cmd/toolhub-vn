# GamerHub VN — Kho Tool & Tài Nguyên Miễn Phí Cho Gamer Việt

Hệ thống web tĩnh **0đ hạ tầng** kết hợp **AI Agent (Gemini)** tự động thu thập công cụ gaming sạch, viết hướng dẫn 3 bước bằng tiếng Việt và tạo sẵn bài kéo traffic (Facebook Group, TikTok/Shorts, Discord) mỗi tuần.

## Cấu trúc thư mục

- `index.html`, `styles.css`, `app.js`: Giao diện web tĩnh chuẩn Gaming Dark Neon, hỗ trợ tìm kiếm, lọc danh mục/giá/nền tảng, lưu bookmark (`localStorage`), và modal hướng dẫn chi tiết (`?tool=<id>`).
- `data/tools.json`: Nguồn dữ liệu chính (có sẵn 15 công cụ thật).
- `data/tools-data.js`: Bản đồng bộ JS giúp bạn mở trực tiếp file `index.html` trên máy mà không bị lỗi CORS.
- `data/pending_tools.json`: Danh sách công cụ mới do Agent đề xuất, chờ bạn duyệt.
- `drafts/social_drafts.md`: Bài đăng Facebook + kịch bản TikTok 30–40s + tin Discord do Agent viết sẵn.
- `agent/`: Pipeline Python (`sources.py`, `curator.py`, `merge_tools.py`, `run_weekly.py`).
- `.github/workflows/weekly-agent.yml`: Tự động chạy mỗi sáng Chủ Nhật trên GitHub Actions (miễn phí).

## 1. Xem web ngay trên máy

- **Cách nhanh nhất:** Nhấp đúp mở file `index.html` bằng trình duyệt.
- **Hoặc chạy server nội bộ:**
  ```bash
  python serve.py
  ```
  Sau đó mở `http://127.0.0.1:8080`.

## 2. Chạy thử Agent (Chế độ Demo 0đ, chưa cần API key)

```bash
python -m agent.run_weekly --demo
```
Lệnh này sẽ tạo thử 2 công cụ mới vào `data/pending_tools.json` và xuất bản nháp bài kéo traffic tại `drafts/social_drafts.md`.

Để duyệt và đưa toàn bộ mục đang chờ lên web chính:
```bash
python -m agent.merge_tools
```
Hoặc duyệt riêng theo ID:
```bash
python -m agent.merge_tools --ids borderless-gaming
```

## 3. Chạy Agent thật với Gemini API (Miễn phí qua Google AI Studio)

1. Tạo API key miễn phí tại Google AI Studio và đặt biến môi trường:
   ```powershell
   $env:GEMINI_API_KEY="YOUR_API_KEY"
   ```
2. (Khuyến nghị) Cài SDK chính thức:
   ```bash
   pip install -r requirements.txt
   ```
   *(Nếu chưa cài SDK, Agent vẫn tự động gọi REST API chuẩn của Gemini Interactions.)*
3. Bỏ thêm link tool bạn thích vào `agent/inbox_urls.txt` (tùy chọn), rồi chạy:
   ```bash
   python -m agent.run_weekly
   ```

## 4. Quy trình vận hành 15–30 phút/tuần & Kiếm tiền

1. **Đưa lên mạng miễn phí:** Đẩy thư mục lên GitHub và kết nối **Cloudflare Pages** hoặc **GitHub Pages** (0đ/tháng), thêm secret `GEMINI_API_KEY` trong Settings của GitHub Repo để `.github/workflows/weekly-agent.yml` tự chạy mỗi sáng Chủ Nhật.
2. **Duyệt cuối tuần:** Xem Pull Request (hoặc mở `data/pending_tools.json`), bỏ mục không ưng, điền link tiếp thị liên kết vào trường `"affiliate_url"` nếu công cụ đó có chương trình Affiliate, rồi chạy `python -m agent.merge_tools` (hoặc Merge PR).
3. **Kéo traffic:** Copy bài trong `drafts/social_drafts.md` đăng vào Group Facebook / Discord hoặc làm clip ngắn TikTok theo kịch bản có sẵn.
