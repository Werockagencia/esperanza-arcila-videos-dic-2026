# Video-anuncios para Meta · Esperanza Arcila · 17 de diciembre de 2026

Borrador de We Rock para la pauta. Nada está publicado ni enviado a Esperanza.

| Archivo | Formato | Duración | Qué es |
|---|---|---|---|
| `ea_ad-navidad-a-abre-esperanza_4x5.mp4` / `_9x16.mp4` | 4:5 y 9:16 | 18,0 s | Navidad, versión A: abre con el pincel en primer plano |
| `ea_ad-navidad-b-abre-pieza_4x5.mp4` / `_9x16.mp4` | 4:5 y 9:16 | 16,3 s | Navidad, versión B: abre con el Árbol girando |
| `ea_ad-perros_4x5.mp4` / `_9x16.mp4` | 4:5 y 9:16 | 16,3 s | Prueba A/B, perros |
| `ea_ad-elefantes_4x5.mp4` / `_9x16.mp4` | 4:5 y 9:16 | 16,3 s | Prueba A/B, elefantes |

Junto a cada video hay un `.jpg` con el cuadro del cierre para revisar.

## Estructura

**Navidad A (18 s, Lofi Jingle Bells, cortes cada dos negras de 140 bpm = 0,86 s)**
1. 0 a 1,7 s: pincel en primer plano pintando ramas blancas. Texto: «regalos de Navidad · Esto no sale de una fábrica».
2. 1,7 a 3,4 s: dos cortes de sus manos con el pincel (el texto se queda quieto).
3. 3,4 a 5,1 s: Esperanza pintando. «Lo pinto yo, pincelada a pincelada».
4. 5,1 a 6,0 s: otro primer plano del pincel. «Con certificado firmado por mí».
5. 6,0 a 9,4 s: giro 360 del Árbol de Navidad, $127.500, 17,5 × 12 cm.
6. 9,4 a 12,9 s: giro 360 de la Media Luna Navideña, $127.500, 16 × 14,5 cm.
7. 12,9 a 18,0 s: cierre con la marca Esperanza Arcila, «Te la pinto para esta Navidad», «Pintada a pedido · entrega 23 y 24 · cupos limitados», botón «Escríbeme por WhatsApp» y «$127.500 cada una». Queda quieto más de 3 s para leerlo.

**Navidad B (16,3 s)**: abre con el Árbol girando, «Pintado a mano», con su precio desde el segundo 0,9. Sigue con las mismas tomas de Esperanza, el giro de la Media Luna y el mismo cierre.

**Perros y elefantes (16,3 s, Merry Merry, cortes en negras de 95,75 bpm = 0,63 s)**: misma estructura en los dos, solo cambia el animal.
1. 0 a 1,9 s: pincel en primer plano. «pintado a mano en Cajicá · Esto no sale de una fábrica».
2. 1,9 a 3,1 s: dos cortes de sus manos.
3. 3,1 a 4,4 s: Esperanza pintando. «Lo pinto yo, a pedido».
4. 4,4 a 8,1 s: giro 360 de la figura principal con su etiqueta de precio y medida.
5. 8,1 a 10,7 s: la segunda figura con su etiqueta.
6. 10,7 a 16,3 s: cierre «¿Equipo perro/elefante? Te lo pinto», «Pintado a pedido · certificado firmado · cupos limitados», WhatsApp y precio.

| | Perros | Elefantes |
|---|---|---|
| Figura que gira | Perro Sentado $190.000 | Elefante Multicolor $147.500 |
| Segunda figura (quieta) | Galgo $190.000 | Elefante $150.000 |
| Precio del cierre | $190.000 | desde $147.500 |

La segunda figura va quieta en los dos para que la prueba sea pareja: el giro 360 del Elefante gris no se pudo recortar bien.

## Lo que hay que saber antes de pautar
- **Las tomas de Esperanza pintando son de la sesión de noviembre (Carpeta 01) y muestran una pieza roja**, no el Árbol, los perros ni los elefantes. No hay video de ella pintando esas figuras. Por eso los textos dicen «Lo pinto yo» en general y la pieza de la campaña aparece después en su giro 360. Si David quiere que se vea ella pintando el Árbol, hay que grabar esa toma.
- **Se descartó la toma de Esperanza firmando el certificado**: el certificado muestra su número de cédula y la hoja se mueve, así que no se podía tapar bien. El texto «Con certificado firmado por mí» va sobre otra toma del pincel.
- Revelado cálido de Navidad sobre las tomas (contraste y saturación suaves, rojos y medios tonos cálidos, altas luces comprimidas para no quemar los cremas).
- La marca que aparece es la de Esperanza Arcila. No hay marcas de We Rock.
- Música de Meta Sound Collection: sirve para pautar en Facebook e Instagram, no para otras plataformas. Sin voz, todo el mensaje está en el texto en pantalla.
- Zonas seguras: en 9:16 el texto está fuera del 14 % de arriba y del 20 % de abajo; en 4:5, a 50 px o más del borde. Control automático sin errores en todos los cierres de escena.
- «Pintada a pedido · entrega 23 y 24 · cupos limitados» depende de lo que confirme el comité sobre los cupos y la fecha límite.

