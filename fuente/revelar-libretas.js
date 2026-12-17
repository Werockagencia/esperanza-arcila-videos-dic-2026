/* Libretas Páginas de Ensueño (fotos 11 nov 2026, tomadas sobre tela): recorte de la libreta, revelado y fondo blanco puro.
   - Máscara: bordes nítidos (papel, espiral, impresión) en versión reducida → mancha central → casco convexo.
     La tela arrugada solo tiene gradientes suaves y queda fuera.
   - Revelado: balance de blancos con la tela (neutra), exposición para que el papel blanco quede en ~246,
     intensidad suave y claridad, igual criterio que las piezas.
   - Composición 3:4 sobre blanco con sombra de contacto suave.
   node libretas.js [ids...]   (sin ids: todas) */
const sharp=require('C:/Users/USER - 001/Desktop/We Rock/Desarrollos Wordpress/Esperanza Arcila/esperanza-arcila-contenidos-dic-ene/node_modules/sharp');
const fs=require('fs');
const SES='C:/Users/USER - 001/Desktop/We Rock/Desarrollos Wordpress/Esperanza Arcila/_fotos-sesion';const RAW=SES+'/libretas/raw/',OUT=__dirname+'/../fotos/recortes/',DBG=__dirname+'/_debug/';
const SEL={dinosaurio:['DSC03416','DSC03417','DSC03418'],'arbol-de-navidad':['DSC03419','DSC03420','DSC03421'],delfin:['DSC03422','DSC03423','DSC03424'],colibri:['DSC03425','DSC03426','DSC03427']};

// casco convexo (monotone chain)
function hull(pts){pts.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);
  const lo=[],up=[];for(const p of pts){while(lo.length>=2&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0)lo.pop();lo.push(p)}
  for(let i=pts.length-1;i>=0;i--){const p=pts[i];while(up.length>=2&&cr(up[up.length-2],up[up.length-1],p)<=0)up.pop();up.push(p)}
  up.pop();lo.pop();return lo.concat(up)}

async function mascara(file,TH){
  const W=1500;
  const {data,info}=await sharp(file).resize(W).blur(1.2).raw().toBuffer({resolveWithObject:true});
  const H=info.height,N=W*H,m=new Uint8Array(N);
  const ch=(p,c)=>data[p*3+c];
  // gradiente en luminancia y en croma (bordes de papel blanco sobre tela blanca casi no tienen croma)
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){let g=0;
    for(const c of [0,1,2]){const p=y*W+x;const gx=ch(p+1,c)-ch(p-1,c)+((ch(p+1-W,c)-ch(p-1-W,c))+(ch(p+1+W,c)-ch(p-1+W,c)))/2;
      const gy=ch(p+W,c)-ch(p-W,c)+((ch(p+W-1,c)-ch(p-W-1,c))+(ch(p+W+1,c)-ch(p-W+1,c)))/2;g=Math.max(g,Math.hypot(gx,gy))}
    if(g>TH)m[y*W+x]=1}
  // descarta el margen de la foto
  const mg=Math.round(W*0.03);for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(x<mg||x>W-mg||y<mg||y>H-mg)m[y*W+x]=0;
  // dilatación para unir
  const R=6,d=new Uint8Array(N);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(m[y*W+x])for(let dy=-R;dy<=R;dy+=2)for(let dx=-R;dx<=R;dx+=2){const yy=y+dy,xx=x+dx;if(yy>=0&&yy<H&&xx>=0&&xx<W)d[yy*W+xx]=1}
  // componente más grande y central
  const lab=new Int32Array(N);let best=null,id=0;
  for(let p=0;p<N;p++){if(!d[p]||lab[p])continue;id++;const st=[p],pix=[];lab[p]=id;
    while(st.length){const q=st.pop();pix.push(q);const x=q%W;for(const nq of [x>0?q-1:-1,x<W-1?q+1:-1,q-W,q+W]){if(nq<0||nq>=N||lab[nq]||!d[nq])continue;lab[nq]=id;st.push(nq)}}
    let sx=0;for(const q of pix)sx+=q%W;const cx=sx/pix.length;const sc=pix.length*(1-Math.abs(cx-W/2)/W);
    if(!best||sc>best.sc)best={sc,pix}}
  // casco convexo de los píxeles originales (sin la dilatación) de esa mancha
  const set=new Uint8Array(N);for(const q of best.pix)set[q]=1;
  const pts=[];for(let p=0;p<N;p++)if(set[p]&&m[p])pts.push([p%W,(p/W)|0]);
  return {poly:hull(pts),W,H};
}

/* Tela que quedó dentro del casco: se estima el color de la tela en cada punto (rejilla con los píxeles de afuera,
   rellenada por difusión) y se inunda desde el borde del casco por los píxeles que se parecen a esa tela,
   solo en una franja cercana al borde (nunca en el centro de la libreta). */
