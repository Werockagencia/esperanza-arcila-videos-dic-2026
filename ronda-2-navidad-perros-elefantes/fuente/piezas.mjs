// Ronda 2 · carruseles 4:5 (1080 × 1350) e historias 9:16 (1080 × 1920).
// Uso: node piezas.mjs [c4,c5,h] ; las historias salen limpias en historias/ y con la zona del sticker marcada en historias/guia-stickers/
import path from 'node:path';
import { C, fondo, brand, pp, wa, el, comma, spark, dot, doc, px } from '../../fuente/comun.mjs';
import { browser, renderStill } from '../../fuente/render.mjs';
import { P, EQ, NOCHE, FECHA_LIMITE, figura, figuraW, figH, tag, XCSS2, SRCF, FRAME, ROOT2, money } from './r2.mjs';

const H45 = 1350, H916 = 1920;
const cnt = (i, n, color) => el('num', `${i}/${n}`, { right: 64, top: 70, color });
const card = (src, x, y, w, h, rot = 0, size = 'cover', pos = 'center') => `<div class="card" style="${px({ left: x, top: y, width: w, height: h, transform: `rotate(${rot}deg)` })}"><div class="im" style="background-image:url('${src}');background-size:${size};background-position:${pos}"></div></div>`;
const list = (items, x, y, w, color, dots, fs) => `<div class="list" style="${px({ left: x, top: y, width: w, color })}">${items.map((t, i) => `<div style="${fs ? `font-size:${fs}px` : ''}"><i style="background:${dots[i % dots.length]}"></i><span>${t}</span></div>`).join('')}</div>`;
const at = (x, y, html) => `<div style="${px({ position: 'absolute', left: x, top: y })}">${html}</div>`;
const T = (n, p, m, bg, fg) => `<div class="url" style="position:absolute;${px({ left: 0, top: 0 })}">${tag(n, p, m, bg, fg)}</div>`;
const tagAt = (x, y, k, bg, fg) => at(x, y, `<div class="url">${tag(P[k].n, P[k].p, P[k].m, bg, fg)}</div>`);
const stars = (pts, color) => pts.map(([x, y, s]) => spark(x, y, s, color, .9)).join('');
// mitades de color para perro contra elefante (borde diagonal)
const mitades = H => `<div class="split" style="left:0;width:1080px;clip-path:polygon(0 0,600px 0,480px 100%,0 100%)">${fondo({ field: EQ.perro.field, tex: EQ.perro.tex, spot: [280, H * .62, 900], H })}</div>
  <div class="split" style="left:0;width:1080px;clip-path:polygon(600px 0,100% 0,100% 100%,480px 100%)">${fondo({ field: EQ.elefante.field, tex: EQ.elefante.tex, spot: [800, H * .62, 900], H })}</div>`;
const panel = (x, y, w, h, inner) => `<div style="${px({ position: 'absolute', left: x, top: y, width: w, height: h, background: C.cream, 'border-radius': 30, 'box-shadow': '0 30px 60px -30px rgba(30,15,8,.6)' })}"></div>${inner}`;

