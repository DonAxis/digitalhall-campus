// GENERADO por scripts/importar-ejercicios.mjs desde
// cursos/logica-1-razonamiento/lecciones/06-cajas-contadores-repeticiones/ejercicios/procesos.html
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

const C = n => `<span class="caja">${n}</span>`;        // una caja con nombre
const N = n => `<span class="num">${n}</span>`;
// Tabla de borrador: columnas = cajas, filas = etiquetas. No se califica.
function borrador(cols, filas, titulo){
  const cab = `<tr><th>${titulo}</th>${cols.map(c=>`<th>${c}</th>`).join("")}</tr>`;
  const cuerpo = filas.map(f => `<tr><td class="et">${f}</td>${cols.map(()=>`<td><input inputmode="numeric" aria-label="borrador"></td>`).join("")}</tr>`).join("");
  return `<details class="borr" open><summary>Tabla de seguimiento (borrador, no se califica)</summary><table>${cab}${cuerpo}</table></details>`;
}

/* ========= Procesos con cajas A, B, C ========= */
// paso = [operación, caja, valor]; valor es número o nombre de caja
function texto(p){
  const [op, c, v] = p, val = typeof v === "number" ? N(v) : C(v);
  if (op === "guarda") return `Guarda ${val} en ${C(c)}.`;
  if (op === "suma")   return `Suma ${val} a ${C(c)}.`;
  return `Resta ${val} a ${C(c)}.`;
}
function correr(pasos){
  const caja = {}, rastro = [];
  for (const [op, c, v] of pasos){
    const x = typeof v === "number" ? v : caja[v];
    if (x === undefined) return null;
    if (op === "guarda") caja[c] = x;
    else if (op === "suma") caja[c] = (caja[c] ?? NaN) + x;
    else caja[c] = (caja[c] ?? NaN) - x;
    if (!(caja[c] >= 0 && caja[c] <= 150)) return null;
    rastro.push({...caja});
  }
  return rastro;
}
function procesoAzar(){
  for (;;){
    const cajas = rnd() < .5 ? ["A","B"] : ["A","B","C"], largo = cajas.length === 2 ? 5 : 6;
    const pasos = revuelve(cajas).map(c => ["guarda", c, ent(2, 15)]);
    while (pasos.length < largo){
      const c = elige(cajas), otra = elige(cajas.filter(x => x !== c)), r = rnd();
      if (r < .22) pasos.push(["guarda", c, otra]);           // copia de caja a caja
      else if (r < .34) pasos.push(["guarda", c, ent(2, 15)]); // reemplaza
      else if (r < .58) pasos.push(["suma", c, otra]);
      else if (r < .82) pasos.push(["suma", c, ent(2, 12)]);
      else pasos.push(["resta", c, ent(1, 9)]);
    }
    const rastro = correr(pasos);
    if (!rastro) continue;
    if (!pasos.slice(cajas.length).some(p => p[0] === "guarda")) continue;      // al menos un guarda que reemplaza
    if (!pasos.some(p => p[0] === "guarda" && typeof p[2] === "string")) continue; // al menos una copia
    return { cajas, pasos, rastro };
  }
}
const listaPasos = pasos => `<div class="proceso"><ol>${pasos.map(p=>`<li>${texto(p)}</li>`).join("")}</ol></div>`;
const explicaRastro = (pr, hasta) => pr.pasos.slice(0, hasta).map((p,i)=>`${i+1}: ${C(p[1])} = ${pr.rastro[i][p[1]]}`).join(" · ");

