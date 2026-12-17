// Sistema visual común de las piezas de venta de libretas (Esperanza Arcila, dic 2026).
// Tipografía real del tema esperanza-arcila (theme.json): Fraunces (SOFT, WONK), Manrope y Caveat.
// Fondos: nunca planos. Capas: color del mundo de cada libreta + acuarela real de las guardas de las libretas
// (pintura de Esperanza) + fibra de papel + luz detrás del producto + comas de pincel del isotipo.
// Producto: recorte real de la sesión del 11 nov (fotos/recortes), revelado sin cambiar su color.
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
export const HERE = import.meta.dirname;
export const ROOT = path.resolve(HERE, '..');
export const req = createRequire('C:/Users/USER - 001/Desktop/We Rock/Desarrollos Wordpress/Esperanza Arcila/esperanza-arcila-contenidos-dic-ene/package.json');
export const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const U = p => pathToFileURL(p).href;
export const A = {
  font: f => U(path.join(HERE, 'assets/fonts', f)),
  logo: U(path.join(HERE, 'assets/brand/logo-mark.png')),
  rec: n => U(path.join(ROOT, 'fotos/recortes', n + '.png')),
  fig: k => U(path.join(HERE, 'assets/fotos', `pieza-${k}.webp`)),
  tex: k => U(path.join(HERE, 'assets/tex', k + '.jpg')),
  frame: (clip, i) => U(path.join(HERE, '_frames', clip, `f-${String(i).padStart(3, '0')}.jpg`)),
};
export const BOX = n => JSON.parse(readFileSync(path.join(ROOT, 'fotos/recortes', n + '.json'), 'utf8'));

export const C = { cream: '#FBF6EE', paper: '#F4EBDD', ink: '#2B1D17', ink2: '#4A3A31', muted: '#76655A', purple: '#7A3E9A', wine: '#5C1F2E', teal: '#1FA898', tealD: '#0E7C70', pink: '#E8418A', orange: '#F06A1E', yellow: '#F2B11B', blue: '#3E7CC0', gold: '#FFD36B' };

// Mismos datos y precios que anuncios-libreta-dic-2026/datos.js (no contradecir)
export const LIB = {
  arbol: { n: 'Árbol de Navidad', f: 'arbol-de-navidad', frase: 'Para escribir la magia de la Navidad.', field: '#5C1F2E', fg: C.cream, acc: C.gold, tex: 'arbol', deco: [C.yellow, C.pink, C.orange],
    figN: 'Árbol de Navidad en madera', figP: 127500, combo: 'Navidad', suma: 172500, cprice: 155000 },
  colibri: { n: 'Colibrí', f: 'colibri', frase: 'Para anotar lo bueno de cada día.', field: '#0E7C70', fg: C.cream, acc: C.gold, tex: 'verde', deco: [C.yellow, C.pink, C.teal],
    figN: 'Colibrí en madera', figP: 150000, combo: 'Colibrí', suma: 195000, cprice: 175000 },
  delfin: { n: 'Delfín', f: 'delfin', frase: 'Para que tus ideas fluyan con alegría.', field: '#3E7CC0', fg: C.cream, acc: C.gold, tex: 'mar', deco: [C.purple, C.teal, C.yellow],
    figN: 'Delfín en madera', figP: 170000, combo: 'Delfín', suma: 215000, cprice: 193000 },
  dinosaurio: { n: 'Dinosaurio', f: 'dinosaurio', frase: 'Para imaginar en grande.', field: '#F2B11B', fg: C.ink, acc: C.wine, tex: 'amarillo', deco: [C.orange, C.teal, C.pink],
    figN: 'Dinosaurio en madera', figP: 170000, combo: 'Dinosaurio', suma: 215000, cprice: 193000 },
};
export const ORDEN = ['arbol', 'colibri', 'delfin', 'dinosaurio'];
export const money = n => '$' + n.toLocaleString('es-CO').replace(/,/g, '.');

