// GENERADO por scripts/importar-ejercicios.mjs desde
// cursos/logica-1-razonamiento/lecciones/05-deducir-y-descartar/ejercicios/deduccion.html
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

const B = t => `<b>${t}</b>`;
const permutaciones = arr => arr.length <= 1 ? [arr] : arr.flatMap((x,i) => permutaciones([...arr.slice(0,i), ...arr.slice(i+1)]).map(p => [x, ...p]));
const NOMBRES = ["Ana","Beto","Caro","Dani","Elena","Fer","Gabo","Irene","Luis","Mariana","Óscar","Paty"];

/* ========= 1. Adivina el número ========= */
const PISTAS_NUM = [
  { t: () => "Es par.", f: n => n % 2 === 0 },
  { t: () => "Es impar.", f: n => n % 2 === 1 },
  ...[5, 8, 10, 12, 15].map(k => ({ t: () => `Es mayor que ${k}.`, f: n => n > k })),
  ...[6, 10, 13, 16].map(k => ({ t: () => `Es menor que ${k}.`, f: n => n < k })),
  ...[3, 4, 5].map(k => ({ t: () => `Es múltiplo de ${k}.`, f: n => n % k === 0 })),
  ...[3, 5].map(k => ({ t: () => `No es múltiplo de ${k}.`, f: n => n % k !== 0 })),
  ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(d => ({ t: () => `No termina en ${d}.`, f: n => n % 10 !== d })),
];
function tNumero(){
  for (;;){
    const max = elige([12, 15, 20]), secreto = ent(1, max);
    let quedan = Array.from({length:max}, (_,i) => i + 1); const usadas = [], pasos = [];
    for (const p of revuelve(PISTAS_NUM)){
      if (!p.f(secreto)) continue;
      if (usadas.some(u => u.slice(0, 10) === p.t().slice(0, 10))) continue;   // no dos pistas del mismo tipo ("Es mayor que…")
      const nuevos = quedan.filter(p.f);
      if (nuevos.length === quedan.length) continue;
      if (quedan.length > 4 && quedan.length - nuevos.length < quedan.length / 3) continue;   // pistas que sí quitan opciones
      quedan = nuevos; usadas.push(p.t()); pasos.push(nuevos.slice());
      if (quedan.length === 1 || usadas.length === 4) break;
    }
    if (quedan.length !== 1 && quedan.length <= 3 && usadas.length < 5){
      // termina con "No es ..." para los que sobran
      for (const n of quedan.filter(x => x !== secreto)){ usadas.push(`No es el ${n}.`); quedan = quedan.filter(x => x !== n); pasos.push(quedan.slice()); }
    }
    if (quedan.length !== 1 || usadas.length < 3 || usadas.length > 5) continue;
    return { tipo:"Adivina el número", preg:`Pienso un número del 1 al ${max}. ¿Cuál es?`,
      html:`<div class="proceso"><ol>${usadas.map(u=>`<li>${u}</li>`).join("")}</ol></div>`,
      num: secreto, explica: usadas.map((u,i)=>`${u} Quedan: ${pasos[i].join(", ")}.`).join(" ") };
  }
}

