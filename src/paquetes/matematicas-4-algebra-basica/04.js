// GENERADO por scripts/importar-ejercicios.mjs desde
// cursos/matematicas-4-algebra-basica/lecciones/04-juntar-terminos-y-parentesis/ejercicios/ejercicios.html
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
const TIPOS = {A:"Junta y resuelve", B:"Paréntesis", C:"x de los dos lados", D:"Divide primero", E:"¿Cuántas x?", F:"Problema de la vida real", R2:"Repaso: dos pasos (lección 3)", RT:"Repaso: regla de tres (Nivel 3)"};
function GA(){ const x=ent(2,10), a=ent(1,6), b=ent(1,6), c=ent(1,20);
  return {tipo:"A", r:x, html:`<p class="cuenta">${a===1?"":a}x + ${b===1?"":b}x + ${c} = ${(a+b)*x+c}</p>`, pre:"x =",
    resp:`Junta: ${a+b}x + ${c} = ${(a+b)*x+c}. ${a+b}x = ${(a+b)*x}; x = <b>${x}</b>.`}; }
function GB(){ const x=ent(1,12), a=ent(2,6), b=ent(1,9);
  return {tipo:"B", r:x, html:`<p class="cuenta">${a}(x + ${b}) = ${a*(x+b)}</p>`, pre:"x =",
    resp:`Divide entre ${a}: x + ${b} = ${x+b}. Luego x = ${x+b} − ${b} = <b>${x}</b>.`}; }
function GC(){ const x=ent(2,12), c=ent(1,4), a=c+ent(1,4), b=ent(1,15), d=(a-c)*x+b;
  return {tipo:"C", r:x, html:`<p class="cuenta">${a}x + ${b} = ${c===1?"":c}x + ${d}</p>`, pre:"x =",
    resp:`Pasa ${c===1?"":c}x restando y ${b} restando: ${a-c===1?"":a-c}x = ${d-b}. x = ${d-b} ÷ ${a-c} = <b>${x}</b>.`}; }
function GD(){ const x=ent(3,15), a=ent(2,6), b=ent(1,x-1);
  return {tipo:"D", r:x, html:`<p class="cuenta">${a}(x − ${b}) = ${a*(x-b)}</p>`, pre:"x =",
    resp:`Divide entre ${a}: x − ${b} = ${x-b}. Luego x = ${x-b} + ${b} = <b>${x}</b>.`}; }
function GE(){ const a=ent(1,9), b=ent(1,9), c=ent(1,5), s=rnd()<.6;
  const r=s?a+b+c:a+b-c; if(r<=0) return GE();
  return {tipo:"E", r, html:`<p class="preg">Simplifica <b>${a}x + ${b}x ${s?"+":"−"} ${c}x + 7</b>. ¿Cuántas x quedan?</p>`, post:"x",
    resp:`Junta las x: ${a} + ${b} ${s?"+":"−"} ${c} = ${r}. Queda ${r}x + 7: <b>${r}</b>.`}; }
function GF(){ const x=ent(3,20), a=ent(2,4), b=ent(1,10), d=(a-1)*x+b;
  return {tipo:"F", ancho:true, r:x, post:" g", html:`<p class="preg">En una balanza, <b>${a} cajas iguales y ${b} g</b> pesan lo mismo que <b>1 caja y ${d} g</b>. ¿Cuánto pesa una caja? (${a}x + ${b} = x + ${d})</p>`,
    resp:`Quita una caja de cada lado: ${a-1}x + ${b} = ${d}. ${a-1===1?"":a-1}x = ${d-b}; x = <b>${x}</b>.`}; }

/* Repaso de la lección 3: ecuación de dos pasos */
function R2(){ const x=ent(2,12), a=ent(2,9), b=ent(1,20);
  return {tipo:"R2", r:x, html:`<p class="cuenta">${a}x + ${b} = ${a*x+b}</p>`, pre:"x =", resp:`${a}x = ${a*x}; x = <b>${x}</b>.`}; }

/* Repaso del Nivel 3: regla de tres directa y porcentaje */
function RT(){ const u=ent(2,9)*5, n=ent(2,6); let m; do{ m=ent(2,9); }while(m===n);
  return {tipo:"RT", r:u*m, pre:"$", html:`<p class="preg">${n} kg cuestan <b>$${mil(u*n)}</b>. ¿Cuánto cuestan <b>${m} kg</b>?</p>`,
    resp:`Un kilo: ${mil(u*n)} ÷ ${n} = ${u}; × ${m} = <b>$${mil(u*m)}</b>.`}; }
function RP(){ const p=elige([10,20,25,50]), N=ent(2,40)*20, r=N*p/100;
  return cuenta("RP", `${p} % de ${mil(N)}`, r, `${p===50?"La mitad":p===25?"Un cuarto":p===10?"Mueve el punto":"10 % por 2"}: <b>${mil(r)}</b>.`); }


  const RECETA = [GA,GA,GB,GC,GC,GD,GE,GF,R2,RT]
  return { TIPOS, RECETA, correcta: typeof correcta === 'function' ? correcta : null, fmt: typeof fmt === 'function' ? fmt : null }
}
