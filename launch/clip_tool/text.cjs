// Renders every Hebrew text of a clip to a transparent PNG (the browser handles right-to-left).
// Usage: node text.cjs clip.json outDir format
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const [cfgPath, out, format, hook] = process.argv.slice(2);
const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
const F = path.resolve(__dirname, '../site/public/fonts');
const wide = format === 'wide'; const W = wide ? 1920 : 1080;
const css = `@font-face{font-family:R;src:url(file://${F}/rubik-hebrew.woff2);font-weight:300 900;unicode-range:U+0590-05FF,U+20AA,U+FB1D-FB4F}
@font-face{font-family:R;src:url(file://${F}/rubik-latin.woff2);font-weight:300 900;unicode-range:U+0000-024F,U+2000-206F}
*{margin:0;box-sizing:border-box}html,body{background:transparent;width:${W}px}
div{font-family:R;direction:rtl;text-align:center;color:#FFF9F1;text-shadow:0 2px 14px rgba(20,12,8,.55);text-wrap:balance;margin:0 auto;padding:24px 30px;width:fit-content;max-width:${wide ? 1720 : 1000}px}
.line{font-weight:500;font-size:${wide ? 62 : 64}px;line-height:1.25}
.title{font-weight:700;font-size:${wide ? 104 : 108}px;line-height:1.08;max-width:${wide ? 780 : 1000}px}
.sub{font-weight:400;font-size:${wide ? 46 : 48}px;color:#F0D9C8;max-width:${wide ? 780 : 1000}px}
.end{font-weight:700;font-size:${wide ? 84 : 84}px;line-height:1.15}
.hook{font-weight:700;font-size:72px;line-height:1.15}
.note{font-weight:400;font-size:${wide ? 25 : 29}px;color:#F3E7DC;opacity:.92}`;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\n/g, '<br>');
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const items = cfg.lines.map((l, i) => [`line_${i}`, 'line', l[2].replace(/[.,]$/, '').replace(/\s*\|\s*/g, wide ? ' ' : '\n')]);
  if (cfg.intro) items.push(['title', 'title', cfg.intro.title], ['sub', 'sub', cfg.intro.subtitle]);
  if (cfg.outro) items.push(['end', 'end', cfg.outro.text]);
  if (cfg.note) items.push(['note', 'note', cfg.note]);
  if (hook) items.push(['hook', 'hook', hook.replace(/\s*\|\s*/g, '\n')]);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: 700 } });
  const html = path.join(out, '_t.html');
  fs.writeFileSync(html, `<!doctype html><meta charset=utf-8><style>${css}</style>${items.map(([id, c, t]) => `<div id="${id}" class="${c}">${esc(t)}</div>`).join('')}`);
  await p.goto('file://' + html); await p.evaluate(() => document.fonts.ready);
  for (const [id] of items) await p.locator('#' + id).screenshot({ path: path.join(out, id + '.png'), omitBackground: true });
  await b.close(); console.log('text images:', items.length);
})();
