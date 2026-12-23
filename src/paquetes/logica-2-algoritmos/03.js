// GENERADO por scripts/importar-ejercicios.mjs desde
// cursos/logica-2-algoritmos/lecciones/03-recorrer-una-lista/ejercicios/ejercicios.html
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
// Lección 3 del Nivel 2: Recorrer una lista (banco.md). 10 por intento: 4 + 2 + 2 + 2.
const TITULO_LECCION = "Recorrer una lista";

const lista = (n, a, b) => Array.from({ length: n }, () => ent(a, b));
const fmt = x => (x < 0 ? "−" + (-x) : String(x));
const LISTAS = {   // contexto: [qué son, mínimo, máximo]
  cal: ["calificaciones", 5, 10], precios: ["precios en pesos", 5, 90], pasos: ["miles de pasos caminados por día", 1, 15],
};
function recorrido(tarea, L, k){
  if (tarea === "mayor") { let m = L[0], c = 0; for (const x of L.slice(1)) if (x > m) { m = x; c++; } return { fin: m, cambios: c }; }
  if (tarea === "menor") { let m = L[0], c = 0; for (const x of L.slice(1)) if (x < m) { m = x; c++; } return { fin: m, cambios: c }; }
  if (tarea === "total") return { fin: L.reduce((a, b) => a + b, 0) };
  if (tarea === "cuenta") return { fin: L.filter(x => x >= k).length };
  if (tarea === "promedio") return { fin: L.reduce((a, b) => a + b, 0) / L.length };
}
function pasosDe(tarea, k){
  if (tarea === "mayor") return [`Guarda el primer número en ${C("mayor")}.`, `Para cada número que sigue: si es mayor que ${C("mayor")}, guárdalo en ${C("mayor")}.`];
  if (tarea === "menor") return [`Guarda el primer número en ${C("menor")}.`, `Para cada número que sigue: si es menor que ${C("menor")}, guárdalo en ${C("menor")}.`];
  if (tarea === "total") return [`Guarda ${N(0)} en ${C("total")}.`, `Para cada número de la lista: súmalo a ${C("total")}.`];
  if (tarea === "cuenta") return [`Guarda ${N(0)} en ${C("cuenta")}.`, `Para cada número de la lista: si es mayor o igual que ${N(k)}, suma 1 a ${C("cuenta")}.`];
  return [`Guarda ${N(0)} en ${C("total")}.`, `Para cada número de la lista: súmalo a ${C("total")}.`, `Divide ${C("total")} entre cuántos números son y guárdalo en ${C("promedio")}.`];
}

/* ========= 1. ¿Cuánto vale al final? ========= */
function tFinal(tarea){
  if (tarea === "?") tarea = rnd() < .5 ? "cuenta" : "promedio";
  const ctx = elige(Object.values(LISTAS)), L = lista(ent(5, 7), ctx[1], ctx[2]), k = ent(ctx[1] + 1, ctx[2] - 1);
  const r = recorrido(tarea, L, k), caja = tarea === "promedio" ? "promedio" : tarea;
  if (!Number.isInteger(r.fin)) return null;
  if (tarea === "cuenta" && (r.fin === 0 || r.fin === L.length)) return null;
  let expl;
  if (tarea === "mayor" || tarea === "menor") {
    let m = L[0]; const tr = [String(m)];
    for (const x of L.slice(1)) if (tarea === "mayor" ? x > m : x < m) { m = x; tr.push(String(m)); }
    expl = `${C(caja)} empieza con ${L[0]} y solo cambia cuando llega uno ${tarea === "mayor" ? "más grande" : "más chico"}: ${tr.join(" → ")}. Al final vale ${r.fin}.`;
  } else if (tarea === "total") {
    let t = 0; const tr = L.map(x => (t += x));
    expl = `${C("total")} va así: ${tr.join(" → ")}. Al final vale ${r.fin}.`;
  } else if (tarea === "cuenta") {
    expl = `Los que son ${k} o más: ${L.filter(x => x >= k).join(", ")}. Son ${r.fin}.`;
  } else {
    const t = L.reduce((a, b) => a + b, 0);
    expl = `El total es ${L.join(" + ")} = ${t}. Son ${L.length} números: ${t} ÷ ${L.length} = ${r.fin}.`;
  }
  return { tipo: "¿Cuánto vale al final?", preg: `Lista de ${ctx[0]}: ${LISTAS_HTML(L)} Sigue el proceso. ¿Cuánto vale ${C(caja)} al final?`,
    html: PROC(pasosDe(tarea, k)), num: r.fin, explica: expl };
}
const LISTAS_HTML = L => `<br>${LISTA(L.map(fmt))}<br>`;