/* ========= 1. ¿Cuánto vale la caja al final? ========= */
function tFinal(){
  for (;;){
    const pr = procesoAzar(), fin = pr.rastro[pr.rastro.length-1];
    // se pregunta por una caja que cambió después de guardarle su primer valor
    const cambiadas = pr.cajas.filter(c => pr.pasos.slice(pr.cajas.length).some(p => p[1] === c));
    if (!cambiadas.length) continue;
    const c = elige(cambiadas);
    return { tipo:"¿Cuánto vale la caja al final?", preg:`Sigue el proceso. ¿Cuánto vale ${C(c)} al final?`,
      html:`<div class="cuerpo">${listaPasos(pr.pasos)}${borrador(pr.cajas, pr.pasos.map((_,i)=>"Paso "+(i+1)), "Paso")}</div>`,
      num: fin[c], explica:`Paso por paso: ${explicaRastro(pr, pr.pasos.length)}. Al final ${C(c)} vale ${fin[c]}.` };
  }
}

/* ========= 2. A mitad del proceso ========= */
function tMitad(){
  for (;;){
    const pr = procesoAzar(), n = pr.pasos.length, k = ent(3, n - 1);
    const c = pr.pasos[k-1][1], v = pr.rastro[k-1][c];
    if (v === pr.rastro[n-1][c]) continue;   // que no sea igual al valor final
    return { tipo:"A mitad del proceso", preg:`Sigue el proceso. ¿Cuánto vale ${C(c)} justo después del paso ${k}?`,
      html:`<div class="cuerpo">${listaPasos(pr.pasos)}${borrador(pr.cajas, pr.pasos.map((_,i)=>"Paso "+(i+1)), "Paso")}</div>`,
      num: v, explica:`Hasta el paso ${k}: ${explicaRastro(pr, k)}. Después del paso ${k}, ${C(c)} vale ${v}. Lo que pasa después no cuenta.` };
  }
}

/* ========= 3. Repetir ========= */
const NOMBRES_CAJA = ["puntos","ahorro","vasos","páginas","pasos","monedas"];
function tRepetir(){
  const v = elige(["suma","suma","resta","contador"]), r = ent(2, 6), nom = elige(NOMBRES_CAJA);
  let pasos, cols, num, explica, preg;
  if (v === "suma"){
    const a = ent(0, 10), b = ent(2, 9); num = a + r*b;
    pasos = [`Guarda ${N(a)} en ${C(nom)}.`, `Repite ${N(r)} veces: suma ${N(b)} a ${C(nom)}.`];
    cols = [nom]; preg = `¿Cuánto vale ${C(nom)} al final?`;
    explica = `Empieza en ${a} y suma ${b} en cada una de las ${r} vueltas: ${Array.from({length:r},(_,i)=>a+(i+1)*b).join(", ")}. Al final vale ${num}.`;
  } else if (v === "resta"){
    const b = ent(3, 8), a = ent(r*b, r*b + 30); num = a - r*b;
    pasos = [`Guarda ${N(a)} en ${C(nom)}.`, `Repite ${N(r)} veces: resta ${N(b)} a ${C(nom)}.`];
    cols = [nom]; preg = `¿Cuánto vale ${C(nom)} al final?`;
    explica = `Empieza en ${a} y resta ${b} en cada una de las ${r} vueltas: ${Array.from({length:r},(_,i)=>a-(i+1)*b).join(", ")}. Al final vale ${num}.`;
  } else {
    const a = ent(0, 10), b = ent(2, 9), ini = elige([0, 1]), cuenta = rnd() < .5;
    pasos = [`Guarda ${N(ini)} en ${C("vueltas")}.`, `Guarda ${N(a)} en ${C(nom)}.`, `Repite ${N(r)} veces: suma ${N(b)} a ${C(nom)} y suma ${N(1)} a ${C("vueltas")}.`];
    cols = ["vueltas", nom];
    if (cuenta || ini === 1){ num = ini + r; preg = `¿Cuánto vale ${C("vueltas")} al final?`;
      explica = `${C("vueltas")} empieza en ${ini} y sube 1 en cada una de las ${r} vueltas: ${ini} + ${r} = ${num}.${ini === 1 ? " Ojo: como empezó en 1 y no en 0, termina con uno de más." : ""}`; }
    else { num = a + r*b; preg = `¿Cuánto vale ${C(nom)} al final?`;
      explica = `${C(nom)} empieza en ${a} y suma ${b} en cada una de las ${r} vueltas: ${a} + ${r} × ${b} = ${num}.`; }
  }
  return { tipo:"Repetir", preg:`Sigue el proceso. ${preg}`,
    html:`<div class="cuerpo"><div class="proceso"><ol>${pasos.map(p=>`<li>${p}</li>`).join("")}</ol></div>${borrador(cols, ["Inicio"].concat(Array.from({length:r},(_,i)=>"Vuelta "+(i+1))), "")}</div>`,
    num, explica };
}

