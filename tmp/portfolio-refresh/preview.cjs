const http = require('http');
const fs = require('fs');
const path = require('path');
const root = path.resolve('out');
const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.png':'image/png','.apng':'image/png','.svg':'image/svg+xml','.woff2':'font/woff2'};
http.createServer((req,res) => {
  const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname).replace(/^\/career(?=\/|$)/, '') || '/';
  let file = path.resolve(root, '.' + pathname);
  if (!file.startsWith(root + path.sep) && file !== root) { res.writeHead(403).end(); return; }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file,'index.html');
  fs.readFile(file, (error,data)=>{ if(error){res.writeHead(404).end();return;}res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream'});res.end(data); });
}).listen(3188,'127.0.0.1',()=>console.log('Preview listening http://127.0.0.1:3188/career/'));
