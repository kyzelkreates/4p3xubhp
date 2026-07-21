#!/usr/bin/env python3
"""Serve the release locally and verify every core route returns successfully."""

from __future__ import annotations

import functools
import http.server
import threading
import urllib.request
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
PATHS = (
    "/",
    "/index.html",
    "/styles.css",
    "/app.js",
    "/manifest.webmanifest",
    "/sw.js",
    "/assets/icons/icon.svg",
    "/assets/renders/family-hero.png",
    "/assets/renders/headphones-flexlock.png",
    "/assets/renders/learning-buds.png",
)


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, _format: str, *_args: object) -> None:
        pass


handler = functools.partial(QuietHandler, directory=ROOT)
server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
thread = threading.Thread(target=server.serve_forever, daemon=True)
thread.start()

try:
    base = f"http://127.0.0.1:{server.server_port}"
    for path in PATHS:
        with urllib.request.urlopen(base + path, timeout=5) as response:
            status = response.status
            if status != 200:
                raise RuntimeError(f"{path} returned HTTP {status}")
            response.read()
            print(f"{status} {path}")
finally:
    server.shutdown()
    server.server_close()
    thread.join(timeout=2)

print(f"HTTP QA PASS: {len(PATHS)} core routes and assets served successfully")
