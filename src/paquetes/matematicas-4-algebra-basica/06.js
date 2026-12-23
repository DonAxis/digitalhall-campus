// GENERADO por scripts/importar-ejercicios.mjs desde
// cursos/matematicas-4-algebra-basica/lecciones/06-formulas-de-la-vida-diaria/ejercicios/ejercicios.html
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
const TIPOS = {A:"Sustituye", B:"Perímetro", C:"Área", D:"Despeja de la fórmula", E:"Velocidad", F:"Problema de la vida real", RE:"Repaso: del problema a la ecuación (lección 5)", RJ:"Repaso: juntar términos (lección 4)"};
function GA(){ const a=ent(2,10)*10, b=ent(2,20)*5, n=ent(2,12);
  return {tipo:"A", r:a+b*n, html:`<p class="preg">El costo es <b>C = ${a} + ${b}n</b>. ¿Cuánto es C si <b>n = ${n}</b>?</p>`,
    resp:`Primero la multiplicación: ${b} × ${n} = ${b*n}. Luego la suma: ${a} + ${b*n} = <b>${mil(a+b*n)}</b>.`}; }
function GB(){ const l=ent(3,15), a=ent(2,l);
  return {tipo:"B", r:2*(l+a), post:" m", html:`<p class="preg">¿Cuál es el perímetro de un terreno rectangular de <b>${l} m</b> por <b>${a} m</b>? (P = 2 × (largo + ancho))</p>`,
    resp:`${l} + ${a} = ${l+a}; × 2 = <b>${2*(l+a)}</b>.`}; }
function GC(){ const l=ent(3,15), a=ent(2,12);
  return {tipo:"C", r:l*a, post:" m²", html:`<p class="preg">¿Cuántos metros cuadrados de piso necesita un cuarto de <b>${l} m</b> por <b>${a} m</b>? (A = largo × ancho)</p>`,
    resp:`${l} × ${a} = <b>${l*a}</b>.`}; }
function GD(){ const a=ent(2,10)*10, b=elige([5,10,15,20,25]), n=ent(2,12), C=a+b*n;
  return {tipo:"D", r:n, html:`<p class="preg">Con la fórmula <b>C = ${a} + ${b}n</b>, ¿cuánto vale <b>n</b> si <b>C = ${mil(C)}</b>?</p>`,
    resp:`${a} + ${b}n = ${mil(C)} → ${b}n = ${mil(b*n)} → n = <b>${n}</b>.`}; }
function GE(){ const v=elige([40,50,60,70,80,90,100]), t=ent(2,6);
  if (rnd()<.5) return {tipo:"E", r:v, post:" km/h", html:`<p class="preg">Un autobús recorre <b>${v*t} km</b> en <b>${t} horas</b>. ¿A qué velocidad promedio va? (v = d ÷ t)</p>`, resp:`${v*t} ÷ ${t} = <b>${v}</b>.`};
  return {tipo:"E", r:v*t, post:" km", html:`<p class="preg">Vas a <b>${v} km/h</b> durante <b>${t} horas</b>. ¿Cuántos km recorres? (d = v × t)</p>`, resp:`${v} × ${t} = <b>${v*t}</b>.`}; }
function GF(){ const a1=ent(1,5)*50, b1=ent(4,8)*5, b2=b1+ent(1,4)*5, a2=0, n=ent(2,10)*(1), C=a1+b1*n;
  return {tipo:"F", ancho:true, r:n, post:" usos", html:`<p class="preg">Un plan cobra <b>$${a1}</b> al mes más <b>$${b1}</b> por uso (precios de ejemplo). Este mes pagaste <b>$${mil(C)}</b>. ¿Cuántas veces lo usaste?</p>`,
    resp:`${a1} + ${b1}n = ${mil(C)} → ${b1}n = ${mil(b1*n)} → n = <b>${n}</b>.`}; }

/* Repaso de la lección 5: del problema a la ecuación */
function RE(){ const x=ent(2,20), b=ent(1,20);
  return {tipo:"RE", r:x, html:`<p class="preg">El doble de un número, más <b>${b}</b>, es <b>${2*x+b}</b>. ¿Qué número es?</p>`, resp:`2x + ${b} = ${2*x+b} → x = <b>${x}</b>.`}; }

/* Repaso de la lección 4: juntar términos */
function RJ(){ const x=ent(2,10), a=ent(1,5), b=ent(1,5), c=ent(1,20);
  return {tipo:"RJ", r:x, html:`<p class="cuenta">${a===1?"":a}x + ${b===1?"":b}x + ${c} = ${(a+b)*x+c}</p>`, pre:"x =", resp:`${a+b}x = ${(a+b)*x}; x = <b>${x}</b>.`}; }


  const RECETA = [GA,GA,GB,GC,GD,GD,GE,GF,RE,RJ]
  return { TIPOS, RECETA, correcta: typeof correcta === 'function' ? correcta : null, fmt: typeof fmt === 'function' ? fmt : null }
}