export const px = o => Object.entries(o).filter(([, v]) => v !== undefined && v !== null && v !== false)
  .map(([k, v]) => `${k}:${typeof v === 'number' && !['z-index', 'opacity', 'line-height', 'font-weight', 'flex'].includes(k) ? v + 'px' : v}`).join(';');

// ---------- texturas ----------
// fibra de papel: ruido alargado (fibras) + ruido fino (poro del papel). No es grano de película.
const FIBER = "data:image/svg+xml," + encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600'><filter id='a'><feTurbulence type='fractalNoise' baseFrequency='.012 .22' numOctaves='3' seed='4'/><feColorMatrix values='0 0 0 0 .36 0 0 0 0 .27 0 0 0 0 .17 0 0 0 -1.6 1.05'/></filter><filter id='b'><feTurbulence type='fractalNoise' baseFrequency='.7' numOctaves='2' seed='9'/><feColorMatrix values='0 0 0 0 .3 0 0 0 0 .22 0 0 0 0 .14 0 0 0 -2.2 1.25'/></filter><rect width='600' height='600' filter='url(%23a)' opacity='.55'/><rect width='600' height='600' filter='url(%23b)' opacity='.5'/></svg>`);
const COMMA = 'M14 96C60 30 190 4 286 34c10 4 6 22-6 20C196 40 92 62 36 112c-12 10-30-2-22-16z';

export const CSS = `
@font-face{font-family:Fraunces;src:url(${A.font('Fraunces.ttf')}) format('truetype');font-weight:100 900;font-style:normal}
@font-face{font-family:Fraunces;src:url(${A.font('Fraunces-Italic.ttf')}) format('truetype');font-weight:100 900;font-style:italic}
@font-face{font-family:Manrope;src:url(${A.font('Manrope.ttf')}) format('truetype');font-weight:200 800}
@font-face{font-family:Caveat;src:url(${A.font('Caveat.ttf')}) format('truetype');font-weight:400 700}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#000;overflow:hidden}
.cv{position:relative;width:1080px;overflow:hidden;font-family:Manrope,sans-serif;-webkit-font-smoothing:antialiased;color:${C.ink}}
.cv>*,.sc>*{position:absolute}
.sc{position:absolute;inset:0;overflow:hidden}
.L{position:absolute;inset:0;pointer-events:none}
.wash{background-size:cover;background-position:center}
.fiber{background:url("${FIBER}") 0 0/600px 600px}
.vig{background:radial-gradient(120% 80% at 50% 50%,transparent 55%,rgba(30,15,8,.28) 100%)}
.deco{position:absolute;pointer-events:none}
.deco svg{display:block;width:100%;height:100%;overflow:visible}
.brand{display:flex;align-items:center;gap:14px;font:600 36px/1 Fraunces;font-variation-settings:"SOFT" 100,"WONK" 1;letter-spacing:-.01em;white-space:nowrap}
.brand img{width:60px;height:60px;display:block}
.h{font-family:Fraunces;font-weight:600;font-variation-settings:"SOFT" 100,"WONK" 1;letter-spacing:-.025em;line-height:.96;text-wrap:balance}
.h i{font-style:italic;font-weight:500}
.fr{font-family:Fraunces;font-style:italic;font-weight:400;font-variation-settings:"SOFT" 100,"WONK" 1;line-height:1.14;letter-spacing:-.01em}
.note{font-family:Caveat;font-weight:700;line-height:1;white-space:nowrap}
.tx{font:600 38px/1.3 Manrope}
.tx b{font-weight:800}
.num{font:700 30px/1 Manrope;letter-spacing:.02em;opacity:.75}
.pp{display:inline-flex;align-items:baseline;gap:18px;padding:22px 40px 24px 36px;border-radius:999px;white-space:nowrap;box-shadow:0 18px 40px -14px rgba(30,15,8,.45)}
.pp span{font:700 32px/1 Manrope}
.pp b{font:700 84px/.9 Fraunces;font-variation-settings:"SOFT" 50,"WONK" 0;letter-spacing:-.035em}
.pp.sm b{font-size:64px}
.strike{font:600 40px/1 Manrope;white-space:nowrap}.strike s{text-decoration-thickness:3px}
.wa{display:inline-flex;align-items:center;gap:20px;padding:26px 46px 26px 34px;border-radius:999px;white-space:nowrap;font:800 42px/1 Manrope;box-shadow:0 22px 46px -16px rgba(30,15,8,.5)}
.wa svg{width:56px;height:56px;flex:none}
.chips{display:flex;flex-wrap:wrap;gap:14px}
.chips span{font:700 32px/1 Manrope;padding:16px 26px;border-radius:999px;border:2.5px solid currentColor;white-space:nowrap}
.list{display:flex;flex-direction:column;gap:16px}
.list div{display:flex;gap:18px;align-items:baseline;font:600 38px/1.22 Manrope}
.list i{flex:none;width:16px;height:16px;border-radius:50%;transform:translateY(-6px)}
.prod{position:absolute;display:block;filter:drop-shadow(0 46px 44px rgba(35,18,8,.34)) drop-shadow(0 8px 10px rgba(35,18,8,.22))}
.contact{position:absolute;border-radius:50%;background:radial-gradient(closest-side,rgba(35,18,8,.42),rgba(35,18,8,0));}
.card{position:absolute;overflow:hidden;border-radius:10px;background:#fff;border:14px solid #fffdf8;box-shadow:0 2px 4px rgba(30,18,12,.12),0 40px 60px -26px rgba(30,18,12,.6)}
.card img,.card .im{width:100%;height:100%;object-fit:cover;display:block;background-size:cover;background-position:center}
.photo{position:absolute;overflow:hidden;background-size:cover;background-position:center}
.url{font:700 34px/1 Manrope;white-space:nowrap}
.bar{height:4px;border-radius:2px}
`;