async function refinar(crop,mask,W,H,TOL){
  if(process.env.MODE==="edge") return refinarBordes(crop,mask,W,H);
  const cs=Math.max(8,Math.round(W/48)),gw=Math.ceil(W/cs),gh=Math.ceil(H/cs);
  const S=new Float64Array(gw*gh*3),C=new Float64Array(gw*gh);
  for(let y=0;y<H;y+=2)for(let x=0;x<W;x+=2){const p=y*W+x;if(mask[p]>5)continue;const g=((y/cs)|0)*gw+((x/cs)|0);S[g*3]+=crop[p*3];S[g*3+1]+=crop[p*3+1];S[g*3+2]+=crop[p*3+2];C[g]++}
  let G=new Float64Array(gw*gh*3),known=new Uint8Array(gw*gh);
  for(let g=0;g<gw*gh;g++)if(C[g]>4){known[g]=1;for(let c=0;c<3;c++)G[g*3+c]=S[g*3+c]/C[g]}
  let filled=known.slice();
  for(let it=0;it<300;it++){const G2=G.slice(),F2=filled.slice();
    for(let gy=0;gy<gh;gy++)for(let gx=0;gx<gw;gx++){const g=gy*gw+gx;if(known[g])continue;let s=[0,0,0],n=0;
      for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const xx=gx+dx,yy=gy+dy;if(xx<0||yy<0||xx>=gw||yy>=gh)continue;const q=yy*gw+xx;if(!filled[q])continue;s[0]+=G[q*3];s[1]+=G[q*3+1];s[2]+=G[q*3+2];n++}
      if(n){for(let c=0;c<3;c++)G2[g*3+c]=s[c]/n;F2[g]=1}}
    G=G2;filled=F2}
  const bgAt=(x,y,c)=>{const fx=Math.min(gw-1.001,Math.max(0,x/cs-0.5)),fy=Math.min(gh-1.001,Math.max(0,y/cs-0.5)),x0=fx|0,y0=fy|0,ax=fx-x0,ay=fy-y0;
    const v=(gx,gy)=>G[(gy*gw+gx)*3+c];return v(x0,y0)*(1-ax)*(1-ay)+v(x0+1,y0)*ax*(1-ay)+v(x0,y0+1)*(1-ax)*ay+v(x0+1,y0+1)*ax*ay};
  if((process.env.MODE||"scan")==="scan") return refinarScan(crop,mask,W,H,bgAt);
  // distancia al borde del casco (chamfer 2 pasadas)
  const inside=p=>mask[p]>128,D=new Float32Array(W*H);
  for(let p=0;p<W*H;p++)D[p]=inside(p)?1e9:0;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const p=y*W+x;if(!D[p])continue;let m=D[p];if(x>0)m=Math.min(m,D[p-1]+1);if(y>0)m=Math.min(m,D[p-W]+1);D[p]=m}
  for(let y=H-1;y>=0;y--)for(let x=W-1;x>=0;x--){const p=y*W+x;if(!D[p])continue;let m=D[p];if(x<W-1)m=Math.min(m,D[p+1]+1);if(y<H-1)m=Math.min(m,D[p+W]+1);D[p]=m}
  const band=Math.min(W,H)*(+(process.env.BAND||0.06));
  // tela o sombra sobre la tela: mismo tinte que la tela vecina (croma normalizado por luminancia) y no más clara que ella
  const CT=+(process.env.CT||3.2),LT=+(process.env.LT||1.05);
  const tela=p=>{const x=p%W,y=(p/W)|0;const r=crop[p*3],g=crop[p*3+1],b=crop[p*3+2],L=(r+g+b)/3+1;const R=bgAt(x,y,0),G2=bgAt(x,y,1),B=bgAt(x,y,2),BL=(R+G2+B)/3+1;
    if(L>BL*LT+3)return false;const da=(r-g)/L-(R-G2)/BL,db=((r+g)/2-b)/L-((R+G2)/2-B)/BL;return Math.hypot(da,db)*100<CT};
  const out=new Uint8Array(W*H),st=[];
  for(let p=0;p<W*H;p++)if(inside(p)&&D[p]<=2&&tela(p)){out[p]=1;st.push(p)}
  while(st.length){const p=st.pop(),x=p%W;for(const q of [x>0?p-1:-1,x<W-1?p+1:-1,p-W,p+W]){if(q<0||q>=W*H||out[q]||!inside(q)||D[q]>band)continue;if(tela(q)){out[q]=1;st.push(q)}}}
  // solo del lado del espiral (franja exterior del 9%), donde la tela se ve entre los aros; arriba, abajo y el otro lado conservan el contorno limpio
  let mx0=W,mx1=0;for(let p=0;p<W*H;p++)if(mask[p]>128){const x=p%W;if(x<mx0)mx0=x;if(x>mx1)mx1=x}
  const fr=(mx1-mx0)*0.09;let nl=0,nr=0;for(let p=0;p<W*H;p++)if(out[p]){const x=p%W;if(x<mx0+fr)nl++;else if(x>mx1-fr)nr++}
  const lado=nl>=nr?(x=>x<mx0+fr):(x=>x>mx1-fr);
  const a=Buffer.alloc(W*H);for(let p=0;p<W*H;p++)a[p]=out[p]?0:mask[p];
  refinar.D=D;
  const b=await sharp(a,{raw:{width:W,height:H,channels:1}}).median(5).blur(1.6).extractChannel(0).raw().toBuffer();
  for(let p=0;p<b.length;p++){const v=(b[p]-150)*2.4;b[p]=v<0?0:v>255?255:v}   // ahoga 1-2 px el borde: sin halo de tela
  return b;
}

