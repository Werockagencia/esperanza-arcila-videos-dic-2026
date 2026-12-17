// Fotos reveladas de producto: recorte real (fotos/recortes) sobre fondo de estudio de papel cálido con la acuarela de las guardas.
// Sin texto. 4:5 (1080 × 1350) para redes y anuncios, y recortes livianos en WebP con transparencia para web y piezas.
// Uso: node fotos.mjs
import path from 'node:path';
import { readdirSync, mkdirSync } from 'node:fs';
import { LIB, ORDEN, fondo, libreta, doc, ROOT, req } from './comun.mjs';
import { browser, renderStill } from './render.mjs';
const sharp = req('sharp');
const H = 1350, pages = [];
const TEX = { arbol: 'arbol', colibri: 'verde', delfin: 'mar', dinosaurio: 'amarillo' };
for (const k of ORDEN) {
  const f = LIB[k].f;
  for (const lado of ['portada', 'contraportada', 'interior']) {
    const w = lado === 'interior' ? 900 : 640, x = (1080 - w) / 2, n = `${f}-${lado}`;
    const top = lado === 'interior' ? 300 : 210;
    pages.push({ name: `ea_libreta-${n}_4x5`, H, html: doc(fondo({ tex: TEX[k], light: true, spot: [540, 640, 1150] }) + libreta(n, x, top, w, 0), H) });
  }
}
// las cuatro juntas
pages.push({ name: 'ea_libretas-cuatro-juntas_4x5', H, html: doc(fondo({ tex: 'amarillo', light: true, spot: [540, 700, 1200] }) +
  libreta('dinosaurio-portada', 20, 420, 340, -9) + libreta('colibri-portada', 720, 420, 340, 9) +
  libreta('delfin-portada', 245, 380, 360, -3) + libreta('arbol-de-navidad-portada', 480, 370, 370, 4), H) });
const br = await browser();
await renderStill(br, pages, path.join(ROOT, 'fotos/reveladas'), { q: 92 });
await br.close();
// recortes livianos con transparencia (1600 px de ancho)
const SRC = path.join(ROOT, 'fotos/recortes'), DST = path.join(ROOT, 'fotos/recortes-web'); mkdirSync(DST, { recursive: true });
for (const f of readdirSync(SRC).filter(f => f.endsWith('.png')))
  await sharp(path.join(SRC, f)).resize(1600).webp({ quality: 88, alphaQuality: 95, effort: 5 }).toFile(path.join(DST, f.replace('.png', '.webp')));
console.log('listo');
