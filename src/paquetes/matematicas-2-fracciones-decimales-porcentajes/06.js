// GENERADO por scripts/importar-ejercicios.mjs desde
// cursos/matematicas-2-fracciones-decimales-porcentajes/lecciones/06-descuentos-propinas-e-iva/ejercicios/ejercicios.html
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
const TIPOS = {A:"Precio con descuento", B:"Paga lo que queda", C:"La propina", D:"El IVA", E:"Total con IVA", F:"Problema de la vida real", RP:"Repaso: porcentajes (lección 5)", RX:"Repaso: decimales (lección 4)"};
function GA(){ const p=elige([10,20,30,50]), N=ent(3,99)*10, d=N*p/100;
  return {tipo:"A", r:N-d, pre:"$", html:`<p class="preg">Una chamarra de <b>$${mil(N)}</b> tiene <b>${p} %</b> de descuento. ¿Cuánto pagas?</p>`,
    resp:`10 % = ${mil(N/10)}; ${p} % = ${mil(d)}. Pagas ${mil(N)} − ${mil(d)} = <b>$${mil(N-d)}</b>.`}; }
function GB(){ const p=elige([25,75]), N=ent(3,60)*20, q=N/4, r=p===25?q*3:q;
  return {tipo:"B", r, pre:"$", html:`<p class="preg">Algo de <b>$${mil(N)}</b> tiene <b>${p} %</b> de descuento. ¿Cuánto pagas?</p>`,
    resp:`Pagas el ${100-p} %: ${p===25?`tres cuartos: ${mil(N)} ÷ 4 = ${mil(q)}; × 3`:`un cuarto: ${mil(N)} ÷ 4`} = <b>$${mil(r)}</b>.`}; }
function GC(){ const p=elige([10,15,20]), N=ent(12,99)*20, d=N/10, r=redondo(N*p/100);
  return {tipo:"C", r, pre:"$", html:`<p class="preg">La cuenta es de <b>$${mil(N)}</b>. ¿Cuánto es una propina del <b>${p} %</b>?</p>`,
    resp:p===10?`El 10 %: mueve el punto: <b>$${mil(d)}</b>.`:p===15?`10 % = ${mil(d)}; más la mitad (${mil(d/2)}): <b>$${mil(r)}</b>.`:`10 % = ${mil(d)}; el doble: <b>$${mil(r)}</b>.`}; }
function GD(){ const N=ent(2,40)*100, u=N/100;
  return {tipo:"D", r:16*u, pre:"$", html:`<p class="preg">¿Cuánto es el IVA (16 %) de <b>$${mil(N)}</b>?</p>`,
    resp:`10 % = ${mil(10*u)}; 5 % = ${mil(5*u)}; 1 % = ${mil(u)}. Junta: <b>$${mil(16*u)}</b>.`}; }
function GE(){ const N=ent(2,30)*100, u=N/100;
  return {tipo:"E", r:N+16*u, pre:"$", html:`<p class="preg">Una cotización dice <b>$${mil(N)} más IVA</b>. ¿Cuánto pagas en total?</p>`,
    resp:`IVA: ${mil(10*u)} + ${mil(5*u)} + ${mil(u)} = ${mil(16*u)}. Total: ${mil(N)} + ${mil(16*u)} = <b>$${mil(N+16*u)}</b>.`}; }
function GF(){ const a=ent(3,40)*10, b=ent(3,40)*20, pa=elige([10,20,30]), pb=50, ra=a-a*pa/100, rb=b/2;
  return {tipo:"F", ancho:true, r:ra+rb, pre:"$", html:`<p class="preg">Una playera de <b>$${a}</b> tiene <b>${pa} %</b> de descuento y un pantalón de <b>$${b}</b> tiene <b>50 %</b>. ¿Cuánto pagas por los dos?</p>`,
    resp:`Playera: ${a} − ${mil(a*pa/100)} = ${mil(ra)}. Pantalón: la mitad de ${b} = ${rb}. Total: <b>$${mil(ra+rb)}</b>.`}; }

/* Repaso de la lección 5: porcentajes */
function RP(){ const p=elige([10,15,20,25]), N=ent(2,40)*20, r=N*p/100;
  return cuenta("RP", `${p} % de ${mil(N)}`, r, `10 % = ${mil(N/10)}; ${p===10?"listo":p===15?`más la mitad (${mil(N/20)})`:p===20?"el doble":"o un cuarto del total"}: <b>${mil(r)}</b>.`); }

/* Repaso de la lección 4: de fracción a decimal y mover el punto */
function RX(){ const [a,b]=elige([[1,2],[1,4],[3,4],[1,5],[2,5],[1,10]]);
  return cuenta("RX", `${F(a,b)}`, redondo(a/b), `${a}/${b} en decimal: <b>${mil(a/b)}</b>.`, {pista:"en decimal"}); }


  const RECETA = [GA,GA,GB,GC,GC,GD,GE,GF,RP,RX]
  return { TIPOS, RECETA, correcta: typeof correcta === 'function' ? correcta : null, fmt: typeof fmt === 'function' ? fmt : null }
}