/* ========= 2. Tabla de pistas ========= */
const CATEGORIAS = [
  { cosas:["perro","gato","pez"], no:(p,c)=>`${p} no tiene el ${c}.`, ni:(a,b,c)=>`Ni ${a} ni ${b} tienen el ${c}.`, preg:p=>`¿Qué mascota tiene ${p}?`, cab:"Mascota" },
  { cosas:["fresa","limón","chocolate"], no:(p,c)=>`${p} no pidió el helado de ${c}.`, ni:(a,b,c)=>`Ni ${a} ni ${b} pidieron el de ${c}.`, preg:p=>`¿De qué sabor es el helado de ${p}?`, cab:"Helado" },
  { cosas:["futbol","natación","basquetbol"], no:(p,c)=>`${p} no practica ${c}.`, ni:(a,b,c)=>`Ni ${a} ni ${b} practican ${c}.`, preg:p=>`¿Qué deporte practica ${p}?`, cab:"Deporte" },
  { cosas:["roja","azul","verde"], no:(p,c)=>`La mochila de ${p} no es ${c}.`, ni:(a,b,c)=>`Ni la mochila de ${a} ni la de ${b} es ${c}.`, preg:p=>`¿De qué color es la mochila de ${p}?`, cab:"Mochila" },
];
function tablaClic(filas, cols){
  return `<details class="borr" open><summary>Tabla de pistas (borrador: toca una casilla para poner ✕ o ✓; no se califica)</summary><table class="clic"><tr><th></th>${cols.map(c=>`<th>${c}</th>`).join("")}</tr>` +
    filas.map(f=>`<tr><td class="et">${f}</td>${cols.map(()=>`<td class="m"></td>`).join("")}</tr>`).join("") + `</table></details>`;
}
// Tabla que se califica (2026-11-30): el alumno pone ✓ en lo que tiene cada quien; las ✕ son libres.
function tablaResolver(filas, cols, sol){
  return `<div class="borr resolver"><div class="tit-tabla">Tabla de pistas · toca una casilla: ✕, luego ✓</div><table class="clic"><tr><th></th>${cols.map(c=>`<th>${c}</th>`).join("")}</tr>` +
    filas.map((f,i)=>`<tr><td class="et">${f}</td>${cols.map((_,c)=>`<td class="m${sol[i]===c?" sol":""}" data-c="${c}"></td>`).join("")}</tr>`).join("") + `</table></div>`;
}
function tTabla(necesitaPalomita){
  for (let intento = 0; intento < 400; intento++){
    const cat = elige(CATEGORIAS), gente = revuelve(NOMBRES).slice(0, 3), sol = revuelve([0,1,2]);   // sol[i] = cosa de la persona i
    const todas = permutaciones([0,1,2]);
    // pistas candidatas: negativas verdaderas, sueltas o de a dos con la misma cosa
    const negs = []; for (let i=0;i<3;i++) for (let c=0;c<3;c++) if (sol[i]!==c) negs.push([i,c]);
    const cand = negs.map(n => ({ txt: cat.no(gente[n[0]], cat.cosas[n[1]]), ok: p => p[n[0]] !== n[1], par:[n] }));
    for (let c=0;c<3;c++){ const q = [0,1,2].filter(i=>sol[i]!==c); cand.push({ txt: cat.ni(gente[q[0]], gente[q[1]], cat.cosas[c]), ok: p => p[q[0]]!==c && p[q[1]]!==c, par:q.map(i=>[i,c]) }); }
    let quedan = todas; const usadas = [];
    for (const p of revuelve(cand)){
      const nuevos = quedan.filter(p.ok); if (nuevos.length === quedan.length) continue;
      quedan = nuevos; usadas.push(p);
      if (quedan.length === 1) break;
    }
    if (quedan.length !== 1 || usadas.length > 4) continue;
    // ¿se resuelve solo con ✕ (cada fila termina con 2 ✕) o hace falta "una ✓ tacha su columna"?
    const tachas = new Set(usadas.flatMap(u => u.par.map(x => x.join())));
    const soloTachas = [0,1,2].every(i => [0,1,2].filter(c => tachas.has(i+","+c)).length === 2);
    if (necesitaPalomita === soloTachas) continue;
    return { tipo:"Tabla de pistas", preg:`Cada quien tiene una cosa distinta. Resuelve la tabla: pon ✓ en lo que tiene cada quien.`,
      html:`<div class="cuerpo"><div class="proceso"><b>Pistas</b><ol>${revuelve(usadas).map(u=>`<li>${u.txt}</li>`).join("")}</ol></div>${tablaResolver(gente, cat.cosas, sol)}</div>`,
      tabla: sol, solTxt: gente.map((p,i)=>`${p}, ${cat.cosas[sol[i]]}`).join(" · "),
      explica:`Pon ✕ con cada pista. ${soloTachas ? "Cada fila se queda con una sola casilla libre." : "Cuando una fila se queda con una casilla, pon ✓ y tacha el resto de su columna."}` };
  }
  return tTabla(!necesitaPalomita);
}

