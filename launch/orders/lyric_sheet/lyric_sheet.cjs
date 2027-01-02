#!/usr/bin/env node
// Lyric sheet ("דף מילים"): one plain text file in, a one-page PDF and a phone picture out.
//   node lyric_sheet.cjs song.txt [output folder]
// Hebrew text gives the "שיר לרגע" look on A4. English text gives the Etsy look on US Letter.
// The language is found from the text itself. How to write song.txt: see README.md.
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

const stop = (msg) => { console.error('\nNOT MADE: ' + msg + '\n'); process.exit(1); };

// ---------- read and check ----------
const [file, outArg] = process.argv.slice(2);
if (!file) stop('usage: node lyric_sheet.cjs song.txt [output folder]');
if (!fs.existsSync(file)) stop('file not found: ' + file);
const raw = fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '').replace(/\r/g, '').replace(/[\u200B-\u200F\u202A-\u202E\u2066-\u2069]/g, '');
const heb = /[\u05D0-\u05EA]/.test(raw);

if (/[\u0591-\u05BD\u05BF\u05C1-\u05C7]/.test(raw)) stop('the text has niqqud. This is the Suno version. Use the customer version.');
const bracket = raw.match(/\[[^\]\n]*\]/);
if (bracket) stop(`the text has square brackets: ${bracket[0]}. This is the Suno version, or a bracket nobody filled in.`);
if (heb) {
  const latin = raw.match(/\b(Saba|Savta|Aba|Ima)\b/i);
  if (latin) stop(`the text has "${latin[0]}" in English letters. This is the Suno version. Use the customer version.`);
}

const PART = 'בית|פזמון|גשר|סיום|פתיחה|מעבר|קדם[ -]פזמון|פרה[ -]פזמון|verse|chorus|bridge|outro|intro|pre[ -]chorus|final chorus|last chorus|tag';
const NOTE = "אחרון|אחרונה|חוזר|מסיים|סופי|ראשון|שני|שלישי|רביעי|פעמיים|[אבגד]['׳]?|repeat|final|[x×]\\s?\\d|\\d\\s?[x×]|\\d+";
const HEAD = new RegExp(`^(${PART})(\\s*\\(\\s*(${NOTE})\\s*\\)|\\s+(${NOTE})){0,2}\\s*:?$`, 'i');
const LIKE_HEAD = new RegExp(`^(${PART})(?![א-תa-z]).{0,14}$`, 'i');
const isChorusHead = (h) => /^(פזמון|chorus|final chorus|last chorus)/i.test(h);

const lines = raw.split('\n').map((l) => l.replace(/\s+$/, '').replace(/^\s+/, ''));
while (lines.length && !lines[0]) lines.shift();
const title = lines.shift();
if (!title || HEAD.test(title)) stop('the first line must be the name of the song.');
let dedication = '';
if (lines[0] && !HEAD.test(lines[0]) && !lines[1]) dedication = lines.shift();
if (!dedication) stop(heb ? 'line 2 must say who the song is for, for example: לאבא, ליום הולדת 70 (then an empty line).' : 'line 2 must be the dedication, for example: for our 10th anniversary (then an empty line).');

let stanzas = [];
let cur = null;
const push = () => { if (cur && (cur.lines.length || cur.chorus)) stanzas.push(cur); cur = null; };
for (const l of lines) {
  if (HEAD.test(l)) { push(); cur = { chorus: isChorusHead(l), lines: [] }; }
  else if (!l) { if (cur && cur.lines.length) push(); }
  else {
    if (!cur) cur = { chorus: false, lines: [] };
    if (!cur.lines.length && LIKE_HEAD.test(l)) console.log(`CHECK: "${l}" is printed as a line of the song. If it is a heading, write only: ${l.split(/\s/)[0]}`);
    cur.lines.push(l);
  }
}
push();
if (!stanzas.length) stop('no lyrics after the title.');
let first = null; // An empty chorus heading repeats the first chorus above it, never one that comes later.
for (const s of stanzas) {
  if (s.chorus && !s.lines.length) { if (!first) stop('the word "chorus" appears before the chorus itself.'); s.lines = [...first.lines]; }
  if (s.chorus && !first) first = s;
  if (!s.chorus && first && s.lines.join('\n') === first.lines.join('\n')) s.chorus = true;
}
// A chorus that was already printed word for word is a repeat.
const seen = new Set();
for (const s of stanzas) { const k = s.lines.join('\n'); if (s.chorus && seen.has(k)) s.repeat = true; if (s.chorus) seen.add(k); }