/* Tela y sombras = zonas lisas conectadas con el exterior. El borde de la libreta (tapa, alambre, canto de hojas) es siempre
   un borde nítido: se rellena desde afuera solo por píxeles lisos y el relleno se detiene en cualquier borde nítido
   (dilatado 2 px para sellar huecos). Funciona igual en portadas pálidas, porque no depende del color. */
async function refinarBordes(crop,mask,W,H){
  const GT=+(process.env.GT||9),DIL=+(process.env.DIL||2);
  const grey=Buffer.alloc(W*H);for(let p=0;p<W*H;p++)grey[p]=(crop[p*3]*0.3+crop[p*3+1]*0.59+crop[p*3+2]*0.11);
  const g=await sharp(grey,{raw:{width:W,height:H,channels:1}}).blur(1.1).extractChannel(0).raw().toBuffer();
  const E=new Uint8Array(W*H);
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const p=y*W+x;
    const gx=(g[p+1-W]+2*g[p+1]+g[p+1+W])-(g[p-1-W]+2*g[p-1]+g[p-1+W]),gy=(g[p+W-1]+2*g[p+W]+g[p+W+1])-(g[p-W-1]+2*g[p-W]+g[p-W+1]);
    // también bordes de color (tapa de color sobre tela clara con luminancia parecida)
    let cg=0;for(const c of [0,2]){const v=i=>crop[i*3+c];cg=Math.max(cg,Math.abs(v(p+1)-v(p-1))+Math.abs(v(p+W)-v(p-W)))}
    if(Math.hypot(gx,gy)/4>GT||cg/2>GT*1.4)E[p]=1}
  // sella huecos: dilatación DIL px
  const Ed=new Uint8Array(W*H);for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(E[y*W+x])for(let dy=-DIL;dy<=DIL;dy++)for(let dx=-DIL;dx<=DIL;dx++){const yy=y+dy,xx=x+dx;if(yy>=0&&yy<H&&xx>=0&&xx<W)Ed[yy*W+xx]=1}
  // relleno desde todo lo que está fuera del casco
  const out=new Uint8Array(W*H),st=[];
  for(let p=0;p<W*H;p++)if(mask[p]<=128){out[p]=1;st.push(p)}
  while(st.length){const p=st.pop(),x=p%W;for(const q of [x>0?p-1:-1,x<W-1?p+1:-1,p-W,p+W]){if(q<0||q>=W*H||out[q]||Ed[q])continue;out[q]=1;st.push(q)}}
  // los bordes que tocan el relleno: la mitad exterior del trazo dilatado también es fondo
  const a=Buffer.alloc(W*H);for(let p=0;p<W*H;p++)a[p]=out[p]?0:255;
  // el casco sigue mandando (nada fuera de él) y se rellenan agujeros internos aislados
  for(let p=0;p<W*H;p++)if(mask[p]<=128)a[p]=0;
  refinar.D=new Float32Array(W*H).fill(1e9);
  const b=await sharp(a,{raw:{width:W,height:H,channels:1}}).median(5).blur(1.4).extractChannel(0).raw().toBuffer();
  const CH=+(process.env.CHOKE||128);for(let p=0;p<b.length;p++){const v=(b[p]-CH)*2.2+128;b[p]=v<0?0:v>255?255:v}
  return b;
}

/* Silueta por barrido: en cada fila (de izquierda y de derecha) y en cada columna (de arriba y de abajo) se avanza
   desde el borde del casco hasta el primer borde nítido. Los extremos se filtran con mediana entre filas/columnas
   vecinas (un hueco o una arruga aislada no muerde ni sobresale). Del lado del espiral se ajusta la recta del canto
   de la tapa; más allá de ella solo queda el alambre (más claro que la tela). */
function medianaVentana(a,k){const o=a.slice(),h=k>>1;for(let i=0;i<a.length;i++){if(a[i]<0)continue;const w=[];for(let j=i-h;j<=i+h;j++)if(j>=0&&j<a.length&&a[j]>=0)w.push(a[j]);w.sort((x,y)=>x-y);o[i]=w[w.length>>1]}return o}
function rectaRobusta(pts,tol){ // x = m*y + c, RANSAC + mínimos cuadrados
  let best=null;for(let it=0;it<400;it++){const a=pts[(Math.random()*pts.length)|0],b=pts[(Math.random()*pts.length)|0];if(Math.abs(a[0]-b[0])<20)continue;
    const m=(a[1]-b[1])/(a[0]-b[0]),c=a[1]-m*a[0];let n=0;for(const p of pts)if(Math.abs(p[1]-(m*p[0]+c))<tol)n++;if(!best||n>best.n)best={m,c,n}}
  const inl=pts.filter(p=>Math.abs(p[1]-(best.m*p[0]+best.c))<tol);let sy=0,sx=0,syy=0,syx=0;for(const [y,x] of inl){sy+=y;sx+=x;syy+=y*y;syx+=y*x}
  const n=inl.length,m=(n*syx-sy*sx)/(n*syy-sy*sy),c=(sx-m*sy)/n;return {m,c,n,frac:n/pts.length}}
/* Lados rectos: hasta 3 rectas robustas sobre los extremos medidos; en cada posición manda la recta más exterior
   que la cubre (las muescas son siempre hacia adentro). */