// ---------------- C4 · Regalos hechos a mano por Esperanza (Navidad, 8 láminas: Papá Noel entra el 17 dic, pedido de David en el comité) ----------------
function c4() {
  const N = 8, S = [];
  S.push(fondo({ field: C.wine, tex: 'arbol', spot: [560, 900, 1100] }) +
    comma(760, -60, 440, 166, C.yellow, .9) + comma(-170, 1210, 380, 14, C.pink, .8) + stars([[960, 560, 46], [90, 640, 30], [1000, 700, 22]], C.gold) +
    brand(64, 56, C.cream) +
    el('note', 'Navidad 2026', { left: 64, top: 150, 'font-size': 62, color: C.gold }) +
    el('h', 'Regalos hechos <i>a mano</i> por Esperanza.', { left: 64, top: 222, width: 960, 'font-size': 104, color: C.cream }) +
    figura('arbol-01', 250, 1262, 600, -3) + figura('luna-01', 845, 1262, 410, 4) + figura('santa-01', 555, 1272, 620, 0));
  S.push(fondo({ tex: 'verde', light: true, spot: [540, 700, 1100] }) +
    comma(800, 1170, 400, 200, C.teal, .85) + spark(980, 330, 44, C.pink) +
    brand(64, 56, C.ink) + cnt(2, N, C.ink) +
    el('note', 'así nacen', { left: 64, top: 150, 'font-size': 62, color: C.purple }) +
    el('h', 'Pincelada <i>por pincelada.</i>', { left: 64, top: 222, width: 960, 'font-size': 100, color: C.ink }) +
    card(FRAME('esperanza-pintando', 60), 64, 470, 470, 640, -2) +
    el('tx', 'Parto de una figura en MDF y la pinto completamente a mano, con acrílicos, detalles metalizados y escarcha.', { left: 590, top: 480, width: 430, color: C.ink2 }) +
    el('note', 'no hay dos iguales', { left: 590, top: 860, 'font-size': 52, color: C.pink, transform: 'rotate(-3deg)' }) +
    card(FRAME('manos-pincel', 40), 610, 960, 400, 270, 3, 'cover', '50% 45%'));
  S.push(fondo({ field: C.wine, tex: 'arbol', spot: [760, 760, 1000] }) +
    comma(-170, 1180, 400, 12, C.orange, .85) + stars([[960, 250, 44], [880, 330, 22]], C.gold) +
    brand(64, 56, C.cream) + cnt(3, N, C.cream) +
    el('note', 'pintado a mano', { left: 64, top: 150, 'font-size': 62, color: C.gold }) +
    el('h', 'Árbol de<br>Navidad', { left: 64, top: 222, width: 520, 'font-size': 112, color: C.cream }) +
    el('fr', P.arbol.sig, { left: 64, top: 470, width: 420, 'font-size': 46, color: C.cream, opacity: .92 }) +
    figura('arbol-02', 770, 1262, 900, 2) +
    at(64, 990, pp('', money(P.arbol.p), C.cream, C.wine)) +
    el('tx', `${P.arbol.m} · base incluida`, { left: 64, top: 1150, 'font-size': 36, color: C.cream, opacity: .9 }));
  S.push(fondo({ tex: 'arbol', light: true, spot: [540, 700, 1100] }) +
    comma(830, 1250, 380, 200, C.pink, .85) +
    brand(64, 56, C.ink) + cnt(4, N, C.ink) +
    el('note', 'de cerca', { left: 64, top: 150, 'font-size': 62, color: C.wine }) +
    el('h', 'Ramas rojas y verdes, <i>una por una.</i>', { left: 64, top: 222, width: 960, 'font-size': 92, color: C.ink }) +
    card(SRCF(P.arbol.slug, 1), 64, 450, 560, 690, -2, '280%', '50% 64%') +
    figura('arbol-360-08', 830, 1060, 540, 3) +
    el('note', 'por detrás también', { left: 650, top: 1090, 'font-size': 46, color: C.ink2, transform: 'rotate(-3deg)' }) +
    `<div class="chips" style="${px({ left: 64, top: 1200, width: 960, color: C.wine })}">${P.arbol.sym.map(s => `<span>${s}</span>`).join('')}</div>`);
  S.push(fondo({ field: NOCHE, tex: 'mar', spot: [320, 860, 1000] }) +
    stars([[700, 230, 40], [960, 430, 26], [620, 380, 18], [980, 1180, 30], [880, 640, 16]], C.gold) + comma(820, 1210, 340, 196, C.teal, .8) +
    brand(64, 56, C.cream) + cnt(5, N, C.cream) +
    el('note', 'para las noches de diciembre', { left: 64, top: 150, 'font-size': 58, color: C.gold }) +
    el('h', 'Media Luna<br>Navideña', { left: 64, top: 222, width: 960, 'font-size': 112, color: C.cream }) +
    figura('luna-01', 330, 1262, 600, -2) +
    el('fr', P.luna.sig, { left: 620, top: 520, width: 400, 'font-size': 44, color: C.cream, opacity: .92 }) +
    at(620, 820, pp('', money(P.luna.p), C.cream, NOCHE, true)) +
    el('tx', `${P.luna.m}<br>base incluida`, { left: 620, top: 960, width: 400, 'font-size': 36, color: C.cream, opacity: .9 }));
  S.push(fondo({ field: C.tealD, tex: 'verde', spot: [770, 760, 1000] }) +
    comma(-170, 1180, 400, 12, C.pink, .85) + stars([[960, 250, 44], [880, 330, 22], [600, 700, 18]], C.gold) +
    brand(64, 56, C.cream) + cnt(6, N, C.cream) +
    el('note', 'Papá Noel, pintado a mano por mí', { left: 64, top: 150, 'font-size': 58, color: C.gold }) +
    el('h', 'Santa<br>Claus', { left: 64, top: 222, width: 520, 'font-size': 112, color: C.cream }) +
    el('fr', P.santa.sig, { left: 64, top: 470, width: 400, 'font-size': 46, color: C.cream, opacity: .92 }) +
    figura('santa-01', 770, 1262, 900, 2) +
    at(64, 990, pp('', money(P.santa.p), C.cream, C.tealD)) +
    el('tx', `${P.santa.m} · base incluida`, { left: 64, top: 1150, 'font-size': 36, color: C.cream, opacity: .9 }));
  S.push(fondo({ tex: 'amarillo', light: true, spot: [540, 1000, 1100] }) +
    comma(-210, 960, 380, 10, C.yellow, .9) + spark(980, 300, 44, C.wine) +
    brand(64, 56, C.ink) + cnt(7, N, C.ink) +
    el('note', 'lo que recibes', { left: 64, top: 150, 'font-size': 62, color: C.purple }) +
    el('h', 'Un regalo <i>que no se repite.</i>', { left: 64, top: 222, width: 960, 'font-size': 96, color: C.ink }) +
    list(['Obra original, pintada a mano', 'Certificado de autenticidad firmado por mí', 'Base para exhibirla', 'Empaque protegido'], 64, 460, 960, C.ink, [C.wine, C.teal, C.yellow, C.pink]) +
    figura('arbol-01', 250, 1262, 450, -3) + figura('luna-01', 840, 1262, 340, 4) + figura('santa-01', 550, 1270, 470, 0));
  S.push(fondo({ field: C.ink, tex: 'arbol', texOp: .55, spot: [540, 380, 1100] }) +
    comma(960, 1300, 300, 200, C.pink, .85) + stars([[980, 200, 40], [110, 230, 26]], C.gold) +
    brand(64, 56, C.cream) + cnt(8, N, C.cream) +
    figura('arbol-01', 270, 560, 380, -3) + figura('luna-01', 820, 560, 290, 4) + figura('santa-01', 545, 566, 400, 0) +
    el('h', 'Entrega<br>a domicilio <i>el 23 y 24.</i>', { left: 64, top: 610, width: 960, 'font-size': 92, color: C.cream }) +
    list(['Cajicá, Chía y Bogotá (el domicilio se cobra aparte)', 'Fuera de la Sabana, envío en enero como regalo de Año Nuevo'], 64, 820, 960, C.cream, [C.teal, C.yellow]) +
    at(64, 1010, wa('Escríbeme por WhatsApp', C.tealD, C.cream)) +
    el('tx', 'La pinto para ti. Cupos limitados para Navidad.', { left: 64, top: 1150, width: 950, color: C.cream, opacity: .92 }) +
    el('tx', `Árbol y Media Luna ${money(P.arbol.p)} · Santa Claus ${money(P.santa.p)}`, { left: 64, top: 1230, 'font-size': 36, color: C.gold }));
  return S;
}

