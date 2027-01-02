const http=require('http'),fs=require('fs'),path=require('path');
const root=__dirname;const types={'.html':'text/html','.js':'text/javascript','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.ttf':'font/ttf'};
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'});r.end(d)})}).listen(8766);
const [,,name,cfg,onlyT]=process.argv;
(async()=>{const {chromium}=require('playwright');const b=await chromium.launch();
const p=await b.newPage({viewport:{width:540,height:960},deviceScaleFactor:2});
await p.goto('http://localhost:8766/reel.html?c='+encodeURIComponent(cfg));await p.waitForTimeout(2500);
const dur=await p.evaluate(()=>window.DUR);const out=path.join(root,'frames_'+name);fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
if(onlyT){for(const t of onlyT.split(',').map(Number)){await p.evaluate(t=>render(t),t);await p.waitForTimeout(80);await p.screenshot({path:path.join(out,`t_${t.toFixed(2).padStart(5,'0')}.jpg`),type:'jpeg',quality:70});}}
else{const n=Math.round(dur*30);for(let i=0;i<n;i++){await p.evaluate(t=>render(t),i/30);if(i===0)await p.waitForTimeout(300);await p.screenshot({path:path.join(out,String(i).padStart(4,'0')+'.jpg'),type:'jpeg',quality:85});}}
await b.close();srv.close();console.log('dur',dur);})();
