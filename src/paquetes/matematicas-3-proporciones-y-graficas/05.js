// GENERADO por scripts/importar-ejercicios.mjs desde
// cursos/matematicas-3-proporciones-y-graficas/lecciones/05-graficas-de-barras-y-lineas/ejercicios/ejercicios.html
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
const TIPOS = {A:"Lee la gráfica", B:"¿Cuánto más?", C:"El total", D:"¿Cuántas veces?", E:"La tendencia", F:"Problema de la vida real", RU:"Repaso: precio por unidad (lección 4)", RF:"Repaso: fracción de una cantidad (Nivel 2)"};
const MES=["ene","feb","mar","abr","may","jun"];
function datos(n,paso){ return MES.slice(0,n).map(m=>[m, ent(2,12)*paso]); }
function GA(){ const d=datos(5,5), i=ent(0,4);
  return {tipo:"A", ancho:true, r:d[i][1], html:`<p class="preg">Ventas de una cafetería (tazas por día, promedio de cada mes). ¿Cuántas en <b>${d[i][0]}</b>?</p>${barrasSVG(d)}`,
    resp:`Busca la barra de ${d[i][0]} y lee el número de arriba: <b>${d[i][1]}</b>.`}; }
function GB(){ const d=datos(4,5); let i=ent(0,3), j=(i+ent(1,3))%4; if(d[i][1]===d[j][1]) d[j][1]+=5; if(d[i][1]<d[j][1]) [i,j]=[j,i];
  return {tipo:"B", ancho:true, r:d[i][1]-d[j][1], html:`<p class="preg">¿Cuántas personas más hubo en <b>${d[i][0]}</b> que en <b>${d[j][0]}</b>?</p>${barrasSVG(d)}`,
    resp:`Resta: ${d[i][1]} − ${d[j][1]} = <b>${d[i][1]-d[j][1]}</b>.`}; }
function GC(){ const d=datos(4,5), t=d.reduce((s,x)=>s+x[1],0);
  return {tipo:"C", ancho:true, r:t, html:`<p class="preg">Kilos de basura reciclada por mes. ¿Cuántos kilos en total?</p>${barrasSVG(d," kg")}`,
    resp:`${d.map(x=>x[1]).join(" + ")} = <b>${t}</b>.`}; }
function GD(){ const b=ent(1,6)*10, k=ent(2,5), d=[["A",b],["B",b*k]]; if(rnd()<.5) d.reverse();
  return {tipo:"D", ancho:true, r:k, post:" veces", html:`<p class="preg">¿Cuántas veces es la barra más alta comparada con la más baja?</p>${barrasSVG(d)}`,
    resp:`Divide: ${b*k} ÷ ${b} = <b>${k}</b>.`}; }
function GE(){ const v=[ent(10,20)]; for(let i=1;i<6;i++) v.push(v[i-1]+ent(-3,6)); const s=v.slice(1).map((x,i)=>x-v[i]), m=Math.max(...s), i=s.indexOf(m);
  if (s.filter(x=>x===m).length>1) return GE();
  return {tipo:"E", ancho:true, r:m, html:`<p class="preg">Temperatura máxima promedio (°C) en una ciudad inventada. ¿Cuál fue la <b>mayor subida</b> de un mes al siguiente?</p><table class="t"><tr>${MES.map(x=>`<th>${x}</th>`).join("")}</tr><tr>${v.map(x=>`<td>${x}</td>`).join("")}</tr></table>`,
    resp:`Cambios: ${s.map(x=>(x>0?"+":"")+x).join(", ")}. La mayor subida es entre ${MES[i]} y ${MES[i+1]}: <b>${m}</b>.`}; }
function GF(){ const d=datos(5,10), vs=d.map(x=>x[1]), M=Math.max(...vs), m=Math.min(...vs); if(M===m) return GF();
  return {tipo:"F", ancho:true, r:M-m, pre:"$", post:" mil", html:`<p class="preg">Ganancias de un puesto (miles de pesos por mes). ¿Cuánto más se ganó en el mejor mes que en el peor?</p>${barrasSVG(d)}`,
    resp:`El mejor: ${M}; el peor: ${m}. ${M} − ${m} = <b>${M-m}</b>.`}; }

/* Repaso de la lección 4: precio por unidad */
function RU(){ const n=elige([2,3,4,6]), u=ent(3,30)*2;
  return {tipo:"RU", r:u, pre:"$", html:`<p class="preg">Un paquete de <b>${n}</b> piezas cuesta <b>$${u*n}</b>. ¿Cuánto sale cada una?</p>`,
    resp:`${u*n} ÷ ${n} = <b>$${u}</b>.`}; }

/* Repaso del Nivel 2: porcentajes y fracción de una cantidad */
function RP(){ const p=elige([10,15,20,25,50]), N=ent(2,40)*20, r=N*p/100;
  return cuenta("RP", `${p} % de ${mil(N)}`, r, p===50?`La mitad: <b>${mil(r)}</b>.`:p===25?`Un cuarto: <b>${mil(r)}</b>.`:`10 % = ${mil(N/10)}; ${p===10?"listo":p===15?"más su mitad":"el doble"}: <b>${mil(r)}</b>.`); }
function RF(){ const n=elige([3,4,5]), k=ent(1,n-1), q=ent(2,12), T=n*q;
  return cuenta("RF", `${F(k,n)} de ${T}`, q*k, `${T} ÷ ${n} = ${q}; × ${k} = <b>${q*k}</b>.`); }


  const RECETA = [GA,GB,GB,GC,GD,GE,GE,GF,RU,RF]
  return { TIPOS, RECETA, correcta: typeof correcta === 'function' ? correcta : null, fmt: typeof fmt === 'function' ? fmt : null }
}
