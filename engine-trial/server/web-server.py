"""Serves the web folder and passes game connections (WebSocket) through to the game server, so one port is enough."""
import http.server, os, functools, socket, threading
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "web")
START = b"""<!DOCTYPE html><meta charset=utf-8><title>Drywake engine trial</title><script>
const s=location.protocol==='https:',p=location.port||(s?443:80);
location.replace('/index.html?ClientNetwork.WebSocketHost='+encodeURIComponent(location.hostname)+'&Network.WebSocketPort='+p+'&Network.SecuredWebSockets='+(s?'True':'False'))</script>"""
def pump(a, b):
    try:
        while True:
            d = a.recv(65536)
            if not d: break
            b.sendall(d)
    except OSError: pass
    for s in (a, b):
        try: s.shutdown(socket.SHUT_RDWR)
        except OSError: pass
class H(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, ".wasm": "application/wasm", ".js": "text/javascript"}
    rbufsize = 0  # unbuffered, so no game bytes are swallowed before the hand-over
    def do_GET(self):
        if self.headers.get("Upgrade", "").lower() == "websocket": return self.game()
        if self.path.split("?")[0] != "/": return super().do_GET()
        self.send_response(200); self.send_header("Content-Type", "text/html; charset=utf-8"); self.send_header("Content-Length", str(len(START))); self.end_headers(); self.wfile.write(START)
    def game(self):
        self.close_connection = True
        try: up = socket.create_connection(("127.0.0.1", 4011), 5)
        except OSError: return self.send_error(502)
        up.settimeout(None)
        for s in (up, self.connection): s.setsockopt(socket.IPPROTO_TCP, socket.TCP_NODELAY, 1)
        up.sendall(("GET / HTTP/1.1\r\n" + "".join(f"{k}: {v}\r\n" for k, v in self.headers.items()) + "\r\n").encode("latin-1"))
        t = threading.Thread(target=pump, args=(up, self.connection), daemon=True); t.start(); pump(self.connection, up); t.join(); up.close()
    def list_directory(self, path): self.send_error(404)
    def log_message(self, *a): pass
if __name__ == "__main__":
    http.server.ThreadingHTTPServer(("0.0.0.0", 8080), functools.partial(H, directory=ROOT)).serve_forever()
