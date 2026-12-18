// Ronda 2 · video-anuncios para Meta en 4:5 (1080 × 1350) y 9:16 (1080 × 1920), sin voz, con música de Meta.
// Tomas reales de Esperanza pintando (Carpeta 01, revelado cálido) + giro 360 de cada figura. Cortes al compás.
// Uso: node anuncios.mjs [nav-a,nav-b,perros,elefantes] [45,916] [--frame=seg,seg]
// Tomas (en ../../fuente/_frames, salen de Esperanza Arcila\Carpeta 01), con este revelado:
//   ffmpeg -ss <ini> -t <dur> -i <clip>.MP4 -vf "fps=30,scale=1080:1920:flags=lanczos,eq=contrast=1.05:saturation=1.08,
//     colorbalance=rs=0.03:gs=0.005:bs=-0.03:rm=0.025:bm=-0.025,curves=all='0/0 0.6/0.6 0.85/0.83 1/0.95'" -q:v 2 f-%03d.jpg
//   a-pincel C0748 1,0 s 2,2 · a-detalle C0749 14,3 s 1,8 · a-mano C0744 3,3 s 1,8 · a-ella C0750 2,3 s 2,0 · a-pincel2 C0745 5,2 s 1,4
//   (C0751, la firma del certificado, no se usa: se lee la cédula)
import { spawn, spawnSync } from 'node:child_process';
import { writeFileSync, mkdirSync, statSync, readdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import { C, fondo, pp, wa, comma, spark, brand, CSS, px } from '../../fuente/comun.mjs';
import { browser, QA_JS } from '../../fuente/render.mjs';
import { P, EQ, NOCHE, figura, figuraW, giro, tag, XCSS2, HERE2, ROOT2, money } from './r2.mjs';

const FPS = 30;
const FMT = {
  '45': { H: 1350, Y0: 64, safe: { x: 56, top: 50, bottom: 50 }, suf: '4x5' },
  '916': { H: 1920, Y0: 300, safe: { x: 56, top: 269, bottom: 384 }, suf: '9x16' },
};
const OUT = path.join(ROOT2, 'video-anuncios'); mkdirSync(OUT, { recursive: true });
const QAD = path.join(HERE2, '_qa'); mkdirSync(QAD, { recursive: true });
const MUS = n => path.resolve(HERE2, '../../fuente/musica', n);
const FR = path.resolve(HERE2, '../../fuente/_frames');
const nF = k => readdirSync(path.join(HERE2, 'recortes')).filter(f => f.startsWith(k + '-360-') && f.endsWith('.webp')).length;
const LUNA = [1, 2, 3, 4, 5, 6, 8, 11, 12, 13, 14, 15];

// Todo el contenido vive en una franja de 1222 px de alto que empieza en Y0 (cabe igual en 4:5 y en 9:16).
function kit(f) {
  const HH = f.H, Y0 = f.Y0;
  const y = v => v + Y0;
  const e = (fx, t, html, o = {}, extra = '') => `<div class="e" data-fx="${fx}" data-t="${t}" ${extra} style="${px(o)}">${html}</div>`;
  const T = (cls, html, t, o, fx = 'up') => e(fx, t, `<div class="${cls}" style="position:relative">${html}</div>`, { ...o, top: y(o.top) });
  const full = { left: 0, top: 0, width: 1080, height: HH };
  const F = (t, html, fx = 'pop') => e(fx, t, html, full, 'data-drift="1"');
  const bg = o => fondo({ ...o, H: HH, spot: [o.spot?.[0] ?? 540, y(o.spot?.[1] ?? 560), o.spot?.[2] ?? 1100] });
  const clip = (name, pos = '50% 50%', n0 = 1) => `<div class="clip" data-clip="${name}" data-n0="${n0}" data-max="${readdirSync(path.join(FR, name)).length}"><img style="object-position:${pos}" src="${pathToFileURL(path.join(FR, name, `f-${String(n0).padStart(3, '0')}.jpg`)).href}"></div>`;
  const shade = `<div class="L" style="background:linear-gradient(180deg,rgba(25,14,8,.35) 0%,rgba(25,14,8,0) 22%,rgba(25,14,8,0) 48%,rgba(25,14,8,.9) 84%)"></div><div class="L fiber" style="mix-blend-mode:overlay;opacity:.25"></div>`;
  // cut: corte seco (entre tomas de video); sin cut: barrido de página
  const sc = (a, b, inner, o = {}) => `<section class="sc" data-a="${a}" data-b="${b}" ${o.cut ? 'data-cut="1"' : ''} ${o.z ? `data-z="${o.z}"` : ''}>${inner}</section>`;
  const stars = (pts, color) => pts.map(([x, yy, s]) => spark(x, y(yy), s, color, .9)).join('');
  const tagE = (t, x, top, k, bgc, fg) => e('pop', t, `<div class="url">${tag(P[k].n, P[k].p, P[k].m, bgc, fg)}</div>`, { left: x, top: y(top) });
  const marca = (t, color) => e('fade', t, brand(0, 0, color), { left: 64, top: Y0 - (HH > 1500 ? 0 : 0) });
  // capa de texto que se queda quieta sobre varios cortes de video
  const capa = (a, b, html) => sc(a, b, html, { cut: 1, z: 5 });
  return { HH, Y0, y, e, T, F, bg, clip, shade, sc, stars, tagE, marca, capa };
}

// ---------------------------------------------------------------- anuncios
const BN = 60 / 140;          // Lofi Jingle Bells: 140 bpm (negra = 0,4286 s), primer golpe a 0,05 s
const BM = 60 / 95.75;        // Merry Merry: 95,75 bpm (0,6266 s), primer golpe a 0,48 s
const r3 = v => +v.toFixed(3);

const AD = {
  'nav-a': { slug: 'ea_ad-navidad-a-abre-esperanza', music: 'Lofi Jingle Bells.mp4', ms: r3(0.05 + 8 * BN), build: k => {
    const { T, F, bg, clip, shade, sc, stars, e, y, marca, capa } = k; const b = BN * 2; // un corte = dos negras (0,857 s)
    const t = [0, 2 * b, 3 * b, 4 * b, 6 * b, 7 * b, 11 * b, 15 * b, 21 * b].map(r3);
    return { dur: t[8], s: [
      sc(t[0], t[1], clip('a-pincel', '50% 45%') + shade, { cut: 1 }),
      sc(t[1], t[2], clip('a-detalle', '50% 40%') + shade, { cut: 1 }),
      sc(t[2], t[3], clip('a-mano', '45% 45%') + shade, { cut: 1 }),
      sc(t[3], t[4], clip('a-ella', '50% 22%') + shade, { cut: 1 }),
      capa(t[0], t[3], T('note', 'regalos de Navidad', .1, { left: 64, top: 880, 'font-size': 62, color: C.gold }) +
        T('h', 'Esto no sale <i>de una fábrica.</i>', .2, { left: 64, top: 955, width: 950, 'font-size': 100, color: C.cream })),
      capa(t[3], t[4], T('note', 'Esperanza Arcila, Cajicá', .05, { left: 64, top: 880, 'font-size': 62, color: C.gold }) +
        T('h', 'Lo pinto yo, <i>pincelada a pincelada.</i>', .12, { left: 64, top: 955, width: 950, 'font-size': 96, color: C.cream })),
      sc(t[4], t[5], clip('a-pincel2', '50% 40%') + shade +
        T('h', 'Con certificado <i>firmado por mí.</i>', .05, { left: 64, top: 955, width: 950, 'font-size': 96, color: C.cream }), { cut: 1 }),
      sc(t[5], t[6], bg({ field: C.wine, tex: 'arbol', spot: [540, 560, 1000] }) + comma(800, y(-120), 420, 166, C.yellow, .9) + stars([[960, 260, 44], [90, 470, 28]], C.gold) +
        T('note', 'pintado a mano', .05, { left: 64, top: 0, 'font-size': 62, color: C.gold }) +
        T('h', 'Árbol de Navidad', .12, { left: 64, top: 70, width: 960, 'font-size': 104, color: C.cream }) +
        F(.15, giro('arbol', 560, y(1000), 760, nF('arbol'))) +
        e('pop', .45, pp('', money(P.arbol.p), C.cream, C.wine, true), { left: 64, top: y(1040) }) +
        T('tx', P.arbol.m, .6, { left: 470, top: 1066, 'font-size': 38, color: C.cream, opacity: .9 })),
      sc(t[6], t[7], bg({ field: NOCHE, tex: 'mar', spot: [540, 560, 1000] }) + comma(-170, y(1040), 400, 14, C.teal, .85) + stars([[960, 240, 44], [880, 330, 20], [100, 520, 26]], C.gold) +
        T('note', 'para las noches de diciembre', .05, { left: 64, top: 0, 'font-size': 60, color: C.gold }) +
        T('h', 'Media Luna Navideña', .12, { left: 64, top: 70, width: 960, 'font-size': 100, color: C.cream }) +
        F(.15, giro('luna', 540, y(1000), 640, LUNA)) +
        e('pop', .45, pp('', money(P.luna.p), C.cream, NOCHE, true), { left: 64, top: y(1040) }) +
        T('tx', P.luna.m, .6, { left: 470, top: 1066, 'font-size': 38, color: C.cream, opacity: .9 })),
      cierreNav(k, t[7], t[8]),
    ] };
  } },
  'nav-b': { slug: 'ea_ad-navidad-b-abre-pieza', music: 'Lofi Jingle Bells.mp4', ms: r3(0.05 + 8 * BN), build: k => {
    const { T, F, bg, clip, shade, sc, stars, e, y, capa } = k; const b = BN * 2;
    const t = [0, 3 * b, 4 * b, 5 * b, 6 * b, 8 * b, 9 * b, 13 * b, 19 * b].map(r3);
    return { dur: t[8], s: [
      sc(t[0], t[1], bg({ field: C.wine, tex: 'arbol', spot: [540, 600, 1000] }) + comma(800, y(-120), 420, 166, C.yellow, .9) + stars([[960, 260, 44], [90, 470, 28]], C.gold) +
        F(0, giro('arbol', 560, y(1000), 800, nF('arbol')), 'still') +
        T('note', 'por delante y por detrás', .1, { left: 64, top: 0, 'font-size': 62, color: C.gold }) +
        T('h', 'Pintado <i>a mano.</i>', .2, { left: 64, top: 70, width: 960, 'font-size': 112, color: C.cream }) +
        e('pop', .9, pp('', money(P.arbol.p), C.cream, C.wine, true), { left: 64, top: y(1040) }) +
        T('tx', 'Árbol de Navidad', 1.05, { left: 470, top: 1066, 'font-size': 38, color: C.cream, opacity: .9 })),
      sc(t[1], t[2], clip('a-pincel', '50% 45%') + shade, { cut: 1 }),
      sc(t[2], t[3], clip('a-detalle', '50% 40%') + shade, { cut: 1 }),
      sc(t[3], t[4], clip('a-mano', '45% 45%') + shade, { cut: 1 }),
      sc(t[4], t[5], clip('a-ella', '50% 22%') + shade, { cut: 1 }),
      capa(t[1], t[4], T('note', 'Esperanza Arcila, Cajicá', .05, { left: 64, top: 880, 'font-size': 62, color: C.gold }) +
        T('h', 'No sale <i>de una fábrica.</i>', .12, { left: 64, top: 955, width: 950, 'font-size': 100, color: C.cream })),
      capa(t[4], t[5], T('h', 'Lo pinto yo, <i>pieza por pieza.</i>', .05, { left: 64, top: 955, width: 950, 'font-size': 100, color: C.cream })),
      sc(t[5], t[6], clip('a-pincel2', '50% 40%') + shade +
        T('h', 'Con certificado <i>firmado por mí.</i>', .05, { left: 64, top: 955, width: 950, 'font-size': 96, color: C.cream }), { cut: 1 }),
      sc(t[6], t[7], bg({ field: NOCHE, tex: 'mar', spot: [540, 560, 1000] }) + comma(-170, y(1040), 400, 14, C.teal, .85) + stars([[960, 240, 44], [880, 330, 20], [100, 520, 26]], C.gold) +
        T('note', 'para las noches de diciembre', .05, { left: 64, top: 0, 'font-size': 60, color: C.gold }) +
        T('h', 'Media Luna Navideña', .12, { left: 64, top: 70, width: 960, 'font-size': 100, color: C.cream }) +
        F(.15, giro('luna', 540, y(1000), 640, LUNA)) +
        e('pop', .45, pp('', money(P.luna.p), C.cream, NOCHE, true), { left: 64, top: y(1040) }) +
        T('tx', P.luna.m, .6, { left: 470, top: 1066, 'font-size': 38, color: C.cream, opacity: .9 })),
      cierreNav(k, t[7], t[8]),
    ] };
  } },
  perros: { slug: 'ea_ad-perros', music: 'Merry Merry.mp4', ms: r3(0.48 + 63 * BM), build: k => animal(k, 'perro') },
  elefantes: { slug: 'ea_ad-elefantes', music: 'Merry Merry.mp4', ms: r3(0.48 + 63 * BM), build: k => animal(k, 'elefante') },
};

function cierreNav(k, a, b) {
  const { T, F, bg, sc, stars, e, y } = k;
  return sc(a, b, bg({ field: C.ink, tex: 'arbol', texOp: .55, spot: [540, 260, 1100] }) + comma(800, y(1080), 400, 200, C.pink, .85) + stars([[980, 60, 40], [96, 150, 26]], C.gold) +
    e('fade', .05, brand(0, 0, C.cream), { left: 64, top: y(0) }) +
    F(.1, figura('arbol-01', 380, y(470), 370, -3)) + F(.2, figura('luna-01', 720, y(470), 290, 3)) +
    T('h', 'Te la pinto <i>para esta Navidad.</i>', .35, { left: 64, top: 500, width: 960, 'font-size': 92, color: C.cream }) +
    T('tx', 'Pintada a mano por mí · a domicilio 23 y 24 · cupos limitados', .6, { left: 64, top: 730, width: 950, 'font-size': 40, color: C.gold }) +
    e('pop', .85, wa('Escríbeme por WhatsApp', C.tealD, C.cream), { left: 64, top: y(870) }) +
    e('pop', 1.05, pp('', money(P.arbol.p) + ' cada una', C.cream, C.ink, true), { left: 64, top: y(1020) }));
}

// perros y elefantes: misma estructura, solo cambia el animal (prueba A/B)
function animal(k, eq) {
  const { T, F, bg, clip, shade, sc, e, y, capa } = k; const b = BM;
  const Q = eq === 'perro'
    ? { heroK: 'perro', hero: 'perro', segK: 'galgo', seg: 'galgo-01', segW: 560, segFn: figuraW, palabra: 'perro', titulo: 'Equipo perro', precio: money(P.perro.p) }
    : { heroK: 'multicolor', hero: 'multicolor', segK: 'elefante', seg: 'elefante-02', segW: 640, segFn: figura, palabra: 'elefante', titulo: 'Equipo elefante', precio: 'desde ' + money(P.multicolor.p) };
  const E = EQ[eq];
  const t = [0, 3 * b, 4 * b, 5 * b, 7 * b, 13 * b, 17 * b, 26 * b].map(r3);
  return { dur: t[7], s: [
    sc(t[0], t[1], clip('a-pincel', '50% 45%') + shade, { cut: 1 }),
    sc(t[1], t[2], clip('a-detalle', '50% 40%') + shade, { cut: 1 }),
    sc(t[2], t[3], clip('a-mano', '45% 45%') + shade, { cut: 1 }),
    sc(t[3], t[4], clip('a-ella', '50% 22%') + shade, { cut: 1 }),
    capa(t[0], t[3], T('note', 'pintado a mano en Cajicá', .1, { left: 64, top: 880, 'font-size': 62, color: C.gold }) +
      T('h', 'Esto no sale <i>de una fábrica.</i>', .2, { left: 64, top: 955, width: 950, 'font-size': 100, color: C.cream })),
    capa(t[3], t[4], T('h', 'Lo pinto yo, <i>a mano.</i>', .05, { left: 64, top: 955, width: 950, 'font-size': 100, color: C.cream })),
    sc(t[4], t[5], bg({ field: E.field, tex: E.tex, spot: [540, 560, 1000] }) + comma(800, y(-120), 420, 166, eq === 'perro' ? C.teal : C.orange, .85) + spark(960, y(1100), 44, eq === 'perro' ? C.yellow : C.wine) +
      T('note', Q.titulo.toLowerCase(), .05, { left: 64, top: 0, 'font-size': 62, color: E.acc }) +
      T('h', P[Q.heroK].n, .12, { left: 64, top: 70, width: 960, 'font-size': 104, color: E.fg }) +
      F(.15, giro(Q.hero, 540, y(930), eq === 'perro' ? 600 : 470, nF(Q.hero))) +
      k.tagE(.5, 64, 980, Q.heroK, eq === 'perro' ? C.cream : C.ink, eq === 'perro' ? E.field : C.cream)),
    sc(t[5], t[6], bg({ field: E.field, tex: E.tex, spot: [540, 560, 1000] }) + comma(-170, y(1040), 400, 14, C.pink, .85) +
      T('note', Q.titulo.toLowerCase(), .05, { left: 64, top: 0, 'font-size': 62, color: E.acc }) +
      T('h', P[Q.segK].n, .12, { left: 64, top: 70, width: 960, 'font-size': 112, color: E.fg }) +
      F(.15, Q.segFn(Q.seg, 540, y(930), Q.segW, -2)) +
      k.tagE(.45, 64, 980, Q.segK, eq === 'perro' ? C.cream : C.ink, eq === 'perro' ? E.field : C.cream)),
    sc(t[6], t[7], bg({ field: C.ink, tex: E.tex, texOp: .55, spot: [540, 260, 1100] }) + comma(800, y(1080), 400, 200, eq === 'perro' ? C.purple : C.yellow, .9) + spark(990, y(120), 40, C.yellow) +
      e('fade', .05, brand(0, 0, C.cream), { left: 64, top: y(0) }) +
      (eq === 'perro'
        ? F(.1, figuraW('perro-01', 340, y(470), 330, -3)) + F(.2, figuraW('galgo-01', 740, y(470), 320, 2))
        : F(.1, figura('elefante-02', 340, y(470), 360, -3)) + F(.2, figuraW('multicolor-01', 740, y(470), 320, 2))) +
      T('h', `¿Equipo ${Q.palabra}? <i>Te lo pinto.</i>`, .35, { left: 64, top: 500, width: 960, 'font-size': 92, color: C.cream }) +
      T('tx', 'Pintado a mano por mí · certificado firmado · cupos limitados', .6, { left: 64, top: 730, width: 950, 'font-size': 40, color: C.gold }) +
      e('pop', .85, wa('Escríbeme por WhatsApp', C.tealD, C.cream), { left: 64, top: y(870) }) +
      e('pop', 1.05, pp('', Q.precio, C.cream, C.ink, true), { left: 64, top: y(1020) })),
  ] };
}

const XCSS = `
.clip{position:absolute;inset:0;overflow:hidden}
.clip img{width:100%;height:100%;object-fit:cover;display:block}
.e{position:absolute;will-change:transform,opacity}
.spin{position:absolute}
.spin img{position:absolute}
`;
const JS = `
const ease=x=>x<=0?0:x>=1?1:1-Math.pow(1-x,3);
const eio=x=>x<=0?0:x>=1?1:.5-.5*Math.cos(Math.PI*x);
const XF=.42, SPIN=6;
window.seek=async function(t){
  const waits=[];
  for(const s of document.querySelectorAll('.sc')){
    const a=+s.dataset.a,b=+s.dataset.b; const cut=!!s.dataset.cut; const xf=cut?0:XF;
    // una escena con barrido sigue visible XF segundos para que la siguiente la tape; un corte seco termina en b
    const nxtWipe=s.dataset.hold==='1'; const on=t>=a&&t<b+(nxtWipe?XF:0);
    s.style.visibility=on?'visible':'hidden'; if(!on)continue;
    const lt=t-a, D=b-a;
    if(!cut&&a>0&&lt<XF){const p=ease(lt/XF);s.style.clipPath='inset(0 '+((1-p)*100)+'% 0 0)';s.style.zIndex=s.dataset.z||3;
      let ed=s.querySelector(':scope>.edge');if(!ed){ed=document.createElement('div');ed.className='edge';ed.style.cssText='position:absolute;top:0;bottom:0;width:80px;background:linear-gradient(90deg,rgba(0,0,0,0),rgba(20,10,5,.35));pointer-events:none;z-index:99';s.appendChild(ed)}
      ed.style.left=(p*1080-80)+'px';ed.style.display='block'}
    else{s.style.clipPath='none';s.style.zIndex=s.dataset.z||1;const ed=s.querySelector(':scope>.edge');if(ed)ed.style.display='none'}
    for(const c of s.querySelectorAll('.clip')){const n=Math.max(1,Math.min(+c.dataset.max||999,Math.floor(lt*30)+(+c.dataset.n0)));const img=c.firstElementChild;const src=img.src.replace(/f-\\d{3}\\.jpg$/,'f-'+String(n).padStart(3,'0')+'.jpg');if(img.src!==src){img.src=src;waits.push(img.decode().catch(()=>{}))}
      img.style.transform='scale('+(1.04+.05*eio(Math.min(1,lt/Math.max(.5,D))))+')'}
    for(const g of s.querySelectorAll('.spin')){const n=+g.dataset.n;const i=Math.floor(Math.max(0,lt-(s.dataset.a==='0'?0:.15))*SPIN)%n;for(const im of g.children)im.style.display=(+im.dataset.i===i)?'block':'none'}
    for(const e of s.querySelectorAll('.e')){
      const st=+e.dataset.t, d=+(e.dataset.d||.5), p=ease((lt-st)/d), fx=e.dataset.fx;
      let tr='',op=1;
      if(fx==='up'){tr+=' translateY('+(40*(1-p))+'px)';op=p}
      else if(fx==='fade'){op=p}
      else if(fx==='pop'){tr+=' translateY('+(70*(1-p))+'px) scale('+(1.05-.05*p)+')';op=Math.min(1,p*1.7)}
      if(e.dataset.drift){const q=Math.max(0,lt-st);tr+=' translateY('+(-12*eio(Math.min(1,q/(D+XF))))+'px) scale('+(1+.03*eio(Math.min(1,q/(D+XF))))+')'}
      e.style.transform=tr;e.style.opacity=op;
    }
  }
  await Promise.all(waits);
};`;

const args = process.argv.slice(2);
const ids = (args[0] && !args[0].startsWith('--')) ? args[0].split(',') : Object.keys(AD);
const fmts = (args[1] && !args[1].startsWith('--')) ? args[1].split(',') : ['45', '916'];
const frameArg = (args.find(a => a.startsWith('--frame=')) || '').slice(8);
const br = await browser();
const QA = {};
for (const id of ids) for (const fk of fmts) {
  const v = AD[id], f = FMT[fk], k = kit(f), { dur, s } = v.build(k);
  // la escena que viene después de un barrido debe dejar ver la anterior mientras entra
  const wipeA = new Set(s.filter(h => !/data-cut="1"/.test(h)).map(h => h.match(/data-a="([\d.]+)"/)[1]).filter(a => +a > 0));
  const scenes = s.map(h => !/data-z="5"/.test(h) && wipeA.has(h.match(/data-b="([\d.]+)"/)[1]) ? h.replace('<section class="sc"', '<section class="sc" data-hold="1"') : h);
  const name = `${v.slug}_${f.suf}`;
  const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><style>${CSS}${XCSS2}${XCSS}</style></head><body><div class="cv" style="height:${f.H}px">${scenes.join('\n')}</div><script>${JS}</script></body></html>`;
  mkdirSync(path.join(HERE2, '_html'), { recursive: true });
  const hp = path.join(HERE2, '_html', `${name}.html`); writeFileSync(hp, html);
  const page = await br.newPage();
  await page.setViewport({ width: 1080, height: f.H, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(hp).href, { waitUntil: 'networkidle0' });
  await page.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map(i => i.decode().catch(() => { }))); });
  const marks = [...new Set(scenes.filter(h => !/data-z="5"/.test(h)).map(h => +(+h.match(/data-b="([\d.]+)"/)[1] - .2).toFixed(2)))];
  QA[name] = [];
  for (const t of marks) { await page.evaluate(x => window.seek(x), t); const q = await page.evaluate(QA_JS(f.safe)); QA[name].push({ t, ...q }); console.log(name, t, q.minFont, q.errores.join(' | ') || 'ok'); }
  if (frameArg) {
    for (const t of frameArg.split(',')) { await page.evaluate(x => window.seek(x), +t); await page.screenshot({ path: path.join(QAD, `${name}_${t}.jpg`), type: 'jpeg', quality: 80 }); }
    await page.close(); continue;
  }
  const N = Math.round(dur * FPS), raw = path.join(HERE2, `_raw-${name}.mp4`);
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '12', '-pix_fmt', 'yuv420p', raw], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = 0; i < N; i++) { await page.evaluate(x => window.seek(x), i / FPS); const buf = await page.screenshot({ type: 'jpeg', quality: 93 }); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await page.close();
  const af = `atrim=start=${v.ms}:duration=${dur},asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.15,afade=t=out:st=${(dur - 1.2).toFixed(2)}:d=1.2,aresample=48000`;
  const enc = ['-c:v', 'libx264', '-profile:v', 'high', '-level', '4.1', '-preset', 'slow', '-crf', '18', '-maxrate', '10M', '-bufsize', '20M', '-pix_fmt', 'yuv420p', '-r', '30', '-c:a', 'aac', '-b:a', '160k', '-ar', '48000', '-ac', '2', '-movflags', '+faststart'];
  const o = path.join(OUT, `${name}.mp4`);
  const r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', raw, '-i', MUS(v.music), '-filter_complex', `[0:v]format=yuv420p[v];[1:a]${af},volume=0.9[a]`, '-map', '[v]', '-map', '[a]', ...enc, '-t', String(dur), o], { stdio: 'inherit' });
  if (r.status) throw new Error('ffmpeg ' + name);
  spawnSync('ffmpeg', ['-v', 'error', '-y', '-ss', String(marks[marks.length - 1]), '-i', o, '-frames:v', '1', '-vf', 'scale=540:-1', '-q:v', '3', path.join(OUT, `${name}.jpg`)]);
  console.log(path.basename(o), dur + ' s', (statSync(o).size / 1048576).toFixed(2) + ' MB');
}
await br.close();
writeFileSync(path.join(QAD, `anuncios-${ids.join('-')}.json`), JSON.stringify(QA, null, 1));
