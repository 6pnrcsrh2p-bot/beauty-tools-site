#!/usr/bin/env python3
"""Local dev server with clean URL support — python3 server.py"""
import http.server
import socketserver
import os

PORT = 8000
ROOT = os.path.dirname(os.path.abspath(__file__))

# Clean URL → actual file mapping (same as _redirects for Netlify)
ROUTES = {
    '/': 'index.html',
    '/WuG': 'products.html',
    '/p148X7rN2': 'product-detail.html',
    '/DRaK': 'about.html',
    '/DR': 'contact.html',
    '/sitemap.xml': 'sitemap.xml',
    '/robots.txt': 'robots.txt',
}

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def do_GET(self):
        from urllib.parse import urlparse
        path = urlparse(self.path).path

        if path in ROUTES:
            self.path = '/' + ROUTES[path]
        elif not os.path.exists(ROOT + path) and '.' not in os.path.basename(path.rstrip('/')):
            # Fallback: try path.html
            fallback = path.rstrip('/') + '.html'
            if os.path.exists(ROOT + fallback):
                self.path = fallback

        return super().do_GET()

if __name__ == '__main__':
    with socketserver.TCPServer(('', PORT), Handler) as httpd:
        print(f'  Blanc Beauty Tools — Local Server')
        print(f'  http://localhost:{PORT}/            → index.html')
        print(f'  http://localhost:{PORT}/WuG         → products.html')
        print(f'  http://localhost:{PORT}/p148X7rN2   → product-detail.html')
        print(f'  http://localhost:{PORT}/DRaK        → about.html')
        print(f'  http://localhost:{PORT}/DR          → contact.html')
        print(f'  Press Ctrl+C to stop')
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print('\n  Shutting down.')
