#!/usr/bin/env python3
"""Zero-cache static file server for PathFinder — serves from its own directory."""
import http.server, os, functools

SERVE_DIR = os.path.dirname(os.path.abspath(__file__))

class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=SERVE_DIR, **kwargs)
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()
    def log_message(self, fmt, *args):
        pass  # silent

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 4200))
    http.server.test(HandlerClass=NoCacheHandler, port=port, bind="")
