"""เปิดเว็บห้องฝึกที่ http://localhost:8767 เห็นได้เฉพาะเครื่องนี้"""
import os
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ROOT = os.path.dirname(os.path.abspath(__file__))


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kw):
        super().__init__(*args, directory=ROOT, **kw)

    def send_head(self):
        if "/." in self.path:  # ไม่เสิร์ฟ .git และไฟล์ซ่อน
            self.send_error(404)
            return None
        return super().send_head()

    def end_headers(self):
        # ให้เบราว์เซอร์ถามไฟล์ใหม่ทุกครั้ง แก้เว็บแล้วกดรีเฟรชธรรมดาก็เห็นทันที
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def log_message(self, *args):
        pass


if __name__ == "__main__":
    ThreadingHTTPServer(("127.0.0.1", 8767), Handler).serve_forever()