// ---------------- C5 · ¿Perro o elefante? (5 láminas) ----------------
function c5() {
  const N = 5, S = [], ep = EQ.perro, ee = EQ.elefante;
  S.push(mitades(H45) +
    panel(64, 150, 952, 240, el('note', 'tú decides', { left: 104, top: 180, 'font-size': 60, color: C.pink }) +
      el('h', '¿Perro <i>o elefante?</i>', { left: 104, top: 250, width: 880, 'font-size': 116, color: C.ink })) +
    brand(64, 56, C.cream) +
    figuraW('perro-01', 285, 1262, 500, -2) + figuraW('multicolor-01', 800, 1262, 470, 2) +
    `<div class="chips" style="${px({ left: 64, top: 420, width: 960, color: C.ink })}"><span style="background:${C.cream}">Cuéntame en los comentarios</span></div>`);
  S.push(fondo({ field: ep.field, tex: ep.tex, spot: [540, 760, 1000] }) +
    comma(-210, 560, 380, 10, C.teal, .85) + spark(960, 380, 44, C.yellow) +
    brand(64, 56, ep.fg) + cnt(2, N, ep.fg) +
    el('note', 'equipo', { left: 64, top: 150, 'font-size': 62, color: ep.acc }) +
    el('h', 'Perro', { left: 64, top: 214, 'font-size': 140, color: ep.fg }) +
    el('fr', 'Fieles, elegantes y llenos de color.', { left: 64, top: 370, width: 920, 'font-size': 48, color: ep.fg, opacity: .92 }) +
    figuraW('perro-01', 290, 1050, 500, -2) + figuraW('galgo-01', 790, 1010, 470, 2) +
    tagAt(64, 1080, 'perro', C.cream, ep.field) + tagAt(560, 1080, 'galgo', C.cream, ep.field));
  S.push(fondo({ field: ee.field, tex: ee.tex, spot: [540, 760, 1000] }) +
    comma(860, 560, 380, 190, C.orange, .85) + spark(960, 380, 44, C.wine) +
    brand(64, 56, ee.fg) + cnt(3, N, ee.fg) +
    el('note', 'equipo', { left: 64, top: 150, 'font-size': 62, color: ee.acc }) +
    el('h', 'Elefante', { left: 64, top: 214, 'font-size': 140, color: ee.fg }) +
    el('fr', 'Buena suerte y protección para la casa.', { left: 64, top: 370, width: 920, 'font-size': 48, color: ee.fg, opacity: .92 }) +
    figura('elefante-02', 290, 1050, 560, -2) + figuraW('multicolor-01', 790, 1030, 480, 2) +
    tagAt(64, 1080, 'elefante', C.ink, C.cream) + tagAt(560, 1080, 'multicolor', C.ink, C.cream));
  const cells = [['perro', 'perro-01', ep.field], ['galgo', 'galgo-01', ep.field], ['elefante', 'elefante-02', C.wine], ['multicolor', 'multicolor-01', C.wine]];
  S.push(fondo({ tex: 'verde', light: true, spot: [540, 800, 1200] }) +
    comma(820, 1190, 380, 200, C.yellow, .9) +
    brand(64, 56, C.ink) + cnt(4, N, C.ink) +
    el('h', '¿Cuál pondrías <i>en tu casa?</i>', { left: 64, top: 150, width: 960, 'font-size': 96, color: C.ink }) +
    cells.map(([k, f, col], i) => { const x = 64 + (i % 2) * 488, yb = 700 + Math.floor(i / 2) * 430; const w = k === 'elefante' ? 240 : 360;
      return figuraW(f, x + 250, yb, w, 0) + at(x, yb - 310, `<div class="nb" style="background:${col};color:${C.cream}">${i + 1}</div>`) +
        el('tx', `${P[k].n} · ${money(P[k].p)}`, { left: x, top: yb + 14, width: 470, 'text-align': 'center', 'font-size': 32, color: C.ink2 }); }).join('') +
    el('note', 'comenta el número', { left: 64, top: 1240, 'font-size': 52, color: C.purple }));
  S.push(fondo({ field: C.ink, tex: 'mar', texOp: .55, spot: [540, 330, 1100] }) +
    comma(780, 1170, 400, 200, C.purple, .9) + spark(990, 560, 40, C.yellow) +
    brand(64, 56, C.cream) + cnt(5, N, C.cream) +
    figuraW('perro-01', 175, 470, 250, -3) + figuraW('galgo-01', 420, 470, 230, 2) + figuraW('elefante-02', 655, 470, 200, -2) + figuraW('multicolor-01', 890, 470, 240, 3) +
    el('h', 'Escríbeme <i>perro</i> o <i>elefante.</i>', { left: 64, top: 530, width: 960, 'font-size': 92, color: C.cream }) +
    el('tx', 'La pinto yo, a mano: te muestro la pieza por todos sus lados y te digo el día en que te la entrego.', { left: 64, top: 740, width: 950, color: C.cream, opacity: .92 }) +
    at(64, 950, wa('Escríbeme por WhatsApp', C.tealD, C.cream)) +
    el('tx', 'Pintadas a mano en Cajicá · certificado firmado', { left: 64, top: 1110, width: 950, 'font-size': 36, color: C.gold }));
  return S;
}

