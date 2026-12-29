// Niyaz invitation: chhota backend (koi extra package install nahi karna)
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const FILES = {
  '/': ['index.html', 'text/html; charset=utf-8'],
  '/style.css': ['style.css', 'text/css; charset=utf-8'],
  '/script.js': ['script.js', 'text/javascript; charset=utf-8'],
};

http.createServer((req, res) => {
  const found = FILES[req.url.split('?')[0]];
  if (!found) { res.writeHead(404); return res.end('Not found'); }
  res.writeHead(200, { 'Content-Type': found[1] });
  res.end(fs.readFileSync(path.join(__dirname, 'public', found[0])));
}).listen(PORT, () => console.log(`Chal gaya: http://localhost:${PORT}`));