// ---------- look ----------
const here = __dirname;
const url = (p) => pathToFileURL(path.resolve(here, p)).href;
// Rubik in two fixed weights (the site has one variable file, which a PDF can only hold as drawn shapes).
const fontCss = heb
  ? [400, 700].map((w) => `@font-face{font-family:F;font-weight:${w};src:url(${url(`fonts/rubik-hebrew-${w}-normal.woff2`)});unicode-range:U+0590-05FF,U+20AA,U+25CC,U+FB1D-FB4F}
     @font-face{font-family:F;font-weight:${w};src:url(${url(`fonts/rubik-latin-${w}-normal.woff2`)});unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02DC,U+2000-206F,U+20AC,U+2122,U+2212}`).join('\n')
  : ['normal', 'italic'].map((st) => `@font-face{font-family:F;font-weight:500;font-style:${st};src:url(${url(`fonts/cormorant-garamond-latin-500-${st}.woff2`)});unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02DC,U+2000-206F,U+20AC,U+2122,U+2212}
     @font-face{font-family:F;font-weight:500;font-style:${st};src:url(${url(`fonts/cormorant-garamond-latin-ext-500-${st}.woff2`)});unicode-range:U+0100-02BA,U+1E00-1E9F,U+1EF2-1EFF}`).join('\n');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
// A long dedication or line never breaks after the hyphen of ב-WhatsApp or ה-20.
const words = (s) => esc(s).replace(/[^\s-]{1,14}-[^\s-]{1,14}/g, '<span class="k">$&</span>');
const note = (cls) => `<svg class="${cls}" viewBox="376 304 256 300" aria-hidden="true"><path d="M460 340 628 308V491A52 44 0 1 1 604 454V364L484 388V555A52 44 0 1 1 460 518Z" fill="currentColor"/></svg>`;

// Five staff lines that swell in the middle, with a few notes on them.
function staff() {
  const W = 1000; const y = (x, i) => 74 + 20 * Math.sin((x / W) * Math.PI * 2 - 0.5) + (i - 2) * (6 + 6 * Math.sin((x / W) * Math.PI));
  let s = '';
  for (let i = 0; i < 5; i++) {
    let d = ''; for (let x = 0; x <= W; x += 20) d += `${x ? 'L' : 'M'}${x} ${y(x, i).toFixed(1)}`;
    s += `<path d="${d}" fill="none" stroke="#C9785B" stroke-width="1.7" stroke-opacity=".5" stroke-linecap="round"/>`;
  }
  const single = (x, i) => { const Y = y(x, i); return `<g fill="#B05A3A"><ellipse cx="${x}" cy="${Y}" rx="9.5" ry="7.4" transform="rotate(-18 ${x} ${Y})"/><rect x="${x + 6.6}" y="${Y - 46}" width="2.6" height="44" rx="1.3"/></g>`; };
  const pair = (x, i, x2, j) => { const a = y(x, i); const b = y(x2, j); return `<g fill="#B05A3A">${[[x, a], [x2, b]].map(([X, Y]) => `<ellipse cx="${X}" cy="${Y}" rx="9.5" ry="7.4" transform="rotate(-18 ${X} ${Y})"/>`).join('')}<rect x="${x + 6.6}" y="${a - 46}" width="2.6" height="45"/><rect x="${x2 + 6.6}" y="${b - 46}" width="2.6" height="45"/><path d="M${x + 6.6} ${a - 47}L${x2 + 9.2} ${b - 47}V${b - 39}L${x + 6.6} ${a - 39}Z"/></g>`; };
  s += single(150, 3) + pair(330, 1, 384, 2) + single(560, 4) + pair(700, 3, 754, 2) + single(880, 1);
  return `<svg class="staff" viewBox="0 0 1000 150" aria-hidden="true">${s}</svg>`;
}

