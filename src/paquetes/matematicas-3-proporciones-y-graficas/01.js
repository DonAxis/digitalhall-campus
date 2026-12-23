// GENERADO por scripts/importar-ejercicios.mjs desde
// cursos/matematicas-3-proporciones-y-graficas/lecciones/01-razones-y-proporciones/ejercicios/ejercicios.html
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
const TIPOS = {A:"Escala la razón", B:"Simplifica la razón", C:"Repartir en una razón", D:"Mezclas", E:"Receta para más personas", F:"Problema de la vida real", RP:"Repaso: porcentajes (Nivel 2)", RF:"Repaso: fracción de una cantidad (Nivel 2)"};
function GA(){ const a=ent(1,5), b=ent(2,7), k=ent(2,9), cosa=elige([["tazas de arroz","tazas de agua"],["kilos de cemento","cubetas de arena"],["huevos","tazas de harina"]]);
  return {tipo:"A", r:b*k, html:`<p class="preg">Por cada <b>${a}</b> ${cosa[0]} van <b>${b}</b> ${cosa[1]}. ¿Cuántas ${cosa[1]} van con <b>${a*k}</b> ${cosa[0]}?</p>`,
    resp:`${a} × ${k} = ${a*k}: se multiplicó por ${k}. Lo mismo al otro: ${b} × ${k} = <b>${b*k}</b>.`}; }
function GB(){ const [a,b]=elige([[3,2],[2,3],[3,4],[4,3],[1,2],[2,5],[5,3],[3,5]]), k=ent(2,9);
  return {tipo:"B", r:b, html:`<p class="preg">Simplifica la razón <b>${a*k} : ${b*k}</b> = ${a} : ?</p>`,
    resp:`Divide las dos entre ${k}: ${a*k} ÷ ${k} = ${a}; ${b*k} ÷ ${k} = <b>${b}</b>.`}; }
function GC(){ const a=ent(1,4), b=ent(1,5), u=ent(2,30)*10, T=(a+b)*u, cual=rnd()<.5;
  return {tipo:"C", r:(cual?a:b)*u, pre:"$", html:`<p class="preg">Reparte <b>$${mil(T)}</b> en razón <b>${a} : ${b}</b>. ¿Cuánto le toca ${cual?"al primero":"al segundo"}?</p>`,
    resp:`${a} + ${b} = ${a+b} partes; cada una vale ${mil(T)} ÷ ${a+b} = ${mil(u)}. ${cual?a:b} partes: <b>$${mil((cual?a:b)*u)}</b>.`}; }
function GD(){ const k=elige([3,4,5,7,9]), u=elige([100,200,250,300,500]), T=(k+1)*u;
  return {tipo:"D", r:u, post:" ml", html:`<p class="preg">Un limpiador se mezcla <b>1 : ${k}</b> (1 parte de limpiador por ${k} de agua). ¿Cuántos ml de limpiador lleva una cubeta de <b>${mil(T)} ml</b>?</p>`,
    resp:`1 + ${k} = ${k+1} partes: ${mil(T)} ÷ ${k+1} = <b>${u}</b>.`}; }
function GE(){ const p=elige([2,4,6]), q=ent(1,6)*100, k=elige([2,3,4,5,1.5,2.5]), p2=p*k, r=q*k;
  return {tipo:"E", r, post:" g", html:`<p class="preg">Una receta para <b>${p}</b> personas lleva <b>${q} g</b> de queso. ¿Cuánto queso para <b>${p2}</b> personas?</p>`,
    resp:`${p2} personas son ${mil(k)} veces ${p}${k===1.5?` (${p} y la mitad de ${p})`:""}: ${q} × ${mil(k)} = <b>${mil(r)}</b>.`}; }
function GF(){ const a=ent(1,5), b=ent(1,5), u=ent(2,20)*100, T=(a+b)*u, A=a*10000, B=b*10000;
  return {tipo:"F", ancho:true, r:a*u, pre:"$", html:`<p class="preg">Ana puso <b>$${mil(A)}</b> y Luis <b>$${mil(B)}</b> en un negocio. Ganaron <b>$${mil(T)}</b> y lo reparten según lo que puso cada uno. ¿Cuánto le toca a Ana?</p>`,
    resp:`La razón es ${mil(A)} : ${mil(B)} = ${a} : ${b}. ${a+b} partes de ${mil(T)} ÷ ${a+b} = ${mil(u)}. Ana: ${a} × ${mil(u)} = <b>$${mil(a*u)}</b>.`}; }

/* Repaso del Nivel 2: porcentajes y fracción de una cantidad */
function RP(){ const p=elige([10,15,20,25,50]), N=ent(2,40)*20, r=N*p/100;
  return cuenta("RP", `${p} % de ${mil(N)}`, r, p===50?`La mitad: <b>${mil(r)}</b>.`:p===25?`Un cuarto: <b>${mil(r)}</b>.`:`10 % = ${mil(N/10)}; ${p===10?"listo":p===15?"más su mitad":"el doble"}: <b>${mil(r)}</b>.`); }
function RF(){ const n=elige([3,4,5]), k=ent(1,n-1), q=ent(2,12), T=n*q;
  return cuenta("RF", `${F(k,n)} de ${T}`, q*k, `${T} ÷ ${n} = ${q}; × ${k} = <b>${q*k}</b>.`); }


  const RECETA = [GA,GA,GB,GC,GC,GD,GE,GF,RP,RF]
  return { TIPOS, RECETA, correcta: typeof correcta === 'function' ? correcta : null, fmt: typeof fmt === 'function' ? fmt : null }
}