// ---------------- Historias 9:16 ----------------
// zona de sticker (se deja libre en la versión final; en la guía se marca con borde punteado)
const stk = (g, x, y, w, h, txt) => g ? `<div class="stk" style="${px({ position: 'absolute', left: x, top: y, width: w, height: h })}">${txt}</div>` : '';
function historias(g) {
  const H = H916, ep = EQ.perro, ee = EQ.elefante, out = [];
  out.push(['ea_historia-01-navidad-encuesta', fondo({ field: C.wine, tex: 'arbol', spot: [540, 900, 1100], H }) +
    comma(780, 140, 420, 166, C.yellow, .9) + comma(-170, 1700, 380, 14, C.pink, .8) + stars([[960, 640, 44], [90, 700, 28]], C.gold) +
    el('note', 'ayúdame a elegir', { left: 64, top: 300, 'font-size': 62, color: C.gold }) +
    el('h', '¿Árbol <i>o Media Luna?</i>', { left: 64, top: 372, width: 960, 'font-size': 108, color: C.cream }) +
    figura('arbol-01', 300, 1140, 520, -2) + figura('luna-01', 790, 1140, 390, 3) +
    at(120, 1170, pp('', money(P.arbol.p), C.cream, C.wine, true)) + at(610, 1170, pp('', money(P.luna.p), C.cream, C.wine, true)) +
    stk(g, 190, 1320, 700, 200, 'Sticker de ENCUESTA<br>Árbol · Media Luna')]);
  out.push(['ea_historia-02-navidad-cuenta-regresiva', fondo({ field: NOCHE, tex: 'mar', spot: [540, 980, 1100], H }) +
    stars([[960, 330, 40], [860, 420, 18], [110, 820, 30], [990, 900, 22]], C.gold) + comma(800, 1660, 380, 196, C.teal, .8) +
    el('note', 'entrega a domicilio el 23 y 24', { left: 64, top: 300, 'font-size': 60, color: C.gold }) +
    el('h', 'Última semana <i>para pedir.</i>', { left: 64, top: 372, width: 960, 'font-size': 110, color: C.cream }) +
    el('tx', `Pedidos hasta el ${FECHA_LIMITE.corta}, ${FECHA_LIMITE.hora}`, { left: 64, top: 610, width: 940, 'font-size': 44, color: C.cream }) +
    el('tx', 'Las pinto yo, a mano. Cupos limitados.', { left: 64, top: 740, width: 940, 'font-size': 40, color: C.gold }) +
    figura('arbol-01', 250, 1230, 380, -3) + figura('luna-01', 840, 1230, 290, 4) + figura('santa-01', 545, 1236, 400, 0) +
    stk(g, 140, 1270, 800, 240, 'Sticker de CUENTA REGRESIVA<br>' + FECHA_LIMITE.corta + ', ' + FECHA_LIMITE.hora)]);
  out.push(['ea_historia-03-navidad-whatsapp', fondo({ tex: 'mar', light: true, spot: [540, 900, 1200], H }) +
    comma(-170, 300, 400, 14, C.teal, .85) + spark(980, 640, 44, C.wine) +
    el('note', 'Cajicá, Chía y Bogotá', { left: 64, top: 300, 'font-size': 62, color: C.tealD }) +
    el('h', 'Te la entrego <i>a domicilio.</i>', { left: 64, top: 372, width: 960, 'font-size': 110, color: C.ink }) +
    figura('luna-02', 560, 1130, 520, 2) +
    at(64, 1160, pp('Media Luna', money(P.luna.p), NOCHE, C.cream, true)) +
    at(64, 1300, wa('Escríbeme por WhatsApp', C.tealD, C.cream)) +
    stk(g, 300, 1440, 480, 90, 'Sticker de ENLACE a WhatsApp')]);
  out.push(['ea_historia-04-perro-o-elefante-encuesta', mitades(H) +
    panel(64, 300, 952, 240, el('note', 'tú decides', { left: 104, top: 326, 'font-size': 60, color: C.pink }) +
      el('h', '¿Perro <i>o elefante?</i>', { left: 104, top: 396, width: 880, 'font-size': 112, color: C.ink })) +
    figuraW('perro-01', 285, 1230, 500, -2) + figuraW('multicolor-01', 800, 1230, 470, 2) +
    stk(g, 190, 1300, 700, 200, 'Sticker de ENCUESTA<br>Perro · Elefante')]);
  out.push(['ea_historia-05-equipo-perro', fondo({ field: ep.field, tex: ep.tex, spot: [540, 900, 1000], H }) +
    comma(800, 160, 420, 166, C.teal, .85) + spark(960, 560, 44, C.yellow) +
    el('note', 'equipo perro', { left: 64, top: 300, 'font-size': 62, color: ep.acc }) +
    el('h', 'Fieles <i>y elegantes.</i>', { left: 64, top: 372, width: 960, 'font-size': 110, color: ep.fg }) +
    figuraW('perro-01', 290, 1080, 500, -2) + figuraW('galgo-01', 790, 1040, 470, 2) +
    tagAt(64, 1110, 'perro', C.cream, ep.field) + tagAt(560, 1110, 'galgo', C.cream, ep.field) +
    stk(g, 190, 1360, 700, 160, 'Sticker DESLIZADOR DE EMOJI<br>¿Cuánto te gusta?')]);
  out.push(['ea_historia-06-equipo-elefante', fondo({ field: ee.field, tex: ee.tex, spot: [540, 900, 1000], H }) +
    comma(860, 1580, 380, 190, C.orange, .85) + spark(960, 560, 44, C.wine) +
    el('note', 'equipo elefante', { left: 64, top: 300, 'font-size': 62, color: ee.acc }) +
    el('h', 'Buena suerte <i>para la casa.</i>', { left: 64, top: 372, width: 960, 'font-size': 106, color: ee.fg }) +
    figura('elefante-02', 290, 1000, 400, -2) + figuraW('multicolor-01', 790, 990, 470, 2) +
    tagAt(64, 1030, 'elefante', C.ink, C.cream) + tagAt(560, 1030, 'multicolor', C.ink, C.cream) +
    at(64, 1270, wa('Escríbeme PERRO o ELEFANTE', C.tealD, C.cream)) +
    stk(g, 300, 1420, 480, 100, 'Sticker de ENLACE a WhatsApp')]);
  return out;
}

