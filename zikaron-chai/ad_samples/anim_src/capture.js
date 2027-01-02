const path=require('path');const fs=require('fs');
const [,,name,dur,fps,onlyT]=process.argv;
(async()=>{const {chromium}=require('playwright');const b=await chromium.launch();
const p=await b.newPage({viewport:{width:540,height:960},deviceScaleFactor:2});
await p.goto('file://'+path.join(__dirname,name+'.html'));await p.waitForTimeout(1500);
const out=path.join(__dirname,'frames_'+name);fs.mkdirSync(out,{recursive:true});
if(onlyT){ // contact sheet times
  const ts=onlyT.split(',').map(Number);
  for(const t of ts){await p.evaluate(t=>render(t),t);await p.waitForTimeout(60);await p.screenshot({path:path.join(out,`t_${t.toFixed(2)}.jpg`),type:'jpeg',quality:70});}
} else {
  const n=Math.round(Number(dur)*Number(fps));
  for(let i=0;i<n;i++){const t=i/Number(fps);await p.evaluate(t=>render(t),t);
    if(i===0) await p.waitForTimeout(300);
    await p.screenshot({path:path.join(out,String(i).padStart(4,'0')+'.jpg'),type:'jpeg',quality:85});}
}
await b.close();console.log('ok');})();