Regenerar: `node fuente/anuncios.mjs [nav-a,nav-b,perros,elefantes] [45,916]`. Las tomas se sacan de `Esperanza Arcila\Carpeta 01` (C0748, C0749, C0744, C0750 y C0745) con el revelado que está en el comentario de `anuncios.mjs`.

## Navidad C · habla Esperanza (26,2 s, con su voz real)
`ea_ad-navidad-c-habla-esperanza_4x5.mp4` / `_9x16.mp4`. Generador: `fuente/anuncio-voz.mjs`.

Su voz es la de la entrevista del taller (Cam 2, archivos C0016 y C0015), sin voz clonada. Ella aparece en primer plano, recortada del 4K vertical, con los labios en sincronía y subtítulos grandes:
1. «Me gusta mucho la Navidad. Cuando vivía con mi familia, me encantaba la Navidad.» (C0016, 253,95 a 259,95 s; se quitó «me gustaba mucho»)
2. «Con mi hermana hacíamos… y adornábamos la casa espectacular.» (C0016, 263,45 a 267,70 s). En «adornábamos» entra la Media Luna girando con $127.500.
3. «Y por eso me gustan los árboles.» (C0016, 268,25 a 272,05 s), sobre el Árbol girando con $127.500.
4. «Cuando una persona recibe una de mis obras, yo espero que sienta alegría y emoción.» (C0015, 292,70 a 301,97 s, con dos pausas largas recortadas)
5. Cierre de 5,6 s: «Te la pinto para esta Navidad», «Pintada a pedido · entrega 23 y 24 · cupos limitados», WhatsApp y $127.500 cada una.

Voz nivelada a −16 LUFS, Lofi Jingle Bells muy bajo debajo y arriba en el cierre. Cada frase se cortó con los tiempos por palabra de Whisper, ejecutado en este equipo.

## Inventario de material con Esperanza hablando (17 de diciembre)
| Material | Dónde | Duración | Qué dice | Audio |
|---|---|---|---|---|
| Entrevista, primer plano vertical 4K (Cam 2) | `Esperanza Arcila\Carpeta 01\Cam 2\C0013` a `C0016` | 318 s, 368 s, 646 s y 448 s | Su historia: empezó en 2011, cuidó a sus padres, «me olvidé de vivir», no importa la edad, pinta emociones, los animales por la selva, cuánto tarda una pieza, la colección de Navidad y la Navidad en familia | Sirve: limpio y cercano. Es el que se usó |
| Entrevista, plano abierto (Cam A) | `Carpeta 01\C0719` a `C0722` | 144 s, 330 s, 453 s y 424 s | Lo mismo desde otro ángulo | Sirve. Según la transcripción, el audio bueno de micrófono DJI va con esta cámara |
| Tomas sentada en el sillón | `Carpeta 01\C0713` a `C0718` | 6,5 a 15 s cada una | Planos de presentación | Tiene sonido, pero no se revisó qué dice |
| Transcripción completa | `Esperanza Arcila\Reels\Transcripcion-entrevista.md` | | Las frases con su tiempo | |
| 8 reels ya editados con su voz | `Reels\Exportados-v3\R1` a `R8` | 24 a 63 s | R1 Me olvidé de vivir, R2 No importa la edad, R3 A sus 20 años, R4 Pinto emociones, R5 Se me olvida almorzar, R6 Cuánto tarda una pieza, R7 Animales por la selva, R8 Navidad en familia (24,5 s) | Listos para publicar según `LISTOS.txt` |
| Anuncio de Navidad anterior con su voz | `Reels\Navidad-ad\navidad-v3-corto-b2c.mp4` y `-b2b` | 56 s | Navidad en familia; nombra Papá Noel y renos, que no están en esta campaña | Sirve, pero es largo y no trae precio ni el ángulo «a pedido» |

No hay grabación en la que diga el precio, «pinto a pedido» ni «escríbeme». Para eso están los guiones de la sección «Para grabar» de la galería del comité.

## Esperanza te lo cuenta (28 s, ligado a la estrategia)
`ea_ad-esperanza-te-lo-cuenta_4x5.mp4` / `_9x16.mp4`. Generador: `fuente/te-lo-cuenta.mjs`. Lo pidió David en el comité del 17 de diciembre.

Ella «habla» en texto, en primera persona, con subtítulos grandes al ritmo. Va sin voz clonada y con música suave. Su voz real grabada no dice este texto (precio, cupos, perro o elefante), así que el guion quedó como toma 1 en la sección «Para grabar» de la galería. Cuando lo grabe, se cambian los tiempos de `SUBS` en `te-lo-cuenta.mjs` por los de su toma y se agrega su audio.

Imagen: Esperanza pintando y sus manos con el pincel (0 a 6,2 s), el Árbol girando ($127.500), la Media Luna girando ($127.500), el Perro Sentado ($190.000), el Elefante Multicolor ($147.500). El cierre va de 22,6 a 28 s y queda completo y quieto desde los 23,8 s: «Escríbeme por WhatsApp y te aparto el tuyo», «Pintada a pedido · entrega 23 y 24 · cupos limitados», el botón y $127.500.
