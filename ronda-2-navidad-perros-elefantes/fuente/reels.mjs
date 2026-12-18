// Ronda 2 · dos reels 9:16 (1080 × 1920), sin voz. Mismo motor de escenas de la ronda 1 (../../fuente/videos.mjs)
// más el giro 360 de cada figura (las tomas de la sesión 360, recortadas). Texto siempre dentro de y = 300 a 1536.
// Uso: node reels.mjs [r1,r2] [--frame=seg,seg]
import { spawn, spawnSync } from 'node:child_process';
import { writeFileSync, mkdirSync, statSync, readdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import { C, fondo, pp, wa, comma, spark, CSS, px } from '../../fuente/comun.mjs';
import { browser, QA_JS } from '../../fuente/render.mjs';
import { P, EQ, NOCHE, figura, figuraW, giro, tag, XCSS2, HERE2, ROOT2, money } from './r2.mjs';
const FPS = 30, HH = 1920, Y0 = 300;
const OUT = path.join(ROOT2, 'reels'); mkdirSync(OUT, { recursive: true });
const QAD = path.join(HERE2, '_qa'); mkdirSync(QAD, { recursive: true });
const MUS = n => path.resolve(HERE2, '../../fuente/musica', n);
const FR = path.resolve(HERE2, '../../fuente/_frames');

const e = (fx, t, html, o = {}, extra = '') => `<div class="e" data-fx="${fx}" data-t="${t}" ${extra} style="${px(o)}">${html}</div>`;
const y = v => v + Y0;
const T = (cls, html, t, o, fx = 'up') => e(fx, t, `<div class="${cls}" style="position:relative">${html}</div>`, { ...o, top: y(o.top) });
const full = { left: 0, top: 0, width: 1080, height: HH };
const F = (t, html, fx = 'pop') => e(fx, t, html, full, 'data-drift="1"');      // figura o giro, en coordenadas del lienzo
const bg = o => fondo({ ...o, H: HH, spot: [o.spot?.[0] ?? 540, y(o.spot?.[1] ?? 560), o.spot?.[2] ?? 1100] });
const clip = (name, n0 = 1) => `<div class="clip" data-clip="${name}" data-n0="${n0}" data-max="${readdirSync(path.join(FR, name)).length}"><img src="${pathToFileURL(path.join(FR, name, `f-${String(n0).padStart(3, '0')}.jpg`)).href}"></div>`;
const shade = `<div class="L" style="background:linear-gradient(180deg,rgba(25,14,8,.5) 0%,rgba(25,14,8,0) 30%,rgba(25,14,8,0) 45%,rgba(25,14,8,.88) 80%)"></div><div class="L fiber" style="mix-blend-mode:overlay;opacity:.3"></div>`;
const sc = (a, b, inner) => `<section class="sc" data-a="${a}" data-b="${b}">${inner}</section>`;
const stars = (pts, color) => pts.map(([x, yy, s]) => spark(x, y(yy), s, color, .9)).join('');
const tagE = (t, x, top, k, bg, fg) => e('pop', t, `<div class="url">${tag(P[k].n, P[k].p, P[k].m, bg, fg)}</div>`, { left: x, top: y(top) });
const mitades = `<div class="split" style="left:0;width:1080px;clip-path:polygon(0 0,600px 0,480px 100%,0 100%)">${fondo({ field: EQ.perro.field, tex: EQ.perro.tex, spot: [280, 1150, 900], H: HH })}</div>
  <div class="split" style="left:0;width:1080px;clip-path:polygon(600px 0,100% 0,100% 100%,480px 100%)">${fondo({ field: EQ.elefante.field, tex: EQ.elefante.tex, spot: [800, 1150, 900], H: HH })}</div>`;
const nF = k => readdirSync(path.join(HERE2, 'recortes')).filter(f => f.startsWith(k + '-360-') && f.endsWith('.webp')).length;

const R = {
  r1: { slug: 'ea_reel-01-navidad-hecho-a-mano', music: 'Lofi Jingle Bells.mp4', ms: 4, dur: 18, scenes: () => [
    sc(0, 3.2, clip('esperanza-pintando', 20) + shade +
      T('note', 'hecho a mano en Cajicá', .2, { left: 64, top: 780, 'font-size': 64, color: C.gold }) +
      T('h', 'Regalos de Navidad <i>que no se repiten.</i>', .35, { left: 64, top: 860, width: 950, 'font-size': 96, color: C.cream })),
    sc(3.2, 7.2, bg({ field: C.wine, tex: 'arbol', spot: [540, 620, 1000] }) + comma(800, y(-130), 420, 166, C.yellow, .9) + stars([[960, 300, 44], [90, 520, 28]], C.gold) +
      T('note', 'pintado a mano', .05, { left: 64, top: 0, 'font-size': 62, color: C.gold }) +
      T('h', 'Árbol de Navidad', .12, { left: 64, top: 70, width: 960, 'font-size': 104, color: C.cream }) +
      F(.2, giro('arbol', 560, y(1010), 760, nF('arbol'))) +
      e('pop', .6, pp('', money(P.arbol.p), C.cream, C.wine, true), { left: 64, top: y(1060) }) +
      T('tx', P.arbol.m, .8, { left: 470, top: 1086, 'font-size': 38, color: C.cream, opacity: .9 })),
    sc(7.2, 11.2, bg({ field: NOCHE, tex: 'mar', spot: [540, 620, 1000] }) + comma(-170, y(1060), 400, 14, C.teal, .85) + stars([[960, 260, 44], [880, 360, 20], [100, 560, 26], [990, 760, 18]], C.gold) +
      T('note', 'para las noches de diciembre', .05, { left: 64, top: 0, 'font-size': 60, color: C.gold }) +
      T('h', 'Media Luna Navideña', .12, { left: 64, top: 70, width: 960, 'font-size': 100, color: C.cream }) +
      F(.2, giro('luna', 540, y(1010), 640, [1, 2, 3, 4, 5, 6, 8, 11, 12, 13, 14, 15])) +
      e('pop', .6, pp('', money(P.luna.p), C.cream, NOCHE, true), { left: 64, top: y(1060) }) +
      T('tx', P.luna.m, .8, { left: 470, top: 1086, 'font-size': 38, color: C.cream, opacity: .9 })),
    sc(11.2, 14.2, bg({ tex: 'amarillo', light: true, spot: [540, 760, 1100] }) + comma(820, y(-120), 400, 168, C.pink, .85) +
      T('note', 'lo que recibes', .05, { left: 64, top: 0, 'font-size': 62, color: C.purple }) +
      T('h', 'Un regalo <i>que no se repite.</i>', .12, { left: 64, top: 70, width: 960, 'font-size': 96, color: C.ink }) +
      F(.25, figura('arbol-01', 330, y(930), 520, -3)) + F(.4, figura('luna-01', 770, y(930), 400, 3)) +
      T('chips', '<span>Obra original</span><span>Certificado firmado</span><span>Base para exhibir</span>', .7, { left: 64, top: 990, width: 960, color: C.ink })),
    sc(14.2, 18, bg({ field: C.ink, tex: 'arbol', texOp: .55, spot: [540, 200, 1100] }) + comma(780, y(1080), 400, 200, C.pink, .85) + stars([[980, 40, 40]], C.gold) +
      F(.05, figura('arbol-01', 360, y(400), 380, -3)) + F(.15, figura('luna-01', 720, y(400), 300, 3)) +
      T('h', 'Entrega<br>a domicilio <i>el 23 y 24.</i>', .35, { left: 64, top: 450, width: 960, 'font-size': 92, color: C.cream }) +
      T('tx', 'Cajicá, Chía y Bogotá · pintadas a mano por mí, cupos limitados', .55, { left: 64, top: 685, width: 950, color: C.gold }) +
      e('pop', .8, wa('Escríbeme por WhatsApp', C.tealD, C.cream), { left: 64, top: y(840) }) +
      e('pop', 1.1, pp('', money(P.arbol.p) + ' cada una', C.cream, C.ink, true), { left: 64, top: y(1000) })),
  ] },
  r2: { slug: 'ea_reel-02-perro-o-elefante', music: 'Merry Merry.mp4', ms: 40, dur: 19, scenes: () => [
    sc(0, 3, mitades +
      e('pop', .05, `<div style="${px({ position: 'absolute', left: 0, top: 0, width: 952, height: 330, background: C.cream, 'border-radius': 30, 'box-shadow': '0 30px 60px -30px rgba(30,15,8,.6)' })}"></div>`, { left: 64, top: y(0), width: 952, height: 330 }) +
      T('note', 'tú decides', .15, { left: 104, top: 26, 'font-size': 60, color: C.pink }) +
      T('h', '¿Perro <i>o elefante?</i>', .25, { left: 104, top: 96, width: 880, 'font-size': 112, color: C.ink }) +
      F(.4, figuraW('perro-01', 285, y(1000), 500, -2)) + F(.55, figuraW('multicolor-01', 800, y(1000), 470, 2))),
    sc(3, 6.4, bg({ field: EQ.perro.field, tex: EQ.perro.tex, spot: [540, 640, 1000] }) + comma(800, y(-130), 420, 166, C.teal, .85) + spark(960, y(1150), 44, C.yellow) +
      T('note', 'equipo perro', .05, { left: 64, top: 0, 'font-size': 62, color: C.gold }) +
      T('h', 'Perro Sentado', .12, { left: 64, top: 70, width: 960, 'font-size': 108, color: C.cream }) +
      F(.2, giro('perro', 540, y(930), 600, nF('perro'))) +
      tagE(.6, 64, 980, 'perro', C.cream, EQ.perro.field)),
    sc(6.4, 9.6, bg({ field: EQ.perro.field, tex: EQ.perro.tex, spot: [540, 640, 1000] }) + comma(-170, y(1080), 400, 14, C.pink, .85) +
      T('note', 'equipo perro', .05, { left: 64, top: 0, 'font-size': 62, color: C.gold }) +
      T('h', 'Galgo', .12, { left: 64, top: 70, width: 960, 'font-size': 120, color: C.cream }) +
      F(.2, giro('galgo', 540, y(930), 540, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 13, 14, 15])) +
      tagE(.6, 64, 980, 'galgo', C.cream, EQ.perro.field)),
    sc(9.6, 12.8, bg({ field: EQ.elefante.field, tex: EQ.elefante.tex, spot: [540, 640, 1000] }) + comma(800, y(-130), 420, 166, C.orange, .85) + spark(960, y(1150), 44, C.wine) +
      T('note', 'equipo elefante', .05, { left: 64, top: 0, 'font-size': 62, color: C.wine }) +
      T('h', 'Elefante', .12, { left: 64, top: 70, width: 960, 'font-size': 120, color: C.ink }) +
      F(.2, figura('elefante-02', 540, y(940), 600, -2)) +
      tagE(.6, 64, 980, 'elefante', C.ink, C.cream)),
    sc(12.8, 15.6, bg({ field: EQ.elefante.field, tex: EQ.elefante.tex, spot: [540, 640, 1000] }) + comma(-170, y(1080), 400, 14, C.teal, .85) +
      T('note', 'equipo elefante', .05, { left: 64, top: 0, 'font-size': 62, color: C.wine }) +
      T('h', 'Elefante Multicolor', .12, { left: 64, top: 70, width: 960, 'font-size': 100, color: C.ink }) +
      F(.2, giro('multicolor', 540, y(930), 470, nF('multicolor'))) +
      tagE(.6, 64, 980, 'multicolor', C.ink, C.cream)),
    sc(15.6, 19, bg({ field: C.ink, tex: 'mar', texOp: .55, spot: [540, 200, 1100] }) + comma(780, y(1080), 400, 200, C.purple, .9) + spark(990, y(380), 40, C.yellow) +
      F(.05, figuraW('perro-01', 175, y(330), 250, -3)) + F(.1, figuraW('galgo-01', 420, y(330), 230, 2)) + F(.15, figuraW('elefante-02', 655, y(330), 200, -2)) + F(.2, figuraW('multicolor-01', 890, y(330), 240, 3)) +
      T('h', 'Comenta: <i>¿perro o elefante?</i>', .35, { left: 64, top: 390, width: 960, 'font-size': 96, color: C.cream }) +
      T('tx', 'O escríbeme: lo pinto a mano para ti.', .55, { left: 64, top: 610, width: 950, color: C.gold }) +
      e('pop', .8, wa('Escríbeme por WhatsApp', C.tealD, C.cream), { left: 64, top: y(740) }) +
      T('tx', 'Pintadas a mano en Cajicá · certificado firmado', 1.0, { left: 64, top: 900, width: 950, 'font-size': 36, color: C.cream, opacity: .9 })),
  ] },
};