const args = process.argv.slice(2);
const want = args.length ? args[0].split(',') : ['c4', 'c5', 'h'];
const br = await browser();
const qa = {};
const page45 = (name, S, dir) => S.map((body, i) => ({ name: `${name}_${String(i + 1).padStart(2, '0')}`, html: doc(body, H45, XCSS2), H: H45 }));
if (want.includes('c4')) Object.assign(qa, await renderStill(br, page45('ea_c4-regalos-hechos-a-mano', c4()), path.join(ROOT2, 'carruseles/c4-regalos-hechos-a-mano')));
if (want.includes('c5')) Object.assign(qa, await renderStill(br, page45('ea_c5-perro-o-elefante', c5()), path.join(ROOT2, 'carruseles/c5-perro-o-elefante')));
if (want.includes('h')) {
  const safe = { x: 56, top: 269, bottom: 384 };
  Object.assign(qa, await renderStill(br, historias(false).map(([name, body]) => ({ name, html: doc(body, H916, XCSS2), H: H916, safe })), path.join(ROOT2, 'historias')));
  await renderStill(br, historias(true).map(([name, body]) => ({ name: name + '_guia', html: doc(body, H916, XCSS2), H: H916, safe })), path.join(ROOT2, 'historias/guia-stickers'), { q: 80 });
}
await br.close();
const errs = Object.entries(qa).filter(([, v]) => v.errores.length);
console.log(errs.length ? 'QA con errores: ' + errs.length : 'QA ok', 'letra mínima', Math.min(...Object.values(qa).map(v => v.minFont)));
