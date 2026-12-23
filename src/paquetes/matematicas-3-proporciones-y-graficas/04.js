// GENERADO por scripts/importar-ejercicios.mjs desde
// cursos/matematicas-3-proporciones-y-graficas/lecciones/04-precio-por-unidad-y-tipo-de-cambio/ejercicios/ejercicios.html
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
const TIPOS = {A:"Precio por unidad", B:"¿Cuál conviene?", C:"Rendimiento", D:"De dólares a pesos", E:"De pesos a dólares", F:"Problema de la vida real", RI:"Repaso: regla de tres inversa (lección 3)", RP:"Repaso: porcentajes (Nivel 2)"};
function GA(){ const n=elige([2,3,4,6,12]), u=ent(3,30)*(n===12?1:2), cosa=elige(["litros de agua","piezas de pan","latas de atún"]);
  return {tipo:"A", r:u, pre:"$", html:`<p class="preg">Un paquete de <b>${n}</b> ${cosa} cuesta <b>$${u*n}</b>. ¿Cuánto sale cada uno?</p>`,
    resp:`Precio entre cantidad: ${u*n} ÷ ${n} = <b>$${u}</b>.`}; }
function GB(){ const k1=ent(6,12)*10, k2=k1+elige([-1,1])*ent(1,3)*10, g1=elige([250,500]), g2=elige([500,750,1000].filter(g=>g!==g1));
  const p1=k1*g1/1000, p2=k2*g2/1000, gana=Math.min(k1,k2);
  if (!Number.isInteger(p1)||!Number.isInteger(p2)||k1===k2) return GB();
  const t=g=>g===1000?"1 kg":g+" g", lleva=g=>g===250?"× 4":g===500?"× 2":g===750?"÷ 3 × 4":"listo";
  return {tipo:"B", r:gana, pre:"$", post:" el kilo", html:`<p class="preg">Queso: <b>${t(g1)} a $${p1}</b> o <b>${t(g2)} a $${p2}</b>. ¿Cuánto cuesta el kilo en el que conviene?</p>`,
    resp:`Lleva las dos a un kilo: ${t(g1)} ${lleva(g1)} → $${k1}; ${t(g2)} ${lleva(g2)} → $${k2}. Conviene el de <b>$${gana}</b>.`}; }
function GC(){ const k=ent(8,16), L=ent(2,6)*10;
  return {tipo:"C", r:k, post:" km/L", html:`<p class="preg">Un coche recorrió <b>${k*L} km</b> con <b>${L} litros</b>. ¿Cuántos km hace por litro?</p>`,
    resp:`Kilómetros entre litros: ${k*L} ÷ ${L} = <b>${k}</b>.`}; }
function GD(){ const tc=elige([17,18,19,20]), d=elige([5,10,15,20,25,30,40,50,100]);
  return {tipo:"D", r:tc*d, pre:"$", html:`<p class="preg">Supongamos que un dólar cuesta <b>$${tc}</b>. ¿Cuántos pesos son <b>${d} dólares</b>?</p>`,
    resp:`Multiplica: ${d} × ${tc}${d>10&&d%10?` = ${d-d%10} × ${tc} + ${d%10} × ${tc}`:""} = <b>$${mil(tc*d)}</b>.`}; }
function GE(){ const tc=elige([18,20,25]), d=ent(2,30)*(tc===25?2:5);
  return {tipo:"E", r:d, post:" dólares", html:`<p class="preg">Supongamos que un dólar cuesta <b>$${tc}</b>. ¿Cuántos dólares son <b>$${mil(tc*d)}</b>?</p>`,
    resp:`Divide: ${mil(tc*d)} ÷ ${tc} = <b>${d}</b>.`}; }
function GF(){ const ps=[ent(4,12)*2, ent(4,12)*2, ent(4,12)*2]; if (new Set(ps).size<3) return GF();
  const gs=[200,500,1000], pr=ps.map((p,i)=>p*gs[i]/100), m=Math.min(...ps);
  return {tipo:"F", ancho:true, r:m, pre:"$", post:" por 100 g", html:`<p class="preg">Café: <b>200 g a $${pr[0]}</b>, <b>500 g a $${pr[1]}</b> o <b>1 kg a $${pr[2]}</b>. ¿Cuánto cuestan 100 g en el más barato?</p>`,
    resp:`Por 100 g: ${pr[0]} ÷ 2 = ${ps[0]}; ${pr[1]} ÷ 5 = ${ps[1]}; ${pr[2]} ÷ 10 = ${ps[2]}. El más barato: <b>$${m}</b>.`}; }

/* Repaso de la lección 3: regla de tres inversa */
function RI(){ const T=elige([12,24,36,48]), ds=[2,3,4,6].filter(d=>T%d===0), a=elige(ds); let b; do{ b=elige(ds); }while(b===a);
  return {tipo:"RI", r:T/b, post:" días", html:`<p class="preg"><b>${a}</b> personas tardan <b>${T/a} días</b>. ¿Cuánto tardan <b>${b}</b>?</p>`,
    resp:`Total: ${a} × ${T/a} = ${T}; entre ${b}: <b>${T/b}</b>.`}; }

/* Repaso del Nivel 2: porcentajes y fracción de una cantidad */
function RP(){ const p=elige([10,15,20,25,50]), N=ent(2,40)*20, r=N*p/100;
  return cuenta("RP", `${p} % de ${mil(N)}`, r, p===50?`La mitad: <b>${mil(r)}</b>.`:p===25?`Un cuarto: <b>${mil(r)}</b>.`:`10 % = ${mil(N/10)}; ${p===10?"listo":p===15?"más su mitad":"el doble"}: <b>${mil(r)}</b>.`); }
function RF(){ const n=elige([3,4,5]), k=ent(1,n-1), q=ent(2,12), T=n*q;
  return cuenta("RF", `${F(k,n)} de ${T}`, q*k, `${T} ÷ ${n} = ${q}; × ${k} = <b>${q*k}</b>.`); }


  const RECETA = [GA,GB,GB,GC,GC,GD,GE,GF,RI,RP]
  return { TIPOS, RECETA, correcta: typeof correcta === 'function' ? correcta : null, fmt: typeof fmt === 'function' ? fmt : null }
}
