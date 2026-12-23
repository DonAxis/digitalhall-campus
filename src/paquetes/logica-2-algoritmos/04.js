// GENERADO por scripts/importar-ejercicios.mjs desde
// cursos/logica-2-algoritmos/lecciones/04-buscar/ejercicios/ejercicios.html
// No editar a mano: corrige el prototipo y vuelve a importar.
/* eslint-disable */
import './estilos.css'
export const formato = 'logica'
export const APRUEBA = 9

export function crear() {

/* ========= Azar reproducible (misma semilla = mismos ejercicios) ========= */
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
let rnd = mulberry32(1);
const ent = (a,b) => a + Math.floor(rnd()*(b-a+1));
const elige = arr => arr[Math.floor(rnd()*arr.length)];
const revuelve = arr => { const a=[...arr]; for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };
const C = n => `<span class="caja">${n}</span>`;          // una caja con nombre
const N = n => `<span class="num">${n}</span>`;
const PARTE = n => `<span class="parte">${n}</span>`;      // una parte con nombre (lección 2)
const LISTA = (a, chica, ord) => `<span class="lista${chica ? " chica" : ""}">${a.map((x,i)=>`<span${ord && ord(i) ? ' class="ord"' : ""}>${x}</span>`).join("")}</span>`;
const PROC = (pasos, titulo) => `<div class="proceso">${titulo ? `<div class="titulo">${titulo}</div>` : ""}<ol>${pasos.map(p => typeof p === "string" ? `<li>${p}</li>` : `<li class="dentro">${p[0]}</li>`).join("")}</ol></div>`;
const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
// Tabla de borrador: columnas = cajas, filas = etiquetas. No se califica.
function borrador(cols, filas, titulo){
  const cab = `<tr><th>${titulo || ""}</th>${cols.map(c=>`<th>${c}</th>`).join("")}</tr>`;
  const cuerpo = filas.map(f => `<tr><td class="et">${f}</td>${cols.map(()=>`<td><input inputmode="numeric" aria-label="borrador"></td>`).join("")}</tr>`).join("");
  return `<details class="borr" open><summary>Tabla de seguimiento (borrador, no se califica)</summary><table>${cab}${cuerpo}</table></details>`;
}
// Opción múltiple: la correcta y los distractores (sin repetir); devuelve {ops, correcta}.
function opciones(correcta, distractores, max){
  const vistos = new Set([String(correcta)]), d = [];
  for (const x of distractores) { if (!vistos.has(String(x))) { vistos.add(String(x)); d.push(x); } }
  const ops = revuelve([correcta, ...d.slice(0, (max || 4) - 1)]);
  return { ops, correcta: ops.indexOf(correcta) };
}

/* ========= Generadores de la lección ========= */
// Lección 4 del Nivel 2: Buscar, uno por uno o a la mitad (banco.md). 10 por intento: 2 + 2 + 2 + 2 + 2.
const TITULO_LECCION = "Buscar: uno por uno o a la mitad";
const distintos = (n, a, b) => { const s = new Set(); while (s.size < n) s.add(ent(a, b)); return [...s]; };

/* ========= 1. Uno por uno ========= */
function tUnoPorUno(){
  const n = ent(8, 10), L = revuelve(distintos(n, 1, 60)), esta = rnd() < .7;
  let buscado, rev;
  if (esta) { const p = ent(2, n - 1); buscado = L[p]; rev = p + 1; }
  else { do { buscado = ent(1, 60); } while (L.includes(buscado)); rev = n; }
  return { tipo: "Uno por uno", preg: `La lista está desordenada. Buscas el <b>${buscado}</b> revisando uno por uno desde el principio. ¿Cuántos números revisas hasta saber ${esta ? "dónde está" : "si está o no"}?`,
    html: LISTA(L), num: rev,
    explica: esta ? `El ${buscado} está en el lugar ${rev}: revisas ${rev} números.` : `El ${buscado} no está, pero para saberlo tienes que revisar los ${n} números.` };
}

/* ========= 2. La siguiente pregunta (adivinar el número) ========= */
const REGLA = "Siempre se pregunta “¿es mayor que M?”, donde M es la mitad de lo que queda (si no es exacta, se redondea hacia abajo).";
function tSiguiente(){
  const hi0 = elige([100, 100, 50, 200, 64]), secreto = ent(1, hi0), k = ent(1, 3);
  let lo = 1, hi = hi0; const hechas = [];
  for (let i = 0; i < k; i++) {
    const M = Math.floor((lo + hi) / 2), si = secreto > M;
    hechas.push(`<li>¿Es mayor que ${M}? <b>${si ? "Sí" : "No"}</b>.</li>`);
    if (si) lo = M + 1; else hi = M;
  }
  if (hi - lo < 3) return null;
  const M = Math.floor((lo + hi) / 2);
  const o = opciones(M, [Math.floor(hi0 / 2), M + 1, M - 1, Math.floor((lo + hi0) / 2), hi - 1].filter(x => x >= lo && x <= hi && x !== M));
  if (o.ops.length < 4) return null;
  return { tipo: "La siguiente pregunta", preg: `Alguien pensó un número del 1 al ${hi0}. ${REGLA} ¿Cuál es el número M de la siguiente pregunta?`,
    html: `<div class="proceso"><div class="titulo">Preguntas que ya se hicieron</div><ol>${hechas.join("")}</ol></div>`, ...o,
    explica: `Con esas respuestas quedan los números del ${lo} al ${hi}. La mitad es (${lo} + ${hi}) ÷ 2 = ${(lo + hi) / 2}${(lo + hi) % 2 ? `, que se redondea a ${M}` : ""}. La siguiente pregunta es “¿es mayor que ${M}?”.` };
}

/* ========= 3. Máximo de preguntas ========= */
function tMaximo(){
  const n = elige([8, 10, 16, 20, 30, 32, 50, 64, 100, 128, 200, 500, 1000]);
  const sec = [n]; while (sec[sec.length - 1] > 1) sec.push(Math.ceil(sec[sec.length - 1] / 2));
  const q = sec.length - 1;
  return { tipo: "Máximo de preguntas", preg: `Alguien pensó un número del 1 al ${n}. Preguntas “¿es mayor que…?” partiendo siempre a la mitad. ¿Cuántas preguntas necesitas, <b>como máximo</b>, para estar seguro del número?`,
    num: q, explica: `En el peor caso, cada pregunta deja la mitad (o la mitad y uno, si no es exacta): ${sec.join(" → ")}. Son ${q} preguntas.` };
}

/* ========= 4. ¿Se puede partir a la mitad? ========= */
function tSePuede(){
  const n = ent(7, 9), L = distintos(n, 1, 80).sort((a, b) => a - b), ordenada = rnd() < .5;
  if (!ordenada) { const i = ent(1, n - 3); [L[i], L[i + 2]] = [L[i + 2], L[i]]; }
  const b = elige(L);
  return { tipo: "¿Se puede a la mitad?", preg: `Quieres buscar el ${b} en esta lista. ¿Puedes buscarlo partiendo a la mitad (mirar el de en medio y descartar una mitad)?`,
    html: LISTA(L), ops: ["Sí, se puede", "No, hay que ir uno por uno"], correcta: ordenada ? 0 : 1,
    explica: ordenada ? "Sí: la lista está ordenada de menor a mayor, así que el de en medio te dice de qué lado está el que buscas."
      : "No: la lista no está ordenada (fíjate bien, hay números fuera de lugar). El de en medio no te dice de qué lado está el que buscas: hay que revisar uno por uno, u ordenar primero." };
}

/* ========= 5. A la mitad: ¿cuántas revisiones? ========= */
function tMitadRev(){
  const n = ent(7, 15), L = distintos(n, 1, 90).sort((a, b) => a - b), b = elige(L);
  let lo = 0, hi = n - 1, c = 0; const tr = [];
  while (lo <= hi) {
    const m = Math.floor((lo + hi) / 2); c++;
    if (L[m] === b) { tr.push(`${L[m]}: ¡es!`); break; }
    if (b > L[m]) { tr.push(`${L[m]}: ${b} es mayor, me quedo con la derecha`); lo = m + 1; } else { tr.push(`${L[m]}: ${b} es menor, me quedo con la izquierda`); hi = m - 1; }
  }
  if (c < 2) return null;
  return { tipo: "Revisiones a la mitad", preg: `Buscas el <b>${b}</b> en esta lista ordenada partiendo a la mitad. Cada vez miras el de en medio de lo que queda (si hay dos en medio, el de la izquierda). ¿Cuántos números revisas?`,
    html: LISTA(L), num: c, explica: `Revisas: ${tr.join("; ")}. Son ${c} revisiones (uno por uno habrían sido ${L.indexOf(b) + 1}).` };
}

const RECETA = [tUnoPorUno, tUnoPorUno, tSiguiente, tSiguiente, tMaximo, tMaximo, tSePuede, tSePuede, tMitadRev, tMitadRev];
const EXAMEN = [tUnoPorUno, tSiguiente, tMaximo];


/* ========= Armar un intento ========= */
const APRUEBA = 9;   // regla de todos los cursos: 90 %
let actuales = [];
// Cada elemento de RECETA es una función o [función, argumento]. Un generador puede devolver null: se intenta otra vez.
function uno(r){
  for (let k = 0; k < 60; k++) { const e = Array.isArray(r) ? r[0](r[1]) : r(); if (e) return e; }
  throw new Error("Un generador falló 60 veces: " + (Array.isArray(r) ? r[0].name : r.name));
}
function intento(semilla){ rnd = mulberry32(semilla); return (typeof ARMAR === "function" ? ARMAR() : revuelve(RECETA)).map(uno); }

  return { intento, REPASO: typeof REPASO !== 'undefined' ? REPASO : null, INTRO: typeof INTRO !== 'undefined' ? INTRO : null, revisaCodigo: typeof revisaCodigo !== 'undefined' ? revisaCodigo : null, py: typeof py !== 'undefined' ? py : null, cargarPython: typeof cargarPython !== 'undefined' ? cargarPython : null, CODIGO: typeof CODIGO !== 'undefined' ? CODIGO : null, CAJA: typeof CAJA !== 'undefined' ? CAJA : null, errorEs: typeof errorEs !== 'undefined' ? errorEs : null }
}
