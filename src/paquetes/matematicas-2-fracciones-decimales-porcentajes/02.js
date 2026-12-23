// GENERADO por scripts/importar-ejercicios.mjs desde
// cursos/matematicas-2-fracciones-decimales-porcentajes/lecciones/02-fracciones-equivalentes/ejercicios/ejercicios.html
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
const TIPOS = {A:"Completa la equivalente", B:"Simplifica", C:"¿Cuál es más grande?", D:"Completa abajo", E:"¿Qué fracción es?", RF:"Repaso: fracción de una cantidad"};
const BASE=[[1,2],[1,3],[2,3],[1,4],[3,4],[1,5],[2,5],[3,5],[4,5],[1,6],[5,6],[3,8],[5,8]];
function GA(){ const [a,b]=elige(BASE), k=ent(2,6);
  return {tipo:"A", html:`<p class="preg">Completa: ${F(a,b)} = ${F("?",b*k)}</p>`, r:a*k, pre:"? =",
    resp:`Abajo: ${b} × ${k} = ${b*k}. Lo mismo arriba: ${a} × ${k} = <b>${a*k}</b>.`}; }
function GB(){ const [a,b]=elige(BASE), k=ent(2,6);
  return {tipo:"B", simple:true, html:`<p class="preg">Simplifica ${F(a*k,b*k)}</p>`, r:fr(a,b), pista:"a/b",
    resp:`Divide arriba y abajo entre ${k}: ${a*k} ÷ ${k} = ${a}; ${b*k} ÷ ${k} = ${b}. Queda <b>${a}/${b}</b>.`}; }
function GD(){ const [a,b]=elige(BASE), k=ent(2,5);
  return {tipo:"D", html:`<p class="preg">Completa: ${F(a*k,b*k)} = ${F(a,"?")}</p>`, r:b, pre:"? =",
    resp:`Arriba se dividió entre ${k} (${a*k} ÷ ${k} = ${a}). Lo mismo abajo: ${b*k} ÷ ${k} = <b>${b}</b>.`}; }
function GC(){ let p,q,c=0; do{ p=elige(BASE); q=elige(BASE); c++; }while((p[1]===q[1]||p[0]*q[1]===q[0]*p[1])&&c<50);
  const m=p[1]*q[1]/mcd(p[1],q[1]), x=p[0]*m/p[1], y=q[0]*m/q[1], may=x>y?p:q;
  return {tipo:"C", html:`<p class="preg">¿Cuál es más grande: ${F(p[0],p[1])} o ${F(q[0],q[1])}?</p>`, r:frs(may[0],may[1]), pista:"escribe la fracción",
    resp:`Con el mismo abajo: ${p[0]}/${p[1]} = ${x}/${m} y ${q[0]}/${q[1]} = ${y}/${m}. Gana ${Math.max(x,y)}: <b>${may[0]}/${may[1]}</b>.`}; }
function GE(){ const [a,b]=elige(BASE), k=ent(2,10), cosas=elige(["personas llegaron a tiempo","tiros entraron","preguntas estuvieron bien","días llovió"]);
  return {tipo:"E", simple:true, html:`<p class="preg">${a*k} de ${b*k} ${cosas}. ¿Qué fracción es? (simplificada)</p>`, r:fr(a,b), pista:"a/b",
    resp:`Es ${a*k}/${b*k}. Divide los dos entre ${k}: <b>${a}/${b}</b>.`}; }

/* Repaso de la lección 1: fracción de una cantidad */
function RF(){ const n=elige([3,4,5,6,8]), k=ent(1,n-1), q=ent(2,12), N=n*q;
  return cuenta("RF", `${F(k,n)} de ${N}`, q*k, k===1?`${N} ÷ ${n} = <b>${q}</b>.`:`${N} ÷ ${n} = ${q}; × ${k} = <b>${q*k}</b>.`); }


  const RECETA = [GA,GA,GB,GB,GD,GC,GC,GE,GE,RF]
  return { TIPOS, RECETA, correcta: typeof correcta === 'function' ? correcta : null, fmt: typeof fmt === 'function' ? fmt : null }
}
