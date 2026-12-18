// Ronda 2 · contenidos orgánicos de Navidad y de la prueba perros contra elefantes (17 dic 2026).
// Usa el mismo sistema de la ronda 1 (../../fuente/comun.mjs): Fraunces, Manrope y Caveat del tema, fondos con la acuarela
// de las guardas de las libretas, fibra de papel y comas de pincel del isotipo.
// Las figuras son recortes locales (rembg, MIT) de la sesión 360 ya revelada (_fotos-sesion/editadas/productos).
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import { C, px, money } from '../../fuente/comun.mjs';
export const HERE2 = import.meta.dirname;
export const ROOT2 = path.resolve(HERE2, '..');
const REC = path.join(HERE2, 'recortes');
export const FB = n => JSON.parse(readFileSync(path.join(REC, n + '.json'), 'utf8'));
export const FIG = n => pathToFileURL(path.join(REC, n + '.webp')).href;
export const SRCF = (slug, i) => pathToFileURL(path.resolve(HERE2, '../../../_fotos-sesion/editadas/productos', slug, 'galeria', `${slug}-0${i}.webp`)).href;
export const FRAME = (clip, i) => pathToFileURL(path.resolve(HERE2, '../../fuente/_frames', clip, `f-${String(i).padStart(3, '0')}.jpg`)).href;

// Fecha límite de pedidos con entrega a domicilio: CONFIRMADA por Esperanza (17 dic, 9:41 p. m.). El domicilio se cobra aparte.
// Si cambia, se cambia aquí y se regenera la historia 02 (node piezas.mjs h2).
export const FECHA_LIMITE = { corta: 'martes 22 de diciembre', hora: '6\u00a0p.\u00a0m.' };

// Precios de la tienda en vivo (catalogo-navidad-2026/data/productos.json, 17 dic 2026) y medidas de la ficha.
export const P = {
  arbol: { n: 'Árbol de Navidad', slug: 'arbol-de-navidad-pintado-a-mano-en-madera', p: 127500, m: '17,5 × 12 cm', sig: 'La esperanza, la vida y los nuevos comienzos.', sym: ['Unión familiar', 'Gratitud', 'Amor', 'Paz'] },
  luna: { n: 'Media Luna Navideña', slug: 'media-luna-navidena-pintada-a-mano-en-madera', p: 127500, m: '16 × 14,5 cm', sig: 'Los ciclos de la vida y la esperanza de un nuevo amanecer.', sym: ['Esperanza', 'Paz', 'Ilusión', 'Gratitud'] },
  santa: { n: 'Santa Claus', slug: 'santa-claus-pintado-a-mano-en-madera', p: 150000, m: '15,5 × 9 cm', sig: 'La alegría de dar sin esperar nada a cambio.', sym: ['Generosidad', 'Ilusión', 'Familia', 'Alegría'] },
  perro: { n: 'Perro Sentado', slug: 'perro-sentado-pintado-a-mano', p: 190000, m: '15,5 × 16 cm' },
  galgo: { n: 'Galgo', slug: 'galgo-decorativo-pintado-a-mano-en-madera', p: 190000, m: '16 × 20 cm' },
  elefante: { n: 'Elefante', slug: 'elefante-pintado-a-mano-en-madera', p: 150000, m: '18 × 15 cm' },
  multicolor: { n: 'Elefante Multicolor', slug: 'elefante-multicolor-pintado-a-mano-en-madera', p: 147500, m: '12 × 16 cm' },
};
export const NOCHE = '#1C3A5E';   // azul de la marca (#3E7CC0) en sombra: las noches de diciembre de la Media Luna
export const EQ = { perro: { field: C.purple, fg: C.cream, acc: C.gold, tex: 'mar' }, elefante: { field: C.yellow, fg: C.ink, acc: C.wine, tex: 'amarillo' } };
export { money };

