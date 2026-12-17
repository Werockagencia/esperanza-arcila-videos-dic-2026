// Render de láminas fijas con Chrome sin cabeza + QA automático (márgenes, choques de texto, letra mínima).
import { writeFileSync, mkdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import { req, CHROME, HERE } from './comun.mjs';
const puppeteer = req('puppeteer-core');

export const QA_JS = (safe) => `(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));
 const cv=document.querySelector('.cv'),A=cv.getBoundingClientRect(),W=A.width,H=A.height,S=${JSON.stringify(safe)};
 const out={minFont:999,errores:[]};
 const T=[...cv.querySelectorAll('.h,.fr,.note,.tx,.pp,.wa,.chips,.list,.brand,.strike,.url,.num')].filter(e=>getComputedStyle(e).opacity>.05&&e.closest('.sc')?.style.visibility!=='hidden');
 const R=T.map(e=>{const r=e.getBoundingClientRect();return {e,r,t:(e.innerText||'').trim().slice(0,30)}});
 for(const {e,r,t} of R){
   if(r.left<S.x-1||r.right>W-S.x+1)out.errores.push('fuera de margen lateral: '+t);
   if(r.top<S.top-1||r.bottom>H-S.bottom+1)out.errores.push('fuera de zona segura vertical: '+t+' ('+Math.round(r.top)+'-'+Math.round(r.bottom)+')');
   for(const n of e.querySelectorAll('*'))if(n.childNodes.length&&[...n.childNodes].some(c=>c.nodeType==3&&c.textContent.trim()))out.minFont=Math.min(out.minFont,parseFloat(getComputedStyle(n).fontSize));
   if([...e.childNodes].some(c=>c.nodeType==3&&c.textContent.trim()))out.minFont=Math.min(out.minFont,parseFloat(getComputedStyle(e).fontSize));
   if(e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).overflow!=='visible')out.errores.push('texto cortado: '+t);
 }
 for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++){const a=R[i].r,b=R[j].r;if(R[i].e.contains(R[j].e)||R[j].e.contains(R[i].e))continue;
   const ix=Math.min(a.right,b.right)-Math.max(a.left,b.left),iy=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);if(ix>4&&iy>4)out.errores.push('choque: "'+R[i].t+'" con "'+R[j].t+'"')}
 return out})()`;

export async function browser() {
  return puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--allow-file-access-from-files', '--font-render-hinting=none', '--disable-web-security'] });
}

// pages: [{name, html, W, H, safe}] → JPG en outDir; devuelve el QA
export async function renderStill(br, pages, outDir, { q = 93, png = false } = {}) {
  mkdirSync(outDir, { recursive: true }); mkdirSync(path.join(HERE, '_html'), { recursive: true });
  const qa = {};
  const page = await br.newPage();
  for (const p of pages) {
    const f = path.join(HERE, '_html', p.name + '.html'); writeFileSync(f, p.html);
    await page.setViewport({ width: p.W || 1080, height: p.H, deviceScaleFactor: 1 });
    await page.goto(pathToFileURL(f).href, { waitUntil: 'networkidle0' });
    qa[p.name] = await page.evaluate(QA_JS(p.safe || { x: 56, top: 40, bottom: 40 }));
    const o = path.join(outDir, p.name + (png ? '.png' : '.jpg'));
    await page.screenshot(png ? { path: o, type: 'png' } : { path: o, type: 'jpeg', quality: q });
    console.log(p.name, qa[p.name].minFont, qa[p.name].errores.join(' | ') || 'ok');
  }
  await page.close();
  return qa;
}
