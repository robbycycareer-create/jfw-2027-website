"""Server lokal yang meniru aturan vercel.json (cleanUrls + rewrites).
Jalankan:  python dev_server.py   lalu buka http://localhost:8080
Tidak dipakai Vercel; hanya untuk mencoba di laptop."""
import http.server, json, os, re, socketserver

ROOT = os.path.dirname(os.path.abspath(__file__))
CFG = json.load(open(os.path.join(ROOT, 'vercel.json'), encoding='utf-8'))


def to_regex(src):
    return re.compile('^' + re.sub(r':\w+', '[^/]+', src) + '$')


REWRITES = [(to_regex(r['source']), r['destination']) for r in CFG.get('rewrites', [])]
REDIRECTS = [(to_regex(r['source']), r['destination']) for r in CFG.get('redirects', [])]


class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=ROOT, **k)

    def do_GET(self):
        path, _, query = self.path.partition('?')
        for rx, dest in REDIRECTS:
            if rx.match(path):
                self.send_response(308)
                self.send_header('Location', dest)
                self.end_headers()
                return
        for rx, dest in REWRITES:
            if rx.match(path):
                path = dest
                break
        if True:
            if path != '/' and '.' not in os.path.basename(path) and os.path.exists(os.path.join(ROOT, path.lstrip('/') + '.html')):
                path = path + '.html'
        full = os.path.join(ROOT, path.lstrip('/'))
        if path != '/' and not os.path.exists(full):
            path = '/404.html'
        self.path = path + ('?' + query if query else '')
        return super().do_GET()


if __name__ == '__main__':
    port = int(os.environ.get('PORT', 8080))
    with socketserver.TCPServer(('127.0.0.1', port), H) as s:
        print(f'http://localhost:{port}')
        s.serve_forever()