/* ========= 3. Si es mentira, ¿qué es cierto? ========= */
const TODOS = [
  { pl:"los vasos", sg:"vaso", m:true, p:"están limpios", s:"está limpio" },
  { pl:"los alumnos", sg:"alumno", m:true, p:"entregaron la tarea", s:"entregó la tarea" },
  { pl:"las luces", sg:"luz", m:false, p:"están apagadas", s:"está apagada" },
  { pl:"los boletos", sg:"boleto", m:true, p:"se vendieron", s:"se vendió" },
  { pl:"las ventanas", sg:"ventana", m:false, p:"están cerradas", s:"está cerrada" },
];
const NADIE = [["llegó tarde","llegaron tarde"],["reprobó el examen","reprobaron el examen"],["trajo paraguas","trajeron paraguas"],["vio la película","vieron la película"]];
const SIMPLE = [["La tienda está abierta.","La tienda está cerrada."],["El foco está prendido.","El foco está apagado."],["Hoy hay clase.","Hoy no hay clase."],["El pastel tiene nueces.","El pastel no tiene nueces."]];
const DOS = [["vinieron a la fiesta","vino a la fiesta","faltó a la fiesta","faltaron a la fiesta"],["trajeron pastel","trajo pastel","no trajo pastel","no trajeron pastel"],["aprobaron el examen","aprobó el examen","no aprobó el examen","no aprobaron el examen"]];
function tMentira(){
  const tipo = elige(["simple","todos","todos","nadie","and","or"]); let frase, ops, explica;
  if (tipo === "simple"){ const s = elige(SIMPLE); frase = s[0]; ops = [s[1], s[0], "No se puede saber."];
    explica = "Si la frase es mentira, lo cierto es lo contrario."; }
  if (tipo === "todos"){ const s = elige(TODOS), un = s.m ? "un" : "una", ning = s.m ? "Ningún" : "Ninguna";
    frase = `Todos ${s.pl} ${s.p}.`.replace("Todos las", "Todas las");
    ops = [`Al menos ${un} ${s.sg} no ${s.s}.`, `${ning} ${s.sg} ${s.s}.`, frase];
    explica = `Para que “todos” sea mentira basta con que falle uno. No sabemos si fallan todos.`; }
  if (tipo === "nadie"){ const s = elige(NADIE); frase = `Nadie ${s[0]}.`;
    ops = [`Al menos una persona ${s[0]}.`, `Todos ${s[1]}.`, frase];
    explica = `Si “nadie” es mentira, al menos uno sí. No sabemos si fueron todos.`; }
  if (tipo === "and"){ const [a,b] = revuelve(NOMBRES).slice(0,2), s = elige(DOS); frase = `${a} AND ${b} ${s[0]}.`;
    ops = [`Al menos uno de los dos ${s[2]}.`, `Los dos ${s[3]}.`, `Los dos ${s[0]}.`];
    explica = `Una condición AND es falsa si falla al menos una parte. No sabemos si fallan las dos.`; }
  if (tipo === "or"){ const [a,b] = revuelve(NOMBRES).slice(0,2), s = elige(DOS); frase = `${a} OR ${b} ${s[1]}.`;
    ops = [`Ninguno de los dos ${s[1]}.`, `${a} ${s[1]} y ${b} no.`, `Los dos ${s[0]}.`];
    explica = `Una condición OR es falsa solo cuando fallan las dos partes: ninguno de los dos.`; }
  const orden = revuelve([0,1,2]);
  return { tipo:"Si es mentira, ¿qué es cierto?", preg:"Esta frase es <u>mentira</u>. ¿Qué es seguro?",
    html:`<div class="frase">“${frase}”</div>`, ops: orden.map(i => ops[i]), correcta: orden.indexOf(0), explica };
}

