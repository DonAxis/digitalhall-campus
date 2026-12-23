// GENERADO por scripts/importar-ejercicios.mjs desde
// cursos/logica-2-algoritmos/lecciones/02-partir-el-problema/ejercicios/ejercicios.html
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
// Lección 2 del Nivel 2: Partir el problema en partes (banco.md). 10 por intento: 3 + 2 + 3 + 2.
const TITULO_LECCION = "Partir el problema en partes";
const LETRAS = ["A", "B", "C", "D"];

/* ========= 1. Ordena las partes ========= */
// Cada problema tiene sus partes en el orden correcto; cada una usa lo que dejó la anterior.
const ORDENES = [
  ["Saber cuánto pone cada amigo", ["Anota el precio de cada cosa.", "Suma los precios anotados.", "Divide esa suma entre el número de amigos."]],
  ["Hacer un licuado", ["Lava y corta la fruta.", "Pon la fruta cortada en la licuadora con leche.", "Licúa la mezcla 1 minuto.", "Sirve el licuado."]],
  ["Mandar una carta", ["Escribe la carta.", "Mete la carta en el sobre y ciérralo.", "Pega la estampilla en el sobre cerrado.", "Deposita el sobre en el buzón."]],
  ["Pagar en la tienda", ["Suma los precios para saber el total.", "Paga el total con un billete.", "Calcula tu cambio: el billete menos el total."]],
  ["Plantar una semilla", ["Llena la maceta con tierra.", "Haz un hoyo en la tierra.", "Pon la semilla en el hoyo y tápala.", "Riega la maceta."]],
  ["Preparar un té", ["Calienta el agua.", "Vierte el agua caliente en la taza con la bolsita.", "Deja reposar 3 minutos y saca la bolsita."]],
  ["Hacer la tabla de un torneo", ["Anota los puntos de cada partido.", "Suma los puntos de cada equipo.", "Ordena los equipos por sus puntos.", "Publica la tabla ordenada."]],
  ["Poner la foto en una credencial", ["Toma la foto.", "Recorta la foto al tamaño de la credencial.", "Pega la foto recortada en la credencial."]],
  ["Calcular tu promedio", ["Anota tus calificaciones.", "Suma las calificaciones anotadas.", "Divide la suma entre cuántas calificaciones son."]],
];
function tOrden(){
  const [prob, partes] = elige(ORDENES), n = partes.length;
  const rev = revuelve(partes.map((_, i) => i));            // rev[k] = qué parte (en orden correcto) lleva la letra k
  if (rev.every((x, i) => x === i)) return null;
  const letraDe = i => LETRAS[rev.indexOf(i)];              // letra de la parte i
  const correcta = partes.map((_, i) => letraDe(i)).join(" → ");
  const malas = [];
  for (let t = 0; t < 30 && malas.length < 6; t++) malas.push(revuelve(partes.map((_, i) => letraDe(i))).join(" → "));
  const o = opciones(correcta, malas);
  if (o.ops.length < 3) return null;
  return { tipo: "Ordena las partes", preg: `Problema: <b>${prob}</b>. Las partes están revueltas. ¿En qué orden van?`,
    html: PROC(rev.map((i, k) => `<b>${LETRAS[k]}.</b> ${partes[i]}`)).replace("<ol>", '<ol style="list-style:none;padding-left:4px">'), ...o,
    explica: `Cada parte usa lo que dejó la anterior: ${partes.map((p, i) => `${letraDe(i)} (${p.charAt(0).toLowerCase() + p.slice(1, -1)})`).join(", luego ")}.` };
}

/* ========= 2. Parte con nombre (Cuadri en la cuadrícula) ========= */
const NOMBRES = ["ESCALÓN", "RAMPA", "SUBIDA", "ZIGZAG"];
function tBloque(){
  const nom = elige(NOMBRES), a = ent(1, 3), b = ent(1, 3), d = rnd() < .4 ? ent(1, 2) : 0, k = ent(2, 5), c = ent(1, 4);
  const def = `avanza ${a}, sube ${b}` + (d ? `, avanza ${d}` : "");
  const pide = rnd() < .5 ? "derecha" : "arriba";
  const der = k * (a + d) + c, arr = k * b;
  return { tipo: "Parte con nombre", preg: `Cuadri empieza en una casilla de la cuadrícula. “Avanza” mueve a la derecha y “sube” mueve hacia arriba. ¿Cuántas casillas ${pide === "derecha" ? "a la <b>derecha</b>" : "<b>arriba</b>"} del inicio termina?`,
    html: `<div class="cuerpo">${PROC([`${PARTE(nom)}: ${def}.`], "Parte con nombre")}${PROC([`Repite ${N(k)} veces: ${PARTE(nom)}.`, `Avanza ${N(c)}.`], "Camino de Cuadri")}</div>`,
    num: pide === "derecha" ? der : arr,
    explica: pide === "derecha"
      ? `Cada ${nom} avanza ${a + d} a la derecha; ${k} veces son ${k} × ${a + d} = ${k * (a + d)}. Más el último “avanza ${c}”: ${der}.`
      : `Cada ${nom} sube ${b}; ${k} veces son ${k} × ${b} = ${arr}. El último paso solo avanza, no sube: ${arr}.` };
}

