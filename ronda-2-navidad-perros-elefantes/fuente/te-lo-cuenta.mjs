// Ronda 2 · «Esperanza te lo cuenta»: video-anuncio ligado a la estrategia de la semana (Navidad + prueba perro o elefante).
// Ella «habla» en texto: primera persona, subtítulos grandes al ritmo. SIN voz clonada. Música suave.
// Cuando Esperanza grabe su voz (sección «Para grabar» de la galería), se cambian los tiempos de SUBS por los de su toma
// y se agrega el audio en lugar de la música sola. Uso: node te-lo-cuenta.mjs [45,916]
import { spawn, spawnSync } from 'node:child_process';
import { writeFileSync, mkdirSync, statSync, readdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import { C, fondo, pp, wa, comma, spark, brand, CSS, px } from '../../fuente/comun.mjs';
import { browser, QA_JS } from '../../fuente/render.mjs';
import { P, NOCHE, figura, giro, XCSS2, HERE2, ROOT2, money } from './r2.mjs';

const FPS = 30;
const FMT = {
  '45': { H: 1350, Y0: 64, safe: { x: 56, top: 50, bottom: 50 }, suf: '4x5' },
  '916': { H: 1920, Y0: 300, safe: { x: 56, top: 269, bottom: 384 }, suf: '9x16' },
};
const OUT = path.join(ROOT2, 'video-anuncios'); mkdirSync(OUT, { recursive: true });
const QAD = path.join(HERE2, '_qa'); mkdirSync(QAD, { recursive: true });
const MUS = path.resolve(HERE2, '../../fuente/musica/Lofi Jingle Bells.mp4');
const FR = path.resolve(HERE2, '../../fuente/_frames');
const nF = k => readdirSync(path.join(HERE2, 'recortes')).filter(f => f.startsWith(k + '-360-') && f.endsWith('.webp')).length;
const LUNA = [1, 2, 3, 4, 5, 6, 8, 11, 12, 13, 14, 15];

// Guion de David (17 dic, comité). Tiempos de cada subtítulo [inicio, fin, texto]: se reemplazan por los de su voz real.
const SUBS = [
  [0.0, 1.9, 'Soy <b>Esperanza Arcila.</b>'],
  [1.9, 4.4, 'Cada pieza la pinto yo, <b>a mano,</b>'],
  [4.4, 6.2, '<b>pincelada por pincelada.</b>'],
  [6.2, 9.2, 'Esta Navidad te pinto <b>el Árbol o la Media Luna</b>'],
  [9.2, 11.4, 'por <b>$127.500</b>'],
  [11.4, 13.8, 'y te los entrego <b>el 23 y 24.</b>'],
  [13.8, 16.6, 'Son pocos cupos, porque <b>cada una la pinto para ti.</b>'],
  [16.6, 18.4, '¿Y tú?'],
  [18.4, 22.6, '¿Eres de <b>perro</b> o de <b>elefante?</b>'],
];
const FIN = 22.6, DUR = 28.0;
function kit(f) {
  const HH = f.H, Y0 = f.Y0, y = v => v + Y0;
  const e = (fx, t, html, o = {}, extra = '') => `<div class="e" data-fx="${fx}" data-t="${t}" ${extra} style="${px(o)}">${html}</div>`;
  const Tx = (cls, html, t, o, fx = 'up') => e(fx, t, `<div class="${cls}" style="position:relative">${html}</div>`, { ...o, top: y(o.top) });
  const full = { left: 0, top: 0, width: 1080, height: HH };
  const F = (t, html, fx = 'pop') => e(fx, t, html, full, 'data-drift="1"');
  const bg = o => fondo({ ...o, H: HH, spot: [o.spot?.[0] ?? 540, y(o.spot?.[1] ?? 560), o.spot?.[2] ?? 1100] });
  const pos = HH > 1500 ? '50% 40%' : '50% 30%';
  const clip = (name, p0) => `<div class="clip" data-max="${readdirSync(path.join(FR, name)).length}" data-n0="1"><img style="object-position:${p0 || pos}" src="${pathToFileURL(path.join(FR, name, 'f-001.jpg')).href}"></div>`;
  const shade = `<div class="L" style="background:linear-gradient(180deg,rgba(25,14,8,.28) 0%,rgba(25,14,8,0) 20%,rgba(25,14,8,0) 52%,rgba(25,14,8,.82) 88%)"></div>`;
  const sc = (a, b, inner, o = {}) => `<section class="sc" data-a="${a}" data-b="${b}" ${o.cut ? 'data-cut="1"' : ''} ${o.z ? `data-z="${o.z}"` : ''}>${inner}</section>`;
  // subtítulo grande, centrado, siempre en la misma franja
  const sub = (a, b, txt) => sc(a, b, e('fade', 0, `<div class="sub"><span>${txt}</span></div>`, { left: 64, top: y(905), width: 952 }, 'data-d=".12"'), { cut: 1, z: 6 });
  return { HH, y, e, Tx, F, bg, clip, shade, sc, sub };
}

function escenas(k) {
  const { y, e, Tx, F, bg, clip, shade, sc, sub } = k;
  const spinSc = (a, b, field, tex, nombre, precio, pfg, figHtml, deco) => sc(a, b, bg({ field, tex, spot: [540, 520, 1000] }) + deco +
    Tx('h', nombre, .05, { left: 64, top: 0, width: 960, 'font-size': 92, color: field === C.yellow ? C.ink : C.cream }) +
    e('pop', .2, pp('', precio, C.cream, pfg, true), { left: 64, top: y(118) }) + F(.05, figHtml), { cut: 1 });
  return [
    sc(0, 1.9, clip('a-ella', '50% 22%') + shade, { cut: 1 }),
    sc(1.9, 3.7, clip('a-pincel', '50% 45%') + shade, { cut: 1 }),
    sc(3.7, 4.9, clip('a-detalle', '50% 40%') + shade, { cut: 1 }),
    sc(4.9, 6.2, clip('a-pincel2', '50% 40%') + shade, { cut: 1 }),
    spinSc(6.2, 10.4, C.wine, 'arbol', 'Árbol de Navidad', money(P.arbol.p), C.wine, giro('arbol', 600, y(860), 640, nF('arbol')),
      comma(800, y(-140), 420, 166, C.yellow, .9) + spark(960, y(200), 44, C.gold, .9) + spark(100, y(500), 28, C.gold, .9)),
    spinSc(10.4, 16.6, NOCHE, 'mar', 'Media Luna Navideña', money(P.luna.p), NOCHE, giro('luna', 600, y(860), 560, LUNA),
      comma(-170, y(760), 400, 14, C.teal, .85) + spark(960, y(120), 40, C.gold, .9) + spark(110, y(420), 26, C.gold, .9)),
    spinSc(16.6, 19.6, C.purple, 'mar', 'Perro Sentado', money(P.perro.p), C.purple, giro('perro', 560, y(860), 560, nF('perro')),
      comma(800, y(-140), 420, 166, C.teal, .85) + spark(960, y(560), 40, C.yellow, .9)),
    spinSc(19.6, FIN, C.yellow, 'amarillo', 'Elefante Multicolor', money(P.multicolor.p), C.ink, giro('multicolor', 560, y(860), 470, nF('multicolor')),
      comma(-170, y(760), 400, 14, C.orange, .85) + spark(960, y(560), 40, C.wine, .9)),
    ...SUBS.map(([a, b, t]) => sub(a, b, t)),
    // cierre: barrido de página; CTA completo a los 1,2 s y quieto hasta el final (más de 4 s)
    sc(FIN, DUR, bg({ field: C.ink, tex: 'arbol', texOp: .55, spot: [540, 260, 1100] }) + comma(800, y(1080), 400, 200, C.pink, .85) +
      spark(980, y(60), 40, C.gold, .9) + spark(96, y(150), 26, C.gold, .9) +
      e('fade', .05, brand(0, 0, C.cream), { left: 64, top: y(0) }) +
      F(.1, figura('arbol-01', 380, y(470), 370, -3)) + F(.2, figura('luna-01', 720, y(470), 290, 3)) +
      Tx('h', 'Escríbeme por WhatsApp <i>y te aparto el tuyo.</i>', .3, { left: 64, top: 500, width: 960, 'font-size': 88, color: C.cream }) +
      Tx('tx', 'Pintada a pedido · entrega 23 y 24 · cupos limitados', .6, { left: 64, top: 730, width: 950, 'font-size': 40, color: C.gold }) +
      e('pop', .85, wa('Escríbeme por WhatsApp', C.tealD, C.cream), { left: 64, top: y(870) }) +
      e('pop', 1.05, pp('', money(P.arbol.p), C.cream, C.ink, true), { left: 64, top: y(1020) })),
  ];
}

const XCSS = `
.clip{position:absolute;inset:0;overflow:hidden}
.clip img{width:100%;height:100%;object-fit:cover;display:block}
.e{position:absolute;will-change:transform,opacity}
.spin{position:absolute}
.spin img{position:absolute}
.sub{font:800 58px/1.18 Manrope,sans-serif;color:${C.cream};text-align:center;text-wrap:balance;text-shadow:0 2px 18px rgba(20,10,5,.75),0 1px 3px rgba(20,10,5,.9)}
.sub b{color:#F2C76B;font-weight:800}
.sub span{background:rgba(30,18,12,.62);padding:4px 18px;border-radius:16px;-webkit-box-decoration-break:clone;box-decoration-break:clone;line-height:1.42}
.who{font:700 34px/1 Manrope,sans-serif;color:#FFFDF8;background:rgba(43,29,23,.72);padding:14px 22px;border-radius:99px;white-space:nowrap}
`;
const JS = `
const ease=x=>x<=0?0:x>=1?1:1-Math.pow(1-x,3);
const eio=x=>x<=0?0:x>=1?1:.5-.5*Math.cos(Math.PI*x);
const XF=.42, SPIN=6;
window.seek=async function(t){
  const waits=[];
  for(const s of document.querySelectorAll('.sc')){
    const a=+s.dataset.a,b=+s.dataset.b; const cut=!!s.dataset.cut;
    const on=t>=a&&t<b+(s.dataset.hold==='1'?XF:0);
    s.style.visibility=on?'visible':'hidden'; if(!on)continue;
    const lt=t-a, D=b-a;
    if(!cut&&a>0&&lt<XF){const p=ease(lt/XF);s.style.clipPath='inset(0 '+((1-p)*100)+'% 0 0)';s.style.zIndex=s.dataset.z||3}
    else{s.style.clipPath='none';s.style.zIndex=s.dataset.z||1}
    for(const c of s.querySelectorAll('.clip')){const n=Math.max(1,Math.min(+c.dataset.max||999,Math.floor(lt*30)+1));const img=c.firstElementChild;const src=img.src.replace(/f-\\d{3}\\.jpg$/,'f-'+String(n).padStart(3,'0')+'.jpg');if(img.src!==src){img.src=src;waits.push(img.decode().catch(()=>{}))}
      img.style.transform='scale('+(1.0+.03*eio(Math.min(1,lt/Math.max(.5,D))))+')'}
    for(const g of s.querySelectorAll('.spin')){const n=+g.dataset.n;const i=Math.floor(Math.max(0,lt)*SPIN)%n;for(const im of g.children)im.style.display=(+im.dataset.i===i)?'block':'none'}
    for(const e of s.querySelectorAll('.e')){
      const st=+e.dataset.t, d=+(e.dataset.d||.5), p=ease((lt-st)/d), fx=e.dataset.fx;
      let tr='',op=1;
      if(fx==='up'){tr+=' translateY('+(40*(1-p))+'px)';op=p}
      else if(fx==='fade'){op=p}
      else if(fx==='pop'){tr+=' translateY('+(70*(1-p))+'px) scale('+(1.05-.05*p)+')';op=Math.min(1,p*1.7)}
      if(e.dataset.drift){const q=Math.max(0,lt-st);tr+=' translateY('+(-10*eio(Math.min(1,q/(D+XF))))+'px) scale('+(1+.03*eio(Math.min(1,q/(D+XF))))+')'}
      e.style.transform=tr;e.style.opacity=op;
    }
  }
  await Promise.all(waits);
};`;

// ---- audio: música suave (Lofi Jingle Bells, Meta Sound Collection), sin voz
const AUD = path.join(HERE2, '_te-lo-cuenta.wav');
{
  const r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', MUS, '-filter_complex',
    `[0:a]atrim=start=${(0.05 + 8 * 60 / 140).toFixed(3)}:duration=${DUR},asetpts=PTS-STARTPTS,aresample=48000,volume=0.55,afade=t=in:d=0.4,afade=t=out:st=${(DUR - 1.5).toFixed(2)}:d=1.5[m]`,
    '-map', '[m]', '-ac', '2', '-c:a', 'pcm_s16le', AUD], { stdio: 'inherit' });
  if (r.status) throw new Error('audio');
}