// ---------- piezas ----------
export const WA = `<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3C8.8 3 3 8.6 3 15.6c0 2.5.7 4.8 2 6.8L3.3 29l6.8-1.7c1.8 1 3.8 1.5 5.9 1.5 7.2 0 13-5.6 13-12.6S23.2 3 16 3zm0 23.2c-1.9 0-3.7-.5-5.3-1.4l-.4-.2-4 1 1-3.8-.3-.4c-1.1-1.7-1.7-3.6-1.7-5.7C5.3 9.9 10.1 5.3 16 5.3s10.7 4.6 10.7 10.3S21.9 26.2 16 26.2z"/><path fill="currentColor" d="M21.6 18.6c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.5-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.6l-1-2.3c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.7s1.2 3.2 1.4 3.4c.2.2 2.4 3.6 5.8 5 .8.3 1.4.5 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.8-.7 2.1-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.6-.3z"/></svg>`;

export const comma = (x, y, w, rot, color, op = 1, flip = false) =>
  `<div class="deco" style="${px({ left: x, top: y, width: w, height: Math.round(w * .4), transform: `rotate(${rot}deg)${flip ? ' scaleX(-1)' : ''}`, opacity: op })}"><svg viewBox="0 0 300 120"><path d="${COMMA}" fill="${color}"/></svg></div>`;
export const spark = (x, y, s, color, op = 1) =>
  `<div class="deco" style="${px({ left: x, top: y, width: s, height: s, opacity: op })}"><svg viewBox="-1 -1 2 2"><path d="M0-1C.12-.12.12-.12 1 0 .12.12.12.12 0 1-.12.12-.12.12-1 0-.12-.12-.12-.12 0-1z" fill="${color}"/></svg></div>`;
export const dot = (x, y, d, color, op = 1) => `<div class="deco" style="${px({ left: x, top: y, width: d, height: d, 'border-radius': '50%', background: color, opacity: op })}"></div>`;

