// GENERADO por scripts/importar-ejercicios.mjs desde
// cursos/matematicas-4-algebra-basica/lecciones/01-la-incognita-es-una-caja/ejercicios/ejercicios.html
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
const TIPOS = {A:"Caja con suma", B:"Caja con resta", C:"Caja con multiplicación", D:"Con x", E:"La caja primero", F:"Problema de la vida real", RT:"Repaso: regla de tres (Nivel 3)", RP:"Repaso: porcentajes (Nivel 2)"};
const caja='<span style="display:inline-block;width:1.1em;height:1.1em;border:3px solid #c9a227;border-radius:5px;vertical-align:-.15em"></span>';

function GA(){ const x=ent(3,40), a=ent(2,30);
  return {tipo:"A", r:x, html:`<p class="cuenta">${caja} + ${a} = ${x+a}</p>`, pre:`${caja} =`, resp:`Al revés: ${x+a} − ${a} = <b>${x}</b>.`}; }
function GB(){ const x=ent(10,60), a=ent(2,x-1);
  return {tipo:"B", r:x, html:`<p class="cuenta">${caja} − ${a} = ${x-a}</p>`, pre:`${caja} =`, resp:`Al revés: ${x-a} + ${a} = <b>${x}</b>.`}; }
function GC(){ const x=ent(2,12), a=ent(2,9), o=rnd()<.5;
  return {tipo:"C", r:x, html:`<p class="cuenta">${o?`${a} × ${caja}`:`${caja} × ${a}`} = ${a*x}</p>`, pre:`${caja} =`, resp:`Al revés: ${a*x} ÷ ${a} = <b>${x}</b>.`}; }
function GD(){ const t=ent(0,2), x=ent(2,30), a=ent(2,12);
  if (t===0) return {tipo:"D", r:x, html:`<p class="cuenta">x + ${a} = ${x+a}</p>`, pre:"x =", resp:`${x+a} − ${a} = <b>${x}</b>.`};
  if (t===1){ const y=a+ent(1,30); return {tipo:"D", r:y, html:`<p class="cuenta">x − ${a} = ${y-a}</p>`, pre:"x =", resp:`${y-a} + ${a} = <b>${y}</b>.`}; }
  const k=ent(2,9), y=ent(2,12); return {tipo:"D", r:y, html:`<p class="cuenta">${k}x = ${k*y}</p>`, pre:"x =", resp:`${k}x es ${k} por x: ${k*y} ÷ ${k} = <b>${y}</b>.`}; }
function GE(){ const b=ent(20,99), x=ent(3,b-5);
  return {tipo:"E", r:x, html:`<p class="cuenta">${b} − ${caja} = ${b-x}</p>`, pre:`${caja} =`, resp:`¿Cuánto le quitas a ${b} para que quede ${b-x}? ${b} − ${b-x} = <b>${x}</b>.`}; }
function GF(){ const meta=ent(5,30)*50, ten=ent(1,meta/50-1)*50-ent(0,4)*5;
  return {tipo:"F", ancho:true, r:meta-ten, pre:"$", html:`<p class="preg">Quieres juntar <b>$${mil(meta)}</b> y llevas <b>$${mil(ten)}</b>. ¿Cuánto te falta? (Escríbelo como ${caja} + ${mil(ten)} = ${mil(meta)}.)</p>`,
    resp:`${caja} + ${mil(ten)} = ${mil(meta)} → ${mil(meta)} − ${mil(ten)} = <b>$${mil(meta-ten)}</b>.`}; }

/* Repaso del Nivel 3: regla de tres directa y porcentaje */
function RT(){ const u=ent(2,9)*5, n=ent(2,6); let m; do{ m=ent(2,9); }while(m===n);
  return {tipo:"RT", r:u*m, pre:"$", html:`<p class="preg">${n} kg cuestan <b>$${mil(u*n)}</b>. ¿Cuánto cuestan <b>${m} kg</b>?</p>`,
    resp:`Un kilo: ${mil(u*n)} ÷ ${n} = ${u}; × ${m} = <b>$${mil(u*m)}</b>.`}; }
function RP(){ const p=elige([10,20,25,50]), N=ent(2,40)*20, r=N*p/100;
  return cuenta("RP", `${p} % de ${mil(N)}`, r, `${p===50?"La mitad":p===25?"Un cuarto":p===10?"Mueve el punto":"10 % por 2"}: <b>${mil(r)}</b>.`); }


  const RECETA = [GA,GA,GB,GB,GC,GC,GD,GE,GF,RT]
  return { TIPOS, RECETA, correcta: typeof correcta === 'function' ? correcta : null, fmt: typeof fmt === 'function' ? fmt : null }
}
