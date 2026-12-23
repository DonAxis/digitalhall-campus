// GENERADO por scripts/importar-ejercicios.mjs desde
// cursos/matematicas-2-fracciones-decimales-porcentajes/lecciones/03-sumar-y-restar-fracciones/ejercicios/ejercicios.html
// No editar a mano: corrige el prototipo y vuelve a importar.
/* eslint-disable */
import './estilos.css'
export const formato = 'receta'
export const APRUEBA = 9

export function crear(rnd) {

const ent=(a,b)=>a+Math.floor(rnd()*(b-a+1));
const elige=arr=>arr[Math.floor(rnd()*arr.length)];
const mcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b];}return a;};
const redondo=x=>Math.round(x*1e6)/1e6;
/* Números: 1,250 · 2.5 · 0.75 (punto decimal, coma de miles) */
const mil=n=>(+redondo(n)).toLocaleString("en-US",{maximumFractionDigits:3});
const pesos=n=>"$"+(Number.isInteger(redondo(n))?mil(n):(+n).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2}));
/* Fracciones como texto "a/b" (respuesta) y como HTML apilado (pregunta) */
const fr=(a,b)=>{const g=mcd(a,b);a/=g;b/=g;return b===1?String(a):`${a}/${b}`;};
const frs=(a,b)=>b===1?String(a):`${a}/${b}`;          /* sin simplificar */
const F=(a,b)=>`<span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.05;margin:0 .1em"><span>${a}</span><span style="border-top:2px solid currentColor;padding:0 .15em">${b}</span></span>`;
const fmt=r=>typeof r==="string"?r:mil(r);
/* Lee lo que escribió el alumno: entero, decimal (punto; la coma solo si no son miles), fracción a/b o mixto "1 1/2".
   Devuelve {v: valor, frac: [a,b] si escribió fracción} o null. */
function leerTxt(s){
  s=String(s).trim().replace(/[$%\s]+$/g,"").replace(/^\$/,"").replace(/x\s*=\s*/i,"");
  let m;
  if ((m=s.match(/^(-?\d+)\s+(\d+)\s*\/\s*(\d+)$/))) { const a=+m[1],b=+m[2],c=+m[3]; if(!c) return null; return {v:(Math.abs(a)+b/c)*(a<0?-1:1), frac:[Math.abs(a)*c+b,c]}; }
  if ((m=s.match(/^(-?\d+)\s*\/\s*(\d+)$/))) { const a=+m[1],b=+m[2]; if(!b) return null; return {v:a/b, frac:[a,b]}; }
  s=s.replace(/\s/g,"");
  if (/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s)) s=s.replace(/,/g,"");
  else s=s.replace(",",".");
  if (/^-?(\d+\.?\d*|\.\d+)$/.test(s)) return {v:parseFloat(s)};
  return null;
}
const valor=r=>typeof r==="string"?leerTxt(r).v:r;
/* ¿Está bien? Mismo valor; si e.simple, una fracción tiene que estar simplificada. */
function correcta(e, txt){
  const l=leerTxt(txt); if(!l) return false;
  if (Math.abs(l.v-valor(e.r))>1e-6) return false;
  if (e.simple && l.frac && mcd(l.frac[0],l.frac[1])!==1) return false;
  return true;
}
function cuenta(tipo, txt, r, resp, extra){ return Object.assign({tipo, html:`<p class="cuenta">${txt} =</p>`, r, resp}, extra||{}); }
function preg(tipo, txt, r, resp, extra){ return Object.assign({tipo, html:`<p class="preg">${txt}</p>`, r, resp}, extra||{}); }
/* Gráfica de barras pequeña (SVG) para los ejercicios de gráficas */
function barrasSVG(datos, unidad){
  const W=320,H=170,max=Math.max(...datos.map(d=>d[1])),cw=W/datos.length; let s=`<svg class="graf" width="${W}" height="${H+40}" viewBox="0 0 ${W} ${H+40}" font-family="Segoe UI, Arial" font-size="12">`;
  s+=`<line x1="0" y1="${H}" x2="${W}" y2="${H}" stroke="#13294b" stroke-width="2"/>`;
  datos.forEach(([t,v],i)=>{const h=v/max*(H-24),x=cw*i+cw*.2;
    s+=`<rect x="${x}" y="${H-h}" width="${cw*.6}" height="${h}" fill="#c9a227" opacity=".8"/><text x="${x+cw*.3}" y="${H-h-5}" text-anchor="middle" fill="#13294b" font-weight="700">${mil(v)}${unidad||""}</text><text x="${x+cw*.3}" y="${H+16}" text-anchor="middle" fill="#6b7280">${t}</text>`;});
  return s+"</svg>";
}

