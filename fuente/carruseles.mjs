// Carruseles de venta 4:5 (1080 × 1350). Uso: node carruseles.mjs [c1,c2,c3]
import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { C, LIB, ORDEN, money, fondo, libreta, libH, brand, pp, wa, el, comma, spark, dot, doc, A, px, ROOT, HERE } from './comun.mjs';
import { browser, renderStill } from './render.mjs';
const H = 1350;
const cnt = (i, n, color) => el('num', `${i}/${n}`, { right: 64, top: 70, color });
const card = (src, x, y, w, h, rot = 0, pos = 'center') => `<div class="card" style="${px({ left: x, top: y, width: w, height: h, transform: `rotate(${rot}deg)` })}"><div class="im" style="background-image:url('${src}');background-position:${pos}"></div></div>`;
const photo = (src, o) => `<div class="photo" style="${px(o)};background-image:url('${src}')"></div>`;

const ENTREGA = ['<b>Llegan el 23 de diciembre</b>', 'A domicilio el 23 y 24: Cajicá, Chía y Bogotá', 'Resto del país: primera semana de enero'];
const list = (items, x, y, w, color, dots) => `<div class="list" style="${px({ left: x, top: y, width: w, color })}">${items.map((t, i) => `<div><i style="background:${dots[i % dots.length]}"></i><span>${t}</span></div>`).join('')}</div>`;

// ---------------- C1 · 4 libretas, $45.000 ----------------
function c1() {
  const N = 7, S = [];
  S.push(fondo({ tex: 'amarillo', light: true, spot: [560, 900, 1100] }) +
    comma(720, -40, 460, 168, C.purple, .9) + spark(930, 360, 50, C.pink) + dot(985, 440, 20, C.orange) + comma(-150, 1180, 380, 12, C.teal, .85) +
    brand(64, 56, C.ink) +
    el('note', 'Páginas de Ensueño', { left: 64, top: 152, 'font-size': 60, color: C.purple }) +
    el('h', '4 libretas,', { left: 64, top: 226, 'font-size': 132, color: C.ink }) +
    el('h', '$45.000', { left: 58, top: 356, 'font-size': 196, color: C.purple, 'font-weight': 700, 'font-variation-settings': '"SOFT" 50,"WONK" 0', 'letter-spacing': '-.04em' }) +
    el('note', 'cada una', { left: 800, top: 452, 'font-size': 64, color: C.pink, transform: 'rotate(-6deg)' }) +
    libreta('dinosaurio-portada', 40, 660, 300, -9) + libreta('colibri-portada', 742, 660, 300, 9) +
    libreta('delfin-portada', 262, 630, 315, -3) + libreta('arbol-de-navidad-portada', 504, 620, 320, 4) +
    el('note', 'desliza y elige la tuya', { left: 64, top: 1240, 'font-size': 52, color: C.ink2 }));
  ORDEN.forEach((k, i) => {
    const l = LIB[k], dark = l.fg === C.cream;
    S.push(fondo({ field: l.field, tex: l.tex, spot: [720, 640, 1000] }) +
      comma(780, 1120, 420, 196, l.deco[0], .9) + spark(70, 1010, 46, l.deco[1]) + dot(140, 1060, 18, l.deco[2]) +
      brand(64, 56, l.fg) + cnt(i + 2, N, l.fg) +
      libreta(l.f + '-contraportada', 650, 268, 370, 9) +
      libreta(l.f + '-portada', 440, 300, 500, -4) +
      el('note', 'libreta', { left: 64, top: 168, 'font-size': 66, color: l.acc }) +
      el('h', l.n.replace('de Navidad', 'de<br>Navidad'), { left: 64, top: 236, width: 420, 'font-size': 92, color: l.fg }) +
      el('fr', l.frase, { left: 64, top: k === 'arbol' ? 450 : 358, width: 360, 'font-size': 44, color: l.fg, opacity: .92 }) +
      el('note', 'portada', { left: 470, top: 946, 'font-size': 44, color: l.fg, opacity: .8, transform: 'rotate(-4deg)' }) +
      el('note', 'contraportada', { left: 730, top: 196, 'font-size': 44, color: l.fg, opacity: .8, transform: 'rotate(5deg)' }) +
      `<div style="${px({ position: 'absolute', left: 64, top: 1090 })}">${pp('', '$45.000', dark ? C.cream : C.ink, dark ? l.field : C.cream)}</div>` +
      el('tx', '80 hojas · 19 × 14 cm · portada plastificada', { left: 64, top: 1238, 'font-size': 36, color: l.fg, opacity: .9 }));
  });
  S.push(fondo({ tex: 'verde', light: true, spot: [540, 720, 1100] }) +
    comma(820, 1160, 400, 200, C.yellow, .9) + spark(960, 300, 46, C.pink) +
    brand(64, 56, C.ink) + cnt(6, N, C.ink) +
    el('note', 'por dentro', { left: 64, top: 160, 'font-size': 64, color: C.purple }) +
    el('h', '80 hojas para<br>todo el año.', { left: 64, top: 230, 'font-size': 100, color: C.ink }) +
    libreta('delfin-interior', 150, 480, 780, -2) +
    `<div class="chips" style="${px({ left: 64, top: 1190, width: 960, color: C.ink })}"><span>19 × 14 cm</span><span>Hojas rayadas</span><span>Portada plastificada</span></div>`);
  S.push(fondo({ field: C.ink, tex: 'arbol', spot: [540, 380, 1100], texOp: .55 }) +
    comma(760, 1140, 420, 200, C.purple, .9) + spark(960, 560, 44, C.yellow) +
    brand(64, 56, C.cream) + cnt(7, N, C.cream) +
    ORDEN.map((k, i) => libreta(LIB[k].f + '-portada', 66 + i * 240, 160 + (i % 2) * 26, 220, [-6, 3, -3, 6][i])).join('') +
    el('h', 'Solo <i>22</i> libretas.', { left: 64, top: 520, 'font-size': 104, color: C.cream }) +
    list(ENTREGA, 64, 660, 950, C.cream, [C.teal, C.pink, C.yellow]) +
    `<div style="${px({ position: 'absolute', left: 64, top: 900 })}">${wa('Escríbeme por WhatsApp', C.tealD, C.cream)}</div>` +
    el('tx', 'o pídela en <b>esperanzaarcila.com</b>', { left: 64, top: 1050, color: C.cream, opacity: .9 }) +
    el('tx', '$45.000 cada una · Hasta agotar existencias', { left: 64, top: 1230, 'font-size': 36, color: C.gold }));
  return S;
}

