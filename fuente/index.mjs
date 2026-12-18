// Genera ../index.html: vista previa local de videos, carruseles y fotos. Uso: node index.mjs
import { readdirSync, existsSync, writeFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { ROOT, A } from './comun.mjs';
const ls = (d, re) => existsSync(path.join(ROOT, d)) ? readdirSync(path.join(ROOT, d)).filter(f => re.test(f)).sort() : [];
const mb = f => (statSync(path.join(ROOT, f)).size / 1048576).toFixed(1) + ' MB';
const VID = [
  ['ea_video-01-libreta-arbol', 'Libreta héroe · Árbol de Navidad', 'Producto héroe para el anuncio de Navidad: detalle de la portada, portada y contraportada, interior, precio y cierre con entrega honesta. 20 s.'],
  ['ea_video-02-cuatro-libretas', '4 libretas, $45.000', 'Colección: las cuatro portadas con su mundo de color, "elige la tuya" y cierre. Para el anuncio madre de la campaña. 21 s.'],
  ['ea_video-03-juntas-menos', 'Juntas, menos · combos', 'Abre con la figura de colibrí real en video; los cuatro combos con precio tachado y precio de combo; cierre que promete confirmar la fecha de la figura antes del pago. 22 s.'],
  ['ea_video-04-hecho-a-mano', 'Hecho a mano · Un año por escribir', 'Esperanza pintando (sesión de octubre), las cuatro portadas, el interior, regalo de Año Nuevo y cierre. Para remarketing y público frío. 22 s.'],
];
const CAR = [
  ['ea_carrusel-01-cuatro-libretas', '01 · 4 libretas, $45.000', '7 láminas: portada, una por diseño con portada y contraportada, interior y cierre.'],
  ['ea_carrusel-02-juntas-menos', '02 · Juntas, menos', '6 láminas: portada, los cuatro combos con precio tachado y cierre honesto sobre la fecha de la figura.'],
  ['ea_carrusel-03-un-ano-por-escribir', '03 · Un año por escribir', '5 láminas: Esperanza pintando, las cuatro portadas, interior y cierre de Año Nuevo.'],
];
const vids = ls('videos', /\.mp4$/);
let h = `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Esperanza Arcila · Videos, carruseles y fotos de venta · dic 2026</title>
<style>
@font-face{font-family:Fraunces;src:url(fuente/assets/fonts/Fraunces.ttf);font-weight:100 900}
@font-face{font-family:Fraunces;src:url(fuente/assets/fonts/Fraunces-Italic.ttf);font-weight:100 900;font-style:italic}
@font-face{font-family:Manrope;src:url(fuente/assets/fonts/Manrope.ttf);font-weight:200 800}
@font-face{font-family:Caveat;src:url(fuente/assets/fonts/Caveat.ttf);font-weight:400 700}
*{box-sizing:border-box;margin:0;padding:0}
body{background:#F4EBDD url(fuente/assets/tex/amarillo-w.jpg) center/cover fixed;color:#2B1D17;font:500 17px/1.55 Manrope,system-ui,sans-serif}
main{max-width:1240px;margin:0 auto;padding:48px 24px 96px}
h1{font:600 clamp(38px,6vw,68px)/1 Fraunces;font-variation-settings:"SOFT" 100,"WONK" 1;letter-spacing:-.025em;margin:6px 0 14px}
h1 i{font-weight:500;color:#7A3E9A}
h2{font:600 34px/1.1 Fraunces;font-variation-settings:"SOFT" 100,"WONK" 1;margin:64px 0 8px;letter-spacing:-.015em}
h3{font:700 19px/1.3 Manrope;margin:0 0 4px}
.k{font:700 28px/1 Caveat;color:#7A3E9A}
.lead{max-width:760px;font-size:18px}
.warn{background:#fff7e6;border-left:5px solid #F2B11B;padding:14px 18px;border-radius:8px;margin:18px 0;max-width:900px}
.demo{background:#fdecea;border-left:5px solid #B3261E}
.grid{display:grid;gap:24px}
.v{grid-template-columns:repeat(auto-fill,minmax(270px,1fr))}
.box{background:rgba(255,253,248,.82);border-radius:16px;padding:16px;box-shadow:0 18px 40px -28px rgba(40,20,10,.5)}
video{width:100%;border-radius:10px;background:#111;display:block;margin-bottom:12px}
.row{display:flex;gap:14px;overflow-x:auto;padding:6px 2px 16px;scroll-snap-type:x mandatory}
.row img{height:420px;border-radius:8px;scroll-snap-align:start;box-shadow:0 14px 30px -20px rgba(40,20,10,.7)}
.f{grid-template-columns:repeat(auto-fill,minmax(180px,1fr))}
.f img{width:100%;border-radius:8px;display:block}
a{color:#0E7C70;font-weight:700}
small,.meta{color:#76655A;font-size:14px}
ul{margin:8px 0 0 20px}
@media(max-width:600px){.row img{height:300px}}
</style></head><body><main>
<div class="k">Esperanza Arcila · campaña de libretas · diciembre 2026</div>
<h1>Videos, carruseles y fotos <i>de venta</i></h1>
<p class="lead">Piezas para la campaña "Un regalo que empieza el año" (19 al 31 de diciembre) y para enero. Mismos precios y mensajes que los anuncios estáticos de <code>anuncios-libreta-dic-2026</code>: libreta $45.000, combos $155.000, $175.000, $193.000 y $193.000, 22 unidades, llegan el 23 de diciembre, entrega a domicilio el 23 y 24 en Cajicá, Chía y Bogotá, resto del país la primera semana de enero. Borrador interno de We Rock: nada se publica sin el OK de David y de Esperanza.</p>
<div class="warn"><b>Por confirmar con Esperanza en el comité:</b> el precio de $45.000 para las 22 (la tienda tiene $45.000 y $55.000 según las hojas), los precios redondos de los combos y si hay figuras listas para entregar el 23 y 24. Si algo cambia, se regenera todo con un comando (ver README).</div>
<div class="warn" style="border-color:#5C1F2E"><b>Nuevo, 17 de diciembre:</b> <a href="ronda-2-navidad-perros-elefantes/index.html">Ronda 2 · Navidad y perro contra elefante</a>. Contenido orgánico con las figuras pintadas a mano (Árbol de Navidad, Media Luna, perros y elefantes), porque las libretas llegan el 23.</div>
<h2>Videos verticales 9:16 y 4:5</h2>
<p class="meta">MP4 H.264, 1080 × 1920 y 1080 × 1350, 30 cuadros por segundo, AAC 48 kHz, listos para Meta. Texto dentro de la zona segura (fuera del 14 % de arriba y del 20 % de abajo en 9:16). Música: Meta Sound Collection.</p>
<div class="grid v">`;
for (const [s, t, d] of VID) for (const tag of ['9x16', '4x5']) {
  const f = `${s}_${tag}.mp4`; if (!vids.includes(f)) continue;
  h += `<div class="box"><video controls preload="none" playsinline poster="videos/${s}_${tag}.jpg" src="videos/${f}"></video><h3>${t} · ${tag.replace('x', ':')}</h3><p class="meta">${d}<br>${f} · ${mb('videos/' + f)}</p></div>`;
}
h += `</div>`;
const demos = vids.filter(f => f.includes('DEMO'));
h += `<h2>Voz clonada de Esperanza · demo interna</h2>
<div class="warn demo"><b>DEMO, no publicar sin autorización escrita de Esperanza.</b> CTA de 6 segundos generado en este computador con Chatterbox multilingüe (licencia MIT, gratis, sin servicios en línea), a partir de su audio de WhatsApp del 15 de diciembre. Dice: "Las libretas llegan el 23 de diciembre. Escríbeme por WhatsApp y te aparto la tuya." Cada video tiene su versión normal, sin la voz. Este demo y los audios no se suben al repositorio.</div>`;
h += demos.length ? `<div class="grid v">${demos.map(f => `<div class="box"><video controls preload="none" playsinline src="videos/${f}"></video><p class="meta">${f}</p></div>`).join('')}</div>` : `<p class="meta">El demo vive solo en la copia local de David (videos/*DEMO*.mp4).</p>`;
h += `<h2>Carruseles 4:5 (1080 × 1350)</h2>`;
for (const [d, t, s] of CAR) {
  const fs = ls('carruseles/' + d, /\.jpg$/);
  h += `<h3 style="margin-top:28px">${t}</h3><p class="meta">${s}</p><div class="row">${fs.map(f => `<img loading="lazy" src="carruseles/${d}/${f}" alt="${t}, lámina ${f.slice(-6, -4)}">`).join('')}</div>`;
}
h += `<h2>Fotos reveladas</h2><p class="meta">Recorte real de la sesión del 11 de noviembre, revelado con balance neutro (el color del producto no se toca), contraste editorial y fondo de papel cálido con la acuarela de las guardas. 1080 × 1350. Los recortes con transparencia están en <code>fotos/recortes-web</code> (1600 px, WebP).</p><div class="grid f">`;
h += ls('fotos/reveladas', /\.jpg$/).map(f => `<a href="fotos/reveladas/${f}"><img loading="lazy" src="fotos/reveladas/${f}" alt="${f}"></a>`).join('') + `</div>`;
h += `<p class="meta" style="margin-top:56px">We Rock · Video, Diseño y Dirección de arte · 17 de diciembre de 2026</p></main></body></html>`;
writeFileSync(path.join(ROOT, 'index.html'), h);
console.log('index.html', vids.length, 'videos');
