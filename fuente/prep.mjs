// Prepara el material: texturas de acuarela sacadas de las guardas de las libretas (pintura real de Esperanza)
// y cuadros de video de la sesión de octubre (Esperanza pintando), ya verticales y con un revelado cálido suave.
// Uso: node prep.mjs [tex] [clips]
import { createRequire } from 'node:module';
import { spawnSync } from 'node:child_process';
import { mkdirSync, existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
const HERE = import.meta.dirname;
const req = createRequire('C:/Users/USER - 001/Desktop/We Rock/Desarrollos Wordpress/Esperanza Arcila/esperanza-arcila-contenidos-dic-ene/package.json');
const sharp = req('sharp');
const REC = path.join(HERE, '../fotos/recortes');
const CLIPS = 'C:/Users/USER - 001/Desktop/We Rock/Esperanza Arcila/Carpeta 01';
const what = process.argv.slice(2);
const all = !what.length;

if (all || what.includes('tex')) {
  // guarda izquierda de cada interior (la acuarela que Esperanza pintó para el fondo de la tapa)
  const T = { amarillo: 'dinosaurio-interior', mar: 'delfin-interior', verde: 'colibri-interior', arbol: 'arbol-de-navidad-interior' };
  mkdirSync(path.join(HERE, 'assets/tex'), { recursive: true });
  for (const [k, f] of Object.entries(T)) {
    const m = JSON.parse(readFileSync(path.join(REC, f + '.json'), 'utf8'));
    const bw = m.bx1 - m.bx0, bh = m.by1 - m.by0;
    // la guarda ocupa la mitad izquierda: se toma con margen para no tocar el canto ni el espiral
    const ext = { left: Math.round(m.bx0 + bw * 0.07), top: Math.round(m.by0 + bh * 0.1), width: Math.round(bw * 0.33), height: Math.round(bh * 0.78) };
    const img = sharp(path.join(REC, f + '.png')).extract(ext).flatten({ background: '#ffffff' });
    await img.clone().resize(1080, 1920, { fit: 'cover' }).blur(2.2).modulate({ saturation: 1.15 }).jpeg({ quality: 86 }).toFile(path.join(HERE, `assets/tex/${k}.jpg`));
    console.log('tex', k, ext);
  }
}

if (all || what.includes('clips')) {
  // [archivo, inicio, duración, nombre]
  const SEG = [
    ['C0747', 2.0, 3.6, 'manos-pincel'],
    ['C0742', 1.5, 3.6, 'esperanza-pintando'],
    ['C0741', 6.0, 3.6, 'reno-detalle'],
    ['C0726', 2.0, 4.2, 'colibri-figura'],
    ['C0724', 1.0, 3.6, 'colibri-base'],
    ['C0745', 4.0, 3.6, 'mano-detalle'],
  ];
  for (const [c, ss, d, n] of SEG) {
    const dir = path.join(HERE, '_frames', n); mkdirSync(dir, { recursive: true });
    if (existsSync(path.join(dir, 'f-001.jpg'))) { console.log('ya', n); continue; }
    const r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-ss', String(ss), '-t', String(d), '-i', path.join(CLIPS, c + '.MP4'),
      '-vf', 'fps=30,scale=1080:1920:flags=lanczos,eq=contrast=1.05:saturation=1.06:gamma=1.02,colorbalance=rm=0.025:bm=-0.025:rh=0.015:bh=-0.015',
      '-q:v', '3', path.join(dir, 'f-%03d.jpg')], { stdio: 'inherit' });
    console.log(n, r.status, readdirSync(dir).length);
  }
}