/* Figura recortada: la caja de la pieza cae con su base centrada en cx y su borde de abajo en bottom, con alto h. */
export function figura(n, cx, bottom, h, rot = 0, sombra = true) {
  const b = FB(n), s = h / (b.by1 - b.by0), w = (b.bx1 - b.bx0) * s;
  const x = cx - w / 2, y = bottom - h;
  return `<div class="pz" style="${px({ position: 'absolute', left: Math.round(x), top: Math.round(y), width: Math.round(w), height: Math.round(h), transform: `rotate(${rot}deg)`, 'transform-origin': '50% 95%' })}">
    ${sombra ? `<div class="contact" style="${px({ left: -w * .08, top: h - h * .035, width: w * 1.16, height: h * .075 })}"></div>` : ''}
    <img class="prod" src="${FIG(n)}" style="${px({ left: -b.bx0 * s, top: -b.by0 * s, width: b.CW * s, height: b.CH * s })}"></div>`;
}
export const figW = (n, h) => { const b = FB(n); return (b.bx1 - b.bx0) * h / (b.by1 - b.by0); };

/* Giro 360: todas las tomas en el lienzo original (la cámara no se movió), alineadas por la toma 1. */
// frames: número de tomas o lista de las tomas que se usan (se saltan las que el recorte no resolvió bien)
export function giro(k, cx, bottom, h, frames) {
  const list = Array.isArray(frames) ? frames : Array.from({ length: frames }, (_, i) => i + 1);
  const f1 = FB(`${k}-360-01`), s = h / (f1.by1 - f1.by0);
  const ax = f1.ox + (f1.bx0 + f1.bx1) / 2, ay = f1.oy + f1.by1;
  const L = cx - ax * s, T = bottom - ay * s;
  let imgs = '';
  list.forEach((i, j) => {
    const b = FB(`${k}-360-${String(i).padStart(2, '0')}`);
    imgs += `<img class="prod" data-i="${j}" src="${FIG(`${k}-360-${String(i).padStart(2, '0')}`)}" style="${px({ left: b.ox * s, top: b.oy * s, width: b.CW * s, height: b.CH * s, display: j === 0 ? 'block' : 'none' })}">`;
  });
  const w = (f1.bx1 - f1.bx0) * s;
  return `<div class="contact" style="${px({ left: cx - w * .62, top: bottom - h * .03, width: w * 1.24, height: h * .07 })}"></div><div class="spin" data-n="${list.length}" style="${px({ position: 'absolute', left: Math.round(L), top: Math.round(T), width: Math.round(f1.OW * s), height: Math.round(f1.OH * s) })}">${imgs}</div>`;
}

export const tag = (nombre, precio, medida, bg, fg) => `<div class="tag" style="${px({ background: bg, color: fg })}"><span>${nombre}</span><b>${money(precio)}</b>${medida ? `<em>${medida}</em>` : ''}</div>`;
export const XCSS2 = `
.tag{display:inline-flex;flex-direction:column;align-items:flex-start;gap:8px;padding:20px 30px 22px;border-radius:28px;white-space:nowrap;box-shadow:0 18px 40px -16px rgba(30,15,8,.45)}
.tag span{font:700 34px/1 Manrope}
.tag b{font:700 70px/.92 Fraunces;font-variation-settings:"SOFT" 50,"WONK" 0;letter-spacing:-.035em}
.tag em{font:600 32px/1 Manrope;font-style:normal;opacity:.82}
.nb{display:flex;align-items:center;justify-content:center;width:84px;height:84px;border-radius:50%;font:700 52px/1 Fraunces;box-shadow:0 12px 26px -10px rgba(30,15,8,.5)}
.split{position:absolute;top:0;bottom:0;overflow:hidden}
.stk{border:5px dashed rgba(255,255,255,.95);border-radius:36px;background:rgba(0,0,0,.28);display:flex;align-items:center;justify-content:center;text-align:center;font:800 34px/1.25 Manrope;color:#fff;padding:20px;box-shadow:0 0 0 4px rgba(0,0,0,.25)}
`;
export const figH = (n, w) => { const b = FB(n); return (b.by1 - b.by0) * w / (b.bx1 - b.bx0); };
/* lo mismo que figura, pero por ancho (para las piezas apaisadas: perros y elefantes) */
export const figuraW = (n, cx, bottom, w, rot = 0, sombra = true) => figura(n, cx, bottom, figH(n, w), rot, sombra);