/* ========= 4. ¿Cuántas vueltas? (mientras) ========= */
// pideVueltas = true → se pregunta cuántas vueltas da; false → cuánto vale al final
function tVueltas(pideVueltas){
  const k = ent(2, 7), caso = rnd(), nom = "cuenta";
  const s = caso < .15 ? ent(6, 15) : ent(0, 10);
  let L;
  if (caso < .15) L = ent(s - 5, s);                               // ninguna vuelta: la condición ya es falsa
  else if (caso < .5) L = s + k * ent(2, 6);                       // cae justo en el límite
  else L = s + k * ent(1, 5) + ent(1, k - 1);                      // se pasa del límite
  const valores = [s]; while (valores[valores.length-1] < L) valores.push(valores[valores.length-1] + k);
  const vueltas = valores.length - 1, fin = valores[vueltas];
  const pasos = [`Guarda ${N(s)} en ${C(nom)}.`, `Mientras ${C(nom)} sea menor que ${N(L)}: suma ${N(k)} a ${C(nom)}.`];
  const traza = valores.length > 1 ? `${valores.join(" → ")}. Con ${fin}, “${fin} menor que ${L}” es falso y se detiene.` : `${s} no es menor que ${L}: la condición es falsa desde el inicio y no da ninguna vuelta.`;
  return { tipo:"¿Cuántas vueltas?", preg: pideVueltas ? `Sigue el proceso. ¿Cuántas vueltas da la repetición?` : `Sigue el proceso. ¿Cuánto vale ${C(nom)} al final?`,
    html:`<div class="cuerpo"><div class="proceso"><ol>${pasos.map(p=>`<li>${p}</li>`).join("")}</ol></div>${borrador(["¿Menor?", nom], ["Inicio"].concat(Array.from({length:Math.max(vueltas + 1, 5)},(_,i)=>"Vuelta "+(i+1))), "")}</div>`,
    num: pideVueltas ? vueltas : fin,
    explica:`La condición se revisa antes de cada vuelta: ${traza} ${pideVueltas ? `Da ${vueltas} vuelta${vueltas===1?"":"s"}.` : `Al final vale ${fin}.`}` };
}

