// GENERADO por scripts/importar-ejercicios.mjs desde
// cursos/logica-2-algoritmos/lecciones/01-que-es-un-algoritmo/ejercicios/ejercicios.html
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
// Lección 1 del Nivel 2: ¿Qué es un algoritmo? (banco.md). 10 por intento: 2 + 2 + 3 + 1 + 2.
const TITULO_LECCION = "¿Qué es un algoritmo?";

/* ========= 1. Entrada y resultado ========= */
// [problema, entrada, resultado, distractores que no son ni entrada ni resultado]
const PROBLEMAS = [
  ["saber cuánto pagas en el súper", "Los precios de lo que compraste", "El total a pagar", ["La caja registradora", "La hora de la compra"]],
  ["elegir al ganador de un concurso por votos", "Los votos de cada participante", "El nombre de quien tiene más votos", ["El lugar del concurso", "El premio"]],
  ["saber cuántos días faltan para tu cumpleaños", "La fecha de hoy y la de tu cumpleaños", "El número de días que faltan", ["Tu edad", "El pastel"]],
  ["repartir una pizza entre varios amigos", "Las rebanadas y cuántos amigos son", "Cuántas rebanadas le tocan a cada uno", ["El sabor de la pizza", "La pizzería"]],
  ["calcular tu promedio del semestre", "Tus calificaciones", "El promedio", ["El nombre de la materia", "El salón"]],
  ["convertir una receta de 4 porciones a 8", "Las cantidades de la receta original", "Las cantidades para 8 porciones", ["La estufa", "El tiempo de cocción"]],
  ["saber si te alcanza el dinero para un viaje", "Tu dinero y el costo del viaje", "Sí o no te alcanza", ["La maleta", "El clima del destino"]],
  ["ordenar a los alumnos por estatura", "La estatura de cada alumno", "La lista de alumnos de menor a mayor estatura", ["El uniforme", "El patio"]],
  ["saber a qué hora salir para llegar a tiempo", "La hora de la cita y cuánto tardas en llegar", "La hora a la que debes salir", ["El color del coche", "La ropa que llevas"]],
  ["contar cuántos alumnos aprobaron", "Las calificaciones de todos los alumnos", "Cuántos alumnos aprobaron", ["El nombre de la escuela", "La fecha del examen"]],
  ["encontrar el producto más barato de una tienda", "Los precios de todos los productos", "El producto más barato", ["El horario de la tienda", "La dirección de la tienda"]],
  ["saber cuánto gastas al mes en transporte", "Lo que pagas en cada viaje y cuántos viajes haces", "El gasto del mes en transporte", ["Tu ruta favorita", "El nombre del chofer"]],
];
function tEntrada(pide){
  const [p, e, r, d] = elige(PROBLEMAS);
  const correcta = pide === "entrada" ? e : r, otra = pide === "entrada" ? r : e;
  const o = opciones(correcta, [otra, ...d]);
  return { tipo: "Entrada y resultado", preg: `Para <b>${p}</b>, ¿cuál es ${pide === "entrada" ? "la <b>entrada</b> (lo que tienes al empezar)" : "el <b>resultado</b> (lo que quieres al final)"}?`,
    ...o, explica: `La entrada es lo que tienes al empezar: ${e.toLowerCase()}. El resultado es lo que quieres obtener: ${r.toLowerCase()}. Lo demás no se necesita para resolver el problema.` };
}

