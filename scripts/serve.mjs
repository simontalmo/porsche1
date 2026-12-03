import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
const root = resolve('dist');
const types = { '.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.mp4':'video/mp4','.ttf':'font/ttf' };
const server = createServer(async (req,res) => {
  try {
    const path = decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    const file = resolve(root,'.' + (path.endsWith('/') ? path + 'index.html' : path));
    if (!file.startsWith(root+sep)) { res.writeHead(403);res.end();return; }
    const info = await stat(file);
    if (!info.isFile()) throw Error('Not a file');
    res.writeHead(200,{'Content-Type':types[extname(file)]||'application/octet-stream','Content-Length':info.size,'X-Content-Type-Options':'nosniff'});
    createReadStream(file).pipe(res);
  } catch { res.writeHead(404,{'Content-Type':'text/html; charset=utf-8'});createReadStream(resolve(root,'404.html')).pipe(res); }
});
server.listen(Number(process.env.PORT || 4173),'127.0.0.1',()=>console.log('Porsche Perspective · http://127.0.0.1:'+server.address().port));