/* ========= 2. ¿Con qué valor empieza? ========= */
function tInicial(){
  const tarea = elige(["mayor", "menor", "total", "cuenta"]);
  let L, ctx, correcta, malas, porque;
  const primero = "El primer número de la lista";
  if (tarea === "mayor") {
    ctx = "temperaturas de 6 mañanas de invierno, en °C"; L = lista(6, -15, -1); correcta = primero; malas = ["0", "1", "10"];
    porque = `Todas las temperaturas son negativas: si ${C("mayor")} empezara en 0 (o en 1 o en 10), ninguna le ganaría y el resultado sería falso. Empezar con el primer número funciona con cualquier lista.`;
  } else if (tarea === "menor") {
    ctx = "precios en pesos"; L = lista(6, 12, 90); correcta = primero; malas = ["0", "1", "−10"];
    porque = `Ningún precio es menor que 0, 1 o −10: si ${C("menor")} empezara ahí, nunca cambiaría y el resultado sería falso. Empezar con el primer número funciona con cualquier lista.`;
  } else if (tarea === "total") {
    ctx = "precios en pesos"; L = lista(5, 10, 60); correcta = "0"; malas = [primero, "1", "100"];
    porque = `El proceso suma todos los números, incluido el primero. Si ${C("total")} no empezara en 0, el resultado tendría algo de más (con el primer número, lo contaría dos veces).`;
  } else {
    ctx = "calificaciones"; L = lista(6, 5, 10); correcta = "0"; malas = ["1", primero, "La cantidad de números"];
    porque = `Antes de revisar la lista no has contado ninguno: ${C("cuenta")} empieza en 0 y sube de 1 en 1.`;
  }
  const pasos = pasosDe(tarea, 8).slice(1).map(p => p.replace("que sigue", "de la lista"));
  return { tipo: "Valor inicial", preg: `Lista de ${ctx}: ${LISTAS_HTML(L)} Este proceso usa la caja ${C(tarea)}. ¿Con qué valor debe empezar para que el resultado sea correcto?`,
    html: PROC([`Guarda <b>?</b> en ${C(tarea)}.`, ...pasos]), ...opciones(correcta, malas), explica: porque };
}

/* ========= 3. ¿Cuántas veces cambia? ========= */
function tCambios(){
  const tarea = rnd() < .6 ? "mayor" : "menor", ctx = elige([LISTAS.cal, LISTAS.precios, LISTAS.pasos]);
  const L = lista(ent(6, 8), ctx[1], ctx[2]), r = recorrido(tarea, L);
  if (r.cambios < 1) return null;
  let m = L[0]; const tr = [String(m)];
  for (const x of L.slice(1)) if (tarea === "mayor" ? x > m : x < m) { m = x; tr.push(String(m)); }
  return { tipo: "¿Cuántas veces cambia?", preg: `Lista de ${ctx[0]}: ${LISTAS_HTML(L)} Después de guardar el primer número, ¿cuántas veces cambia la caja ${C(tarea)}?`,
    html: PROC(pasosDe(tarea)), num: r.cambios,
    explica: `${C(tarea)} vale ${tr.join(" → ")}: cambia ${plural(r.cambios, "vez", "veces")}. Con un número igual no cambia, porque no es ${tarea === "mayor" ? "mayor" : "menor"}.` };
}

/* ========= 4. Encuentra el error ========= */
function tError(){
  const tipo = elige(["menorCond", "totalInicio", "totalGuarda", "promDivide"]);
  let L, pasos, obj, debia, dio, k, porque;
  if (tipo === "menorCond") {
    L = lista(6, 12, 90); obj = "encontrar el precio <b>más bajo</b>";
    pasos = [`Guarda el primer número en ${C("menor")}.`, `Para cada número que sigue: si es <b>mayor</b> que ${C("menor")}, guárdalo en ${C("menor")}.`, `Al final, ${C("menor")} tiene el resultado.`];
    debia = Math.min(...L); dio = Math.max(...L); k = 1; porque = "la condición está al revés: debía decir “si es menor que menor”";
  } else if (tipo === "totalInicio") {
    L = lista(5, 10, 60); obj = "sumar todos los precios";
    pasos = [`Guarda el primer número en ${C("total")}.`, `Para cada número de la lista: súmalo a ${C("total")}.`, `Al final, ${C("total")} tiene el resultado.`];
    debia = L.reduce((a, b) => a + b, 0); dio = debia + L[0]; k = 0; porque = `el primer número se cuenta dos veces: ${C("total")} debía empezar en 0`;
  } else if (tipo === "totalGuarda") {
    L = lista(5, 10, 60); obj = "sumar todos los precios";
    pasos = [`Guarda ${N(0)} en ${C("total")}.`, `Para cada número de la lista: <b>guárdalo</b> en ${C("total")}.`, `Al final, ${C("total")} tiene el resultado.`];
    debia = L.reduce((a, b) => a + b, 0); dio = L[L.length - 1]; k = 1; porque = "“guárdalo” reemplaza lo que había; debía decir “súmalo”";
  } else {
    const n = ent(4, 6); L = lista(n, 5, 10); obj = `sacar el promedio de las ${n} calificaciones`;
    const t = L.reduce((a, b) => a + b, 0); if (t % n) return null;
    pasos = [`Guarda ${N(0)} en ${C("total")}.`, `Para cada número de la lista: súmalo a ${C("total")}.`, `Divide ${C("total")} entre <b>10</b>.`];
    debia = t / n; dio = String(t / 10).replace(".", ","); k = 2; porque = `debía dividir entre cuántos números son (${n}), no entre 10`;
  }
  if (debia === dio) return null;
  return { tipo: "Encuentra el error", preg: `El proceso debía ${obj}. Tiene un paso equivocado. ¿Cuál es?`,
    html: `Lista: ${LISTA(L.map(fmt))}<div class="cuerpo">${PROC(pasos)}</div><div class="ficha"><span>Dio: <span class="rojo">${dio}</span></span><span>Debía dar: <b>${debia}</b></span></div>`,
    ops: ["Paso 1", "Paso 2", "Paso 3"], correcta: k, explica: `El paso ${k + 1} está mal: ${porque}.` };
}

const RECETA = [[tFinal, "mayor"], [tFinal, "menor"], [tFinal, "total"], [tFinal, "?"], tInicial, tInicial, tCambios, tCambios, tError, tError];
const EXAMEN = [[tFinal, "promedio"], tInicial, tCambios, tError];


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
