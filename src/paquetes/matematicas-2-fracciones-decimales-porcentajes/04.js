// GENERADO por scripts/importar-ejercicios.mjs desde
// cursos/matematicas-2-fracciones-decimales-porcentajes/lecciones/04-decimales-el-punto/ejercicios/ejercicios.html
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
const TIPOS = {A:"De fracción a decimal", B:"Suma de dinero", C:"El cambio", D:"Por 10 y por 100", E:"Entre 10 y entre 100", F:"¿Cuál es más grande?", RA:"Repaso: sumar fracciones (lección 3)", RF:"Repaso: fracción de una cantidad (lección 1)"};
function GA(){ const [a,b]=elige([[1,2],[1,4],[3,4],[1,5],[2,5],[3,5],[4,5],[1,10],[3,10],[7,10],[1,20],[1,100]]);
  return cuenta("A", `${F(a,b)}`, redondo(a/b), `${a}/${b} = ${a*(100/b)}/100 = <b>${mil(a/b)}</b>.`, {pista:"en decimal"}); }
const cent=()=>elige([0,.25,.5,.75,.1,.9,.2,.3,.4,.6]);
function GB(){ const a=ent(3,60)+cent(), b=ent(2,40)+cent(), pa=Math.floor(a), pb=Math.floor(b), ca=Math.round((a-pa)*100), cb=Math.round((b-pb)*100);
  return {tipo:"B", r:redondo(a+b), pre:"$", html:`<p class="cuenta">${pesos(a)} + ${pesos(b)} =</p>`,
    resp:`Pesos: ${pa} + ${pb} = ${pa+pb}. Centavos: ${ca} + ${cb} = ${ca+cb}${ca+cb>=100?` (un peso con ${ca+cb-100})`:""}. Total: <b>${pesos(a+b)}</b>.`}; }
function GC(){ const bill=elige([50,100,200,500]), p=ent(Math.floor(bill*.2), bill-2)+elige([.5,.25,.75,.9,.1]);
  const sube=Math.ceil(p), r=redondo(bill-p);
  return {tipo:"C", r, pre:"$", html:`<p class="preg">Algo cuesta <b>${pesos(p)}</b> y pagas con un billete de <b>$${bill}</b>. ¿Cuánto te dan de cambio?</p>`,
    resp:`Cuenta hacia arriba: de ${pesos(p)} a $${sube} son ${pesos(sube-p)}; de $${sube} a $${bill} son $${bill-sube}. Total: <b>${pesos(r)}</b>.`}; }
function GD(){ const x=redondo(ent(1,99)/elige([10,100])), k=elige([10,100]), r=redondo(x*k);
  return cuenta("D", `${mil(x)} × ${k}`, r, `Por ${k}, el punto se mueve ${k===10?"un lugar":"dos lugares"} a la derecha: <b>${mil(r)}</b>.`); }
function GE(){ const x=elige([ent(1,99), ent(1,999)/10]), k=elige([10,100]), r=redondo(x/k);
  return cuenta("E", `${mil(x)} ÷ ${k}`, r, `Entre ${k}, el punto se mueve ${k===10?"un lugar":"dos lugares"} a la izquierda: <b>${mil(r)}</b>.`); }
function GF(){ const a=ent(1,9)/10, b=redondo(a+elige([-1,1])*ent(1,9)/100), x=redondo(a), y=b;
  if (y<=0||y>=1||x===y) return GF();
  const may=Math.max(x,y), dos=v=>v.toFixed(2);
  return {tipo:"F", r:may, html:`<p class="preg">¿Cuál es más grande: <b>${mil(x)}</b> o <b>${mil(y)}</b>?</p>`, pista:"escribe el número",
    resp:`Completa con ceros: ${dos(x)} y ${dos(y)}. Gana <b>${mil(may)}</b>.`}; }

/* Repaso de la lección 3: sumar fracciones */
function RA(){ const [b,m]=elige([[2,4],[2,6],[3,6],[2,8],[4,8]]), k=m/b, a=ent(1,b-1), c=ent(1,m-1), x=a*k;
  return cuenta("RA", `${F(a,b)} + ${F(c,m)}`, fr(x+c,m), `${a}/${b} = ${x}/${m}; ${x}/${m} + ${c}/${m} = <b>${fr(x+c,m)}</b>.`); }

/* Repaso de la lección 1: fracción de una cantidad */
function RF(){ const n=elige([3,4,5,6,8]), k=ent(1,n-1), q=ent(2,12), N=n*q;
  return cuenta("RF", `${F(k,n)} de ${N}`, q*k, k===1?`${N} ÷ ${n} = <b>${q}</b>.`:`${N} ÷ ${n} = ${q}; × ${k} = <b>${q*k}</b>.`); }


  const RECETA = [GA,GA,GB,GB,GC,GD,GE,GF,RA,RF]
  return { TIPOS, RECETA, correcta: typeof correcta === 'function' ? correcta : null, fmt: typeof fmt === 'function' ? fmt : null }
}