function html(kind, list) {
  const phone = kind === 'phone';
  const page = phone ? { w: '1080px', h: '1920px' } : heb ? { w: '210mm', h: '297mm' } : { w: '8.5in', h: '11in' };
  const body = list.map((s) => `<div class="st${s.chorus ? ' ch' : ''}">${s.mark ? `<p class="mark">${heb ? 'פזמון' : 'Chorus'}</p>` : s.lines.map((l) => `<p>${words(l)}</p>`).join('')}</div>`).join('');
  const ai = heb ? 'המילים נכתבו בעזרת AI' : 'Lyrics written with the help of AI';
  const he = `
    .sheet{background:${phone ? '#F6F1EA' : '#fff'}}
    .card{position:absolute;inset:${phone ? '0' : '9mm'};background:#F6F1EA;border-radius:${phone ? '0' : '7mm'};padding:${phone ? '64px 84px 54px' : '10mm 15mm 8mm'}}
    .staff{width:100%;margin-bottom:${phone ? '22px' : '5mm'}}
    h1{font-weight:700;font-size:${title.length > 26 ? (phone ? '66px' : '27pt') : phone ? '84px' : '35pt'};line-height:1.12;letter-spacing:-.01em;color:#2B2622}
    .for{font-weight:400;font-size:${phone ? '40px' : '15pt'};color:#8F4A33;margin-top:${phone ? '16px' : '2.6mm'};line-height:1.35}
    .text{text-align:right;color:#2B2622;font-weight:400}
    .ch{color:#8F4A33}
    .foot{color:#6F655D;font-size:${phone ? '26px' : '8.5pt'}}
    .brand{color:#B05A3A;font-weight:700}`;
  const en = `
    .sheet{background:#fff}
    .card{position:absolute;inset:0;padding:${phone ? '130px 60px 60px' : '.95in .8in .6in'}}
    h1{font-weight:500;font-style:italic;font-size:${title.length > 26 ? (phone ? '86px' : '36pt') : phone ? '112px' : '46pt'};line-height:1.08;color:#2B2622}
    .for{font-weight:500;font-size:${phone ? '46px' : '19pt'};color:#8F4A33;margin-top:${phone ? '18px' : '.12in'};line-height:1.3}
    .text{text-align:center;color:#2B2622;font-weight:500}
    .ch{color:#8F4A33;font-style:italic}
    .foot{color:#6F655D;font-size:${phone ? '27px' : '10pt'}}
    .brand{color:#8F4A33}`;
  return `<!doctype html><html lang="${heb ? 'he' : 'en'}" dir="${heb ? 'rtl' : 'ltr'}"><meta charset="utf-8"><title>${esc(title)}</title><style>
    ${fontCss}
    @page{size:${page.w} ${page.h};margin:0}
    *{box-sizing:border-box;margin:0;padding:0}
    html,body{width:${page.w};font-family:F;-webkit-print-color-adjust:exact;print-color-adjust:exact;font-variant-numeric:lining-nums}
    .sheet{position:relative;width:${page.w};height:${page.h};overflow:hidden}
    .card{display:flex;flex-direction:column}
    .staff{display:block}
    header{text-align:center}
    h1,.for{text-wrap:balance}
    .k{white-space:nowrap}
    main{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;margin:${phone ? '38px 0 34px' : heb ? '8mm 0 6mm' : '.3in 0 .25in'}}
    .text{display:flex;font-size:12pt;line-height:${heb ? 1.5 : 1.42}}
    .col+.col{${heb ? 'padding-right' : 'padding-left'}:2.6em}
    .st{margin-bottom:1.15em}.col .st:last-child{margin-bottom:0}
    .st p{white-space:nowrap}
    .wrap .st p{white-space:normal;text-wrap:pretty${heb ? ';padding-right:1em;text-indent:-1em' : ''}}
    .mark{font-size:.8em;letter-spacing:${heb ? '0' : '.06em'};opacity:.85}
    .foot{display:flex;align-items:center;justify-content:center;gap:.6em}
    .foot svg{height:1.5em;width:auto;color:#B05A3A}.dot{opacity:.6}
    ${heb ? he : en}</style>
    <div class="sheet"><div class="card"><header>${heb ? staff() : ''}<h1>${words(title)}</h1><p class="for">${words(dedication)}</p></header>
    <main><div class="text"><div class="col">${body}</div></div></main>
    <footer class="foot">${heb ? note('n') : ''}<span class="brand">${heb ? 'שיר לרגע' : 'MomentKeepsakeCo'}</span><span class="dot">·</span><span>${ai}</span></footer></div></div>`;
}

// Runs in the page. Finds the largest text that fits, in one column or in two.
function layout({ max, min, oneMin, two, breakLines = true }) {
  const main = document.querySelector('main'); const text = document.querySelector('.text');
  const all = [...document.querySelectorAll('.st')]; const PT = 96 / 72;
  const build = (split) => { text.innerHTML = ''; for (const part of split) { const c = document.createElement('div'); c.className = 'col'; part.forEach((s) => c.append(s)); text.append(c); } };
  const fits = () => text.offsetWidth <= main.clientWidth + 0.5 && text.offsetHeight <= main.clientHeight + 0.5;
  const best = (split, lo, hi = max) => { build(split); for (let s = hi; s >= lo - 1e-6; s -= 0.1) { text.style.fontSize = s * PT + 'px'; if (fits()) return +s.toFixed(1); } return 0; };
  const splits = all.slice(1).map((_, i) => [all.slice(0, i + 1), all.slice(i + 1)]);
  let pick = null;
  for (const wrap of breakLines ? [false, true] : [false]) {
    text.classList.toggle('wrap', wrap);
    const one = best([all], min);
    if (one) pick = { split: [all], size: one, cols: 1, wrap };
    if (two && one < oneMin) for (const sp of splits) { const s = best(sp, Math.max(min, (pick?.size || 0) + 0.1), Math.min(max, 15.5)); if (s) pick = { split: sp, size: s, cols: 2, wrap }; }
    if (pick) break;
  }
  if (!pick) return null;
  text.classList.toggle('wrap', pick.wrap); build(pick.split); text.style.fontSize = pick.size * PT + 'px';
  return { size: pick.size, cols: pick.cols, wrap: pick.wrap };
}