const args = process.argv.slice(2);
const fmts = (args[0] && !args[0].startsWith('--')) ? args[0].split(',') : ['45', '916'];
const frameArg = (args.find(a => a.startsWith('--frame=')) || '').slice(8);
const br = await browser();
const QA = {};
for (const fk of fmts) {
  const f = FMT[fk], k = kit(f), s = escenas(k);
  const name = `ea_ad-esperanza-te-lo-cuenta_${f.suf}`;
  const scenes = s.map(h => h.includes(`data-b="${FIN}"`) && !/data-z=/.test(h) ? h.replace('<section class="sc"', '<section class="sc" data-hold="1"') : h);
  const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><style>${CSS}${XCSS2}${XCSS}</style></head><body><div class="cv" style="height:${f.H}px">${scenes.join('\n')}</div><script>${JS}</script></body></html>`;
  mkdirSync(path.join(HERE2, '_html'), { recursive: true });
  const hp = path.join(HERE2, '_html', `${name}.html`); writeFileSync(hp, html);
  const page = await br.newPage();
  await page.setViewport({ width: 1080, height: f.H, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(hp).href, { waitUntil: 'networkidle0' });
  await page.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map(i => i.decode().catch(() => { }))); });
  const marks = [...SUBS.map(x => x[1]), DUR].map(v => +(v - .15).toFixed(2)).sort((a, b) => a - b);
  QA[name] = [];
  for (const t of marks) { await page.evaluate(x => window.seek(x), t); const q = await page.evaluate(QA_JS(f.safe)); QA[name].push({ t, ...q }); console.log(name, t, q.minFont, q.errores.join(' | ') || 'ok'); }
  if (frameArg) {
    for (const t of frameArg.split(',')) { await page.evaluate(x => window.seek(x), +t); await page.screenshot({ path: path.join(QAD, `${name}_${t}.jpg`), type: 'jpeg', quality: 80 }); }
    await page.close(); continue;
  }
  const N = Math.round(DUR * FPS), raw = path.join(HERE2, `_raw-${name}.mp4`);
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '12', '-pix_fmt', 'yuv420p', raw], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = 0; i < N; i++) { await page.evaluate(x => window.seek(x), i / FPS); const buf = await page.screenshot({ type: 'jpeg', quality: 93 }); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await page.close();
  const enc = ['-c:v', 'libx264', '-profile:v', 'high', '-level', '4.1', '-preset', 'slow', '-crf', '19', '-maxrate', '8M', '-bufsize', '16M', '-pix_fmt', 'yuv420p', '-r', '30', '-c:a', 'aac', '-b:a', '160k', '-ar', '48000', '-ac', '2', '-movflags', '+faststart'];
  const o = path.join(OUT, `${name}.mp4`);
  const r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', raw, '-i', AUD, '-map', '0:v', '-map', '1:a', ...enc, '-t', String(DUR), o], { stdio: 'inherit' });
  if (r.status) throw new Error('ffmpeg ' + name);
  spawnSync('ffmpeg', ['-v', 'error', '-y', '-ss', '12', '-i', o, '-frames:v', '1', '-vf', 'scale=540:-1', '-q:v', '3', path.join(OUT, `${name}.jpg`)]);
  console.log(path.basename(o), DUR + ' s', (statSync(o).size / 1048576).toFixed(2) + ' MB');
}
await br.close();
writeFileSync(path.join(QAD, 'te-lo-cuenta.json'), JSON.stringify(QA, null, 1));