/* ===== Generadores (banco.md) ===== */
const TIPOS = {A:"Suma con el mismo abajo", B:"Resta con el mismo abajo", C:"Uno es múltiplo del otro", D:"Multiplica los de abajo", E:"Resta de 1", F:"Problema de la vida real", RS:"Repaso: simplificar (lección 2)", RF:"Repaso: fracción de una cantidad (lección 1)"};
const sim=(a,b)=>{const s=fr(a,b); return s===frs(a,b)?s:`${frs(a,b)} = ${s}`;};
function GA(){ const n=elige([5,6,7,8,9,10,12]); let a=ent(1,n-2), b=ent(1,n-a-1);
  return cuenta("A", `${F(a,n)} + ${F(b,n)}`, fr(a+b,n), `Mismo abajo: ${a} + ${b} = ${a+b}. Queda ${sim(a+b,n)}: <b>${fr(a+b,n)}</b>.`); }
function GB(){ const n=elige([5,6,7,8,9,10,12]); let a=ent(2,n-1), b=ent(1,a-1);
  return cuenta("B", `${F(a,n)} − ${F(b,n)}`, fr(a-b,n), `Mismo abajo: ${a} − ${b} = ${a-b}. Queda ${sim(a-b,n)}: <b>${fr(a-b,n)}</b>.`); }
function GC(){ const [b,m]=elige([[2,4],[2,6],[3,6],[2,8],[4,8],[3,9],[5,10],[4,12],[3,12]]), k=m/b, a=ent(1,b-1), c=ent(1,m-1), resta=rnd()<.35&&a*k>c;
  const x=a*k, r=resta?x-c:x+c, s=resta?"−":"+";
  return cuenta(resta?"C":"C", `${F(a,b)} ${s} ${F(c,m)}`, fr(r,m), `${a}/${b} = ${x}/${m}. Entonces ${x}/${m} ${s} ${c}/${m} = ${sim(r,m)}: <b>${fr(r,m)}</b>.`); }
function GD(){ const [b,d]=elige([[2,3],[3,4],[2,5],[3,5],[4,5],[2,7],[3,8]]), a=ent(1,b-1), c=ent(1,d-1), m=b*d, x=a*d, y=c*b;
  return cuenta("D", `${F(a,b)} + ${F(c,d)}`, fr(x+y,m), `Abajo: ${b} × ${d} = ${m}. ${a}/${b} = ${x}/${m} y ${c}/${d} = ${y}/${m}. Suma: ${sim(x+y,m)}: <b>${fr(x+y,m)}</b>.`); }
function GE(){ const b=elige([3,4,5,6,8,10]), a=ent(1,b-1);
  return cuenta("E", `1 − ${F(a,b)}`, fr(b-a,b), `El 1 son ${b}/${b}: ${b} − ${a} = ${b-a}. Queda <b>${fr(b-a,b)}</b>.`); }
function GF(){ const op=elige([[[1,2],[1,4]],[[3,4],[1,2]],[[2,3],[1,6]],[[1,2],[1,3]],[[3,4],[3,4]],[[1,4],[2,3]]]), [[a,b],[c,d]]=op;
  const m=b*d/mcd(b,d), x=a*m/b, y=c*m/d, cosa=elige(["taza de harina","litro de leche","metro de tela"]), pl=cosa.replace("taza","tazas").replace("litro","litros").replace("metro","metros");
  return {tipo:"F", ancho:true, r:fr(x+y,m), pista:"fracción o entero y fracción",
    html:`<p class="preg">Una receta pide ${F(a,b)} de ${cosa} y otra ${F(c,d)}. ¿Cuánto necesitas en total?</p>`,
    resp:`Con el mismo abajo: ${x}/${m} + ${y}/${m} = ${sim(x+y,m)}${x+y>m?` (más de un entero: ${Math.floor((x+y)/m)} y ${frs((x+y)%m,m)})`:""}. Total: <b>${fr(x+y,m)}</b>.`}; }

/* Repaso de la lección 2: simplificar */
function RS(){ const pares=[[1,2],[1,3],[2,3],[1,4],[3,4],[2,5],[3,5],[1,6],[5,6]]; const [a,b]=elige(pares), k=ent(2,6);
  return {tipo:"RS", simple:true, html:`<p class="preg">Simplifica ${F(a*k,b*k)}</p>`, r:fr(a,b), pista:"a/b",
    resp:`Divide arriba y abajo entre ${k}: ${a*k} ÷ ${k} = ${a}; ${b*k} ÷ ${k} = ${b}. Queda <b>${a}/${b}</b>.`}; }

/* Repaso de la lección 1: fracción de una cantidad */
function RF(){ const n=elige([3,4,5,6,8]), k=ent(1,n-1), q=ent(2,12), N=n*q;
  return cuenta("RF", `${F(k,n)} de ${N}`, q*k, k===1?`${N} ÷ ${n} = <b>${q}</b>.`:`${N} ÷ ${n} = ${q}; × ${k} = <b>${q*k}</b>.`); }


  const RECETA = [GA,GA,GB,GC,GC,GD,GE,GF,RS,RF]
  return { TIPOS, RECETA, correcta: typeof correcta === 'function' ? correcta : null, fmt: typeof fmt === 'function' ? fmt : null }
}
