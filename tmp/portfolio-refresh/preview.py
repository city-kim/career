from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=r'C:\repo\career\out', **kwargs)
    def do_GET(self):
        if self.path.startswith('/career'):
            self.path = self.path[len('/career'):] or '/'
        super().do_GET()
ThreadingHTTPServer(('127.0.0.1', 3100), Handler).serve_forever()