/* ========= 5. El paso equivocado ========= */
// Cada contexto: quién, qué cuenta (caja), cada cuánto (unidad = caja contador)
const CONTEXTOS = [
  { q:"Luis", caja:"dinero", cont:"semanas", ya:i=>`ya tenía $${i}`, cada:a=>`guarda $${a} cada semana`, dur:s=>`durante ${s} semanas` },
  { q:"Sofía", caja:"páginas", cont:"días", ya:i=>`ya había leído ${i} páginas`, cada:a=>`lee ${a} páginas cada día`, dur:s=>`durante ${s} días` },
  { q:"El equipo azul", caja:"puntos", cont:"rondas", ya:i=>`ya tenía ${i} puntos`, cada:a=>`gana ${a} puntos en cada ronda`, dur:s=>`durante ${s} rondas` },
  { q:"Dani", caja:"vasos", cont:"horas", ya:i=>`ya había tomado ${i} vasos de agua`, cada:a=>`toma ${a} vasos cada hora`, dur:s=>`durante ${s} horas` },
];
function tError(error){
  const x = elige(CONTEXTOS), i = ent(2, 9), a = ent(2, 6), s = ent(3, 6);
  const ok = [`Guarda ${N(i)} en ${C(x.caja)}.`, `Guarda ${N(0)} en ${C(x.cont)}.`, `Repite ${N(s)} veces los pasos 4 y 5:`, `Suma ${N(a)} a ${C(x.caja)}.`, `Suma ${N(1)} a ${C(x.cont)}.`];
  const pasos = [...ok]; let caja = i + a*s, cont = s, porque;
  if (error === 0){ pasos[0] = `Guarda ${N(0)} en ${C(x.caja)}.`; caja = a*s; porque = `debía empezar con lo que ya tenía (${i}), no con 0`; }
  if (error === 1){ pasos[1] = `Guarda ${N(1)} en ${C(x.cont)}.`; cont = s + 1; porque = `el contador debía empezar en 0; empezando en 1 cuenta una de más`; }
  if (error === 2){ pasos[2] = `Repite ${N(s-1)} veces los pasos 4 y 5:`; caja = i + a*(s-1); cont = s - 1; porque = `debía repetir ${s} veces, no ${s-1}`; }
  if (error === 3){ pasos[3] = `Guarda ${N(a)} en ${C(x.caja)}.`; caja = a; porque = `debía decir “suma”: “guarda” borra lo que había en cada vuelta`; }
  if (error === 4){ pasos[4] = `Suma ${N(1)} a ${C(x.caja)}.`; caja = i + a*s + s; cont = 0; porque = `el 1 de cada vuelta debía ir a ${C(x.cont)}, no a ${C(x.caja)}`; }
  const lis = pasos.map((p,k)=>`<li${k>=3?' class="dentro"':""}>${p}</li>`).join("");
  return { tipo:"El paso equivocado", preg:"Este proceso tiene un paso equivocado. ¿Cuál es?",
    html:`<p class="objetivo"><b>Objetivo:</b> ${x.q} ${x.ya(i)} y ${x.cada(a)} ${x.dur(s)}. El proceso debía calcular cuánto lleva al final en ${C(x.caja)} y contar en ${C(x.cont)} cuántas ${x.cont} pasaron.</p>` +
      `<div class="cuerpo"><div class="proceso"><ol>${lis}</ol></div>${borrador([x.caja, x.cont], ["Inicio"].concat(Array.from({length:s},(_,k)=>"Vuelta "+(k+1))), "")}</div>` +
      `<div class="ficha"><span>Al final quedó: ${C(x.caja)} = <span class="rojo">${caja}</span>, ${C(x.cont)} = <span class="rojo">${cont}</span></span><span>Debía quedar: ${C(x.caja)} = <b>${i + a*s}</b>, ${C(x.cont)} = <b>${s}</b></span></div>`,
    ops:["Paso 1","Paso 2","Paso 3","Paso 4","Paso 5"], correcta: error,
    explica:`El paso ${error+1} no hace lo que dice el objetivo: ${porque}. Los demás pasos sí coinciden con el objetivo.` };
}

/* ========= Armar un intento de 10 ========= */
// 3 + 1 + 2 + 2 + 2. En "¿Cuántas vueltas?" la mitad pide las vueltas y la otra el valor final;
// en "El paso equivocado" los dos errores son distintos.
const RECETA = [tFinal, tFinal, tFinal, tMitad, tRepetir, tRepetir, tVueltas, tVueltas, tError, tError];
const APRUEBA = 9;   // regla de todos los cursos: 90 %
let actuales = [];

  function intento(semilla) {
    rnd = mulberry32(semilla)
  const reparto = new Map([[tVueltas, revuelve([true, false])], [tError, revuelve([0,1,2,3,4]).slice(0, 2)]]);
      return revuelve(RECETA).map(t => reparto.has(t) ? t(reparto.get(t).pop()) : t())
  }
  return { intento }
}