/* ========= 4. Ordenar con pistas ========= */
const FILAS = [
  { intro:"Cuatro amigos hicieron fila para comprar tortillas.", antes:(a,b)=>`${a} llegó antes que ${b}.`, desp:(a,b)=>`${a} llegó después que ${b}.`, pri:a=>`${a} llegó en primer lugar.`, ult:a=>`${a} llegó en último lugar.`, nopri:a=>`${a} no llegó en primer lugar.`, noult:a=>`${a} no llegó en último lugar.`, preg:k=>`¿Quién quedó en el lugar ${k} de la fila?` },
  { intro:"Cuatro amigos corrieron una carrera.", antes:(a,b)=>`${a} cruzó la meta antes que ${b}.`, desp:(a,b)=>`${a} cruzó la meta después que ${b}.`, pri:a=>`${a} ganó la carrera.`, ult:a=>`${a} llegó en último lugar.`, nopri:a=>`${a} no ganó.`, noult:a=>`${a} no llegó en último lugar.`, preg:k=>`¿Quién llegó en el lugar ${k}?` },
];
function tOrdenar(){
  for (;;){
    const ctx = elige(FILAS), gente = revuelve(NOMBRES).slice(0, 4), sol = revuelve([0,1,2,3]);   // sol = personas en orden
    const pos = i => sol.indexOf(i);
    const cand = [];
    for (let a=0;a<4;a++) for (let b=0;b<4;b++) if (a!==b && pos(a) < pos(b)) {
      cand.push({ txt: ctx.antes(gente[a], gente[b]), ok: p => p.indexOf(a) < p.indexOf(b) });
      cand.push({ txt: ctx.desp(gente[b], gente[a]), ok: p => p.indexOf(a) < p.indexOf(b) });
    }
    for (let a=0;a<4;a++){
      if (pos(a) === 0) cand.push({ txt: ctx.pri(gente[a]), ok: p => p[0] === a }); else cand.push({ txt: ctx.nopri(gente[a]), ok: p => p[0] !== a });
      if (pos(a) === 3) cand.push({ txt: ctx.ult(gente[a]), ok: p => p[3] === a }); else cand.push({ txt: ctx.noult(gente[a]), ok: p => p[3] !== a });
    }
    let quedan = permutaciones([0,1,2,3]); const usadas = [];
    for (const c of revuelve(cand)){
      const nuevos = quedan.filter(c.ok); if (nuevos.length === quedan.length) continue;
      quedan = nuevos; usadas.push(c.txt); if (quedan.length === 1) break;
    }
    if (quedan.length !== 1 || usadas.length < 3 || usadas.length > 5) continue;
    const k = elige([1, 2, 2, 3, 3, 4]);
    return { tipo:"Ordenar con pistas", preg: ctx.preg(k),
      html:`<p class="objetivo">${ctx.intro}</p><div class="proceso"><b>Pistas</b><ol>${usadas.map(u=>`<li>${u}</li>`).join("")}</ol></div>`,
      ops: gente.slice(), correcta: sol[k-1],
      explica:`Pon primero lo seguro y luego acomoda lo demás. Orden: ${sol.map((i,n)=>`${n+1}. ${gente[i]}`).join(" · ")}.` };
  }
}

/* ========= 5. ¿Quién miente? ========= */
function tMiente(){
  for (;;){
    const gente = revuelve(NOMBRES).slice(0, 3);
    // frases posibles de la persona i: [texto, ¿es verdad si el culpable es c?]
    const frases = i => {
      const otros = [0,1,2].filter(j => j !== i), r = [["Yo no fui.", c => c !== i]];
      otros.forEach(j => { r.push([`Fue ${gente[j]}.`, c => c === j]); r.push([`${gente[j]} no fue.`, c => c !== j]); });
      return r;
    };
    const dichos = [0,1,2].map(i => elige(frases(i)));
    const posibles = [0,1,2].filter(c => dichos.filter(d => !d[1](c)).length === 1);
    if (posibles.length !== 1) continue;
    const c = posibles[0], mentiroso = dichos.findIndex(d => !d[1](c));
    const otrosCasos = [0,1,2].filter(x => x !== c).map(x => { const m = dichos.filter(d => !d[1](x)).length; return `si hubiera sido ${gente[x]}, ${m === 0 ? "nadie mentiría" : `mentirían ${m}`}`; }).join("; ");
    return { tipo:"¿Quién miente?", preg:"Alguien se comió la galleta de Cuadri. Cada quien dijo una frase y <u>solo una persona miente</u>. ¿Quién se comió la galleta?",
      html:`<div class="dichos">${dichos.map((d,i)=>`<div class="dicho"><b>${gente[i]}:</b> “${d[0]}”</div>`).join("")}</div>`,
      ops: gente.slice(), correcta: c,
      explica:`Prueba cada caso. Si fue ${gente[c]}, solo miente ${gente[mentiroso]}; ${otrosCasos}. Fue ${gente[c]}.` };
  }
}

/* ========= Armar un intento de 10 ========= */
// 2 + 3 + 2 + 2 + 1. En "Tabla de pistas" hay de las que se resuelven solo con ✕ y de las que necesitan
// "una ✓ tacha su columna".
const RECETA = [tNumero, tNumero, tTabla, tTabla, tTabla, tMentira, tMentira, tOrdenar, tOrdenar, tMiente];
const APRUEBA = 9;   // regla de todos los cursos: 90 %
let actuales = [];

  function intento(semilla) {
    rnd = mulberry32(semilla)
  const reparto = new Map([[tTabla, revuelve([true, false, rnd() < .5])]]);
      return revuelve(RECETA).map(t => reparto.has(t) ? t(reparto.get(t).pop()) : t())
  }
  return { intento }
}
