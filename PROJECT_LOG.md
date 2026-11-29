# Nhật Ký Dự Án — ToolHub VN

* **Thư mục dự án:** `C:\Users\Nguyen Tran The Hien\.gemini\antigravity\scratch\gamer-hub-vn`
* **Workspace IDE:** `gamer-hub-vn.code-workspace`
* **Link web chính thức (GitHub Pages):** https://hienn5359-cmd.github.io/toolhub-vn/
* **Repository GitHub:** https://github.com/hienn5359-cmd/toolhub-vn
* **Tài khoản GitHub:** `hienn5359-cmd`

---

## 1. Mục tiêu & Mô hình kiếm tiền đã chốt
* **Mô hình:** Web tĩnh tổng hợp công cụ miễn phí / mã nguồn mở / có bản Free (**0đ hạ tầng** trên GitHub Pages), phục vụ **mọi đối tượng tại Việt Nam** (*Học sinh, Sinh viên, Giáo viên, Nhân viên văn phòng, Designer, Sáng tạo nội dung, Lập trình viên & Game thủ*).
* **Nguyên tắc "Chuẩn 3 Không":**
  1. Không crack / keygen / cheat / malware — chỉ trỏ link chính chủ hoặc GitHub.
  2. Không link rút gọn quảng cáo vòng vèo.
  3. Có hướng dẫn tiếng Việt ngắn gọn, thực tế.
* **Cách kiếm tiền:** Người dùng dùng miễn phí 100%; doanh thu đến từ Affiliate (gắn link giới thiệu vào trường `affiliate_url` trong `data/tools.json`) và quảng cáo/tài trợ khi có traffic ổn định.
* **Cách vận hành AI Agent (Cách 1 — 0đ API):** Thay vì trả phí Gemini API ngoài qua GitHub Actions, chủ dự án chạy cập nhật trực tiếp qua **Antigravity (gói Google AI Pro sẵn có)** dựa trên rule `.agents/rules/gamerhub.md` và skill `.agents/skills/update-gamerhub/SKILL.md`.

---

## 2. Kiến trúc & Tính năng đã triển khai

### A. Giao diện Web tĩnh (`index.html`, `styles.css`, `app.js`, `chatbot.js`)
* **Kho dữ liệu (`data/tools.json` + `data/tools-data.js`):**
  * **142 công cụ thật** đã kiểm tra link chính thức, chia thành **6 mục lục (categories):**
    1. `ai-assistant`: AI & Trợ lý Công việc
    2. `office-study`: Văn phòng, Học tập & PDF *(bao gồm cả công cụ cho Học sinh & Giáo viên như GeoGebra, Wolfram|Alpha, PhET, Quizizz, Kahoot!, Google Classroom, FET Timetabling)*
    3. `design-media`: Thiết kế, Ảnh, Video & Âm thanh
    4. `dev-tech`: Lập trình, Web & Tự động hóa
    5. `pc-utilities`: Tối ưu Máy tính & Bảo mật
    6. `gaming-entertainment`: Game, Mod & Giải trí
  * Hỗ trợ mở trực tiếp `index.html` trên máy (`file://`) nhờ `data/tools-data.js`, đồng thời tự tải `data/tools.json` khi chạy qua HTTP/GitHub Pages.
* **Tìm kiếm & Bộ lọc gọn (`#directory`):**
  * Thanh tìm kiếm tức thì (phím tắt `/`), gợi ý nhanh, phân trang 24 công cụ/lượt (*Xem thêm* / *Hiện tất cả*).
  * Nút **`Bộ lọc`** đóng/mở gọn (`#filtersDrawer`) chứa: **Đối tượng / Lĩnh vực** (`domainSelect`), **Vấn đề cụ thể** (`problemSelect`), **Mức giá**, **Nền tảng**, badge đếm số bộ lọc đang bật và thanh tóm tắt vấn đề (`#problemBanner`).
* **Tính năng So sánh công cụ:**
  * Nút **`+ So sánh`** trên từng thẻ (tối đa 4 công cụ) $\rightarrow$ thanh nổi `#compareTray` $\rightarrow$ mở modal bảng đối chiếu ngang hàng (`#compareModal`).
  * Mục **So Sánh Nhanh (`#compare`)** tự ẩn ở chế độ mặc định (`Tất cả`) và tự động hiện các bảng so sánh thuộc đúng mục lục đang chọn.
