// Genera ../index.html de la ronda 2: reels, carruseles e historias. Uso: node index.mjs
import { readdirSync, existsSync, writeFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { ROOT2, FECHA_LIMITE } from './r2.mjs';
const ls = (d, re) => existsSync(path.join(ROOT2, d)) ? readdirSync(path.join(ROOT2, d)).filter(f => re.test(f)).sort() : [];
const mb = f => (statSync(path.join(ROOT2, f)).size / 1048576).toFixed(1) + ' MB';
const REEL = [
  ['ea_reel-01-navidad-hecho-a-mano', 'Reel 1 · Navidad hecha a mano', 'Esperanza pintando, el Árbol y la Media Luna girando 360 (tomas reales de la sesión), lo que incluye la compra y cierre con entrega a domicilio el 23 y 24. 18 s, sin voz.'],
  ['ea_reel-02-perro-o-elefante', 'Reel 2 · ¿Perro o elefante?', 'Pregunta, Perro Sentado y Galgo girando, Elefante, Elefante Multicolor girando y cierre "Comenta: ¿perro o elefante?". 19 s, sin voz.'],
];
const CAR = [
  ['c4-regalos-hechos-a-mano', 'Carrusel 4 · Regalos hechos a mano por Esperanza', '8 láminas: portada, proceso, Árbol, detalle del Árbol, Media Luna, Santa Claus (Papá Noel), lo que incluye y cierre a WhatsApp.'],
  ['c5-perro-o-elefante', 'Carrusel 5 · ¿Perro o elefante?', '5 láminas: pregunta, equipo perro, equipo elefante, votación numerada para comentar y cierre a WhatsApp.'],
];
const reels = ls('reels', /\.mp4$/);
const ads = ls('video-anuncios', /\.mp4$/);
const ADS = [
  ['ea_ad-esperanza-te-lo-cuenta', 'Esperanza te lo cuenta', '28 s. Ligado a la estrategia: ella cuenta en subtítulos (sin voz clonada) que pinta a mano, la Navidad a $127.500 con entrega a domicilio el 23 y 24, pocos cupos, y pregunta perro o elefante.'],
  ['ea_ad-navidad-c-habla-esperanza', 'Navidad C · habla Esperanza', '26,2 s. Con su voz real de la entrevista y subtítulos grandes: la Navidad en familia, la Media Luna y el Árbol girando, y el cierre con precio y WhatsApp.'],
  ['ea_ad-navidad-a-abre-esperanza', 'Navidad A · abre con Esperanza', '18 s. Pincel en primer plano, sus manos, ella pintando, giro del Árbol y de la Media Luna, cierre con precio y WhatsApp.'],
  ['ea_ad-navidad-b-abre-pieza', 'Navidad B · abre con la pieza', '16,3 s. El Árbol girando, luego Esperanza pintando, giro de la Media Luna y el mismo cierre.'],
  ['ea_ad-perros', 'Prueba A/B · Perros', '16,3 s. Esperanza pintando, giro del Perro Sentado, Galgo, cierre $190.000.'],
  ['ea_ad-elefantes', 'Prueba A/B · Elefantes', '16,3 s. Esperanza pintando, giro del Elefante Multicolor, Elefante, cierre desde $147.500.'],
];
let h = `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Esperanza Arcila · Ronda 2 · Navidad y perros contra elefantes · dic 2026</title>
<style>
@font-face{font-family:Fraunces;src:url(../fuente/assets/fonts/Fraunces.ttf);font-weight:100 900}
@font-face{font-family:Fraunces;src:url(../fuente/assets/fonts/Fraunces-Italic.ttf);font-weight:100 900;font-style:italic}
@font-face{font-family:Manrope;src:url(../fuente/assets/fonts/Manrope.ttf);font-weight:200 800}
@font-face{font-family:Caveat;src:url(../fuente/assets/fonts/Caveat.ttf);font-weight:400 700}
*{box-sizing:border-box;margin:0;padding:0}
body{background:#F4EBDD url(../fuente/assets/tex/arbol-w.jpg) center/cover fixed;color:#2B1D17;font:500 17px/1.55 Manrope,system-ui,sans-serif}
main{max-width:1240px;margin:0 auto;padding:48px 24px 96px}
h1{font:600 clamp(38px,6vw,68px)/1 Fraunces;font-variation-settings:"SOFT" 100,"WONK" 1;letter-spacing:-.025em;margin:6px 0 14px}
h1 i{font-weight:500;color:#5C1F2E}
h2{font:600 34px/1.1 Fraunces;font-variation-settings:"SOFT" 100,"WONK" 1;margin:64px 0 8px;letter-spacing:-.015em}
h3{font:700 19px/1.3 Manrope;margin:0 0 4px}
.k{font:700 28px/1 Caveat;color:#5C1F2E}
.lead{max-width:780px;font-size:18px}
.warn{background:#fff7e6;border-left:5px solid #F2B11B;padding:14px 18px;border-radius:8px;margin:18px 0;max-width:920px}
.grid{display:grid;gap:24px}
.v{grid-template-columns:repeat(auto-fill,minmax(280px,1fr))}
.box{background:rgba(255,253,248,.85);border-radius:16px;padding:16px;box-shadow:0 18px 40px -28px rgba(40,20,10,.5)}
video{width:100%;border-radius:10px;background:#111;display:block;margin-bottom:12px}
.row{display:flex;gap:14px;overflow-x:auto;padding:6px 2px 16px;scroll-snap-type:x mandatory}
.row img{height:420px;border-radius:8px;scroll-snap-align:start;box-shadow:0 14px 30px -20px rgba(40,20,10,.7)}
.st img{height:520px}
a{color:#0E7C70;font-weight:700}
small,.meta{color:#76655A;font-size:14px}
label{font:700 15px Manrope;cursor:pointer;display:inline-flex;gap:8px;align-items:center;margin:6px 0 10px}
@media(max-width:600px){.row img{height:300px}.st img{height:380px}}
</style></head><body><main>
<div class="k">Esperanza Arcila · ronda 2 · contenido orgánico · 17 de diciembre de 2026</div>
<h1>Navidad y <i>perro contra elefante</i></h1>
<p class="lead">Contenidos orgánicos para la semana del 18 al 24 de diciembre: el Árbol de Navidad y la Media Luna Navideña ($127.500 cada uno, entrega a domicilio el 23 y 24 en Cajicá, Chía y Bogotá, el domicilio se cobra aparte) y la prueba de perros (Perro Sentado y Galgo, $190.000) contra elefantes (Elefante $150.000 y Elefante Multicolor $147.500). Acompañan los anuncios pagados de la sesión de anuncios, no los reemplazan. Captions, stickers y respuestas rápidas en <a href="CAPTIONS.md">CAPTIONS.md</a>. Borrador de We Rock: nada se publica sin el OK de David y de Esperanza.</p>
<div class="warn"><b>Confirmado por Esperanza (17 dic, 9:41 p. m.):</b> pedidos hasta el ${FECHA_LIMITE.corta}, ${FECHA_LIMITE.hora.replace(/ /g, ' ')}, para entregar a domicilio el 23 y 24 (aparece en la historia 02), y el domicilio se cobra aparte. Falta saber cuántas piezas puede pintar Esperanza antes del 23. Cada figura la pinta Esperanza a mano: no hay inventario, el ángulo es «pintada a mano por mí, cupos limitados».</div>
<h2>Video-anuncios para Meta · 4:5 y 9:16</h2>
<p class="meta">Para la pauta. Abren con Esperanza pintando en primer plano (tomas reales, revelado cálido), cortan al compás de la música y rematan con el giro 360 de la pieza, el precio y «Escríbeme por WhatsApp», que se sostiene más de 3 segundos. Perros y elefantes son la prueba A/B: misma estructura, solo cambia el animal. Detalles en <a href="video-anuncios/LEEME.md">video-anuncios/LEEME.md</a>.</p>
<div class="grid v">${ADS.map(([s, t, d]) => ['4x5', '9x16'].filter(f => ads.includes(`${s}_${f}.mp4`)).map(f => `<div class="box"><video controls preload="none" playsinline poster="video-anuncios/${s}_${f}.jpg" src="video-anuncios/${s}_${f}.mp4"></video><h3>${t} · ${f.replace('x', ':')}</h3><p class="meta">${d}<br>${s}_${f}.mp4 · ${mb('video-anuncios/' + s + '_' + f + '.mp4')}</p></div>`).join('')).join('')}</div>
<h2>Reels 9:16</h2>
<p class="meta">MP4 H.264, 1080 × 1920, 30 cuadros por segundo, AAC 48 kHz, sin voz clonada. Texto dentro de la zona segura (fuera del 14 % de arriba y del 20 % de abajo). Música: Meta Sound Collection.</p>
<div class="grid v">`;
for (const [s, t, d] of REEL) { const f = `${s}_9x16.mp4`; if (!reels.includes(f)) continue;
  h += `<div class="box"><video controls preload="none" playsinline poster="reels/${s}_9x16.jpg" src="reels/${f}"></video><h3>${t}</h3><p class="meta">${d}<br>${f} · ${mb('reels/' + f)}</p></div>`; }
h += `</div><h2>Carruseles 4:5 (1080 × 1350)</h2>`;
for (const [d, t, s] of CAR) { const fs = ls('carruseles/' + d, /\.jpg$/);
  h += `<h3 style="margin-top:28px">${t}</h3><p class="meta">${s}</p><div class="row">${fs.map(f => `<img loading="lazy" src="carruseles/${d}/${f}" alt="${t}, lámina ${f.slice(-6, -4)}">`).join('')}</div>`; }
const hs = ls('historias', /\.jpg$/);
h += `<h2>Historias 9:16</h2><p class="meta">Tres de Navidad (encuesta, cuenta regresiva y enlace a WhatsApp) y tres de la prueba perros contra elefantes (encuesta, deslizador de emoji y enlace). La zona del sticker queda libre; actívalo para ver dónde va cada uno. Las versiones con la zona marcada no se publican.</p>
<label><input type="checkbox" id="g" onchange="for(const i of document.querySelectorAll('.st img'))i.src=i.dataset[this.checked?'g':'f']"> Ver dónde va cada sticker</label>
<div class="row st">${hs.map(f => `<img loading="lazy" src="historias/${f}" data-f="historias/${f}" data-g="historias/guia-stickers/${f.replace('.jpg', '_guia.jpg')}" alt="${f}">`).join('')}</div>`;
h += `<p class="meta" style="margin-top:56px">We Rock · Video, Diseño y Dirección de arte · 17 de diciembre de 2026 · <a href="../index.html">Ronda 1: libretas</a></p></main></body></html>`;
writeFileSync(path.join(ROOT2, 'index.html'), h);
console.log('index.html', reels.length, 'reels', hs.length, 'historias');