(async () => {
  const { chromium } = require('playwright');
  const outDir = path.resolve(outArg || path.dirname(file)); fs.mkdirSync(outDir, { recursive: true });
  const safe = title.replace(/[\\/:*?"<>|]/g, '').trim();
  const base = heb ? safe : safe.normalize('NFKD').replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '_') || 'Song';
  const pdfOut = path.join(outDir, heb ? `${base} - דף מילים.pdf` : `${base}_Lyrics.pdf`);
  const pngOut = path.join(outDir, heb ? `${base} - דף מילים לטלפון.png` : `${base}_Lyrics_phone.png`);
  const short = stanzas.map((s) => (s.repeat ? { ...s, mark: true } : s)); // repeated chorus shown as one word
  const tmp = path.join(require('os').tmpdir(), `lyric_sheet_${process.pid}.html`);
  const b = await chromium.launch();
  try {
    const load = async (p, kind, list) => { fs.writeFileSync(tmp, html(kind, list)); await p.goto(pathToFileURL(tmp).href); await p.evaluate(() => document.fonts.ready); };

    // PDF: every chorus in full. Only if that gets too small, a repeated chorus becomes one word.
    const p = await b.newPage({ viewport: heb ? { width: 794, height: 1123 } : { width: 816, height: 1056 } });
    const opt = { max: heb ? 18 : 18.5, oneMin: heb ? 13 : 12.5, two: true };
    let fit = null; let used = stanzas;
    for (const min of heb ? [10.5, 9] : [11.5, 10]) {
      for (const list of [stanzas, short]) { if (fit) break; await load(p, 'pdf', list); fit = await p.evaluate(layout, { ...opt, min }); used = list; }
      if (fit) break;
    }
    if (!fit) stop('too many lyrics for one page, even in small type. Shorten the lyrics.');
    const pdf = await p.pdf({ path: pdfOut, preferCSSPageSize: true, printBackground: true });
    const pages = (pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
    console.log(`PDF:   ${pdfOut}\n       ${heb ? 'A4' : 'US Letter'}, pages: ${pages}, text ${fit.size} pt, columns: ${fit.cols}${fit.size < 10.5 ? ', SMALL TEXT' : ''}${used === short ? ', repeated chorus shortened to one word' : ''}${fit.wrap ? ', LONG LINES WERE BROKEN' : ''}`);

    // Phone picture: 1080 wide, one column, a repeated chorus is one word.
    const q = await b.newPage({ viewport: { width: 1080, height: 1920 } });
    await load(q, 'phone', short);
    let ph = null; let H = 1920;
    const small = heb ? 24 : 23;
    const tryAt = async (h, min, breakLines) => { H = h; await q.evaluate((x) => { document.querySelector('.sheet').style.height = x + 'px'; }, h); ph = await q.evaluate(layout, { max: heb ? 33 : 36, min, oneMin: 0, two: false, breakLines }); return ph; };
    // 1920 for short songs, 2340 (a full iPhone screen) for most, taller only when there is no choice.
    if (!(await tryAt(1920, 28, false)) && !(await tryAt(2340, small, false))) for (let h = 2340; h <= 4200 && !(await tryAt(h, small, true)); h += 80);
    if (!ph) stop('too many lyrics for a phone picture.');
    // Same text size, no empty space: take the shortest picture that still fits.
    if (H > 1920) { const { size, wrap } = ph; const top = H; for (let h = 1920; h <= top; h += 60) if (await tryAt(Math.min(h, top), size, wrap)) break; if (!ph) await tryAt(top, size, wrap); }
    await q.setViewportSize({ width: 1080, height: H });
    await q.locator('.sheet').screenshot({ path: pngOut });
    console.log(`Phone: ${pngOut}\n       1080x${H}, text ${Math.round(ph.size * 96 / 72)} px${ph.wrap ? ', LONG LINES WERE BROKEN' : ''}`);
    console.log('Now open both files and look at them.');
  } finally { await b.close(); fs.rmSync(tmp, { force: true }); }
})().catch((e) => { console.error(e); process.exit(1); });