function rectasLado(arr,exterior){
  const pts=[];for(let i=0;i<arr.length;i++)if(arr[i]>=0)pts.push([i,arr[i]]);if(pts.length<50)return arr;
  const lines=[];let rest=pts.slice();
  for(let k=0;k<3&&rest.length>pts.length*0.12;k++){let best=null;
    for(let it=0;it<600;it++){const a=rest[(Math.random()*rest.length)|0],b=rest[(Math.random()*rest.length)|0];if(Math.abs(a[0]-b[0])<40)continue;
      const m=(a[1]-b[1])/(a[0]-b[0]);if(Math.abs(m)>0.15)continue;const c=a[1]-m*a[0];let n=0;for(const p of rest)if(Math.abs(p[1]-(m*p[0]+c))<5)n++;if(!best||n>best.n)best={m,c,n}}
    if(!best||best.n<pts.length*0.12)break;
    const inl=rest.filter(p=>Math.abs(p[1]-(best.m*p[0]+best.c))<5);
    // extensión continua principal de los inliers (huecos de más de 60 px la cortan)
    inl.sort((u,v)=>u[0]-v[0]);let segs=[[inl[0][0],inl[0][0],0]];for(const p of inl){const sg=segs[segs.length-1];if(p[0]-sg[1]>60)segs.push([p[0],p[0],0]);else{sg[1]=p[0]}sg[2]++}
    segs=segs.filter(sg=>sg[2]>pts.length*0.05);
    let sx=0,sy=0,sxx=0,sxy=0;for(const [x,y] of inl){sx+=x;sy+=y;sxx+=x*x;sxy+=x*y}const n=inl.length,m=(n*sxy-sx*sy)/(n*sxx-sx*sx),c=(sy-m*sx)/n;
    for(const sg of segs)lines.push({m,c,x0:sg[0],x1:sg[1]});
    rest=rest.filter(p=>Math.abs(p[1]-(best.m*p[0]+best.c))>=5)}
  const o=arr.slice();
  for(let i=0;i<arr.length;i++){if(arr[i]<0)continue;let v=null;for(const l of lines)if(i>=l.x0-8&&i<=l.x1+8){const y=l.m*i+l.c;v=v===null?y:(exterior>0?Math.max(v,y):Math.min(v,y))}if(v!==null)o[i]=Math.round(v)}
  return o}
/* Borde inferior como camino óptimo (programación dinámica): de izquierda a derecha, por la ventana inferior del casco,
   sumando la fuerza del borde horizontal; pasos de 1-2 px casi gratis, escalones (tapa → hojas) con penalización. */
async function bordeInferiorDP(grey,mask,W,H){
  const gs=await sharp(grey,{raw:{width:W,height:H,channels:1}}).blur(1.6).extractChannel(0).raw().toBuffer();
  const yb=new Int32Array(W).fill(-1);for(let x=0;x<W;x++)for(let y=H-1;y>=0;y--)if(mask[y*W+x]>128){yb[x]=y;break}
  const xs=[];for(let x=0;x<W;x++)if(yb[x]>=0)xs.push(x);if(!xs.length)return null;
  const x0=xs[0],x1=xs[xs.length-1];const WIN=Math.round(H*0.16);
  let ymax=0;for(let x=x0;x<=x1;x++)ymax=Math.max(ymax,yb[x]);const ytop=Math.max(3,ymax-WIN),NR=ymax-ytop+1;
  const S=(x,y)=>{if(y<3||y>=H-3||mask[y*W+x]<=128)return 0;const d=Math.abs(gs[(y-2)*W+x]-gs[(y+2)*W+x]);return Math.min(40,d)};
  const NC=x1-x0+1;let prev=new Float32Array(NR),cur=new Float32Array(NR);const back=new Int32Array(NC*NR);
  for(let r=0;r<NR;r++)prev[r]=S(x0,ytop+r);
  const JMAX=90;const up=new Float32Array(NR),ui=new Int32Array(NR),dn=new Float32Array(NR),di=new Int32Array(NR);
  for(let c=1;c<NC;c++){const x=x0+c;
    for(let r=0;r<NR;r++){const a=prev[r];if(r>0&&up[r-1]-0.35>a){up[r]=up[r-1]-0.35;ui[r]=ui[r-1]}else{up[r]=a;ui[r]=r}}
    for(let r=NR-1;r>=0;r--){const a=prev[r];if(r<NR-1&&dn[r+1]-0.35>a){dn[r]=dn[r+1]-0.35;di[r]=di[r+1]}else{dn[r]=a;di[r]=r}}
    for(let r=0;r<NR;r++){let best=-1e9,bi=r;
      for(let d=-2;d<=2;d++){const q=r+d;if(q<0||q>=NR)continue;const v=prev[q]-Math.abs(d)*0.6;if(v>best){best=v;bi=q}}
      const vj1=up[r]-12,vj2=dn[r]-12;if(vj1>best&&Math.abs(ui[r]-r)<=JMAX){best=vj1;bi=ui[r]}if(vj2>best&&Math.abs(di[r]-r)<=JMAX){best=vj2;bi=di[r]}
      cur[r]=best+S(x,ytop+r);back[c*NR+r]=bi}
    const t=prev;prev=cur;cur=t}
  let r=0;for(let q=1;q<NR;q++)if(prev[q]>prev[r])r=q;
  const out=new Int32Array(W).fill(-1);for(let c=NC-1;c>=0;c--){out[x0+c]=ytop+r;r=back[c*NR+r]}
  return out}
