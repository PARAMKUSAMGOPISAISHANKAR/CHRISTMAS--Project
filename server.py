import sys
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
import webbrowser

class FastHTTPRequestHandler(SimpleHTTPRequestHandler):
    # Disable slow reverse DNS lookups on Windows (which causes 2-5s lag per request)
    def address_string(self):
        return self.client_address[0]

    # Add caching and instant header responses
    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        super().end_headers()

def run(port=8080):
    server_address = ('127.0.0.1', port)
    httpd = ThreadingHTTPServer(server_address, FastHTTPRequestHandler)
    url = f"http://localhost:{port}"
    print(f"\n=======================================================")
    print(f"  🎄 CHRISTMAS 2026 — FAST LOCAL SERVER STARTED!")
    print(f"  URL: {url}")
    print(f"  Press Ctrl+C to stop the server")
    print(f"=======================================================\n")
    try:
        webbrowser.open(url)
    except Exception:
        pass
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
        httpd.server_close()

if __name__ == '__main__':
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
    run(port)
