// GENERADO por scripts/importar-ejercicios.mjs desde
// cursos/matematicas-3-proporciones-y-graficas/lecciones/06-pastel-y-promedios/ejercicios/ejercicios.html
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
const TIPOS = {A:"Del porcentaje a la cantidad", B:"El pedazo que falta", C:"Promedio de 3", D:"Promedio de 4 o 5", E:"Compensa", F:"¿Cuánto necesitas?", RG:"Repaso: comparar barras (lección 5)", RP:"Repaso: porcentajes (Nivel 2)"};
function partes3(){ const a=ent(2,6)*10, b=ent(1,(100-a)/10-1)*10; return [a,b,100-a-b]; }
function GA(){ const p=partes3(), N=ent(2,12)*20, i=ent(0,2), et=["camión","a pie","bici"], r=N*p[i]/100;
  return {tipo:"A", ancho:true, r, html:`<p class="preg">En una encuesta a <b>${N}</b> personas: ${et.map((e,j)=>`${e} <b>${p[j]} %</b>`).join(", ")}. ¿Cuántas personas van <b>${et[i]==="camión"?"en camión":et[i]==="bici"?"en bici":"a pie"}</b>?</p>`,
    resp:`10 % de ${N} = ${N/10}; ${p[i]} % = ${N/10} × ${p[i]/10} = <b>${mil(r)}</b>.`}; }
function GB(){ const p=partes3(), q=[p[0], p[1]];
  return {tipo:"B", r:p[2], post:" %", html:`<p class="preg">Una gráfica de pastel tiene tres pedazos. Dos son de <b>${q[0]} %</b> y <b>${q[1]} %</b>. ¿Cuánto es el tercero?</p>`,
    resp:`Suman 100 %: 100 − ${q[0]} − ${q[1]} = <b>${p[2]}</b>.`}; }
function GC(){ const m=ent(4,20), d=[m-ent(1,3), m, 0]; d[2]=3*m-d[0]-d[1]; if(d[2]<=0) return GC(); d.sort(()=>rnd()-.5);
  return cuenta("C", `Promedio de ${d.join(", ")}`, m, `${d.join(" + ")} = ${3*m}; entre 3: <b>${m}</b>.`); }
function GD(){ const n=elige([4,5]), m=ent(5,20), d=[]; for(let i=0;i<n-1;i++) d.push(m+ent(-4,4)); d.push(n*m-d.reduce((s,x)=>s+x,0)); if(d[n-1]<=0) return GD();
  return cuenta("D", `Promedio de ${d.join(", ")}`, m, `Suma: ${n*m}; entre ${n}: <b>${m}</b>.`); }
function GE(){ const R=elige([20,30,40,50,60,70,80,90,100]), x=ent(1,4), d=[R-x, R+x, R]; d.sort(()=>rnd()-.5);
  return cuenta("E", `Promedio de ${d.join(", ")}`, R, `Alrededor de ${R}: ${d.map(v=>v-R>0?"+"+(v-R):String(v-R)).join(", ")}. Se compensan: <b>${R}</b>.`); }
function GF(){ const m=ent(7,9), n=4, dad=[ent(m-2,10), ent(m-2,10), ent(m-2,10)].map(v=>Math.min(v,10)), falta=n*m-dad.reduce((s,x)=>s+x,0);
  if (falta<0||falta>10) return GF();
  return {tipo:"F", ancho:true, r:falta, html:`<p class="preg">Llevas <b>${dad.join(", ")}</b> en tres exámenes. ¿Cuánto necesitas en el cuarto para tener <b>${m}</b> de promedio?</p>`,
    resp:`Para promedio ${m} en 4 exámenes necesitas ${n} × ${m} = ${n*m} puntos. Llevas ${dad.reduce((s,x)=>s+x,0)}. Te faltan <b>${falta}</b>.`}; }

/* Repaso de la lección 5: diferencia entre barras */
function RG(){ const a=ent(4,12)*5, b=ent(2,10)*5; if(a===b) return RG(); const d=[["A",Math.max(a,b)],["B",Math.min(a,b)]];
  return {tipo:"RG", ancho:true, r:Math.abs(a-b), html:`<p class="preg">¿Cuánto más es A que B?</p>${barrasSVG(d)}`, resp:`${Math.max(a,b)} − ${Math.min(a,b)} = <b>${Math.abs(a-b)}</b>.`}; }

/* Repaso del Nivel 2: porcentajes y fracción de una cantidad */
function RP(){ const p=elige([10,15,20,25,50]), N=ent(2,40)*20, r=N*p/100;
  return cuenta("RP", `${p} % de ${mil(N)}`, r, p===50?`La mitad: <b>${mil(r)}</b>.`:p===25?`Un cuarto: <b>${mil(r)}</b>.`:`10 % = ${mil(N/10)}; ${p===10?"listo":p===15?"más su mitad":"el doble"}: <b>${mil(r)}</b>.`); }
function RF(){ const n=elige([3,4,5]), k=ent(1,n-1), q=ent(2,12), T=n*q;
  return cuenta("RF", `${F(k,n)} de ${T}`, q*k, `${T} ÷ ${n} = ${q}; × ${k} = <b>${q*k}</b>.`); }


  const RECETA = [GA,GA,GB,GC,GC,GD,GE,GF,RG,RP]
  return { TIPOS, RECETA, correcta: typeof correcta === 'function' ? correcta : null, fmt: typeof fmt === 'function' ? fmt : null }
}