/* Un solo canto recto (tapa cerrada, lado sin espiral): RANSAC con tolerancia de 4 px; las protuberancias de tela quedan fuera. */
function rectaUnica(arr){const pts=[];for(let i=0;i<arr.length;i++)if(arr[i]>=0)pts.push([i,arr[i]]);if(pts.length<50)return arr;
  let best=null;for(let it=0;it<1500;it++){const a=pts[(Math.random()*pts.length)|0],b=pts[(Math.random()*pts.length)|0];if(Math.abs(a[0]-b[0])<pts.length*0.3)continue;
    const m=(a[1]-b[1])/(a[0]-b[0]);if(Math.abs(m)>0.1)continue;const c=a[1]-m*a[0];let n=0;for(const p of pts)if(Math.abs(p[1]-(m*p[0]+c))<4)n++;if(!best||n>best.n)best={m,c,n}}
  if(!best)return arr;const inl=pts.filter(p=>Math.abs(p[1]-(best.m*p[0]+best.c))<4);let sx=0,sy=0,sxx=0,sxy=0;for(const [x,y] of inl){sx+=x;sy+=y;sxx+=x*x;sxy+=x*y}
  const n=inl.length,m=(n*sxy-sx*sy)/(n*sxx-sx*sx),c=(sy-m*sx)/n;const o=arr.slice();for(let i=0;i<arr.length;i++)if(arr[i]>=0)o[i]=Math.round(m*i+c);return o}
