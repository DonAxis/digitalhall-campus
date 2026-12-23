// GENERADO por scripts/importar-ejercicios.mjs desde
// cursos/matematicas-2-fracciones-decimales-porcentajes/lecciones/01-que-es-una-fraccion/ejercicios/ejercicios.html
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
const TIPOS = {A:"Lee la fracción", B:"Una parte", C:"Varias partes", D:"¿Cuál es más grande?", E:"Fracción de hora", F:"Problema de la vida real", RD:"Repaso: dividir (Nivel 1)", RM:"Repaso: multiplicar (Nivel 1)"};
function barraSVG(n,k){ const W=260,H=36,cw=W/n; let s=`<svg class="graf" width="${W+4}" height="${H+4}" viewBox="-2 -2 ${W+4} ${H+4}">`;
  for(let j=0;j<n;j++) s+=`<rect x="${j*cw}" y="0" width="${cw}" height="${H}" fill="${j<k?"#c9a227":"#fff"}" stroke="#13294b" stroke-width="2"/>`;
  return s+"</svg>"; }
function GA(){ const n=ent(3,8), k=ent(1,n-1);
  return {tipo:"A", html:`<p class="preg">¿Qué fracción de la barra está pintada?</p>${barraSVG(n,k)}`, r:frs(k,n), pista:"escribe a/b",
    resp:`La barra tiene ${n} partes iguales (abajo) y hay ${k} pintadas (arriba): <b>${frs(k,n)}</b>.`}; }
function GB(){ const n=elige([2,3,4,5,6,8,10]), q=ent(2,12)*(rnd()<.3?10:1), N=n*q;
  return cuenta("B", `${F(1,n)} de ${mil(N)}`, q, `Para una parte, divide entre el de abajo: ${mil(N)} ÷ ${n} = <b>${mil(q)}</b>.`); }
function GC(){ const n=elige([3,4,5,6,8,10]), k=ent(2,n-1), q=ent(2,12), N=n*q;
  return cuenta("C", `${F(k,n)} de ${N}`, q*k, `Una parte: ${N} ÷ ${n} = ${q}. Tomas ${k}: ${q} × ${k} = <b>${q*k}</b>.`); }
function GD(){ let a=ent(2,10), b; do{ b=ent(2,10); }while(b===a);
  const m=Math.min(a,b);
  return {tipo:"D", html:`<p class="preg">¿Cuál es más grande: ${F(1,a)} o ${F(1,b)}?</p>`, r:frs(1,m), pista:"escribe la fracción",
    resp:`Entre más partes, más chicas: 1/${Math.max(a,b)} es menor. La más grande es <b>1/${m}</b>.`}; }
function GE(){ const n=elige([4,3,6,12]), k=ent(1,n-1), u=60/n;
  return preg("E", `¿Cuántos minutos son ${F(k,n)} de hora?`, u*k, `Una hora tiene 60 minutos: 60 ÷ ${n} = ${u}; por ${k}: <b>${u*k}</b>.`, {post:" min"}); }
function GF(){ const n=elige([3,4,5]), k=ent(2,n-1), q=ent(2,30)*10, N=n*q, que=elige(["ya pagaste","gastaste","ahorraste"]);
  return {tipo:"F", ancho:true, r:q*k, pre:"$",
    html:`<p class="preg">Si de <b>$${mil(N)}</b> ${que} ${F(k,n)}, ¿cuánto dinero es?</p>`,
    resp:`Una parte: ${mil(N)} ÷ ${n} = ${mil(q)}. Por ${k}: <b>$${mil(q*k)}</b>.`}; }

/* Repaso del Nivel 1: dividir con la tabla al revés y multiplicar partiendo el número */
function RD(){ const q=ent(3,9)*(rnd()<.5?1:10), k=ent(2,9), n=q*k;
  return cuenta("RD", `${mil(n)} ÷ ${k}`, q, `¿${k} por cuánto da ${mil(n)}? ${k} × ${q} = ${mil(n)}. Es <b>${q}</b>.`); }
function RM(){ let a; do{ a=ent(12,49); }while(a%10===0); const k=ent(3,9), d=a-a%10, u=a%10;
  return cuenta("RM", `${a} × ${k}`, a*k, `${d} × ${k} = ${d*k}; ${u} × ${k} = ${u*k}; junta: <b>${a*k}</b>.`); }


  const RECETA = [GA,GB,GB,GC,GC,GD,GE,GF,RD,RM]
  return { TIPOS, RECETA, correcta: typeof correcta === 'function' ? correcta : null, fmt: typeof fmt === 'function' ? fmt : null }
}
