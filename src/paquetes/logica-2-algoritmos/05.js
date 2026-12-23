// GENERADO por scripts/importar-ejercicios.mjs desde
// cursos/logica-2-algoritmos/lecciones/05-ordenar/ejercicios/ejercicios.html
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
// Lección 5 del Nivel 2: Ordenar, selección e inserción (banco.md). 10 por intento: 3 + 3 + 2 + 2.
const TITULO_LECCION = "Ordenar";
const distintas = (n, a, b) => { const s = new Set(); while (s.size < n) s.add(ent(a, b)); return revuelve([...s]); };
const REGLAS = {
  sel: "<b>Selección:</b> en cada vuelta busca el menor de los que faltan y lo cambia de lugar con el primero de los que faltan.",
  ins: "<b>Inserción:</b> en cada vuelta toma la siguiente carta (en la vuelta 1, la segunda) y la mete en su lugar entre las que ya acomodó; las mayores se recorren a la derecha.",
};
// Devuelve la lista después de k vueltas y los intercambios hechos
function seleccion(L, k){
  const a = [...L], cambios = [];
  for (let i = 0; i < Math.min(k, a.length - 1); i++) {
    let j = i; for (let t = i + 1; t < a.length; t++) if (a[t] < a[j]) j = t;
    if (j !== i) { cambios.push(`${a[j]} ↔ ${a[i]}`); [a[i], a[j]] = [a[j], a[i]]; }
  }
  return { a, cambios };
}
function insercion(L, k){
  const a = [...L];
  for (let i = 1; i <= Math.min(k, a.length - 1); i++) { const x = a[i]; let j = i - 1; while (j >= 0 && a[j] > x) { a[j + 1] = a[j]; j--; } a[j + 1] = x; }
  return a;
}
const S = a => a.join("  ");
const opLista = a => a.join(" · ");

/* ========= 1. Selección: una vuelta ========= */
function tSelVuelta(){
  const n = ent(5, 6), L = distintas(n, 1, 30), k = ent(1, n - 2);
  const bien = seleccion(L, k).a;
  if (seleccion(L, k - 1).a.join() === bien.join()) return null;   // que la vuelta k sí mueva algo
  const o = opciones(opLista(bien), [opLista(insercion(L, k)), opLista(seleccion(L, k + 1).a), opLista(seleccion(L, k - 1).a), opLista([...bien].reverse())]);
  if (o.ops.length < 4) return null;
  const tr = []; for (let v = 1; v <= k; v++) tr.push(`vuelta ${v}: ${opLista(seleccion(L, v).a)}`);
  return { tipo: "Selección: una vuelta", preg: `Ordena de menor a mayor con <b>selección</b>. ¿Cómo queda la lista después de la vuelta ${k}?`,
    html: `<p class="objetivo">${REGLAS.sel}</p>${LISTA(L)}`, ...o, explica: `Se sigue vuelta por vuelta: ${tr.join("; ")}.` };
}

/* ========= 2. Inserción: una carta ========= */
function tInsVuelta(){
  const n = ent(5, 6), L = distintas(n, 1, 30), k = ent(1, n - 2);
  const bien = insercion(L, k);
  if (insercion(L, k - 1).join() === bien.join()) return null;
  const o = opciones(opLista(bien), [opLista(seleccion(L, k).a), opLista(insercion(L, k + 1)), opLista(insercion(L, k - 1)), opLista([...bien].reverse())]);
  if (o.ops.length < 4) return null;
  const tr = []; for (let v = 1; v <= k; v++) tr.push(`vuelta ${v} (mete el ${L[v]}): ${opLista(insercion(L, v))}`);
  return { tipo: "Inserción: una carta", preg: `Ordena de menor a mayor con <b>inserción</b>. ¿Cómo queda la lista después de la vuelta ${k}?`,
    html: `<p class="objetivo">${REGLAS.ins}</p>${LISTA(L)}`, ...o, explica: `Se sigue vuelta por vuelta: ${tr.join("; ")}.` };
}

/* ========= 3. ¿Cuántos intercambios? ========= */
function tInterc(){
  const n = ent(5, 6), L = distintas(n, 1, 30), r = seleccion(L, n);
  return { tipo: "¿Cuántos intercambios?", preg: "Ordenas esta lista de menor a mayor con <b>selección</b>. ¿Cuántos intercambios haces en total? (Si el menor ya está en su lugar, no hay intercambio).",
    html: `<p class="objetivo">${REGLAS.sel}</p>${LISTA(L)}`, num: r.cambios.length,
    explica: r.cambios.length ? `Los intercambios son: ${r.cambios.join(", ")}. Son ${r.cambios.length}.` : "La lista ya estaba ordenada: ningún intercambio." };
}

/* ========= 4. ¿Qué método fue? ========= */
function tMetodo(){
  const n = ent(5, 6), L = distintas(n, 1, 30), k = ent(1, 3), cual = rnd() < .5 ? "sel" : "ins";
  const s = seleccion(L, k).a, i = insercion(L, k);
  if (s.join() === i.join()) return null;
  const despues = cual === "sel" ? s : i;
  return { tipo: "¿Qué método fue?", preg: `Alguien empezó a ordenar esta lista de menor a mayor y se detuvo después de ${plural(k, "vuelta", "vueltas")}. ¿Qué método usó?`,
    html: `<p class="objetivo">${REGLAS.sel}<br>${REGLAS.ins}</p><p>Antes: ${LISTA(L)}</p><p>Después de ${plural(k, "vuelta", "vueltas")}: ${LISTA(despues)}</p>`,
    ops: ["Selección", "Inserción"], correcta: cual === "sel" ? 0 : 1,
    explica: `Con selección quedaría ${opLista(s)}; con inserción, ${opLista(i)}. La lista de “después” coincide con ${cual === "sel" ? "selección" : "inserción"}.` };
}

const RECETA = [tSelVuelta, tSelVuelta, tSelVuelta, tInsVuelta, tInsVuelta, tInsVuelta, tInterc, tInterc, tMetodo, tMetodo];
const EXAMEN = [tSelVuelta, tInsVuelta, tInterc];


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