async function refinarScan(crop,mask,W,H,bgAt){
  const GT=+(process.env.GT||6);
  const grey=Buffer.alloc(W*H);for(let p=0;p<W*H;p++)grey[p]=(crop[p*3]*0.3+crop[p*3+1]*0.59+crop[p*3+2]*0.11);
  const g=await sharp(grey,{raw:{width:W,height:H,channels:1}}).blur(1.2).extractChannel(0).raw().toBuffer();
  const E=new Uint8Array(W*H);
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const p=y*W+x;
    const gx=(g[p+1-W]+2*g[p+1]+g[p+1+W])-(g[p-1-W]+2*g[p-1]+g[p-1+W]),gy=(g[p+W-1]+2*g[p+W]+g[p+W+1])-(g[p-W-1]+2*g[p-W]+g[p-W+1]);
    let cg=0;for(const c of [0,2]){const v=i=>crop[i*3+c];cg=Math.max(cg,Math.abs(v(p+1)-v(p-1))+Math.abs(v(p+W)-v(p-W)))}
    if(Math.hypot(gx,gy)/4>GT||cg/2>GT*1.5)E[p]=1}
  const ins=p=>mask[p]>128;
  // un impacto cuenta si hay borde en 2 píxeles seguidos (ignora granos sueltos de la tela)
  // ...o si deja de parecer tela durante 3 píxeles: más claro que la tela vecina o de otro tinte (canto de hojas poco contrastado)
  const NF=new Uint8Array(W*H);const LF=+(process.env.LF||1.07),CF=+(process.env.CF||5);
  for(let y=0;y<H;y+=1)for(let x=0;x<W;x++){const p=y*W+x;if(mask[p]<=128)continue;const r=crop[p*3],g2=crop[p*3+1],b=crop[p*3+2],Lp=(r+g2+b)/3+1;
    const R=bgAt(x,y,0),G=bgAt(x,y,1),Bb=bgAt(x,y,2),BL=(R+G+Bb)/3+1;const da=(r-g2)/Lp-(R-G)/BL,db=((r+g2)/2-b)/Lp-((R+G)/2-Bb)/BL;
    if(Lp>BL*LF+4||Math.hypot(da,db)*100>CF)NF[p]=1}
  const RW=+(process.env.RW||12),RS=+(process.env.RS||10);
  const hit=(p,step)=>(E[p]&&E[p+step])||(NF[p]&&NF[p+step]&&NF[p+2*step]);
  const L=new Int32Array(H).fill(-1),R=new Int32Array(H).fill(-1),T=new Int32Array(W).fill(-1),B=new Int32Array(W).fill(-1);
  for(let y=1;y<H-1;y++){let x0=-1,x1=-1;for(let x=0;x<W;x++)if(ins(y*W+x)){if(x0<0)x0=x;x1=x}if(x0<0)continue;
    for(let x=x0;x<=x1-1;x++)if(hit(y*W+x,1)){L[y]=x;break}for(let x=x1;x>=x0+1;x--)if(hit(y*W+x,-1)){R[y]=x;break}}
  for(let x=1;x<W-1;x++){let y0=-1,y1=-1;for(let y=0;y<H;y++)if(ins(y*W+x)){if(y0<0)y0=y;y1=y}if(y0<0)continue;
    for(let y=y0;y<=y1-1;y++)if(hit(y*W+x,W)){T[x]=y;break}for(let y=y1;y>=y0+1;y--){const p=y*W+x;
      // subida brusca de luz al salir de la sombra hacia el canto de las hojas (borde tenue o desenfocado)
      let mn=255;for(let k=1;k<=RW&&y+k<H;k++)mn=Math.min(mn,g[p+k*W]);const sube=g[p]-mn>RS&&g[p-W]-mn>RS&&g[p-2*W]-mn>RS;
      if(hit(p,-W)||sube){B[x]=y;break}}}
  // lados rectos (arriba, abajo y el lado sin espiral): mediana ancha; lado del espiral: fina para conservar los aros
  const varr0=arr=>{let s=0,n=0;for(let i=1;i<arr.length;i++)if(arr[i]>=0&&arr[i-1]>=0){s+=Math.abs(arr[i]-arr[i-1]);n++}return s/(n||1)};
  const izq0=varr0(L)>varr0(R);const KF=+(process.env.MK||15),KA=+(process.env.MKA||301);
  const abierta=!!refinar.guia;const Lm=(izq0&&!abierta)?medianaVentana(L,KF):rectaUnica(L),Rm=abierta?medianaVentana(R,121):izq0?rectaUnica(R):medianaVentana(R,KF);
  if(abierta){Lm.set(medianaVentana(L,121));Rm.set(medianaVentana(R,121))}
  const Tm=rectasLado(medianaVentana(T,31),-1);let Bm=medianaVentana(medianaVentana(B,61),15);
  // guía trazada a mano (fotos abiertas con canto inferior tenue): cada columna se ajusta al borde más fuerte a ±30 px
  if(refinar.guia){const G=refinar.guia;const gx0=G[0][0],gx1=G[G.length-1][0];const yAt=x=>{for(let i=1;i<G.length;i++)if(x<=G[i][0]){const t=(x-G[i-1][0])/(G[i][0]-G[i-1][0]||1);return G[i-1][1]+t*(G[i][1]-G[i-1][1])}return G[G.length-1][1]};
    const snap=new Int32Array(W).fill(-1);for(let x=Math.max(1,Math.round(gx0));x<=Math.min(W-2,Math.round(gx1));x++){const y0=Math.round(yAt(x));let best=-1,by=y0;const WN=refinar.win;for(let y=Math.max(3,y0-WN);y<=Math.min(H-4,y0+WN);y++){const d=Math.abs(g[(y-2)*W+x]-g[(y+2)*W+x])-Math.abs(y-y0)*0.15;if(d>best){best=d;by=y}}snap[x]=by}
    const sm0=medianaVentana(medianaVentana(snap,41),15);const sm=sm0.slice();const BX=12;for(let x=0;x<W;x++){if(sm0[x]<0)continue;let t=0,n=0;for(let k=-BX;k<=BX;k++){const v=sm0[x+k];if(v>=0&&Math.abs(v-sm0[x])<6){t+=v;n++}}sm[x]=Math.round(t/n)}for(let x=0;x<W;x++)if(sm[x]>=0&&Bm[x]>=0)Bm[x]=sm[x]-3}
  const BD=await bordeInferiorDP(grey,mask,W,H);if(BD&&process.env.DP==="1")Bm=medianaVentana(BD,9);
  const a=Buffer.alloc(W*H);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const p=y*W+x;if(!ins(p)||Lm[y]<0||Tm[x]<0)continue;if(x>=Lm[y]&&x<=Rm[y]&&y>=Tm[x]&&y<=Bm[x])a[p]=255}
  // tomas abiertas: la guía va de esquina a esquina; fuera de sus extremos solo hay sombra sobre la tela
  if(abierta){const G=refinar.guia,ga=G[0][0]-4,gb=G[G.length-1][0]+3;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(x<ga||x>gb)a[y*W+x]=0}
  // lado del espiral: el extremo de fila varía mucho (aros y huecos)
  const varr=arr=>{let s=0,n=0;for(let y=1;y<H;y++)if(arr[y]>=0&&arr[y-1]>=0){s+=Math.abs(arr[y]-arr[y-1]);n++}return s/(n||1)};
  const izq=varr(L)>varr(R);const ext=izq?L:R;
  const pts=[];for(let y=0;y<H;y++)if(ext[y]>=0)pts.push([y,ext[y]]);
  // la tapa es el extremo más interior: se ajusta la recta con las filas de los huecos (las más hacia adentro)
  const sorted=pts.map(p=>p[1]).sort((u,v)=>u-v);const q=izq?sorted[Math.floor(sorted.length*0.8)]:sorted[Math.floor(sorted.length*0.2)];
  const cand=pts.filter(p=>izq?p[1]>=q-25:p[1]<=q+25);const ln=rectaRobusta(cand,6);
  // bg local de la tela para distinguir el alambre (claro) de la tela/sombra
  let bgL=0,nb=0;for(let p=0;p<W*H;p+=7)if(mask[p]<=5){bgL+=grey[p];nb++}bgL/=nb;
  // alambre del espiral: claro O con detalle nítido (incluye su lado en sombra), cerrado 3 px y sin motas sueltas
  const g8=await sharp(g,{raw:{width:W,height:H,channels:1}}).blur(+(process.env.GB||3)).extractChannel(0).raw().toBuffer();
  const DT=+(process.env.DT||7);const candA=new Uint8Array(W*H);
  for(let p=0;p<W*H;p++)if(a[p]&&(Math.abs(g[p]-g8[p])>DT||grey[p]>bgL+14))candA[p]=1;
  const dil=(src,r)=>{const o=new Uint8Array(W*H);for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(src[y*W+x])for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){const yy=y+dy,xx=x+dx;if(yy>=0&&yy<H&&xx>=0&&xx<W)o[yy*W+xx]=1}return o};
  const ero=(src,r)=>{const inv=new Uint8Array(W*H);for(let p=0;p<W*H;p++)inv[p]=src[p]?0:1;const d=dil(inv,r);const o=new Uint8Array(W*H);for(let p=0;p<W*H;p++)o[p]=d[p]?0:1;return o};
  let ALAMBRE=ero(dil(candA,+(process.env.CR||3)),+(process.env.CR||3));
  {const lab=new Int32Array(W*H);let id=0;for(let p=0;p<W*H;p++){if(!ALAMBRE[p]||lab[p])continue;id++;const st=[p],pix=[];lab[p]=id;while(st.length){const q=st.pop();pix.push(q);const x=q%W;for(const r of [x>0?q-1:-1,x<W-1?q+1:-1,q-W,q+W]){if(r<0||r>=W*H||lab[r]||!ALAMBRE[r])continue;lab[r]=id;st.push(r)}}if(pix.length<400)for(const q of pix)ALAMBRE[q]=0}}
  const FUERA=[];
  if(!abierta)for(let y=0;y<H;y++){const xc=ln.m*y+ln.c;for(let x=0;x<W;x++){const p=y*W+x;if(!a[p])continue;const fuera=izq?x<xc-2:x>xc+2;if(!fuera)continue;
    FUERA.push(p)}}
  refinar.D=new Float32Array(W*H).fill(1e9);refinar.info={izq,frac:+ln.frac.toFixed(2)};
  const b=await sharp(a,{raw:{width:W,height:H,channels:1}}).median(3).blur(1.0).extractChannel(0).raw().toBuffer();
  for(let p=0;p<b.length;p++){const v=(b[p]-140)*2+128;b[p]=v<0?0:v>255?255:v}
  // máscara suave del alambre (lado del espiral, fuera del canto de la tapa): opacidad según la distancia al color de la tela vecina
  const T0=+(process.env.T0||11),T1=+(process.env.T1||26);const sw=Buffer.alloc(W*H);
  for(const p of FUERA){const x=p%W,y=(p/W)|0;const r=crop[p*3],gg=crop[p*3+1],bb=crop[p*3+2],L=(r+gg+bb)/3;const R=bgAt(x,y,0),G=bgAt(x,y,1),B=bgAt(x,y,2),BL=(R+G+B)/3;
    const d=Math.max(Math.abs(L-BL),Math.hypot((r-gg)-(R-G),((r+gg)/2-bb)-((R+G)/2-B))*0.8);sw[p]=Math.round(255*Math.max(0,Math.min(1,(d-T0)/(T1-T0))))}
  const sws=await sharp(sw,{raw:{width:W,height:H,channels:1}}).median(3).extractChannel(0).raw().toBuffer();
  for(const p of FUERA)b[p]=sws[p];
  return b;
}

