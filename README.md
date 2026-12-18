# Esperanza Arcila · videos, carruseles y fotos de venta · diciembre 2026

Encargo de David del 17 dic 2026 para el comité con Esperanza (3:30 p. m.). Trabajo de Video, Diseño y Director de arte de We Rock. **Borrador interno: nada se publica, se pauta ni se envía sin el OK de David y de Esperanza.**

Vista previa: abrir `index.html` (doble clic; todo es local).

## Qué hay

| Carpeta | Contenido |
|---|---|
| `videos/` | 4 videos de venta, cada uno en 9:16 (1080 × 1920) y 4:5 (1080 × 1350). MP4 H.264 High 4.1, 30 cps, AAC 48 kHz, faststart, de 20 a 22 s. Un JPG de portada por video |
| `carruseles/` | 3 carruseles 4:5 (1080 × 1350): 01 "4 libretas, $45.000" (7 láminas), 02 "Juntas, menos" (6), 03 "Un año por escribir" (5) |
| `fotos/reveladas/` | 13 fotos de producto 4:5 sin texto: portada, contraportada e interior de cada libreta y las cuatro juntas |
| `fotos/recortes-web/` | Las 12 libretas recortadas con transparencia, 1600 px, WebP (para web, catálogo y piezas) |
| `fotos/recortes/` | Recortes a resolución completa en PNG (244 MB, **solo en la copia local**, fuera del repo) |
| `fuente/` | Todo el código para regenerar las piezas |

### Los 4 videos (alineados con la Fase 1 de `ESTRATEGIA-MARKETING-dic-ene.md` y con los anuncios de `anuncios-libreta-dic-2026`)
1. **ea_video-01-libreta-arbol**: producto héroe. Libreta Árbol de Navidad: detalle de la portada, portada y contraportada, interior, "Solo 22 libretas" y cierre. Para el anuncio de Navidad.
2. **ea_video-02-cuatro-libretas**: colección. "4 libretas, $45.000", una escena por mundo, "Elige la tuya" y cierre. Para el anuncio madre.
3. **ea_video-03-juntas-menos**: combos. Abre con la figura de colibrí real en video; los cuatro combos con precio tachado y precio de combo; cierre "Te confirmo la fecha de tu figura" (cada figura la pinta Esperanza a mano).
4. **ea_video-04-hecho-a-mano**: Esperanza pintando (sesión de octubre), las cuatro portadas, el interior, "Un año entero por escribir" y cierre. Para remarketing y para enero.

Todos cierran con: llegan el 23 de diciembre, entrega a domicilio el 23 y 24 en Cajicá, Chía y Bogotá, resto del país la primera semana de enero (el domicilio se cobra aparte: va en el caption, no en pantalla), "Escríbeme por WhatsApp" y "o pídela en esperanzaarcila.com". En pantalla no hay número de teléfono, ni nombres de clientas, ni libretas personalizadas.

### Precios y mensajes (los mismos de `anuncios-libreta-dic-2026/datos.js`)
Libreta $45.000 · 80 hojas · 19 × 14 cm · portada plastificada · solo 22. Combos: Navidad $155.000 (por separado $172.500), Colibrí $175.000 ($195.000), Delfín $193.000 ($215.000), Dinosaurio $193.000 ($215.000). **Por confirmar con Esperanza**: el precio de $45.000 (la tienda tiene $45.000 y $55.000 según las hojas), los precios redondos de los combos y qué figuras tiene listas.

## Voz clonada (demo interna)
Se hizo con una opción gratis de verdad: **Chatterbox multilingüe de Resemble AI, licencia MIT (permite uso comercial)**, instalado en `D:\wr-voz` (4,9 GB, fuera del disco C), corriendo en CPU en este computador. La voz de Esperanza no se subió a ningún servicio en línea. Referencia: su audio de WhatsApp del 15 dic (24 s). El modelo marca el audio con la marca de agua inaudible Perth.

- Texto: "Las libretas llegan el 23 de diciembre. Escríbeme por WhatsApp y te aparto la tuya." (6 s, verificado con Whisper local).
- Archivos: `videos/*_DEMO-voz-clonada-NO-PUBLICAR.mp4` (video 01, 9:16 y 4:5, con la franja roja "DEMO INTERNA"). **Quedan solo en la copia local de David; no van al repositorio.**
- **DEMO, no publicar sin autorización escrita de Esperanza.** David se lo pregunta en el comité. Cada video tiene su versión normal, sin la voz.
- Para regenerar el CTA: `D:\wr-voz\venv\Scripts\python.exe fuente\voz-demo.py <referencia.wav> <salida.wav> "<texto>"` con `HF_HOME=D:/wr-voz/hf`.

## Sistema visual
- Tipografía real del tema de la tienda (`theme.json` de esperanza-arcila): Fraunces (SOFT, WONK), Manrope y Caveat. Licencias OFL en `fuente/assets/fonts`.
- Fondos con capas, nunca planos: color del mundo de cada libreta, acuarela real de las guardas de las libretas (la pintura de Esperanza, sacada de las fotos de interior), fibra de papel, luz detrás del producto y las comas de pincel del isotipo.
- Producto recortado protagonista, con sombra de contacto; precio en píldora; WhatsApp en píldora.
- Fotos: el recorte y el revelado salen de `_fotos-sesion/libretas.js` (fotos del 11 nov). Balance de blancos con la tela neutra, exposición por el papel blanco, intensidad suave y un poco más de contraste en medios. El color del producto no se cambió.
- Videos: transición de página que pasa (barrido con sombra en el borde), producto que entra y respira, detalle con acercamiento lento. Sin texto que sube palabra a palabra.
- Zona segura de Meta: en 9:16 todo el texto y el producto viven entre y = 300 y y = 1536 (fuera del 14 % de arriba y del 20 % de abajo). QA automático en `fuente/_qa/` (márgenes, choques de texto, letra mínima 30 px).
- Música: Meta Sound Collection ("Merry Merry", "A Jazzy Little Christmas"), libre para usar en Facebook e Instagram. Si se publica fuera de Meta, cambiarla.

## Para tener en cuenta
- La contraportada de cada libreta trae impreso el teléfono y las redes de Esperanza (es el producto real). Se ve pequeño en la foto revelada de contraportada y en las láminas; no se borró para no alterar el producto. Si Esperanza no quiere que se lea, usar solo portada e interior.
- Las figuras de madera van como foto enmarcada (foto de la tienda), no recortadas.
- El 23 dic llegan las libretas: con fotos nuevas en la mano se pueden cambiar los recortes y regenerar todo.

## Cómo regenerar
Necesita Node, Chrome y ffmpeg (ya instalados). Usa `sharp` y `puppeteer-core` de `esperanza-arcila-contenidos-dic-ene/node_modules`.
```
cd fuente
node revelar-libretas.js      # recortes y revelado desde los RAW (unos 4 min)
node prep.mjs                 # texturas de acuarela y cuadros de video de la sesión
node fotos.mjs                # fotos reveladas y recortes WebP
node carruseles.mjs           # carruseles (c1,c2,c3)
node videos.mjs               # videos 9:16 y 4:5 (agregar --voz para el demo)
node index.mjs                # index.html
```
Textos y precios: arriba de `fuente/comun.mjs` (LIB) y dentro de cada escena en `fuente/videos.mjs` y `fuente/carruseles.mjs`.
