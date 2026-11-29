"""Local preview server for GamerHub VN."""

from __future__ import annotations

import http.server
import socketserver
from pathlib import Path

from agent.merge_tools import sync_static_assets

ROOT = Path(__file__).resolve().parent


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)


def main(port: int = 8080) -> None:
    sync_static_assets()
    with socketserver.ThreadingTCPServer(("127.0.0.1", port), QuietHandler) as httpd:
        print(f"GamerHub VN đang chạy tại: http://127.0.0.1:{port}")
        print("Nhấn Ctrl+C để dừng server.")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nĐã dừng server.")


if __name__ == "__main__":
    main()
