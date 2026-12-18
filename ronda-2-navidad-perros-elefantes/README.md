# Ronda 2 · Navidad y perros contra elefantes · Esperanza Arcila · 17 dic 2026

Contenido **orgánico** para la semana del 18 al 24 de diciembre, pedido por Dirección el 17 de diciembre a las 12:15. Las 24 libretas llegan el 23 de diciembre a las 3 p. m., así que esta semana el foco pasa a las figuras pintadas a mano: el Árbol de Navidad y la Media Luna Navideña, más la prueba de perros contra elefantes. Los anuncios pagados y la pantalla de estrategia del comité los hace otra sesión (`comite-17-dic`). Esta carpeta no los repite.

Borrador de We Rock. Nada se publica ni se le envía a Esperanza sin el OK de David.

## Qué hay

| Pieza | Archivos |
|---|---|
| Carrusel 4 · Regalos hechos a mano por Esperanza (8 láminas, 4:5) | `carruseles/c4-regalos-hechos-a-mano/` |
| Carrusel 5 · ¿Perro o elefante? (5 láminas, 4:5) | `carruseles/c5-perro-o-elefante/` |
| Reel 1 · Navidad hecha a mano (18 s, 9:16, sin voz) | `reels/ea_reel-01-navidad-hecho-a-mano_9x16.mp4` |
| Reel 2 · ¿Perro o elefante? (19 s, 9:16, sin voz) | `reels/ea_reel-02-perro-o-elefante_9x16.mp4` |
| 6 historias 9:16 (3 de Navidad, 3 de la prueba) | `historias/` (para publicar) y `historias/guia-stickers/` (zona del sticker marcada, no se publica) |
| Captions, textos alternativos, stickers y respuestas rápidas | `CAPTIONS.md` |
| Vista previa de todo | `index.html` |

## Datos que se usaron

- **Precios:** los de la tienda en vivo el 17 de diciembre (`catalogo-navidad-2026/data/productos.json`), los mismos de `comite-17-dic/ESTRATEGIA-SEMANA-NAVIDAD.md`. Árbol de Navidad $127.500 (17,5 × 12 cm), Media Luna Navideña $127.500 (16 × 14,5 cm), Perro Sentado $190.000 (15,5 × 16 cm), Galgo $190.000 (16 × 20 cm), Elefante $150.000 (18 × 15 cm), Elefante Multicolor $147.500 (12 × 16 cm).
- **Entrega:** a domicilio el 23 y 24 de diciembre en Cajicá, Chía y Bogotá. Fuera de la Sabana no se promete nada antes de Navidad: envío en enero como regalo de Año Nuevo. El domicilio se cobra aparte (confirmado por Esperanza, 17 dic, 9:41 p. m.).
- **Fecha límite de pedido:** martes 22 de diciembre, 6 p. m. Está **confirmada por Esperanza** (17 dic, 9:41 p. m.). Aparece en la historia 02 y en su sticker. Se cambia en `fuente/r2.mjs` (`FECHA_LIMITE`).
- **Proceso y lo que incluye la compra:** tomados de la ficha de cada producto en la tienda (MDF, acrílicos, detalles metalizados y escarcha, base, certificado firmado y empaque).
- No hay libretas personalizadas, nombres de clientas, teléfonos ni correos en las piezas. Las ventas de la página web no se mencionan.

## Cómo se hizo

- **Fotos:** la sesión 360 de octubre ya revelada (`_fotos-sesion/editadas/productos/<pieza>/galeria` y `/360`). Los recortes con transparencia se hicieron en este computador con rembg (licencia MIT, modelo isnet-general-use, instalado en `D:\wr-voz`, nada se subió a internet). Las piezas que se confunden con la pared (el Árbol crema y el Elefante gris) llevan un paso extra que cierra el contorno y rellena el interior. Las tomas del giro que el recorte no resolvió bien (algunas de la Media Luna y del Galgo, y todo el giro del Elefante gris) no se usan. Recortes en `fuente/recortes/` (WebP con alfa y su caja en JSON).
- **Sistema visual:** el de la ronda 1 (`../fuente/comun.mjs`): Fraunces, Manrope y Caveat del tema de la tienda, fondos con la acuarela real de las guardas de las libretas, fibra de papel, luz detrás del producto y comas de pincel del isotipo. Cada mundo tiene su color: vino para el Árbol, azul noche (el azul de la marca en sombra) para la Media Luna, morado para el equipo perro y amarillo para el equipo elefante.
- **Video:** el motor de escenas de la ronda 1 con el giro 360 real de cada figura, cuadro por cuadro. Clips de Esperanza pintando de la sesión de octubre (`Carpeta 01`, C0742 y C0747). Música de la Meta Sound Collection (Lofi Jingle Bells y Merry Merry): sirve para Facebook e Instagram y hay que cambiarla si las piezas se publican en otra parte.
- **Revisión:** cada lámina, historia y escena pasó un control automático. Este revisa que ningún texto se salga del margen, de la zona segura de 9:16 (el 14 % de arriba y el 20 % de abajo) ni choque con otro, y que la letra no sea demasiado pequeña. Además se revisó en pantalla. Los resultados están en `fuente/_qa/`.

## Regenerar

Desde `ronda-2-navidad-perros-elefantes/fuente`, con Node 22 y Chrome instalado:

```
node piezas.mjs            # carruseles c4 y c5 e historias (o: node piezas.mjs h)
node reels.mjs             # los dos reels (o: node reels.mjs r1 --frame=5,9 para ver cuadros sueltos)
node index.mjs             # index.html
```

Los recortes solo se rehacen si cambian las fotos: `U2NET_HOME=D:/wr-voz/u2net D:/wr-voz/venv/Scripts/python.exe recortar.py [arbol luna perro galgo elefante multicolor]`.
