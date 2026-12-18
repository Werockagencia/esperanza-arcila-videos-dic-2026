// Videos de venta 9:16 (1080×1920) y 4:5 (1080×1350). Motor de escenas heredado de _envio-donalu/cadena-dic/_fuente/hv.mjs.
// Todo el contenido vive en una caja de 1080×1236: en 9:16 cae entre y=300 y y=1536 (fuera del 14 % de arriba y del 20 % de abajo
// que tapa la interfaz de Reels e historias); en 4:5 cae entre y=57 y y=1293.
// Uso: node videos.mjs [v1,v2,...] [--fmt=916,45] [--frame=seg,seg] [--voz]
import { spawn, spawnSync } from 'node:child_process';
import { writeFileSync, mkdirSync, statSync, existsSync, readdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import { C, LIB, ORDEN, money, fondo, libreta, pp, wa, comma, spark, dot, CSS, A, px, ROOT, HERE } from './comun.mjs';
import { browser, QA_JS } from './render.mjs';
const FPS = 30;
const OUT = path.join(ROOT, 'videos'); mkdirSync(OUT, { recursive: true });
const MUS = n => path.join(HERE, 'musica', n);
const VOZ = 'D:/wr-voz/work/cta-demo.wav';

// ---------- piezas animadas ----------
// data-fx: up | fade | pop | flip | left ; data-t inicio relativo a la escena ; data-d duración ; data-drift empuje lento
const e = (fx, t, html, o = {}, extra = '') => `<div class="e" data-fx="${fx}" data-t="${t}" ${extra} style="${px(o)}">${html}</div>`;
let Y0 = 300; // se fija por formato
const y = v => v + Y0;
const T = (cls, html, t, o, fx = 'up') => e(fx, t, `<div class="${cls}" style="position:relative">${html}</div>`, { ...o, top: y(o.top) });
const lib = (name, t, x, top, w, rot = 0, fx = 'pop', drift = true) => e(fx, t, libreta(name, 0, 0, w, rot), { left: x, top: y(top), width: w }, drift ? 'data-drift="1"' : '');
const card = (src, t, x, top, w, h, rot = 0) => e('pop', t, `<div class="card" style="${px({ left: 0, top: 0, width: w, height: h, transform: `rotate(${rot}deg)` })}"><div class="im" style="background-image:url('${src}')"></div></div>`, { left: x, top: y(top), width: w, height: h }, 'data-drift="1"');
const bg = (o) => fondo({ ...o, H: HH, spot: [o.spot?.[0] ?? 540, y(o.spot?.[1] ?? 560), o.spot?.[2] ?? 1100] });
const clip = (name, n0 = 1) => `<div class="clip" data-clip="${name}" data-n0="${n0}" data-max="${readdirSync(path.join(HERE, '_frames', name)).length}"><img src="${A.frame(name, n0)}"></div>`;
const shade = `<div class="L" style="background:linear-gradient(180deg,rgba(25,14,8,.5) 0%,rgba(25,14,8,0) 30%,rgba(25,14,8,0) 45%,rgba(25,14,8,.88) 80%)"></div><div class="L fiber" style="mix-blend-mode:overlay;opacity:.3"></div>`;
const sc = (a, b, inner, deco = '') => `<section class="sc" data-a="${a}" data-b="${b}">${inner}${deco}</section>`;
let HH = 1920;

const ENTREGA = ['<b>Llegan el 23 de diciembre</b>', 'A domicilio el 23 y 24: Cajicá, Chía y Bogotá', 'Resto del país: primera semana de enero'];
const listH = (items, t, x, top, w, color, dots) => T('list', items.map((s, i) => `<div><i style="background:${dots[i % 3]}"></i><span>${s}</span></div>`).join(''), t, { left: x, top, width: w, color });

// Cierre común: entrega honesta + WhatsApp + tienda
function cierre(a, b, { h, sub, items = ENTREGA, tex = 'arbol', libs = ORDEN, pill }) {
  return sc(a, b, bg({ field: C.ink, tex, texOp: .55, spot: [540, 160, 1100] }) +
    comma(760, y(1060), 420, 200, C.purple, .9) + spark(960, y(380), 44, C.yellow) +
    libs.map((k, i) => lib(LIB[k].f + '-portada', .05 + i * .1, 66 + i * 240, 0 + (i % 2) * 24, 220, [-6, 3, -3, 6][i])).join('') +
    T('h', h, .45, { left: 64, top: 360, width: 960, 'font-size': 98, color: C.cream }) +
    (sub ? T('tx', sub, .6, { left: 64, top: 470, width: 950, color: C.gold }) : '') +
    listH(items, .75, 64, sub ? 560 : 500, 960, C.cream, [C.teal, C.pink, C.yellow]) +
    e('pop', 1.1, wa('Escríbeme por WhatsApp', C.tealD, C.cream), { left: 64, top: y(sub ? 800 : 760) }) +
    T('tx', 'o pídela en <b>esperanzaarcila.com</b>', 1.4, { left: 64, top: sub ? 950 : 910, color: C.cream, opacity: .9 }) +
    (pill ? e('pop', 1.6, pp('', pill, C.cream, C.ink, true), { left: 64, top: y(1090) }) : ''));
}

// ---------- videos ----------
const V = {
  v1: { slug: 'ea_video-01-libreta-arbol', music: 'Merry Merry.mp4', ms: 0, dur: 20, voz: true, scenes: () => {
    const l = LIB.arbol;
    return [
      sc(0, 3.4, bg({ field: l.field, tex: l.tex, spot: [540, 820, 1000] }) + comma(780, y(-120), 420, 160, C.yellow, .9) + spark(90, y(1150), 50, C.pink) +
        T('note', 'llega el 23 de diciembre', .1, { left: 64, top: 10, 'font-size': 66, color: l.acc }) +
        T('h', 'Un regalo de Navidad que se usa <i>todo el año.</i>', .25, { left: 64, top: 90, width: 950, 'font-size': 94, color: l.fg }) +
        lib('arbol-de-navidad-portada', .5, 255, 440, 570, -3)),
      sc(3.4, 7.0, bg({ field: l.field, tex: l.tex, spot: [540, 420, 1000] }) + comma(-150, y(1050), 420, 14, C.orange, .9) +
        e('pop', .05, `<div class="zoom"><div class="kb" data-z0="1" data-z1="1.12" style="background-image:url('${A.rec('arbol-de-navidad-portada')}');background-size:230%;background-position:62% 38%"></div></div>`, { left: 64, top: y(0), width: 952, height: 820 }) +
        T('note', 'mi pintura en la portada', .4, { left: 64, top: 870, 'font-size': 62, color: l.acc }) +
        T('fr', 'Mi Árbol de Navidad, con sus frases para el año que viene.', .6, { left: 64, top: 950, width: 940, 'font-size': 58, color: l.fg })),
      sc(7.0, 10.4, bg({ field: C.paper, tex: 'arbol', light: true, spot: [540, 520, 1100] }) + comma(800, y(1090), 380, 196, C.pink, .85) +
        T('h', 'Por delante <i>y por detrás.</i>', .1, { left: 64, top: 0, width: 950, 'font-size': 92, color: C.ink }) +
        lib('arbol-de-navidad-contraportada', .35, 560, 240, 430, 6, 'flip') +
        lib('arbol-de-navidad-portada', .15, 90, 270, 450, -5) +
        T('chips', '<span>80 hojas</span><span>19 × 14 cm</span><span>Portada plastificada</span>', .9, { left: 64, top: 1010, width: 960, color: C.ink })),
      sc(10.4, 13.4, bg({ field: C.paper, tex: 'amarillo', light: true, spot: [540, 620, 1100] }) + comma(-160, y(-60), 400, 18, C.yellow, .9) +
        T('note', 'por dentro', .1, { left: 64, top: 0, 'font-size': 64, color: C.purple }) +
        T('h', 'Hojas rayadas para <i>escribirlo todo.</i>', .2, { left: 64, top: 70, width: 950, 'font-size': 90, color: C.ink }) +
        lib('arbol-de-navidad-interior', .35, 110, 380, 860, -2)),
      cierre(13.4, 20, { h: 'Solo <i>22</i> libretas.', sub: '$45.000 cada una · Árbol, Colibrí, Delfín y Dinosaurio', tex: 'arbol' }),
    ];
  } },
  v2: { slug: 'ea_video-02-cuatro-libretas', music: 'A Jazzy Little Christmas.mp4', ms: 12, dur: 21, scenes: () => [
    sc(0, 3.2, bg({ light: true, tex: 'amarillo', spot: [540, 840, 1100] }) + comma(760, y(-130), 440, 166, C.purple, .9) + spark(950, y(260), 50, C.pink) +
      T('note', 'Páginas de Ensueño', .05, { left: 64, top: 0, 'font-size': 64, color: C.purple }) +
      T('h', '4 libretas,', .15, { left: 64, top: 70, 'font-size': 132, color: C.ink }) +
      T('h', '$45.000', .3, { left: 58, top: 200, 'font-size': 200, color: C.purple, 'font-weight': 700, 'font-variation-settings': '"SOFT" 50,"WONK" 0', 'letter-spacing': '-.04em' }) +
      T('note', 'cada una', .55, { left: 790, top: 300, 'font-size': 66, color: C.pink, transform: 'rotate(-6deg)' }) +
      lib('dinosaurio-portada', .5, 40, 560, 300, -9) + lib('colibri-portada', .6, 742, 560, 300, 9) +
      lib('delfin-portada', .7, 262, 530, 315, -3) + lib('arbol-de-navidad-portada', .8, 504, 520, 320, 4)),
    ...ORDEN.map((k, i) => { const l = LIB[k], a = 3.2 + i * 2.6;
      return sc(a, a + 2.6, bg({ field: l.field, tex: l.tex, spot: [540, 700, 1000] }) + comma(i % 2 ? -160 : 800, y(i % 2 ? 1040 : -120), 420, i % 2 ? 14 : 160, l.deco[0], .9) + spark(i % 2 ? 940 : 90, y(1140), 46, l.deco[1]) +
        T('note', `libreta ${i + 1} de 4`, .05, { left: 64, top: 0, 'font-size': 60, color: l.acc }) +
        T('h', l.n, .12, { left: 64, top: 70, width: 950, 'font-size': 112, color: l.fg }) +
        T('fr', l.frase, .3, { left: 64, top: 196, width: 900, 'font-size': 52, color: l.fg }) +
        lib(l.f + '-portada', .2, 230, 330, 620, i % 2 ? 3 : -3)); }),
    sc(13.6, 16.6, bg({ light: true, tex: 'verde', spot: [540, 620, 1100] }) + comma(-160, y(1080), 420, 16, C.teal, .9) +
      T('h', 'Elige <i>la tuya.</i>', .05, { left: 64, top: 0, 'font-size': 120, color: C.ink }) +
      ORDEN.map((k, i) => { const x = 70 + (i % 2) * 480, yy = 190 + Math.floor(i / 2) * 500; return lib(LIB[k].f + '-portada', .15 + i * .12, x + 60, yy, 320, [-4, 4, 3, -3][i]) + T('note', LIB[k].n, .3 + i * .12, { left: x, top: yy + 432, width: 440, 'text-align': 'center', 'font-size': 50, color: C.ink2 }); }).join('')),
    cierre(16.6, 21, { h: 'Solo <i>22</i> libretas.', sub: '$45.000 cada una · Hasta agotar existencias', tex: 'verde' }),
  ] },
  v3: { slug: 'ea_video-03-juntas-menos', music: 'Merry Merry.mp4', ms: 22, dur: 22, scenes: () => [
    sc(0, 3.8, clip('colibri-figura') + shade +
      T('note', 'pintada a mano por mí', .2, { left: 64, top: 760, 'font-size': 64, color: C.gold }) +
      T('h', 'Cada libreta tiene su <i>figura hermana.</i>', .35, { left: 64, top: 840, width: 950, 'font-size': 100, color: C.cream })),
    sc(3.8, 6.8, bg({ light: true, tex: 'verde', spot: [540, 640, 1100] }) + comma(760, y(-130), 440, 166, C.teal, .9) +
      T('note', 'libreta y figura', .05, { left: 64, top: 0, 'font-size': 62, color: C.tealD }) +
      T('h', 'Juntas, <i>menos.</i>', .15, { left: 64, top: 70, 'font-size': 140, color: C.ink }) +
      card(A.fig('colibri'), .35, 560, 300, 420, 560, 5) + lib('colibri-portada', .25, 110, 380, 440, -6) +
      e('pop', .8, pp('', '10 % menos', C.purple, C.cream, true), { left: 600, top: y(940), transform: 'rotate(-3deg)' })),
    ...ORDEN.map((k, i) => { const l = LIB[k], dark = l.fg === C.cream, a = 6.8 + i * 2.6;
      return sc(a, a + 2.6, bg({ field: l.field, tex: l.tex, spot: [600, 520, 1000] }) + comma(850, y(1160), 300, 200, l.deco[0], .85) + spark(470, y(170), 46, l.deco[1]) +
        T('note', 'combo', .05, { left: 64, top: 0, 'font-size': 62, color: l.acc }) +
        T('h', l.combo, .1, { left: 64, top: 62, 'font-size': 110, color: l.fg }) +
        card(A.fig(k), .25, 560, 170, 430, 574, 4) + lib(l.f + '-portada', .15, 90, 270, 440, -5) +
        T('strike', 'Por separado <s>' + money(l.suma) + '</s>', .5, { left: 64, top: 890, color: l.fg, opacity: .88 }) +
        e('pop', .65, pp('juntas', money(l.cprice), dark ? C.cream : C.ink, dark ? l.field : C.cream), { left: 64, top: y(950) }) +
        T('tx', `Libreta $45.000 + ${l.figN.replace(' de Navidad', '')} ${money(l.figP)}`, .8, { left: 64, top: 1110, width: 960, 'font-size': 36, color: l.fg, opacity: .92 })); }),
    sc(17.2, 22, bg({ field: C.ink, tex: 'mar', texOp: .55, spot: [540, 300, 1100] }) + comma(760, y(1060), 420, 200, C.teal, .9) + spark(960, y(120), 44, C.yellow) +
      T('note', 'antes de pagar', .05, { left: 64, top: 0, 'font-size': 62, color: C.gold }) +
      T('h', 'Te confirmo la <i>fecha</i> de tu figura.', .15, { left: 64, top: 72, width: 950, 'font-size': 96, color: C.cream }) +
      T('tx', 'Las libretas llegan el 23 de diciembre. Las figuras las pinto a mano: antes de que pagues te digo si la tuya está lista o el día exacto en que te la entrego.', .4, { left: 64, top: 330, width: 930, color: C.cream, opacity: .92 }) +
      e('pop', .9, wa('Escríbeme por WhatsApp', C.tealD, C.cream), { left: 64, top: y(680) }) +
      T('tx', 'o pídelo en <b>esperanzaarcila.com</b>', 1.2, { left: 64, top: 830, color: C.cream, opacity: .9 }) +
      e('pop', 1.4, pp('combos desde', '$155.000', C.cream, C.ink, true), { left: 64, top: y(960) })),
  ] },
  v4: { slug: 'ea_video-04-hecho-a-mano', music: 'A Jazzy Little Christmas.mp4', ms: 60, dur: 22, scenes: () => [
    sc(0, 3.5, clip('manos-pincel') + shade +
      T('note', 'desde Cajicá', .2, { left: 64, top: 790, 'font-size': 64, color: C.gold }) +
      T('h', 'Todo empieza <i>con un pincel.</i>', .35, { left: 64, top: 870, width: 950, 'font-size': 104, color: C.cream })),
    sc(3.5, 7.0, clip('esperanza-pintando') + shade +
      T('note', 'Esperanza Arcila', .2, { left: 64, top: 790, 'font-size': 64, color: C.gold }) +
      T('h', 'Mis pinturas, <i>en la portada</i> de una libreta.', .35, { left: 64, top: 870, width: 950, 'font-size': 92, color: C.cream })),
    sc(7.0, 10.4, bg({ light: true, tex: 'mar', spot: [540, 620, 1100] }) + comma(-160, y(1080), 420, 16, C.yellow, .9) +
      T('h', 'Cuatro mundos <i>para elegir.</i>', .05, { left: 64, top: 0, width: 950, 'font-size': 96, color: C.ink }) +
      ORDEN.map((k, i) => { const x = 70 + (i % 2) * 480, yy = 230 + Math.floor(i / 2) * 480; return lib(LIB[k].f + '-portada', .2 + i * .15, x + 70, yy, 300, [-4, 4, 3, -3][i]) + T('note', LIB[k].n, .35 + i * .15, { left: x, top: yy + 404, width: 440, 'text-align': 'center', 'font-size': 48, color: C.ink2 }); }).join('')),
    sc(10.4, 13.8, bg({ light: true, tex: 'amarillo', spot: [540, 640, 1100] }) + comma(780, y(-120), 420, 168, C.pink, .85) +
      T('note', 'para estrenar 2027', .05, { left: 64, top: 0, 'font-size': 64, color: C.purple }) +
      T('h', 'Un año entero <i>por escribir.</i>', .15, { left: 64, top: 74, width: 950, 'font-size': 100, color: C.ink }) +
      lib('dinosaurio-interior', .3, 120, 380, 840, 2) +
      T('chips', '<span>80 hojas</span><span>19 × 14 cm</span><span>Portada plastificada</span>', .7, { left: 64, top: 1080, width: 960, color: C.ink })),
    sc(13.8, 17.0, clip('reno-detalle') + shade +
      T('note', 'agenda, diario o cuaderno de ideas', .15, { left: 64, top: 820, 'font-size': 58, color: C.gold }) +
      T('h', 'Un regalo que <i>se usa cada día.</i>', .3, { left: 64, top: 890, width: 950, 'font-size': 96, color: C.cream })),
    cierre(17.0, 22, { h: '$45.000 <i>cada una.</i>', sub: 'Solo 22 libretas · Hasta agotar existencias', tex: 'verde' }),
  ] },
};

const XCSS = `
.zoom{position:absolute;inset:0;border-radius:22px;overflow:hidden;border:14px solid #fffdf8;box-shadow:0 40px 70px -30px rgba(20,8,4,.7);background:#f6efe3}
.kb{position:absolute;inset:0;background-repeat:no-repeat}
.clip{position:absolute;inset:0;overflow:hidden}
.clip img{width:100%;height:100%;object-fit:cover;display:block}
.e{position:absolute;will-change:transform,opacity}
.sc .chips span{background:rgba(255,253,248,.55)}
`;
const JS = `
const ease=x=>x<=0?0:x>=1?1:1-Math.pow(1-x,3);
const eio=x=>x<=0?0:x>=1?1:.5-.5*Math.cos(Math.PI*x);
const XF=.42;
window.seek=async function(t){
  const waits=[];
  for(const s of document.querySelectorAll('.sc')){
    const a=+s.dataset.a,b=+s.dataset.b; const on=t>=a&&t<b+XF;
    s.style.visibility=on?'visible':'hidden'; if(!on)continue;
    const lt=t-a, D=b-a;
    // entrada como página que pasa: barrido de izquierda a derecha con sombra en el borde
    if(a>0&&lt<XF){const p=ease(lt/XF);s.style.clipPath='inset(0 '+((1-p)*100)+'% 0 0)';s.style.zIndex=2;s.style.boxShadow='none';
      let ed=s.querySelector(':scope>.edge');if(!ed){ed=document.createElement('div');ed.className='edge';ed.style.cssText='position:absolute;top:0;bottom:0;width:80px;background:linear-gradient(90deg,rgba(0,0,0,0),rgba(20,10,5,.35));pointer-events:none;z-index:99';s.appendChild(ed)}
      ed.style.left=(p*1080-80)+'px';ed.style.display='block'}
    else{s.style.clipPath='none';s.style.zIndex=1;const ed=s.querySelector(':scope>.edge');if(ed)ed.style.display='none'}
    for(const k of s.querySelectorAll('.kb')){const z0=+k.dataset.z0,z1=+k.dataset.z1;k.style.transform='scale('+(z0+(z1-z0)*eio(Math.min(1,lt/(D+XF))))+')'}
    for(const c of s.querySelectorAll('.clip')){const n=Math.max(1,Math.min(+c.dataset.max||999,Math.floor(lt*30)+(+c.dataset.n0)));const img=c.firstElementChild;const src=img.src.replace(/f-\\d{3}\\.jpg$/,'f-'+String(n).padStart(3,'0')+'.jpg');if(img.src!==src){img.src=src;waits.push(img.decode().catch(()=>{}))}
      img.style.transform='scale('+(1.0+.05*eio(Math.min(1,lt/(D+XF))))+')'}
    for(const e of s.querySelectorAll('.e')){
      const st=+e.dataset.t, d=+(e.dataset.d||.6), p=ease((lt-st)/d), fx=e.dataset.fx;
      let tr=e.dataset.base||'',op=1;
      if(fx==='up'){tr+=' translateY('+(44*(1-p))+'px)';op=p}
      else if(fx==='fade'){op=p}
      else if(fx==='pop'){tr+=' translateY('+(80*(1-p))+'px) scale('+(1.05-.05*p)+')';op=Math.min(1,p*1.7)}
      else if(fx==='flip'){const q=ease((lt-st)/.8);tr+=' perspective(1600px) rotateY('+(-80*(1-q))+'deg)';op=Math.min(1,q*2)}
      if(e.dataset.drift){const q=Math.max(0,lt-st);tr+=' translateY('+(-12*eio(Math.min(1,q/(D+XF))))+'px) scale('+(1+.035*eio(Math.min(1,q/(D+XF))))+')'}
      e.style.transform=tr;e.style.opacity=op;
    }
  }
  await Promise.all(waits);
};`;

// ---------- render ----------
const args = process.argv.slice(2);
const ids = (args[0] && !args[0].startsWith('--')) ? args[0].split(',') : Object.keys(V);
const fmts = ((args.find(a => a.startsWith('--fmt=')) || '--fmt=916,45').slice(6)).split(',');
const frameArg = (args.find(a => a.startsWith('--frame=')) || '').slice(8);
const conVoz = args.includes('--voz');
const br = await browser();
const QA = {};
for (const id of ids) for (const fmt of fmts) {
  const v = V[id]; HH = fmt === '916' ? 1920 : 1350; Y0 = fmt === '916' ? 300 : 57;
  const scenes = v.scenes();
  // las piezas animadas guardan su transformación base (rotate del style) en data-base
  let body = scenes.join('\n').replace(/<div class="e" ([^>]*?)style="([^"]*?)transform:([^;"]*)([^"]*)"/g, (m, at, s1, trf, s2) => `<div class="e" ${at}data-base="${trf}" style="${s1}${s2.replace(/^;/, '')}"`);
  body = body.split(pathToFileURL(path.join(ROOT, 'fotos/recortes')).href).join(pathToFileURL(path.join(HERE, '_rec')).href);
  const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><style>${CSS}${XCSS}</style></head><body><div class="cv" style="height:${HH}px">${body}</div><script>${JS}</script></body></html>`;
  mkdirSync(path.join(HERE, '_html'), { recursive: true });
  const hp = path.join(HERE, '_html', `${v.slug}_${fmt}.html`); writeFileSync(hp, html);
  const page = await br.newPage();
  await page.setViewport({ width: 1080, height: HH, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(hp).href, { waitUntil: 'networkidle0' });
  await page.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map(i => i.decode().catch(() => { }))); });
  // QA en la mitad final de cada escena (todo ya entró)
  const safe = fmt === '916' ? { x: 56, top: 269, bottom: 384 } : { x: 56, top: 40, bottom: 40 };
  const marks = scenes.map(s => { const a = +s.match(/data-a="([\d.]+)"/)[1], b = +s.match(/data-b="([\d.]+)"/)[1]; return +(b - .25).toFixed(2); });
  QA[`${v.slug}_${fmt}`] = [];
  for (const t of marks) { await page.evaluate(x => window.seek(x), t); const q = await page.evaluate(QA_JS(safe)); QA[`${v.slug}_${fmt}`].push({ t, ...q }); if (q.errores.length) console.log(v.slug, fmt, t, q.errores.join(' | ')); }
  if (frameArg) {
    for (const t of frameArg.split(',')) { await page.evaluate(x => window.seek(x), +t); await page.screenshot({ path: path.join(HERE, '_qa', `${v.slug}_${fmt}_${t}.jpg`), type: 'jpeg', quality: 80 }); }
    await page.close(); continue;
  }
  const N = Math.round(v.dur * FPS), raw = path.join(HERE, `_raw-${id}-${fmt}.mp4`);
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '12', '-pix_fmt', 'yuv420p', raw], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = 0; i < N; i++) { await page.evaluate(x => window.seek(x), i / FPS); const buf = await page.screenshot({ type: 'jpeg', quality: 93 }); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await page.close();
  // poster (cuadro de la escena 2) para el index
  spawnSync('ffmpeg', ['-v', 'error', '-y', '-ss', String(marks[0]), '-i', raw, '-frames:v', '1', '-vf', 'scale=540:-1', '-q:v', '4', path.join(OUT, `${v.slug}_${fmt === '916' ? '9x16' : '4x5'}.jpg`)]);
  const af = `atrim=start=${v.ms}:duration=${v.dur},asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.3,afade=t=out:st=${v.dur - 1.8}:d=1.8,aresample=48000`;
  const enc = ['-c:v', 'libx264', '-profile:v', 'high', '-level', '4.1', '-preset', 'slow', '-crf', '19', '-maxrate', '8M', '-bufsize', '16M', '-pix_fmt', 'yuv420p', '-r', '30', '-c:a', 'aac', '-b:a', '160k', '-ar', '48000', '-ac', '2', '-movflags', '+faststart'];
  const tag = fmt === '916' ? '9x16' : '4x5';
  const o = path.join(OUT, `${v.slug}_${tag}.mp4`);
  let r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', raw, '-i', MUS(v.music), '-filter_complex', `[0:v]format=yuv420p[v];[1:a]${af},volume=0.9[a]`, '-map', '[v]', '-map', '[a]', ...enc, '-t', String(v.dur), o], { stdio: 'inherit' });
  if (r.status) throw new Error('ffmpeg ' + id);
  console.log(path.basename(o), (statSync(o).size / 1048576).toFixed(2) + ' MB');
  // versión DEMO con la voz clonada en el cierre (solo interna)
  if (v.voz && conVoz && existsSync(VOZ)) {
    const cta = marks[marks.length - 1] - (scenes.length ? 0 : 0);
    const start = (+scenes[scenes.length - 1].match(/data-a="([\d.]+)"/)[1] + .5).toFixed(2);
    const od = path.join(OUT, `${v.slug}_${tag}_DEMO-voz-clonada-NO-PUBLICAR.mp4`);
    const lbl = path.join(HERE, '_qa', 'demo-label.png');
    { const pg = await br.newPage(); await pg.setViewport({ width: 1080, height: 120 }); await pg.setContent(`<style>body{margin:0;background:transparent}div{margin:22px 40px;padding:18px 26px;border-radius:14px;background:#B3261E;color:#fff;font:800 30px/1.2 Arial;text-align:center}</style><div>DEMO INTERNA · voz sintética · no publicar sin autorización escrita de Esperanza</div>`); await pg.screenshot({ path: lbl, omitBackground: true }); await pg.close(); }
    const fc = `[0:v][3:v]overlay=0:${fmt === '916' ? 150 : 1220}[v];[1:a]${af},volume=0.9[m];[2:a]aresample=48000,aformat=channel_layouts=stereo,adelay=${Math.round(start * 1000)}|${Math.round(start * 1000)},apad,volume=1.6,asplit[vo][vk];[m][vk]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=300[md];[md][vo]amix=inputs=2:duration=first:normalize=0[a]`;
    r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', raw, '-i', MUS(v.music), '-i', VOZ, '-i', lbl, '-filter_complex', fc, '-map', '[v]', '-map', '[a]', ...enc, '-t', String(v.dur), od], { stdio: 'inherit' });
    console.log(path.basename(od), r.status);
  }
}
await br.close();
writeFileSync(path.join(HERE, '_qa', `videos-${ids.join('-')}-${fmts.join('-')}.json`), JSON.stringify(QA, null, 1));
