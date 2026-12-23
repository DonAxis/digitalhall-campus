// GENERADO por scripts/importar-ejercicios.mjs desde
// cursos/logica-2-algoritmos/lecciones/06-probar-y-corregir/ejercicios/ejercicios.html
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
// Lección 6 del Nivel 2: Probar y corregir (banco.md). 10 por intento: 3 + 3 + 2 + 2.
const TITULO_LECCION = "Probar y corregir";
const fmt = x => (x < 0 ? "−" + (-x) : String(x));
const fmtL = L => L.length ? L.map(fmt).join(", ") : "(lista vacía)";
const suma = L => L.reduce((a, b) => a + b, 0);
const nums = (n, a, b) => Array.from({ length: n }, () => ent(a, b));

// Procesos con un error escondido: qué deben hacer, sus pasos, el resultado correcto, el que da y cómo generar casos.
function errores(){
  const k = elige([6, 7, 8]);
  return {
    aprobados: { obj: `contar cuántas calificaciones son de ${k} o más`, caja: "aprobados",
      pasos: [`Guarda ${N(0)} en ${C("aprobados")}.`, `Para cada calificación: si es <b>mayor que ${k}</b>, suma 1 a ${C("aprobados")}.`],
      bien: L => L.filter(x => x >= k).length, da: L => L.filter(x => x > k).length,
      caso: rompe => { for (;;) { const L = nums(ent(4, 6), 5, 10); if (L.includes(k) === rompe) return L; } },
      porque: `una calificación de exactamente ${k} no es “mayor que ${k}”, y el proceso la deja fuera`,
      arreglo: `Cambiar “mayor que ${k}” por “mayor o igual que ${k}”`,
      malos: [`Cambiar “mayor que ${k}” por “menor que ${k}”`, `Guardar 1 en ${"aprobados"} al inicio`, `Cambiar “mayor que ${k}” por “mayor que ${k + 1}”`] },
    mayor: { obj: "encontrar la temperatura más alta", caja: "mayor",
      pasos: [`Guarda ${N(0)} en ${C("mayor")}.`, `Para cada temperatura: si es mayor que ${C("mayor")}, guárdala en ${C("mayor")}.`],
      bien: L => Math.max(...L), da: L => Math.max(0, ...L),
      caso: rompe => rompe ? nums(ent(3, 5), -12, -1) : (() => { const L = nums(ent(3, 5), -8, 20); L[ent(0, L.length - 1)] = ent(1, 20); return L; })(),
      porque: "si todas las temperaturas son negativas, ninguna es mayor que 0 y el proceso da 0, que no está en la lista",
      arreglo: "Guardar al inicio la primera temperatura en mayor",
      malos: ["Guardar 1 al inicio en mayor", "Cambiar “mayor que” por “menor que”", "Guardar 10 al inicio en mayor"] },
    menor: { obj: "encontrar el precio más bajo", caja: "menor",
      pasos: [`Guarda ${N(100)} en ${C("menor")}.`, `Para cada precio: si es menor que ${C("menor")}, guárdalo en ${C("menor")}.`],
      bien: L => Math.min(...L), da: L => Math.min(100, ...L),
      caso: rompe => rompe ? nums(ent(3, 5), 101, 300) : (() => { const L = nums(ent(3, 5), 20, 300); L[ent(0, L.length - 1)] = ent(20, 99); return L; })(),
      porque: "si todos los precios son mayores que 100, ninguno es menor que 100 y el proceso da 100, que no está en la lista",
      arreglo: "Guardar al inicio el primer precio en menor",
      malos: ["Guardar 0 al inicio en menor", "Guardar 50 al inicio en menor", "Cambiar “menor que” por “mayor que”"] },
    promedio: { obj: "sacar el promedio de una lista de números", caja: "promedio",
      pasos: [`Guarda ${N(0)} en ${C("total")}.`, `Para cada número: súmalo a ${C("total")}.`, `Divide ${C("total")} entre <b>5</b> y guárdalo en ${C("promedio")}.`],
      bien: L => suma(L) / L.length, da: L => suma(L) / 5,
      caso: rompe => { for (;;) { const n = rompe ? elige([4, 6]) : 5, L = nums(n, 2, 10); if (suma(L) % n === 0 && suma(L) % 5 === 0) return L; } },
      porque: "divide siempre entre 5, y solo está bien cuando la lista tiene exactamente 5 números",
      arreglo: "Dividir el total entre cuántos números son",
      malos: ["Dividir el total entre 10", "Sumar 1 al total antes de dividir", "Guardar el primer número en total al inicio"] },
  };
}
const elegirError = () => { const E = errores(), k = elige(Object.keys(E)); return E[k]; };
const procHtml = e => `<p class="objetivo"><b>Debe:</b> ${e.obj}.</p>${PROC(e.pasos)}`;

