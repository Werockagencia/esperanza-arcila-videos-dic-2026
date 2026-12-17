# Recorta las figuras de la sesión 360 (fotos ya reveladas en _fotos-sesion/editadas) con rembg (MIT), local, sin subir nada.
# Uso: U2NET_HOME=D:/wr-voz/u2net D:/wr-voz/venv/Scripts/python.exe recortar.py
# Salida: recortes/<pieza>-<toma>.webp (alfa) + recortes/<pieza>-<toma>.json (caja de la pieza dentro del lienzo)
import json, os, sys, glob
from PIL import Image
import numpy as np
from rembg import new_session, remove
from scipy import ndimage

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.normpath(os.path.join(HERE, '../../../_fotos-sesion/editadas/productos'))
OUT = os.path.join(HERE, 'recortes'); os.makedirs(OUT, exist_ok=True)
PIEZAS = {
  'arbol': 'arbol-de-navidad-pintado-a-mano-en-madera',
  'luna': 'media-luna-navidena-pintada-a-mano-en-madera',
  'perro': 'perro-sentado-pintado-a-mano',
  'galgo': 'galgo-decorativo-pintado-a-mano-en-madera',
  'elefante': 'elefante-pintado-a-mano-en-madera',
  'multicolor': 'elefante-multicolor-pintado-a-mano-en-madera',
  'santa': 'santa-claus-pintado-a-mano-en-madera',
}
# True: suma la separación de color contra la pared (pieza crema); False: solo cierra el contorno y rellena (elefante gris con contorno pintado)
FILL = {'arbol': True, 'elefante': False, 'santa': True}
sess = new_session('isnet-general-use')
solo = sys.argv[1:]  # opcional: lista de piezas

def cut(src, dst, w, fill=None):
    im = Image.open(src).convert('RGB')
    if im.width > w: im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    o = remove(im, session=sess, post_process_mask=True)
    a = np.array(o.getchannel('A'))
    # piezas que se confunden con la pared (Árbol crema, Elefante gris): se cierran los bordes y se rellenan los huecos internos
    r = max(6, im.width // 90)
    yy, xx = np.ogrid[-r:r + 1, -r:r + 1]
    disk = (xx * xx + yy * yy) <= r * r
    m = a > 90
    if fill:
        # pieza crema sobre pared gris: se suma lo que se separa del color de la pared en cada fila
        rgb = np.asarray(im).astype(np.float32)
        wall = np.median(np.concatenate([rgb[:, :40], rgb[:, -40:]], axis=1), axis=1)[:, None, :]
        m = m | (np.sqrt(((rgb - wall) ** 2).sum(2)) > 22)
        m = ndimage.binary_opening(m, structure=np.ones((5, 5)))
    if fill is not None:
        m = ndimage.binary_closing(m, structure=disk, iterations=2)
        m = ndimage.binary_fill_holes(m)
    lab, n = ndimage.label(m)
    if n > 1:
        sizes = ndimage.sum(m, lab, range(1, n + 1)); m = lab == (1 + int(np.argmax(sizes)))
    inner = ndimage.binary_erosion(m, structure=disk)
    a = np.where(inner, 255, np.where(m, a, 0)).astype(np.uint8)
    o = im.copy(); o.putalpha(Image.fromarray(a))
    ys, xs = np.where(a > 128)
    box = dict(bx0=int(xs.min()), bx1=int(xs.max()), by0=int(ys.min()), by1=int(ys.max()), CW=o.width, CH=o.height)
    # se guarda recortado a la caja con un margen, para que pese menos
    m = 24; x0, y0 = max(0, box['bx0'] - m), max(0, box['by0'] - m); x1, y1 = min(o.width, box['bx1'] + m), min(o.height, box['by1'] + m)
    o = o.crop((x0, y0, x1, y1))
    box = dict(bx0=box['bx0'] - x0, bx1=box['bx1'] - x0, by0=box['by0'] - y0, by1=box['by1'] - y0, CW=o.width, CH=o.height, ox=x0, oy=y0, OW=box['CW'], OH=box['CH'])
    o.save(dst + '.webp', 'WEBP', quality=90, method=6)
    json.dump(box, open(dst + '.json', 'w'))
    return box

for k, slug in PIEZAS.items():
    if solo and k not in solo: continue
    for i in (1, 2, 3):
        f = os.path.join(SRC, slug, 'galeria', f'{slug}-0{i}.webp')
        print(k, i, cut(f, os.path.join(OUT, f'{k}-0{i}'), 1500, FILL.get(k)), flush=True)
    fr = sorted(glob.glob(os.path.join(SRC, slug, '360', '*.webp')))
    for j, f in enumerate(fr):
        cut(f, os.path.join(OUT, f'{k}-360-{j + 1:02d}'), 900, FILL.get(k))
    print(k, '360', len(fr), flush=True)