const shade = (hex, f) => { const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const t = f < 0 ? 0 : 255, p = Math.abs(f); r = Math.round((t - r) * p + r); g = Math.round((t - g) * p + g); b = Math.round((t - b) * p + b); return `rgb(${r},${g},${b})`; };

/* Fondo con capas.
   field: color base; tex: acuarela; light: fondo claro (papel) u oscuro; spot: [x,y,r] luz detrás del producto */
export function fondo({ field = '#FAF0DE', tex = 'amarillo', light = false, texOp, spot = [540, 700, 900], H = 1350 }) {
  const base = `radial-gradient(90% 60% at ${spot[0] / 10.8}% ${spot[1] / H * 100}%,${shade(field, light ? .55 : .14)} 0%,${field} 58%,${shade(field, light ? -.06 : -.26)} 100%)`;
  // la acuarela entra en gris (manchas y floraciones del pincel) para no cambiar el tono del mundo, y un toque de su color real
  return `<div class="L" style="background:${base}"></div>
  <div class="L wash" style="background-image:url('${A.tex(tex + (light ? '-w' : '-g'))}');mix-blend-mode:${light ? 'multiply' : 'soft-light'};opacity:${texOp ?? (light ? .7 : 1)}"></div>
  <div class="L wash" style="background-image:url('${A.tex(tex)}');mix-blend-mode:${light ? 'multiply' : 'overlay'};opacity:${light ? .1 : .14}"></div>
  <div class="L fiber" style="mix-blend-mode:${light ? 'multiply' : 'overlay'};opacity:${light ? .09 : .5}"></div>
  <div class="L" style="background:radial-gradient(${spot[2] / 2}px ${spot[2] / 2}px at ${spot[0]}px ${spot[1]}px,${light ? 'rgba(255,252,244,.85)' : 'rgba(255,236,200,.28)'},transparent)"></div>
  <div class="L vig" style="opacity:${light ? .3 : 1}"></div>`;
}

/* libreta recortada: la caja de la libreta (sin el margen del PNG) cae en x,y con ancho w */
export function libreta(name, x, y, w, rot = 0, extra = '', cls = '') {
  const b = BOX(name), s = w / (b.bx1 - b.bx0), W = b.CW * s, H = b.CH * s;
  const hb = (b.by1 - b.by0) * s;
  return `<div class="pz ${cls}" ${extra} style="${px({ left: x, top: y, width: w, height: Math.round(hb), transform: `rotate(${rot}deg)`, 'transform-origin': '50% 90%' })};position:absolute">
    <div class="contact" style="${px({ left: -w * .04, top: hb - hb * .035, width: w * 1.08, height: hb * .07 })}"></div>
    <img class="prod" src="${A.rec(name)}" style="${px({ left: -b.bx0 * s, top: -b.by0 * s, width: W, height: H })}"></div>`;
}
export const libH = (name, w) => { const b = BOX(name); return w * (b.by1 - b.by0) / (b.bx1 - b.bx0); };

export const brand = (x, y, color) => `<div class="brand" style="${px({ left: x, top: y, color })}"><img src="${A.logo}" alt="">Esperanza Arcila</div>`;
export const pp = (lbl, val, bg, fg, sm = false) => `<div class="pp ${sm ? 'sm' : ''}" style="${px({ background: bg, color: fg })}">${lbl ? `<span>${lbl}</span>` : ''}<b>${val}</b></div>`;
export const wa = (txt, bg, fg) => `<div class="wa" style="${px({ background: bg, color: fg })}">${WA}${txt}</div>`;
export const el = (cls, html, o = {}, attrs = '') => `<div class="${cls}" ${attrs} style="${px(o)}">${html}</div>`;
export const doc = (body, H, extraCss = '', js = '') => `<!doctype html><html lang="es"><head><meta charset="utf-8"><style>${CSS}${extraCss}</style></head><body><div class="cv" style="height:${H}px">${body}</div>${js ? `<script>${js}</script>` : ''}</body></html>`;
