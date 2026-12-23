// GENERADO por scripts/importar-ejercicios.mjs desde
// cursos/matematicas-3-proporciones-y-graficas/lecciones/03-regla-de-tres-inversa/ejercicios/ejercicios.html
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
const TIPOS = {A:"Trabajadores y días", B:"Velocidad y tiempo", C:"Repartir entre más", D:"Llaves y tanque", E:"La comida alcanza", F:"Problema de la vida real", RD3:"Repaso: regla de tres directa (lección 2)", RF:"Repaso: fracción de una cantidad (Nivel 2)"};
/* Elige dos divisores distintos de un total */
function dosDiv(T){ const ds=[]; for(let d=2; d<=Math.min(12,T/2); d++) if(T%d===0) ds.push(d); const a=elige(ds); let b; do{ b=elige(ds); }while(b===a); return [a,b]; }
function GA(){ const T=elige([12,18,20,24,30,36,40,48,60]), [a,b]=dosDiv(T);
  return {tipo:"A", r:T/b, post:" días", html:`<p class="preg"><b>${a}</b> personas tardan <b>${T/a} días</b> en un trabajo. ¿Cuántos días tardan <b>${b}</b> personas al mismo ritmo?</p>`,
    resp:`Total: ${a} × ${T/a} = ${T} días de trabajo. Entre ${b}: <b>${T/b}</b>.`}; }
function GB(){ const D=elige([120,180,240,300,360,480,600]), vs=[30,40,50,60,80,90,100,120].filter(v=>D%v===0); const v1=elige(vs); let v2; do{ v2=elige(vs); }while(v2===v1);
  return {tipo:"B", r:D/v2, post:" h", html:`<p class="preg">A <b>${v1} km/h</b> tardas <b>${D/v1} horas</b>. ¿Cuántas horas tardas a <b>${v2} km/h</b>?</p>`,
    resp:`Distancia: ${v1} × ${D/v1} = ${D} km. A ${v2}: ${D} ÷ ${v2} = <b>${D/v2}</b>.`}; }
function GC(){ const T=elige([600,900,1200,1800,2400,3600]), [a,b]=dosDiv(T);
  return {tipo:"C", r:T/b, pre:"$", html:`<p class="preg">Un premio se reparte entre <b>${a}</b> personas y a cada una le tocan <b>$${mil(T/a)}</b>. Si fueran <b>${b}</b> personas, ¿cuánto le tocaría a cada una?</p>`,
    resp:`Premio: ${a} × ${mil(T/a)} = ${mil(T)}. Entre ${b}: <b>$${mil(T/b)}</b>.`}; }
function GD(){ const T=elige([12,24,36,48,60]), [a,b]=dosDiv(T);
  return {tipo:"D", r:T/b, post:" h", html:`<p class="preg">Con <b>${a}</b> llaves iguales un tanque se llena en <b>${T/a} horas</b>. ¿En cuántas horas se llena con <b>${b}</b> llaves?</p>`,
    resp:`Total: ${a} × ${T/a} = ${T} horas-llave. Entre ${b}: <b>${T/b}</b>.`}; }
function GE(){ const T=elige([24,30,36,40,48,60,72]), [a,b]=dosDiv(T);
  return {tipo:"E", r:T/b, post:" días", html:`<p class="preg">La comida de un campamento alcanza para <b>${a}</b> personas durante <b>${T/a} días</b>. ¿Para cuántos días alcanza si son <b>${b}</b> personas?</p>`,
    resp:`Total: ${a} × ${T/a} = ${T} raciones. Entre ${b}: <b>${T/b}</b>.`}; }
function GF(){ if (rnd()<.5){ const u=ent(2,9)*10, n=ent(2,5), m=ent(2,9);
    return {tipo:"F", ancho:true, r:u*m, pre:"$", html:`<p class="preg">${n} cuadernos cuestan <b>$${u*n}</b>. ¿Cuánto cuestan <b>${m}</b>? (Primero decide: ¿directa o inversa?)</p>`,
      resp:`Más cuadernos, más dinero: directa. Uno: ${u*n} ÷ ${n} = ${u}; × ${m} = <b>$${mil(u*m)}</b>.`}; }
  const T=elige([24,36,48,60]), [a,b]=dosDiv(T);
  return {tipo:"F", ancho:true, r:T/b, post:" horas", html:`<p class="preg"><b>${a}</b> máquinas iguales terminan un pedido en <b>${T/a} horas</b>. ¿Cuánto tardan <b>${b}</b> máquinas? (Primero decide: ¿directa o inversa?)</p>`,
    resp:`Más máquinas, menos tiempo: inversa. Total: ${a} × ${T/a} = ${T}; entre ${b}: <b>${T/b}</b>.`}; }

/* Repaso de la lección 2: regla de tres directa */
function RD3(){ const u=ent(2,9)*5, n=ent(2,6); let m; do{ m=ent(2,9); }while(m===n);
  return {tipo:"RD3", r:u*m, pre:"$", html:`<p class="preg">${n} kg cuestan <b>$${mil(u*n)}</b>. ¿Cuánto cuestan <b>${m} kg</b>?</p>`,
    resp:`Un kilo: ${mil(u*n)} ÷ ${n} = ${u}; × ${m} = <b>$${mil(u*m)}</b>.`}; }

/* Repaso del Nivel 2: porcentajes y fracción de una cantidad */
function RP(){ const p=elige([10,15,20,25,50]), N=ent(2,40)*20, r=N*p/100;
  return cuenta("RP", `${p} % de ${mil(N)}`, r, p===50?`La mitad: <b>${mil(r)}</b>.`:p===25?`Un cuarto: <b>${mil(r)}</b>.`:`10 % = ${mil(N/10)}; ${p===10?"listo":p===15?"más su mitad":"el doble"}: <b>${mil(r)}</b>.`); }
function RF(){ const n=elige([3,4,5]), k=ent(1,n-1), q=ent(2,12), T=n*q;
  return cuenta("RF", `${F(k,n)} de ${T}`, q*k, `${T} ÷ ${n} = ${q}; × ${k} = <b>${q*k}</b>.`); }


  const RECETA = [GA,GA,GB,GB,GC,GD,GE,GF,RD3,RF]
  return { TIPOS, RECETA, correcta: typeof correcta === 'function' ? correcta : null, fmt: typeof fmt === 'function' ? fmt : null }
}