/* ========= 2. ¿Es preciso? ========= */
// [proceso, pasos, índice del paso vago, por qué es vago]
const VAGOS = [
  ["Preparar café", ["Pon 250 ml de agua a calentar.", "Agrega 2 cucharadas de café al filtro.", "Cuando hierva el agua, viértela sobre el filtro.", "Endulza al gusto si quieres."], null],
  ["Hacer arroz", ["Lava 1 taza de arroz.", "Ponlo en la olla con 2 tazas de agua.", "Cocínalo un rato.", "Apaga el fuego y tápalo 5 minutos."], 2, "“un rato” no dice cuántos minutos"],
  ["Regar las plantas", ["Llena la regadera con 2 litros de agua.", "Riega un poco cada maceta.", "Revisa que no quede agua en los platos.", "Guarda la regadera."], 1, "“un poco” no dice cuánta agua"],
  ["Pagar en el súper", ["Pasa los productos por la caja.", "Revisa los precios importantes.", "Paga el total.", "Guarda el ticket."], 1, "no dice cuáles precios son “importantes”"],
  ["Hacer una limonada", ["Exprime 4 limones.", "Agrega 1 litro de agua.", "Ponle azúcar hasta que se vea bien.", "Sirve con hielo."], 2, "“hasta que se vea bien” no dice cuánta azúcar"],
  ["Estudiar para un examen", ["Lee el tema 1 completo.", "Haz 10 ejercicios del tema 1.", "Repasa lo que se te hizo difícil.", "Descansa 10 minutos."], 2, "no dice qué es “lo que se te hizo difícil” ni cómo repasarlo"],
  ["Lavar la ropa", ["Separa la ropa blanca de la de color.", "Pon la ropa blanca en la lavadora.", "Agrega bastante jabón.", "Elige el ciclo normal y presiona inicio."], 2, "“bastante” no dice cuánto jabón"],
  ["Hacer ejercicio", ["Calienta 5 minutos caminando.", "Haz 3 series de 10 sentadillas.", "Descansa lo necesario entre series.", "Estira 5 minutos al final."], 2, "“lo necesario” no dice cuánto tiempo"],
  ["Hornear galletas", ["Precalienta el horno a 180 grados.", "Forma 12 bolitas de masa.", "Ponlas en la charola separadas 3 cm.", "Hornéalas hasta que estén listas."], 3, "“hasta que estén listas” no dice cuántos minutos"],
  ["Llegar a la biblioteca", ["Sal de la escuela por la puerta principal.", "Camina 2 cuadras hacia la derecha.", "Dobla en la calle que te parezca.", "La biblioteca está en la esquina."], 2, "“la que te parezca” no dice en cuál calle doblar"],
  ["Cargar el celular", ["Conecta el cargador a la corriente.", "Conecta el cable al celular.", "Déjalo cargando un buen tiempo.", "Desconéctalo y guarda el cargador."], 2, "“un buen tiempo” no dice cuánto"],
];
function tPreciso(){
  const v = elige(VAGOS.filter(x => x[2] !== null));
  const [p, pasos, k, porque] = v;
  return { tipo: "¿Es preciso?", preg: `Proceso: <b>${p}</b>. ¿Cuál paso <b>no</b> es preciso?`, html: PROC(pasos),
    ops: pasos.map((_, i) => `Paso ${i + 1}`), correcta: k,
    explica: `El paso ${k + 1} no es preciso: ${porque}. Dos personas lo harían distinto. Los demás dicen exactamente qué hacer.` };
}

