// GENERADO por scripts/importar-ejercicios.mjs desde
// cursos/matematicas-2-fracciones-decimales-porcentajes/lecciones/05-porcentajes-mentalmente/ejercicios/ejercicios.html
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
const TIPOS = {A:"50 % y 25 %", B:"El 10 %", C:"Arma el porcentaje", D:"El 1 %", E:"El 75 %", F:"¿Qué porcentaje es?", RX:"Repaso: decimales (lección 4)", RF:"Repaso: fracción de una cantidad (lección 1)"};
function GA(){ const p=elige([50,25]), N=ent(3,40)*4*(rnd()<.4?10:1), r=p===50?N/2:N/4;
  return cuenta("A", `${p} % de ${mil(N)}`, r, p===50?`El 50 % es la mitad: ${mil(N)} ÷ 2 = <b>${mil(r)}</b>.`:`El 25 % es un cuarto: ${mil(N)} ÷ 4 = <b>${mil(r)}</b>.`); }
function GB(){ const N=ent(12,990), r=redondo(N/10);
  return cuenta("B", `10 % de ${mil(N)}`, r, `El 10 % es dividir entre 10: mueve el punto un lugar a la izquierda: <b>${mil(r)}</b>.`); }
function GC(){ const p=elige([5,15,20,30]), N=ent(2,48)*20, d=N/10;
  const t={5:`10 % = ${mil(d)}; la mitad: <b>${mil(d/2)}</b>.`, 15:`10 % = ${mil(d)}; 5 % = ${mil(d/2)}; junta: <b>${mil(d*1.5)}</b>.`,
           20:`10 % = ${mil(d)}; el doble: <b>${mil(d*2)}</b>.`, 30:`10 % = ${mil(d)}; por 3: <b>${mil(d*3)}</b>.`}[p];
  return cuenta("C", `${p} % de ${mil(N)}`, redondo(N*p/100), t); }
function GD(){ const p=ent(1,3), N=ent(2,30)*100, u=N/100;
  return cuenta("D", `${p} % de ${mil(N)}`, u*p, p===1?`El 1 % es mover el punto dos lugares: <b>${mil(u)}</b>.`:`1 % = ${mil(u)}; por ${p}: <b>${mil(u*p)}</b>.`); }
function GE(){ const N=ent(3,50)*4, q=N/4;
  return cuenta("E", `75 % de ${N}`, q*3, `75 % son tres cuartos: ${N} ÷ 4 = ${q}; × 3 = <b>${q*3}</b>.`); }
function GF(){ const [a,b,p]=elige([[1,2,50],[1,4,25],[3,4,75],[1,5,20],[2,5,40],[3,5,60],[1,10,10],[3,10,30],[1,20,5]]), k=ent(2,12);
  return {tipo:"F", r:p, post:" %", html:`<p class="preg">De <b>${b*k}</b> personas, <b>${a*k}</b> dijeron que sí. ¿Qué porcentaje es?</p>`,
    resp:`Parte entre total: ${a*k}/${b*k} = ${a}/${b} = ${p}/100 = <b>${p} %</b>.`}; }

/* Repaso de la lección 4: de fracción a decimal y mover el punto */
function RX(){ const [a,b]=elige([[1,2],[1,4],[3,4],[1,5],[2,5],[1,10]]);
  return cuenta("RX", `${F(a,b)}`, redondo(a/b), `${a}/${b} en decimal: <b>${mil(a/b)}</b>.`, {pista:"en decimal"}); }

/* Repaso de la lección 1: fracción de una cantidad */
function RF(){ const n=elige([3,4,5,6,8]), k=ent(1,n-1), q=ent(2,12), N=n*q;
  return cuenta("RF", `${F(k,n)} de ${N}`, q*k, k===1?`${N} ÷ ${n} = <b>${q}</b>.`:`${N} ÷ ${n} = ${q}; × ${k} = <b>${q*k}</b>.`); }


  const RECETA = [GA,GB,GB,GC,GC,GD,GE,GF,RX,RF]
  return { TIPOS, RECETA, correcta: typeof correcta === 'function' ? correcta : null, fmt: typeof fmt === 'function' ? fmt : null }
}
