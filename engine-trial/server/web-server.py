"""Serves the web folder and passes game connections (WebSocket) through to the game server, so one port is enough."""
import http.server, os, functools, socket, threading
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "web")
START = open(os.path.join(ROOT, "start.html"), "rb").read()
TOTAL, PER_IP, IDLE = 220, 60, 90   # connections in all, from one address, seconds of silence
slots, per_ip, lock = threading.BoundedSemaphore(TOTAL), {}, threading.Lock()

def close(*socks):
    for s in socks:
        try: s.shutdown(socket.SHUT_RDWR)
        except OSError: pass

def pump(a, b):
    try:
        while True:
            d = a.recv(65536)      # raises after IDLE seconds: the game itself pings more often
            if not d: break
            b.sendall(d)
    except OSError: pass
    finally: close(a, b)

class H(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, ".wasm": "application/wasm", ".js": "text/javascript"}
    rbufsize = 0  # unbuffered, so no game bytes are swallowed before the hand-over
    timeout = 20  # a client that sends or reads nothing is dropped
    def do_GET(self):
        if self.headers.get("Upgrade", "").lower() == "websocket": return self.game()
        path = self.path.split("?")[0]
        if path == "/ready": return self.ready()
        if path != "/": return super().do_GET()
        self.reply(200, START, "text/html; charset=utf-8")
    def reply(self, code, data, kind="text/plain"):
        self.send_response(code); self.send_header("Content-Type", kind); self.send_header("Content-Length", str(len(data))); self.end_headers(); self.wfile.write(data)
    def ready(self):
        # tells a waiting page that both the page server and the game answer
        try: socket.create_connection(("127.0.0.1", 4011), 2).close()
        except OSError: return self.reply(503, b"no game")
        self.reply(200, b"ok")
    def game(self):
        self.close_connection = True
        try: up = socket.create_connection(("127.0.0.1", 4011), 5)
        except OSError: return self.send_error(502)
        with up:
            for s in (up, self.connection):
                s.settimeout(IDLE); s.setsockopt(socket.IPPROTO_TCP, socket.TCP_NODELAY, 1)
            try: up.sendall(("GET / HTTP/1.1\r\n" + "".join(f"{k}: {v}\r\n" for k, v in self.headers.items()) + "\r\n").encode("latin-1"))
            except (OSError, UnicodeError): return
            t = threading.Thread(target=pump, args=(up, self.connection), daemon=True); t.start()
            pump(self.connection, up); t.join()
    def end_headers(self):
        if self.path.split('?')[0] != '/': self.send_header('Cache-Control', 'no-cache')
        super().end_headers()
    def list_directory(self, path): self.send_error(404)
    def log_message(self, *a): pass

class Server(http.server.ThreadingHTTPServer):
    request_queue_size = 64
    def process_request(self, request, address):
        ip = address[0]
        with lock:
            ok = per_ip.get(ip, 0) < PER_IP and slots.acquire(blocking=False)
            if ok: per_ip[ip] = per_ip.get(ip, 0) + 1
        if not ok: return self.shutdown_request(request)
        try: super().process_request(request, address)
        except BaseException: self.free(ip); raise
    def process_request_thread(self, request, address):
        try: super().process_request_thread(request, address)
        finally: self.free(address[0])
    def free(self, ip):
        with lock:
            slots.release(); per_ip[ip] -= 1
            if per_ip[ip] < 1: del per_ip[ip]
    def handle_error(self, request, address): pass

if __name__ == "__main__":
    Server(("0.0.0.0", 8080), functools.partial(H, directory=ROOT)).serve_forever()
