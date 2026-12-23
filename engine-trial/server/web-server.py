"""Serves the web folder only. "/" sends the player to the client with this host's address filled in."""
import http.server, os, functools
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "web")
START = b"""<!DOCTYPE html><meta charset=utf-8><title>Drywake engine trial</title><script>
location.replace('/index.html?ClientNetwork.WebSocketHost='+encodeURIComponent(location.hostname)+'&Network.WebSocketPort=4011')</script>"""
class H(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, ".wasm": "application/wasm", ".js": "text/javascript"}
    def do_GET(self):
        if self.path != "/": return super().do_GET()
        self.send_response(200); self.send_header("Content-Type", "text/html; charset=utf-8"); self.send_header("Content-Length", str(len(START))); self.end_headers(); self.wfile.write(START)
    def list_directory(self, path): self.send_error(404)
    def log_message(self, *a): pass
http.server.ThreadingHTTPServer(("0.0.0.0", 8080), functools.partial(H, directory=ROOT)).serve_forever()
