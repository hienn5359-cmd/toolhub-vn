# ToolHub VN Workspace Rules

1. **Nguồn dữ liệu duy nhất:** Mọi công cụ hiển thị trên web được quản lý tại `data/tools.json` (thuộc 6 danh mục: `ai-assistant`, `office-study`, `design-media`, `dev-tech`, `pc-utilities`, `gaming-entertainment`). Sau khi chỉnh sửa `data/tools.json` hoặc gộp từ `data/pending_tools.json`, luôn chạy `python -m agent.merge_tools --sync-only --site-url "https://hienn5359-cmd.github.io/toolhub-vn"` để cập nhật `data/tools-data.js` và `sitemap.xml`.
2. **Chuẩn 3 Không:** Chỉ thêm công cụ miễn phí (`free`), mã nguồn mở (`open-source`) hoặc có bản miễn phí (`freemium`) với đường dẫn chính thức. Tuyệt đối không thêm phần mềm bẻ khóa, cheat hoặc link rút gọn.
3. **Ngôn ngữ & Giao diện:** Giữ nút mở chi tiết là "Hướng dẫn", luôn có `downloads` và `rating`, và chạy `python -m unittest discover -s tests -v` trước khi commit/push lên GitHub Pages. Trợ lý chatbox chạy ở `chatbot.js` không bao giờ nhúng API key bí mật ở phía trình duyệt.
