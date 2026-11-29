# ToolHub VN — Kho Công Cụ Miễn Phí Cho Mọi Người

Hệ thống web tĩnh **0đ hạ tầng** tích hợp **Trợ lý AI tìm tool (`chatbot.js`)**, **Bảng so sánh công cụ**, **Bộ lọc theo Đối tượng & Vấn đề cụ thể**, và **AI Agent** tổng hợp **142+ công cụ sạch** cho **Trường học, Văn phòng, Thiết kế, Lập trình, Máy tính & Gaming**.

- **Web đang chạy tại:** https://hienn5359-cmd.github.io/toolhub-vn/
- **Nhật ký phát triển chi tiết:** Xem [PROJECT_LOG.md](PROJECT_LOG.md)

## Cấu trúc thư mục

- `index.html`, `styles.css`, `app.js`, `chatbot.js`: Giao diện web tĩnh kèm Trợ lý AI, Bộ lọc đóng/mở, So sánh công cụ, Đưa vấn đề & Đề xuất tool.
- `data/tools.json`: Nguồn dữ liệu chính (142 công cụ thật + phân nhóm vấn đề theo đối tượng).
- `data/tools-data.js`: Bản đồng bộ JS giúp bạn mở trực tiếp file `index.html` trên máy mà không bị lỗi CORS.
- `data/pending_tools.json`: Danh sách công cụ mới do Agent đề xuất, chờ bạn duyệt.
- `drafts/social_drafts.md`: Bài đăng Facebook + kịch bản TikTok 30–40s + tin Discord viết sẵn.
- `agent/`: Pipeline Python (`sources.py`, `curator.py`, `merge_tools.py`, `run_weekly.py`).
- `.agents/`: Rule & Skill cục bộ để cập nhật 0đ trực tiếp trong Antigravity.
- `PROJECT_LOG.md`: Nhật ký toàn bộ tiến độ, quyết định và roadmap của dự án.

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