async function procesar(id,slug,k){
  const file=RAW+id+'.JPG';const meta=await sharp(file).metadata();const FW=meta.width,FH=meta.height;
  let TH=+(process.env.TH||14);let {poly,W,H}=await mascara(file,TH);
  const s=FW/W;const P0=poly.map(([x,y])=>[x*s,y*s]);
  // el borde detectado cae 2-3 px por fuera (el gradiente abarca ambos lados): se mete el contorno INSET px hacia el centro
  const INSET=+(process.env.INSET||12);const cx0=P0.reduce((a,p)=>a+p[0],0)/P0.length,cy0=P0.reduce((a,p)=>a+p[1],0)/P0.length;
  const hw=(Math.max(...P0.map(p=>p[0]))-Math.min(...P0.map(p=>p[0])))/2,hh=(Math.max(...P0.map(p=>p[1]))-Math.min(...P0.map(p=>p[1])))/2;
  const P=P0.map(([x,y])=>[cx0+(x-cx0)*(1-INSET/hw),cy0+(y-cy0)*(1-INSET/hh)]);if(process.env.DBGP)fs.writeFileSync(DBG+id+'-poly.json',JSON.stringify(P));
  const xs=P.map(p=>p[0]),ys=P.map(p=>p[1]);const bx0=Math.min(...xs),bx1=Math.max(...xs),by0=Math.min(...ys),by1=Math.max(...ys);
  // máscara a resolución completa (recorte con margen), suavizada 1,5 px
  const pad=Math.round((by1-by0)*0.06);const L=Math.max(0,Math.round(bx0-pad)),T=Math.max(0,Math.round(by0-pad));
  const CW=Math.min(FW-L,Math.round(bx1-bx0+2*pad)),CH=Math.min(FH-T,Math.round(by1-by0+2*pad));
  const path='M'+P.map(([x,y])=>(x-L).toFixed(1)+','+(y-T).toFixed(1)).join(' L')+' Z';
  const maskBuf=await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${CW}" height="${CH}"><rect width="100%" height="100%" fill="black"/><path d="${path}" fill="white"/></svg>`))
    .resize(CW,CH).blur(1.5).extractChannel(0).raw().toBuffer();
  // balance con la tela (fuera de la máscara) y exposición con el papel (altas luces dentro)
  const crop=await sharp(file).extract({left:L,top:T,width:CW,height:CH}).raw().toBuffer();
  const st=Math.max(1,Math.floor(CW*CH/200000));let bg=[0,0,0],nb=0;const Ys=[];
  for(let p=0;p<CW*CH;p+=st){const i=p*3;if(maskBuf[p]<10){bg[0]+=crop[i];bg[1]+=crop[i+1];bg[2]+=crop[i+2];nb++}else if(maskBuf[p]>250)Ys.push((crop[i]+crop[i+1]+crop[i+2])/3)}
  bg=bg.map(v=>v/nb);const Lb=(bg[0]+bg[1]+bg[2])/3;const wb=bg.map(c=>Lb/c);
  Ys.sort((a,b)=>a-b);const p99=Ys[Math.floor(Ys.length*0.99)];const kx=Math.min(1.45,Math.max(0.95,246/p99));
  // refinamiento: quita la tela que el casco convexo dejó adentro (entre los aros del espiral, esquinas)
  const GU=fs.existsSync(SES+"/libretas/guias.json")?JSON.parse(fs.readFileSync(SES+"/libretas/guias.json","utf8"))[id]:null;const GP=GU?(Array.isArray(GU)?GU:GU.pts):null;refinar.guia=GP?GP.map(([x,y])=>[x-L,y-T]):null;refinar.win=GU&&GU.win?GU.win:30;
  const alpha=await refinar(crop,maskBuf,CW,CH,+(process.env.TOL||12));const Dist=refinar.D,bandaCanto=Math.min(CW,CH)*0.03;
  if(process.env.QA){const a2=await sharp(crop,{raw:{width:CW,height:CH,channels:3}}).joinChannel(alpha,{raw:{width:CW,height:CH,channels:1}}).png().toBuffer();await sharp({create:{width:CW,height:CH,channels:3,background:'#ff00ff'}}).composite([{input:a2}]).jpeg({quality:85}).toFile(DBG+id+'-qa.jpg')}
  if(process.env.DBGA) await sharp(alpha,{raw:{width:CW,height:CH,channels:1}}).resize(800).toFile(DBG+id+'-alpha.png');
  // revelado: ganancia + curva suave + intensidad + claridad
  const N=CW*CH,Y8=Buffer.alloc(N),px=Buffer.alloc(N*3);
  for(let p=0,i=0;p<N;p++,i+=3){let r=crop[i]*wb[0]*kx,g=crop[i+1]*wb[1]*kx,b=crop[i+2]*wb[2]*kx;px[i]=r>255?255:r;px[i+1]=g>255?255:g;px[i+2]=b>255?255:b;Y8[p]=(px[i]+px[i+1]+px[i+2])/3}
  const blur=await sharp(Y8,{raw:{width:CW,height:CH,channels:1}}).blur(Math.max(2,CW*0.008)).extractChannel(0).raw().toBuffer();
  for(let p=0,i=0;p<N;p++,i+=3){let r=px[i],g=px[i+1],b=px[i+2];const l=(r+g+b)/3,det=(l-blur[p])*0.35;
    const mx=Math.max(r,g,b),mn=Math.min(r,g,b),sa=mx?(mx-mn)/mx:0;const f=1+0.03+0.14*(1-sa)*Math.min(1,sa/0.05);
    r=l+(r-l)*f+det;g=l+(g-l)*f+det;b=l+(b-l)*f+det;
    // contraste suave en medios
    const c=v=>{v/=255;v=v-0.05*Math.sin(2*Math.PI*v);return v<0?0:v>1?255:v*255};
    // canto de las hojas cerca del borde: blanco con reflejo azul de la tela → papel neutro
    if(Dist[p]<bandaCanto){const mx2=Math.max(r,g,b),mn2=Math.min(r,g,b);if(b>=r&&mx2-mn2<34&&l>150){const t=1-Dist[p]/bandaCanto,w=Math.min(1,t*1.6);const n=Math.min(250,l*1.04);r=r+(n-r)*w;g=g+(n-g)*w;b=b+(n-b)*w}}
    px[i]=c(r);px[i+1]=c(g);px[i+2]=c(b)}
  const libreta=await sharp(px,{raw:{width:CW,height:CH,channels:3}}).sharpen({sigma:0.8,m1:0.7,m2:1.8}).joinChannel(alpha,{raw:{width:CW,height:CH,channels:1}}).png().toBuffer();
  const out=OUT+slug+'-'+k+'.png';
  await sharp(libreta).png({compressionLevel:9}).toFile(out);
  fs.writeFileSync(OUT+slug+'-'+k+'.json',JSON.stringify({bx0:bx0-L,bx1:bx1-L,by0:by0-T,by1:by1-T,CW,CH}));
  return {id,out,kx:+kx.toFixed(2),wb:wb.map(v=>+v.toFixed(2)),pts:poly.length};
}

(async()=>{for(const d of [OUT,DBG])fs.mkdirSync(d,{recursive:true});
  const only=process.argv.slice(2);
  for(const [slug,ids] of Object.entries(SEL))for(const [k,id] of ids.entries()){if(only.length&&!only.includes(id))continue;console.log(JSON.stringify(await procesar(id,slug,['portada','contraportada','interior'][k])))}})();