/* ========= 3. Una parte dentro de otra ========= */
const FUNCS = [
  ["DOBLE", "lo multiplica por 2", x => x * 2], ["TRIPLE", "lo multiplica por 3", x => x * 3], ["MITAD", "lo divide entre 2", x => x / 2],
  ["MÁS_5", "le suma 5", x => x + 5], ["MENOS_3", "le resta 3", x => x - 3], ["MÁS_10", "le suma 10", x => x + 10],
];
function tUsaParte(){
  const cuantas = rnd() < .5 ? 2 : 3, fs = [], x0 = ent(2, 12);
  for (let i = 0; i < cuantas; i++) { let f; do { f = elige(FUNCS); } while (fs.length && fs[fs.length - 1] === f); fs.push(f); }
  let x = x0; const pasos = [];
  for (const f of fs) { const y = f[2](x); if (!Number.isInteger(y) || y < 0) return null; pasos.push(`${f[0]}(${x}) = ${y}`); x = y; }
  let e = String(x0); fs.forEach(f => { e = `${f[0]}( ${e} )`; });
  const usadas = [...new Set(fs)];
  return { tipo: "Parte dentro de otra", preg: `¿Cuánto da <b>${e}</b>?`,
    html: PROC(usadas.map(f => `${PARTE(f[0])}: recibe un número y ${f[1]}.`), "Partes con nombre"),
    num: x, explica: `Se resuelve de adentro hacia afuera: el resultado de una parte es la entrada de la siguiente. ${pasos.join("; ")}.` };
}

/* ========= 4. ¿Qué parte falla? ========= */
const OPS = [["suma", (x, n) => x + n], ["resta", (x, n) => x - n], ["multiplica por", (x, n) => x * n]];
function tFalla(){
  const partes = [];
  for (let i = 0; i < 3; i++) { const op = elige(OPS); partes.push({ op, n: op[0] === "multiplica por" ? ent(2, 4) : ent(2, 9) }); }
  const mala = rnd() < .2 ? -1 : ent(0, 2);
  const filas = partes.map((p, i) => {
    const ent_ = ent(3, 15), bien = p.op[1](ent_, p.n);
    const dio = i === mala ? bien + elige([-2, -1, 1, 2, p.n]) : bien;
    return [LETRAS[i], `${p.op[0]} ${p.n}`, ent_, dio, bien];
  });
  if (filas.some(f => f[3] < 0 || f[3] === f[4] && filas.indexOf(f) === mala)) return null;
  const tabla = `<table class="datos"><tr><th>Parte</th><th>Qué debe hacer</th><th>Le dimos</th><th>Dio</th></tr>${filas.map(f => `<tr><td>${PARTE(f[0])}</td><td>${f[1]}</td><td>${f[2]}</td><td>${f[3]}</td></tr>`).join("")}</table>`;
  const ops = ["Parte A", "Parte B", "Parte C", "Ninguna: todas dan bien"];
  return { tipo: "¿Qué parte falla?", preg: "Un proceso tiene tres partes. Se probó cada una por separado con un ejemplo. ¿Cuál tiene un error?",
    html: tabla, ops, correcta: mala === -1 ? 3 : mala,
    explica: filas.map(f => `${f[0]}: ${f[2]} ${f[1].replace(" por", " ×").replace("suma", "+").replace("resta", "−").replace("multiplica ×", "×")} = ${f[4]}${f[3] === f[4] ? " ✓" : `, pero dio ${f[3]} ✗`}`).join("; ") + "." };
}

const RECETA = [tOrden, tOrden, tOrden, tBloque, tBloque, tUsaParte, tUsaParte, tUsaParte, tFalla, tFalla];
const EXAMEN = [tOrden, tBloque, tUsaParte, tFalla];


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