const XCSS = `
.clip{position:absolute;inset:0;overflow:hidden}
.clip img{width:100%;height:100%;object-fit:cover;display:block}
.e{position:absolute;will-change:transform,opacity}
.spin{position:absolute}
.spin img{position:absolute}
.sc .chips span{background:rgba(255,253,248,.55)}
`;
const JS = `
const ease=x=>x<=0?0:x>=1?1:1-Math.pow(1-x,3);
const eio=x=>x<=0?0:x>=1?1:.5-.5*Math.cos(Math.PI*x);
const XF=.42, SPIN=6;
window.seek=async function(t){
  const waits=[];
  for(const s of document.querySelectorAll('.sc')){
    const a=+s.dataset.a,b=+s.dataset.b; const on=t>=a&&t<b+XF;
    s.style.visibility=on?'visible':'hidden'; if(!on)continue;
    const lt=t-a, D=b-a;
    if(a>0&&lt<XF){const p=ease(lt/XF);s.style.clipPath='inset(0 '+((1-p)*100)+'% 0 0)';s.style.zIndex=2;
      let ed=s.querySelector(':scope>.edge');if(!ed){ed=document.createElement('div');ed.className='edge';ed.style.cssText='position:absolute;top:0;bottom:0;width:80px;background:linear-gradient(90deg,rgba(0,0,0,0),rgba(20,10,5,.35));pointer-events:none;z-index:99';s.appendChild(ed)}
      ed.style.left=(p*1080-80)+'px';ed.style.display='block'}
    else{s.style.clipPath='none';s.style.zIndex=1;const ed=s.querySelector(':scope>.edge');if(ed)ed.style.display='none'}
    for(const c of s.querySelectorAll('.clip')){const n=Math.max(1,Math.min(+c.dataset.max||999,Math.floor(lt*30)+(+c.dataset.n0)));const img=c.firstElementChild;const src=img.src.replace(/f-\\d{3}\\.jpg$/,'f-'+String(n).padStart(3,'0')+'.jpg');if(img.src!==src){img.src=src;waits.push(img.decode().catch(()=>{}))}
      img.style.transform='scale('+(1.0+.05*eio(Math.min(1,lt/(D+XF))))+')'}
    for(const g of s.querySelectorAll('.spin')){const n=+g.dataset.n;const i=Math.floor(Math.max(0,lt-.2)*SPIN)%n;for(const im of g.children)im.style.display=(+im.dataset.i===i)?'block':'none'}
    for(const e of s.querySelectorAll('.e')){
      const st=+e.dataset.t, d=+(e.dataset.d||.6), p=ease((lt-st)/d), fx=e.dataset.fx;
      let tr='',op=1;
      if(fx==='up'){tr+=' translateY('+(44*(1-p))+'px)';op=p}
      else if(fx==='fade'){op=p}
      else if(fx==='pop'){tr+=' translateY('+(80*(1-p))+'px) scale('+(1.05-.05*p)+')';op=Math.min(1,p*1.7)}
      if(e.dataset.drift){const q=Math.max(0,lt-st);tr+=' translateY('+(-12*eio(Math.min(1,q/(D+XF))))+'px) scale('+(1+.03*eio(Math.min(1,q/(D+XF))))+')'}
      e.style.transform=tr;e.style.opacity=op;
    }
  }
  await Promise.all(waits);
};`;

