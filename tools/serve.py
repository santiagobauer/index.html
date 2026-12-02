#!/usr/bin/env python3
"""Local static server for Portfolio V6."""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import os
ROOT = Path(__file__).resolve().parents[1]
os.chdir(ROOT)
print(f"Portfolio V6: http://127.0.0.1:8000  ({ROOT})")
ThreadingHTTPServer(("127.0.0.1", 8000), SimpleHTTPRequestHandler).serve_forever()