// ---------------- C2 · Juntas, menos ----------------
function c2() {
  const N = 6, S = [];
  S.push(fondo({ tex: 'verde', light: true, spot: [560, 880, 1100] }) +
    comma(760, -30, 440, 166, C.teal, .9) + spark(110, 1150, 48, C.pink) + dot(180, 1210, 18, C.orange) +
    brand(64, 56, C.ink) +
    el('note', 'libreta y su figura hermana', { left: 64, top: 150, 'font-size': 58, color: C.tealD }) +
    el('h', 'Juntas, <i>menos.</i>', { left: 64, top: 222, 'font-size': 140, color: C.ink }) +
    card(A.fig('colibri'), 560, 470, 420, 560, 5) +
    libreta('colibri-portada', 130, 560, 430, -6) +
    `<div style="${px({ position: 'absolute', left: 600, top: 1110, transform: 'rotate(-3deg)' })}">${pp('', '10 % menos', C.purple, C.cream, true)}</div>` +
    el('note', 'desliza y mira los combos', { left: 64, top: 1250, 'font-size': 50, color: C.ink2 }));
  ORDEN.forEach((k, i) => {
    const l = LIB[k], dark = l.fg === C.cream;
    S.push(fondo({ field: l.field, tex: l.tex, spot: [600, 640, 1000] }) +
      comma(850, 1236, 300, 200, l.deco[0], .85) + spark(470, 300, 46, l.deco[1]) +
      brand(64, 56, l.fg) + cnt(i + 2, N, l.fg) +
      el('note', 'combo', { left: 64, top: 150, 'font-size': 62, color: l.acc }) +
      el('h', l.combo, { left: 64, top: 212, 'font-size': 110, color: l.fg }) +
      card(A.fig(k), 560, 300, 430, 574, 4) +
      libreta(l.f + '-portada', 90, 400, 440, -5) +
      el('strike', 'Por separado <s>' + money(l.suma) + '</s>', { left: 64, top: 1010, color: l.fg, opacity: .85 }) +
      `<div style="${px({ position: 'absolute', left: 64, top: 1070 })}">${pp('juntas', money(l.cprice), dark ? C.cream : C.ink, dark ? l.field : C.cream)}</div>` +
      el('tx', `Libreta $45.000 + ${l.figN} ${money(l.figP)}`, { left: 64, top: 1228, width: 960, 'font-size': 36, color: l.fg, opacity: .92 }));
  });
  S.push(fondo({ field: C.ink, tex: 'mar', spot: [540, 420, 1100], texOp: .55 }) +
    comma(760, 1140, 420, 200, C.teal, .9) + spark(950, 300, 44, C.yellow) +
    brand(64, 56, C.cream) + cnt(6, N, C.cream) +
    el('note', 'antes de pagar', { left: 64, top: 170, 'font-size': 62, color: C.gold }) +
    el('h', 'Te confirmo la <i>fecha</i> de tu figura.', { left: 64, top: 240, width: 950, 'font-size': 96, color: C.cream }) +
    el('tx', 'Las libretas llegan el 23 de diciembre. Las figuras las pinto a mano: antes de que pagues te digo si la tuya está lista o el día exacto en que te la entrego.', { left: 64, top: 520, width: 930, color: C.cream, opacity: .92 }) +
    `<div style="${px({ position: 'absolute', left: 64, top: 860 })}">${wa('Escríbeme por WhatsApp', C.tealD, C.cream)}</div>` +
    el('tx', 'o pídelo en <b>esperanzaarcila.com</b>', { left: 64, top: 1010, color: C.cream, opacity: .9 }) +
    el('tx', 'Combos desde $155.000 · Hasta agotar existencias', { left: 64, top: 1230, 'font-size': 36, color: C.gold }));
  return S;
}