const args = process.argv.slice(2);
const ids = (args[0] && !args[0].startsWith('--')) ? args[0].split(',') : Object.keys(R);
const frameArg = (args.find(a => a.startsWith('--frame=')) || '').slice(8);
const br = await browser();
const QA = {};
for (const id of ids) {
  const v = R[id], scenes = v.scenes();
  const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><style>${CSS}${XCSS2}${XCSS}</style></head><body><div class="cv" style="height:${HH}px">${scenes.join('\n')}</div><script>${JS}</script></body></html>`;
  mkdirSync(path.join(HERE2, '_html'), { recursive: true });
  const hp = path.join(HERE2, '_html', `${v.slug}.html`); writeFileSync(hp, html);
  const page = await br.newPage();
  await page.setViewport({ width: 1080, height: HH, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(hp).href, { waitUntil: 'networkidle0' });
  await page.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map(i => i.decode().catch(() => { }))); });
  const safe = { x: 56, top: 269, bottom: 384 };
  const marks = scenes.map(s => +(+s.match(/data-b="([\d.]+)"/)[1] - .25).toFixed(2));
  QA[v.slug] = [];
  for (const t of marks) { await page.evaluate(x => window.seek(x), t); const q = await page.evaluate(QA_JS(safe)); QA[v.slug].push({ t, ...q }); console.log(v.slug, t, q.minFont, q.errores.join(' | ') || 'ok'); }
  if (frameArg) {
    for (const t of frameArg.split(',')) { await page.evaluate(x => window.seek(x), +t); await page.screenshot({ path: path.join(QAD, `${v.slug}_${t}.jpg`), type: 'jpeg', quality: 80 }); }
    await page.close(); continue;
  }
  const N = Math.round(v.dur * FPS), raw = path.join(HERE2, `_raw-${id}.mp4`);
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '12', '-pix_fmt', 'yuv420p', raw], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = 0; i < N; i++) { await page.evaluate(x => window.seek(x), i / FPS); const buf = await page.screenshot({ type: 'jpeg', quality: 93 }); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await page.close();
  spawnSync('ffmpeg', ['-v', 'error', '-y', '-ss', String(marks[1]), '-i', raw, '-frames:v', '1', '-vf', 'scale=540:-1', '-q:v', '4', path.join(OUT, `${v.slug}_9x16.jpg`)]);
  const af = `atrim=start=${v.ms}:duration=${v.dur},asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.3,afade=t=out:st=${v.dur - 1.8}:d=1.8,aresample=48000`;
  const enc = ['-c:v', 'libx264', '-profile:v', 'high', '-level', '4.1', '-preset', 'slow', '-crf', '19', '-maxrate', '8M', '-bufsize', '16M', '-pix_fmt', 'yuv420p', '-r', '30', '-c:a', 'aac', '-b:a', '160k', '-ar', '48000', '-ac', '2', '-movflags', '+faststart'];
  const o = path.join(OUT, `${v.slug}_9x16.mp4`);
  const r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', raw, '-i', MUS(v.music), '-filter_complex', `[0:v]format=yuv420p[v];[1:a]${af},volume=0.9[a]`, '-map', '[v]', '-map', '[a]', ...enc, '-t', String(v.dur), o], { stdio: 'inherit' });
  if (r.status) throw new Error('ffmpeg ' + id);
  console.log(path.basename(o), (statSync(o).size / 1048576).toFixed(2) + ' MB');
}
await br.close();
writeFileSync(path.join(QAD, `reels-${ids.join('-')}.json`), JSON.stringify(QA, null, 1));
