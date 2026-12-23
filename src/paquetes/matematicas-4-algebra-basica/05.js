// GENERADO por scripts/importar-ejercicios.mjs desde
// cursos/matematicas-4-algebra-basica/lecciones/05-del-problema-a-la-ecuacion/ejercicios/ejercicios.html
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
const TIPOS = {A:"El doble o el triple", B:"La mitad", C:"Más que, menos que", D:"Edades", E:"Cobro fijo más por unidad", F:"Problema de la vida real", RJ:"Repaso: juntar términos (lección 4)", RP:"Repaso: porcentajes (Nivel 2)"};
function GA(){ const k=elige([2,3]), x=ent(2,20), b=ent(1,20), nom=k===2?"el doble":"el triple";
  return {tipo:"A", r:x, html:`<p class="preg">${nom[0].toUpperCase()+nom.slice(1)} de un número, más <b>${b}</b>, es <b>${k*x+b}</b>. ¿Qué número es?</p>`,
    resp:`${k}x + ${b} = ${k*x+b} → ${k}x = ${k*x} → x = <b>${x}</b>.`}; }
function GB(){ const q=ent(2,20), b=ent(1,15);
  return {tipo:"B", r:2*q, html:`<p class="preg">La mitad de un número, más <b>${b}</b>, es <b>${q+b}</b>. ¿Qué número es?</p>`,
    resp:`x/2 + ${b} = ${q+b} → x/2 = ${q} → x = <b>${2*q}</b>.`}; }
function GC(){ const x=ent(10,60), a=ent(2,9), mas=rnd()<.5;
  return {tipo:"C", r:x, html:`<p class="preg">Un número ${mas?"aumentado":"disminuido"} en <b>${a}</b> da <b>${mas?x+a:x-a}</b>. ¿Qué número es?</p>`,
    resp:mas?`x + ${a} = ${x+a} → x = <b>${x}</b>.`:`x − ${a} = ${x-a} → x = <b>${x}</b>.`}; }
function GD(){ const x=ent(5,40), d=ent(2,12), pre=rnd()<.5, n=elige([["Ana","Luis"],["Sofía","Diego"],["Carmen","Raúl"]]);
  const quien=pre?n[1]:n[0], r=pre?x:x+d;
  return {tipo:"D", r, post:" años", html:`<p class="preg">${n[0]} tiene <b>${d}</b> años más que ${n[1]}. Juntos suman <b>${2*x+d}</b>. ¿Cuántos años tiene <b>${quien}</b>?</p>`,
    resp:`${n[1]}: x; ${n[0]}: x + ${d}. x + x + ${d} = ${2*x+d} → 2x = ${2*x} → x = ${x}. ${quien}: <b>${r}</b>.`}; }
function GE(){ const fijo=ent(2,10)*10, p=elige([5,8,10,12,15,20]), n=ent(2,12), T=fijo+p*n, cosa=elige([["un gimnasio","inscripción","clase","clases"],["una renta de bicis","depósito","hora","horas"],["un servicio de paquetería","cargo fijo","kilo","kilos"]]);
  return {tipo:"E", ancho:true, r:n, post:" "+cosa[3], html:`<p class="preg">En ${cosa[0]} (precios de ejemplo) cobran <b>$${fijo}</b> de ${cosa[1]} y <b>$${p}</b> por ${cosa[2]}. Pagaste <b>$${mil(T)}</b>. ¿Cuántas ${cosa[3]}?</p>`.replace("¿Cuántas kilos","¿Cuántos kilos"),
    resp:`${fijo} + ${p}x = ${mil(T)} → ${p}x = ${mil(p*n)} → x = <b>${n}</b>.`}; }
function GF(){ const x=ent(5,50)*10, d=ent(1,10)*10;
  return {tipo:"F", ancho:true, r:x+d, pre:"$", html:`<p class="preg">Dos amigos ganan <b>$${mil(2*x+d)}</b> en total. Uno ganó <b>$${d}</b> más que el otro. ¿Cuánto ganó el que más ganó?</p>`,
    resp:`x + x + ${d} = ${mil(2*x+d)} → 2x = ${mil(2*x)} → x = ${mil(x)}. El que más: ${mil(x)} + ${d} = <b>$${mil(x+d)}</b>.`}; }

/* Repaso de la lección 4: juntar términos */
function RJ(){ const x=ent(2,10), a=ent(1,5), b=ent(1,5), c=ent(1,20);
  return {tipo:"RJ", r:x, html:`<p class="cuenta">${a===1?"":a}x + ${b===1?"":b}x + ${c} = ${(a+b)*x+c}</p>`, pre:"x =", resp:`${a+b}x = ${(a+b)*x}; x = <b>${x}</b>.`}; }

/* Repaso del Nivel 3: regla de tres directa y porcentaje */
function RT(){ const u=ent(2,9)*5, n=ent(2,6); let m; do{ m=ent(2,9); }while(m===n);
  return {tipo:"RT", r:u*m, pre:"$", html:`<p class="preg">${n} kg cuestan <b>$${mil(u*n)}</b>. ¿Cuánto cuestan <b>${m} kg</b>?</p>`,
    resp:`Un kilo: ${mil(u*n)} ÷ ${n} = ${u}; × ${m} = <b>$${mil(u*m)}</b>.`}; }
function RP(){ const p=elige([10,20,25,50]), N=ent(2,40)*20, r=N*p/100;
  return cuenta("RP", `${p} % de ${mil(N)}`, r, `${p===50?"La mitad":p===25?"Un cuarto":p===10?"Mueve el punto":"10 % por 2"}: <b>${mil(r)}</b>.`); }


  const RECETA = [GA,GA,GB,GC,GD,GD,GE,GF,RJ,RP]
  return { TIPOS, RECETA, correcta: typeof correcta === 'function' ? correcta : null, fmt: typeof fmt === 'function' ? fmt : null }
}