// ---------------- C3 · Un año por escribir ----------------
function c3() {
  const N = 5, S = [];
  S.push(photo(A.frame('manos-pincel', 60), { left: 0, top: 0, width: 1080, height: 1350, 'background-position': '50% 40%' }) +
    `<div class="L" style="background:linear-gradient(180deg,rgba(25,14,8,.55) 0%,rgba(25,14,8,0) 26%,rgba(25,14,8,0) 46%,rgba(25,14,8,.86) 78%)"></div><div class="L fiber" style="mix-blend-mode:overlay;opacity:.35"></div>` +
    brand(64, 56, C.cream) + cnt(1, N, C.cream) +
    el('note', 'para estrenar 2027', { left: 64, top: 846, 'font-size': 62, color: C.gold }) +
    el('h', 'Un año entero<br>por <i>escribir.</i>', { left: 64, top: 916, 'font-size': 124, color: C.cream }) +
    el('tx', 'Libretas con mis pinturas en la portada', { left: 64, top: 1196, 'font-size': 40, color: C.cream, opacity: .92 }));
  S.push(fondo({ tex: 'arbol', light: true, spot: [540, 600, 1100] }) +
    comma(780, 1150, 420, 194, C.orange, .85) + spark(110, 1180, 44, C.purple) +
    brand(64, 56, C.ink) + cnt(2, N, C.ink) +
    card(A.frame('esperanza-pintando', 50), 64, 160, 560, 760, -2, '50% 30%') +
    libreta('arbol-de-navidad-portada', 620, 560, 380, 6) +
    el('note', 'las pinto yo', { left: 680, top: 300, 'font-size': 64, color: C.purple, transform: 'rotate(-5deg)' }) +
    el('h', 'Cada portada nace de una <i>pintura mía.</i>', { left: 64, top: 1010, width: 760, 'font-size': 76, color: C.ink }) +
    el('tx', 'Arte original de Esperanza Arcila, Cajicá', { left: 64, top: 1240, 'font-size': 36, color: C.ink2 }));
  S.push(fondo({ tex: 'mar', light: true, spot: [540, 760, 1100] }) +
    comma(-170, 1210, 420, 14, C.yellow, .9) + spark(960, 1180, 46, C.teal) +
    brand(64, 56, C.ink) + cnt(3, N, C.ink) +
    el('h', 'Elige tu <i>mundo.</i>', { left: 64, top: 160, 'font-size': 110, color: C.ink }) +
    ORDEN.map((k, i) => { const x = 70 + (i % 2) * 480, y = 300 + Math.floor(i / 2) * 490; return libreta(LIB[k].f + '-portada', x + 55, y, 330, [-4, 4, 3, -3][i]) + el('note', LIB[k].n, { left: x, top: y + 440, width: 440, 'text-align': 'center', 'font-size': 50, color: C.ink2 }); }).join(''));
  S.push(fondo({ tex: 'amarillo', light: true, spot: [540, 760, 1100] }) +
    comma(780, -20, 420, 168, C.pink, .85) +
    brand(64, 56, C.ink) + cnt(4, N, C.ink) +
    el('note', 'agenda, diario o cuaderno de ideas', { left: 64, top: 160, 'font-size': 56, color: C.purple }) +
    el('h', 'Tuya para<br>todo <i>2027.</i>', { left: 64, top: 232, 'font-size': 104, color: C.ink }) +
    libreta('dinosaurio-interior', 150, 500, 780, 2) +
    `<div class="chips" style="${px({ left: 64, top: 1190, width: 960, color: C.ink })}"><span>80 hojas</span><span>19 × 14 cm</span><span>Portada plastificada</span></div>`);
  S.push(fondo({ field: C.ink, tex: 'verde', spot: [540, 380, 1100], texOp: .55 }) +
    comma(760, 1140, 420, 200, C.yellow, .9) + spark(960, 560, 44, C.pink) +
    brand(64, 56, C.cream) + cnt(5, N, C.cream) +
    ORDEN.map((k, i) => libreta(LIB[k].f + '-portada', 66 + i * 240, 160 + (i % 2) * 26, 220, [-6, 3, -3, 6][i])).join('') +
    el('h', '$45.000 <i>cada una.</i>', { left: 64, top: 520, 'font-size': 104, color: C.cream }) +
    list(['<b>Solo 22 libretas</b>, llegan el 23 de diciembre', 'A domicilio el 23 y 24: Cajicá, Chía y Bogotá', 'Resto del país: primera semana de enero'], 64, 660, 950, C.cream, [C.teal, C.pink, C.yellow]) +
    `<div style="${px({ position: 'absolute', left: 64, top: 900 })}">${wa('Escríbeme por WhatsApp', C.tealD, C.cream)}</div>` +
    el('tx', 'o pídela en <b>esperanzaarcila.com</b>', { left: 64, top: 1050, color: C.cream, opacity: .9 }));
  return S;
}

const SETS = { c1: ['ea_carrusel-01-cuatro-libretas', c1], c2: ['ea_carrusel-02-juntas-menos', c2], c3: ['ea_carrusel-03-un-ano-por-escribir', c3] };
const want = (process.argv[2] || 'c1,c2,c3').split(',');
const br = await browser();
const QA = {};
for (const k of want) {
  const [name, fn] = SETS[k]; const slides = fn();
  const pages = slides.map((b, i) => ({ name: `${name}_${String(i + 1).padStart(2, '0')}`, html: doc(b, H), H }));
  Object.assign(QA, await renderStill(br, pages, path.join(ROOT, 'carruseles', name)));
}
await br.close();
writeFileSync(path.join(HERE, '_qa', 'carruseles-' + want.join('-') + '.json'), JSON.stringify(QA, null, 1));