* **Trợ lý Chatbox AI (`chatbot.js`):**
  * Chạy 0đ trực tiếp trên trình duyệt (không lộ API key ở frontend), hiểu tiếng Việt có dấu & không dấu, từ đồng nghĩa theo nhu cầu (bao gồm cả câu hỏi so sánh, giáo viên, học sinh, văn phòng...), gợi ý thẻ tool có nút **Hướng dẫn** / **Mở ngay** / **Mở bảng so sánh**.
* **Đưa vấn đề & Đề xuất tool (`#problemReqModal`, `#suggestModal`):**
  * Nút **`Đưa vấn đề`** ("Bạn đưa vấn đề — Tôi tìm tool cho bạn") quét ngay kho 142+ tool và tạo link gửi yêu cầu trực tiếp lên **GitHub Issues** (`hienn5359-cmd/toolhub-vn/issues`).
  * Nút **`Đề xuất tool`** cho phép cộng đồng gửi công cụ mới.
* **SEO & Lưu trữ:** `robots.txt`, `sitemap.xml` (tự sinh từ `agent/merge_tools.py`), và lưu công cụ yêu thích bằng `localStorage`.

### B. Pipeline Agent & Kiểm thử (`agent/`, `tests/`)
* `agent/sources.py`: Thu thập RSS/Atom (`DEFAULT_FEEDS`) + danh sách thủ công (`agent/inbox_urls.txt`), lọc bỏ từ khóa nguy hiểm (`crack`, `keygen`, `aimbot`...), chống trùng lặp.
* `agent/curator.py`: Chuẩn hóa cấu trúc dữ liệu, hỗ trợ `downloads`, tạo bản nháp chờ duyệt `data/pending_tools.json` và bài kéo traffic `drafts/social_drafts.md` (hỗ trợ `--demo` offline hoặc Gemini Interactions API `gemini-4-hydrogen`).
* `agent/merge_tools.py`: Gộp công cụ đã duyệt từ `pending_tools.json` vào `tools.json`, đồng bộ `tools-data.js` và `sitemap.xml`.
* `tests/test_pipeline.py`: 4 bài test `unittest` (schema & an toàn 142 tool, parse RSS/Atom, deduplicate/inbox, luồng demo + merge end-to-end).

---

## 3. Lịch sử Git đã triển khai (`main`)
* `82a47e2` — Initial GamerHub VN (17 tool ban đầu, giao diện web tĩnh, agent pipeline & tests).
* `0ead531` — Upgrade to ToolHub VN (mở rộng sang 6 nhóm cho mọi người với 135 công cụ + Trợ lý Chatbox AI + `.agents/` workspace).
* `b25040f` — Add tool comparison presets, custom compare modal, and chatbox comparison.
* `72c7051` — Add problem-first domain explorer and 7 school/teacher tools (nâng tổng kho lên **142 công cụ**).
* `8cda57e` — Move domain and problem selector into unified filter panel.
* `26c085c` — Show specific problems and comparison table only when a category is selected.
* `1289b5c` — Add collapsible Filter drawer with Audience, Problem, Price, and Platform.
* `e50d610` — Fix filter drawer cache busting (`?v=20261130-2`) and add Problem-Solver request modal (`Đưa vấn đề`).

---

## 4. Việc cần làm tiếp theo (Roadmap)
1. **Kéo traffic ban đầu:** Dùng bài mẫu trong `drafts/social_drafts.md` (link `https://hienn5359-cmd.github.io/toolhub-vn/`) đăng chia sẻ vào các group Facebook/Discord phù hợp.
2. **Bước 2 (chưa làm):** Xây module **tự động xuất video ngắn TikTok / YouTube Shorts `.mp4` (9:16)** từ kịch bản trong `drafts/social_drafts.md` (cần cài thêm FFmpeg + giọng đọc AI tiếng Việt + tạo slide/quay giao diện tự động).
3. **Kiếm tiền (Affiliate):** Khi có lượng truy cập, đăng ký chương trình Affiliate cho các công cụ phù hợp (hoặc bổ sung lại Tab Deal thiết bị phần cứng sau) và điền link vào `affiliate_url` trong `data/tools.json`.