/* ========= 3, 4 y 5. ¿Termina?, ¿cuántas vueltas?, arréglalo ========= */
// Un proceso: guarda s en caja; mientras (caja <cond> L): suma/resta k a (caja u otra caja).
const COND = { distinto: ["sea distinto de", (x, L) => x !== L], menor: ["sea menor que", (x, L) => x < L], mayor: ["sea mayor que", (x, L) => x > L] };
function correr(p){   // devuelve {termina, valores}
  let x = p.s; const valores = [x];
  for (let v = 0; v < 100; v++) {
    if (!COND[p.cond][1](x, p.L)) return { termina: true, vueltas: v, valores };
    if (!p.otra) x = p.op === "suma" ? x + p.k : x - p.k;
    valores.push(x);
  }
  return { termina: false, valores };
}
const CAJAS = ["N", "puntos", "cuenta", "nivel"];
function texto(p){
  const caja = p.caja, destino = p.otra ? "M" : caja;
  return [`Guarda ${N(p.s)} en ${C(caja)}.`].concat(p.otra ? [`Guarda ${N(0)} en ${C("M")}.`] : [], [`Mientras ${C(caja)} ${COND[p.cond][0]} ${N(p.L)}: ${p.op === "suma" ? "suma" : "resta"} ${N(p.k)} a ${C(destino)}.`]);
}
// clase: "si" (termina) o una de las razones para no terminar: "salta", "alreves", "nocambia"
function procesoAzar(clase){
  const caja = elige(CAJAS), k = ent(2, 6);
  if (clase === "si") {
    const c = elige(["distinto", "menor", "mayor"]);
    if (c === "menor") { const s = ent(0, 20); return { caja, s, k, op: "suma", cond: c, L: s + k * ent(2, 5) + ent(0, k - 1) }; }
    if (c === "mayor") { const s = ent(30, 60); return { caja, s, k, op: "resta", cond: c, L: s - k * ent(2, 5) - ent(0, k - 1) }; }
    const s = ent(0, 20), up = rnd() < .5; return up ? { caja, s, k, op: "suma", cond: c, L: s + k * ent(2, 5) } : { caja, s: s + 30, k, op: "resta", cond: c, L: s + 30 - k * ent(2, 5) };
  }
  if (clase === "salta") {    // distinto de un valor que la caja se salta
    const s = ent(0, 20), m = ent(2, 5), r = ent(1, k - 1); return { caja, s, k, op: "suma", cond: "distinto", L: s + k * m + r };
  }
  if (clase === "alreves") {  // la caja se aleja del final
    if (rnd() < .5) { const s = ent(0, 20); return { caja, s, k, op: "resta", cond: "menor", L: s + ent(5, 30) }; }
    const s = ent(20, 40); return { caja, s, k, op: "suma", cond: "mayor", L: s - ent(5, 20) };
  }
  const s = ent(0, 20);       // nocambia: el paso cambia otra caja
  return { caja, s, k, op: "suma", cond: "menor", L: s + ent(5, 30), otra: true };
}
function porQueNo(p, clase, r){
  const v = r.valores.slice(0, 6).join(", ");
  if (clase === "salta") return `${C(p.caja)} vale ${v}… Se salta el ${p.L}: nunca vale exactamente ${p.L}, así que la condición siempre es verdadera y no termina.`;
  if (clase === "alreves") return `${C(p.caja)} vale ${v}… Se aleja del ${p.L} en lugar de acercarse: la condición nunca se vuelve falsa y no termina.`;
  return `El paso cambia la caja ${C("M")}, no ${C(p.caja)}. ${C(p.caja)} se queda en ${p.s} para siempre, así que la condición nunca cambia y no termina.`;
}
function tTerminaBase(clase){
  const p = procesoAzar(clase), r = correr(p);
  if ((clase === "si") !== r.termina || (r.termina && r.vueltas < 2)) return null;
  const expl = r.termina ? `${C(p.caja)} vale ${r.valores.join(", ")}. Con ${r.valores[r.valores.length - 1]} la condición es falsa y se detiene después de ${plural(r.vueltas, "vuelta", "vueltas")}. Sí termina.` : porQueNo(p, clase, r);
  return { tipo: "¿Termina?", preg: "¿Este proceso termina?", html: `<div class="cuerpo">${PROC(texto(p))}${borrador([p.caja], ["Inicio", "Vuelta 1", "Vuelta 2", "Vuelta 3", "Vuelta 4", "Vuelta 5"])}</div>`,
    ops: ["Sí termina", "No termina"], correcta: r.termina ? 0 : 1, explica: expl };
}
function tVueltas(){
  const p = procesoAzar("si"), r = correr(p);
  if (!r.termina || r.vueltas < 2 || r.vueltas > 8) return null;
  return { tipo: "¿Cuántas vueltas?", preg: "Este proceso sí termina. ¿Cuántas vueltas da la repetición?",
    html: `<div class="cuerpo">${PROC(texto(p))}${borrador([p.caja], ["Inicio"].concat(Array.from({ length: Math.max(r.vueltas, 5) }, (_, i) => "Vuelta " + (i + 1))))}</div>`,
    num: r.vueltas, explica: `${C(p.caja)} vale ${r.valores.join(" → ")}. La condición se revisa antes de cada vuelta; con ${r.valores[r.vueltas]} ya es falsa. Da ${plural(r.vueltas, "vuelta", "vueltas")}.` };
}
function cambioTexto(p, q){
  if (q.cond !== p.cond || q.L !== p.L) return `Cambiar la condición a “mientras ${q.caja} ${COND[q.cond][0]} ${q.L}”`;
  if (q.s !== p.s) return `Guardar ${q.s} al inicio en lugar de ${p.s}`;
  if (q.otra !== p.otra) return `Que el paso de la repetición cambie ${q.caja} en lugar de M`;
  if (q.op !== p.op) return `Cambiar “${p.op}” por “${q.op}” en la repetición`;
  return `Cambiar el ${p.k} de la repetición por ${q.k}`;
}
function tArregla(){
  const clase = elige(["salta", "alreves", "nocambia"]), p = procesoAzar(clase);
  if (correr(p).termina) return null;
  const cand = [];
  const agrega = cambios => cand.push(Object.assign({}, p, cambios));
  if (clase === "salta") { agrega({ cond: "menor" }); agrega({ L: p.L + 2 }); agrega({ k: p.k + 1 }); agrega({ s: p.s + 1 }); agrega({ cond: "mayor" }); agrega({ L: p.L + p.k }); }
  if (clase === "alreves") { agrega({ op: p.op === "suma" ? "resta" : "suma" }); agrega({ k: p.k + 2 }); agrega({ s: p.s + 1 }); agrega({ L: p.cond === "menor" ? p.L + 10 : p.L - 10 }); agrega({ cond: "distinto" }); }
  if (clase === "nocambia") { agrega({ otra: false }); agrega({ k: p.k + 2 }); agrega({ L: p.L + 5 }); agrega({ s: p.s + 1 }); agrega({ op: "resta" }); }
  const buenos = cand.filter(q => { const r = correr(q); return r.termina && r.vueltas >= 1; }), malos = cand.filter(q => !correr(q).termina);
  if (!buenos.length || malos.length < 3) return null;
  const bueno = buenos[0], tb = cambioTexto(p, bueno);
  const o = opciones(tb, revuelve(malos).map(q => cambioTexto(p, q)));
  if (o.ops.length < 4) return null;
  const rb = correr(bueno);
  return { tipo: "Arréglalo", preg: "Este proceso no termina. ¿Qué cambio hace que <b>sí</b> termine?", html: PROC(texto(p)), ...o,
    explica: `${porQueNo(p, clase, correr(p))} Con el cambio “${tb.charAt(0).toLowerCase() + tb.slice(1)}”, ${C(bueno.caja)} vale ${rb.valores.join(", ")} y se detiene. Con los otros cambios sigue sin terminar.` };
}

// el tercer "¿Termina?" se decide al azar; los que no terminan usan una razón al azar
function tTermina(clase){ if (clase === "?") clase = rnd() < .5 ? "si" : "no"; if (clase === "no") clase = elige(["salta", "alreves", "nocambia"]); return tTerminaBase(clase); }
const RECETA = [[tEntrada, "entrada"], [tEntrada, "resultado"], tPreciso, tPreciso, [tTermina, "si"], [tTermina, "no"], [tTermina, "?"], tVueltas, tArregla, tArregla];
// Para el examen final: un ejercicio de cada tipo principal
const EXAMEN = [[tEntrada, "resultado"], tPreciso, [tTermina, "?"], tArregla];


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