/* ========= 1. ¿Qué caso lo rompe? ========= */
function tRompe(){
  const e = elegirError(), malo = e.caso(true), buenos = [e.caso(false), e.caso(false), e.caso(false)];
  if (e.bien(malo) === e.da(malo) || buenos.some(L => e.bien(L) !== e.da(L))) return null;
  const o = opciones(fmtL(malo), buenos.map(fmtL));
  if (o.ops.length < 4) return null;
  return { tipo: "¿Qué caso lo rompe?", preg: "Este proceso tiene un error que solo aparece con algunos casos. ¿Con cuál de estas listas da un resultado <b>equivocado</b>?",
    html: procHtml(e), ...o, explica: `Con ${fmtL(malo)} debía dar ${fmt(e.bien(malo))}, pero da ${fmt(e.da(malo))}: ${e.porque}. Con las otras listas da bien.` };
}

/* ========= 2. ¿Qué da con este caso? ========= */
function tQueDa(){
  const e = elegirError(), L = e.caso(true), d = e.da(L);
  if (!Number.isInteger(d) || d === e.bien(L)) return null;
  return { tipo: "¿Qué da con este caso?", preg: `Sigue el proceso tal como está escrito con la lista ${fmtL(L)}. ¿Qué resultado da en ${C(e.caja)}?`,
    html: procHtml(e), num: d, explica: `El proceso da ${fmt(d)}, aunque lo correcto sería ${fmt(e.bien(L))}: ${e.porque}.` };
}

/* ========= 3. Corrige el paso ========= */
function tCorrige(){
  const e = elegirError(), L = e.caso(true);
  return { tipo: "Corrige el paso", preg: `Con la lista ${fmtL(L)} este proceso da ${fmt(e.da(L))} en lugar de ${fmt(e.bien(L))}. ¿Qué cambio lo corrige para <b>cualquier</b> lista?`,
    html: procHtml(e), ...opciones(e.arreglo, e.malos),
    explica: `El problema: ${e.porque}. El arreglo que funciona con cualquier lista es: ${e.arreglo.charAt(0).toLowerCase() + e.arreglo.slice(1)}. Los otros cambios siguen fallando con algún caso.` };
}

/* ========= 4. ¿Pasa las pruebas? ========= */
function tPasa(){
  const e = elegirError(), rompe = rnd() < .5;
  const casos = [e.caso(false), e.caso(false), rompe ? e.caso(true) : e.caso(false)];
  const res = casos.map(L => ({ L, esp: e.bien(L), da: e.da(L) }));
  if (res.slice(0, 2).some(r => r.esp !== r.da) || (rompe && res[2].esp === res[2].da) || res.some(r => !Number.isInteger(r.esp))) return null;
  const orden = revuelve(res), pasa = orden.every(r => r.esp === r.da);
  const tabla = `<table class="datos"><tr><th>Prueba</th><th>Debe dar</th></tr>${orden.map(r => `<tr><td>${fmtL(r.L)}</td><td>${fmt(r.esp)}</td></tr>`).join("")}</table>`;
  const r3 = res[2];
  return { tipo: "¿Pasa las pruebas?", preg: "Sigue el proceso con cada prueba. ¿Pasa las tres (da lo que debe dar en todas)?",
    html: procHtml(e) + tabla, ops: ["Sí, pasa las tres", "No, falla al menos una"], correcta: pasa ? 0 : 1,
    explica: pasa ? `Sí: en las tres da lo que debe. Ojo: pasar unas pruebas no garantiza que siempre funcione. Este proceso tiene un error: ${e.porque}.`
      : `No: con ${fmtL(r3.L)} debía dar ${fmt(r3.esp)} y da ${fmt(r3.da)}, porque ${e.porque}.` };
}

const RECETA = [tRompe, tRompe, tRompe, tQueDa, tQueDa, tQueDa, tCorrige, tCorrige, tPasa, tPasa];
const EXAMEN = [tRompe, tQueDa, tCorrige];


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
