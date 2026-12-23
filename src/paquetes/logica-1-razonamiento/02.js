// GENERADO por scripts/importar-ejercicios.mjs desde
// cursos/logica-1-razonamiento/lecciones/02-patrones-y-secuencias/ejercicios/patrones.html
// No editar a mano: corrige el prototipo y vuelve a importar.
/* eslint-disable */
import './estilos.css'
export const formato = 'logica'
export const APRUEBA = 9

export function crear() {

/* ========= Azar reproducible (misma semilla = mismos ejercicios) ========= */
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
let rnd;
const ent = (a,b) => a + Math.floor(rnd()*(b-a+1));
const elige = arr => arr[Math.floor(rnd()*arr.length)];
const revuelve = arr => { const a=[...arr]; for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };

/* ========= Figuras ========= */
const COLORES = { azul:"#2563eb", naranja:"#ea580c", verde:"#16a34a", morado:"#9333ea" };
const NOMBRE_COLOR = Object.keys(COLORES);
const FORMAS = ["círculo","cuadrado","triángulo","flecha"];

// fig = {forma, color, giro (grados), puntos (0-6)}
function svgFigura(f){
  const c = COLORES[f.color]; let cuerpo = "";
  if (f.forma==="círculo")   cuerpo = `<circle cx="38" cy="38" r="22" fill="${c}"/>`;
  if (f.forma==="cuadrado")  cuerpo = `<rect x="17" y="17" width="42" height="42" rx="3" fill="${c}"/>`;
  if (f.forma==="triángulo") cuerpo = `<polygon points="38,13 63,60 13,60" fill="${c}"/>`;
  if (f.forma==="flecha")    cuerpo = `<polygon points="38,10 62,36 47,36 47,64 29,64 29,36 14,36" fill="${c}"/>`;
  let pts = "";
  const pos = [[22,68],[30,68],[38,68],[46,68],[54,68],[62,68]];
  for (let i=0;i<(f.puntos||0);i++){ const x = 38 + (i-(f.puntos-1)/2)*9; pts += `<circle cx="${x}" cy="70" r="3.2" fill="#13294b"/>`; }
  return `<svg width="76" height="76" viewBox="0 0 76 76"><g transform="rotate(${f.giro||0} 38 38)">${cuerpo}</g>${pts}</svg>`;
}
const carta = f => `<div class="carta">${svgFigura(f)}</div>`;
const igual = (a,b) => JSON.stringify(a)===JSON.stringify(b);

// Crea 3 distractores cambiando UN rasgo de la respuesta correcta
function distractores(ok, rasgos){
  const out = []; let intentos = 0;
  while (out.length<3 && intentos++<200){
    const d = {...ok}; const r = elige(rasgos);
    if (r==="giro")   d.giro = (ok.giro + elige([90,180,270]))%360;
    if (r==="color")  d.color = elige(NOMBRE_COLOR.filter(x=>x!==ok.color));
    if (r==="forma")  d.forma = elige(FORMAS.filter(x=>x!==ok.forma && x!=="flecha"));
    if (r==="puntos") d.puntos = Math.max(0, ok.puntos + elige([-2,-1,1,2]));
    if (!igual(d,ok) && !out.some(o=>igual(o,d))) out.push(d);
  }
  return out;
}
function opcionesFiguras(ok, rasgos){
  const ops = revuelve([ok, ...distractores(ok, rasgos)]);
  return { ops, correcta: ops.findIndex(o=>igual(o,ok)) };
}
const LETRAS = "ABCD";

/* ========= Tipos de ejercicio ========= */

// 1. ¿Qué figura sigue? (secuencia)
function tSecuencia(){
  const regla = elige(["giro","color","puntos","forma","color+puntos"]);
  const base = { forma: elige(["flecha","triángulo"]), color: elige(NOMBRE_COLOR), giro:0, puntos:0 };
  const n = 5; const seq = [];
  const ciclo = revuelve(NOMBRE_COLOR).slice(0, ent(2,3));
  const ciclof = revuelve(["círculo","cuadrado","triángulo"]);
  const paso = elige([90,90,180]); const k = ent(1,1);
  let explica = "";
  for (let i=0;i<n;i++){
    const f = {...base};
    if (regla==="giro"){ f.forma="flecha"; f.giro=(i*paso)%360; explica=`La flecha gira ${paso}° a la derecha en cada paso.`; }
    if (regla==="color"){ f.color=ciclo[i%ciclo.length]; explica=`Los colores se repiten en ciclo: ${ciclo.join(", ")}.`; }
    if (regla==="puntos"){ f.forma="cuadrado"; f.puntos=i+1; explica="Cada figura tiene un punto más que la anterior."; }
    if (regla==="forma"){ f.forma=ciclof[i%3]; explica=`Las formas se repiten: ${ciclof.join(", ")}.`; }
    if (regla==="color+puntos"){ f.forma="círculo"; f.color=ciclo[i%ciclo.length]; f.puntos=i+1; explica=`Los colores se repiten (${ciclo.join(", ")}) y cada vez hay un punto más.`; }
    seq.push(f);
  }
  const ok = seq.pop();
  const rasgos = {giro:["giro"], color:["color"], puntos:["puntos"], forma:["forma","color"], "color+puntos":["color","puntos"]}[regla];
  const {ops, correcta} = opcionesFiguras(ok, rasgos);
  return { tipo:"Secuencia de figuras", preg:"¿Qué figura sigue?",
    html: `<div class="fila">${seq.map(carta).join('<span class="flecha">→</span>')}<span class="flecha">→</span><div class="carta q">?</div></div>`,
    ops: ops.map(carta), correcta, explica };
}

// 2. Matriz 3×3: falta la última casilla
function tMatriz(){
  const formas = revuelve(["círculo","cuadrado","triángulo"]);
  const colores = revuelve(NOMBRE_COLOR).slice(0,3);
  const modo = elige(["filas-forma","filas-color"]);
  const celdas = [];
  for (let r=0;r<3;r++) for (let c=0;c<3;c++){
    celdas.push(modo==="filas-forma" ? {forma:formas[r], color:colores[c], giro:0, puntos:0}
                                     : {forma:formas[c], color:colores[r], giro:0, puntos:0});
  }
  const ok = celdas.pop();
  const {ops, correcta} = opcionesFiguras(ok, ["forma","color"]);
  const explica = modo==="filas-forma" ? "En cada fila se repite la forma y en cada columna se repite el color."
                                       : "En cada fila se repite el color y en cada columna se repite la forma.";
  return { tipo:"Matriz de figuras", preg:"¿Qué figura falta en la casilla vacía?",
    html: `<div class="matriz">${celdas.map(carta).join("")}<div class="carta q">?</div></div>`,
    ops: ops.map(carta), correcta, explica };
}

// 3. Cuadrícula de colores (tipo ARC): descubre la transformación
const PAL = ["#ffffff","#2563eb","#ea580c","#16a34a","#13294b"];
function malla(g){ const n=g[0].length; return `<div class="malla" style="grid-template-columns:repeat(${n},16px)">${g.flat().map(v=>`<div style="background:${PAL[v]}"></div>`).join("")}</div>`; }
const TRANSF = {
  "espejo izquierda-derecha": g => g.map(f=>[...f].reverse()),
  "espejo arriba-abajo":      g => [...g].reverse().map(f=>[...f]),
  "cambiar azul por naranja": g => g.map(f=>f.map(v=>v===1?2:v)),
  "girar 90° a la derecha":   g => g[0].map((_,c)=>g.map(f=>f[c]).reverse()),
  "rellenar lo blanco de verde": g => g.map(f=>f.map(v=>v===0?3:v)),
};
function mallaAzar(){ let g; do { g = Array.from({length:4},()=>Array.from({length:4},()=>rnd()<0.4?1:0)); } while (g.flat().filter(v=>v).length<4); return g; }
function tCuadricula(){
  const nombres = Object.keys(TRANSF);
  for (let intento=0; intento<50; intento++){
    const regla = elige(nombres);
    const ej1 = mallaAzar(), ej2 = mallaAzar(), prueba = mallaAzar();
    const otras = revuelve(nombres.filter(n=>n!==regla)).slice(0,3);
    const cand = [regla, ...otras].map(n=>({n, g:TRANSF[n](prueba)}));
    const unicas = new Set(cand.map(c=>JSON.stringify(c.g)));
    const J = JSON.stringify;
    if (unicas.size<4 || J(TRANSF[regla](ej1))===J(ej1) || J(TRANSF[regla](ej2))===J(ej2)) continue;
    // otra regla no debe explicar también los dos ejemplos
    if (nombres.some(n=>n!==regla && J(TRANSF[n](ej1))===J(TRANSF[regla](ej1)) && J(TRANSF[n](ej2))===J(TRANSF[regla](ej2)))) continue;
    const ops = revuelve(cand);
    return { tipo:"Cuadrícula de colores", preg:"Mira los ejemplos. ¿Cómo queda la última cuadrícula?",
      html: `<div class="fila">
        <div class="par">${malla(ej1)}<span class="flecha">→</span>${malla(TRANSF[regla](ej1))}</div>
        <div class="par">${malla(ej2)}<span class="flecha">→</span>${malla(TRANSF[regla](ej2))}</div>
        <div class="par">${malla(prueba)}<span class="flecha">→</span><div class="carta q">?</div></div></div>`,
      ops: ops.map(c=>malla(c.g)), correcta: ops.findIndex(c=>c.n===regla),
      explica: `La regla es: ${regla}.` };
  }
}

// 4. ¿Cuál no encaja?
function candidatosIntruso(figs){
  const set = new Set();
  for (const a of ["forma","color","puntos"]) for (let i=0;i<4;i++){
    const otros = figs.filter((_,j)=>j!==i).map(f=>f[a]);
    if (otros.every(v=>v===otros[0]) && figs[i][a]!==otros[0]) set.add(i);
  }
  return set;
}
function tIntruso(){ for(;;){ const e = tIntruso1(); if (e) return e; } }
function tIntruso1(){
  const rasgo = elige(["forma","color","puntos"]);
  const comun = { forma: elige(["círculo","cuadrado","triángulo"]), color: elige(NOMBRE_COLOR), puntos: ent(1,3) };
  const figs = [];
  for (let i=0;i<4;i++){
    const f = {forma:comun.forma, color:elige(NOMBRE_COLOR), giro:0, puntos:ent(0,4)};
    if (rasgo==="color"){ f.color=comun.color; f.forma=elige(["círculo","cuadrado","triángulo"]); }
    if (rasgo==="puntos"){ f.puntos=comun.puntos; f.forma=elige(["círculo","cuadrado","triángulo"]); }
    figs.push(f);
  }
  const intruso = {...figs[0]};
  if (rasgo==="forma")  intruso.forma = elige(["círculo","cuadrado","triángulo"].filter(x=>x!==comun.forma));
  if (rasgo==="color")  intruso.color = elige(NOMBRE_COLOR.filter(x=>x!==comun.color));
  if (rasgo==="puntos") intruso.puntos = elige([0,1,2,3,4].filter(x=>x!==comun.puntos));
  figs[3] = intruso;
  const cand = candidatosIntruso(figs);
  if (cand.size!==1 || !cand.has(3)) return null;
  if (new Set(figs.map(f=>JSON.stringify(f))).size < 4) return null;   // sin figuras repetidas (2026-12-20)
  const ops = revuelve(figs);
  const nombre = {forma:"la forma", color:"el color", puntos:"el número de puntos"}[rasgo];
  return { tipo:"Intruso", preg:"Tres figuras tienen algo en común. ¿Cuál no encaja?",
    html:"", ops: ops.map(carta), correcta: ops.indexOf(intruso),
    explica:`Las otras tres comparten ${nombre}.` };
}

// 5. Serie de números
function tSerie(){
  const tipo = elige(["suma","doble","alterna","cuadrados","fibo"]);
  let s=[], explica="";
  if (tipo==="suma"){ const a=ent(1,20), k=ent(2,9); for(let i=0;i<6;i++) s.push(a+i*k); explica=`Se suma ${k} cada vez.`; }
  if (tipo==="doble"){ const a=ent(1,5); for(let i=0;i<6;i++) s.push(a*2**i); explica="Cada número es el doble del anterior."; }
  if (tipo==="alterna"){ const a=ent(1,10), x=ent(2,5), y=ent(6,9); s=[a]; for(let i=1;i<6;i++) s.push(s[i-1]+(i%2?x:y)); explica=`Se suma ${x}, luego ${y}, y se repite.`; }
  if (tipo==="cuadrados"){ const a=ent(1,4); for(let i=0;i<6;i++) s.push((a+i)**2); explica="Son números multiplicados por sí mismos: 1×1, 2×2, 3×3…"; }
  if (tipo==="fibo"){ s=[ent(1,3), ent(2,5)]; for(let i=2;i<6;i++) s.push(s[i-1]+s[i-2]); explica="Cada número es la suma de los dos anteriores."; }
  const ok = s.pop();
  return { tipo:"Serie de números", preg:"¿Qué número sigue?",
    html:`<div class="serie">${s.join(", ")}, ?</div>`, ops:null, respuesta: ok, explica };
}

/* ========= Armar un intento de 10 ========= */
const RECETA = [tSecuencia,tSecuencia,tSecuencia,tMatriz,tMatriz,tCuadricula,tCuadricula,tIntruso,tIntruso,tSerie];
const APRUEBA = 9;   // regla de todos los cursos: 90 %
let actuales = [];

  function intento(semilla) {
    rnd = mulberry32(semilla)
      return revuelve(RECETA).map(t=>t())
  }
  return { intento }
}
