// GENERADO por scripts/importar-ejercicios.mjs desde
// cursos/logica-1-razonamiento/lecciones/04-si-entonces-si-no/ejercicios/reglas.html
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
const VF = v => `<span class="vf ${v?"V":"F"}">${v?"V":"F"}</span>`;

const may = t => t[0].toUpperCase() + t.slice(1);
const K = t => `<b class="c">${t}</b>`;

/* ========= 1. ¿Qué camino toma? ========= */
// [condición, acción si V, acción si no]
const CAMINOS = [
  ["la alberca está abierta", "nadas", "sales a correr"],
  ["hay leche", "haces licuado", "haces café"],
  ["el camión pasa a tiempo", "llegas a las 8", "tomas un taxi"],
  ["la panadería está abierta", "compras pan", "compras tortillas"],
  ["tienes más de 100 pesos", "pides pizza", "cenas quesadillas"],
  ["el semáforo está en verde", "avanzas", "te detienes"],
  ["terminaste la tarea", "juegas videojuegos", "sigues con la tarea"],
  ["hay internet", "ves una película", "lees un libro"],
];
// [parte 1, operador, parte 2, acción si V, acción si no]
const CAMINOS2 = [
  ["tienes boleto", "AND", "llegaste a tiempo", "entras a la función", "esperas la siguiente"],
  ["eres estudiante", "OR", "tienes más de 60 años", "pagas con descuento", "pagas precio completo"],
  ["hace sol", "AND", "tienes tiempo libre", "sales al parque", "te quedas en casa"],
  ["está nublado", "OR", "dijeron que va a llover", "llevas paraguas", "lo dejas en casa"],
];
function valores(op, quiero){
  for (const [a,b] of revuelve([[true,true],[true,false],[false,true],[false,false]]))
    if ((op==="AND" ? a && b : a || b) === quiero) return [a,b];
}
function tCamino(quiero){
  if (rnd() < 1/3){
    const r = elige(CAMINOS2), [a,b] = valores(r[1], quiero);
    return { tipo:"¿Qué camino toma?", preg:"Con estos datos, ¿qué haces?",
      html:`<div class="regla">${K("Si")} ${r[0]} ${K(r[1])} ${r[2]}, ${K("entonces")} ${r[3]}; ${K("si no")}, ${r[4]}.</div>` +
           `<div class="datos"><div class="dato">${VF(a)} ${may(r[0])}.</div><div class="dato">${VF(b)} ${may(r[2])}.</div></div>`,
      ops:[may(r[3]), may(r[4])], correcta: quiero ? 0 : 1,
      explica:`Primero la condición completa: con ${r[1]}, ${quiero ? "se cumple" : "no se cumple"}. ${quiero ? "Se toma el camino del entonces." : "Se toma el camino del si no."}` };
  }
  const r = elige(CAMINOS);
  return { tipo:"¿Qué camino toma?", preg:"Con este dato, ¿qué haces?",
    html:`<div class="regla">${K("Si")} ${r[0]}, ${K("entonces")} ${r[1]}; ${K("si no")}, ${r[2]}.</div>` +
         `<div class="datos"><div class="dato">${VF(quiero)} ${may(r[0])}.</div></div>`,
    ops:[may(r[1]), may(r[2])], correcta: quiero ? 0 : 1,
    explica: quiero ? "La condición es verdad: se toma el camino del entonces." : "La condición es falsa: se toma el camino del si no." };
}

/* ========= Reglas "si A, entonces B" (para 2 y 3) ========= */
const IMPL = [
  {a:"llueve", na:"no llueve", b:"llevas paraguas", nb:"no llevas paraguas", qa:"¿Llueve?", qb:"¿Llevas paraguas?"},
  {a:"es domingo", na:"no es domingo", b:"comes en casa de tu abuela", nb:"no comes en casa de tu abuela", qa:"¿Es domingo?", qb:"¿Comes en casa de tu abuela?"},
  {a:"hace frío", na:"no hace frío", b:"usas chamarra", nb:"no usas chamarra", qa:"¿Hace frío?", qb:"¿Usas chamarra?"},
  {a:"tienes examen", na:"no tienes examen", b:"estudias en la noche", nb:"no estudias en la noche", qa:"¿Tienes examen?", qb:"¿Estudias en la noche?"},
  {a:"vas al gimnasio", na:"no vas al gimnasio", b:"llevas tu toalla", nb:"no llevas tu toalla", qa:"¿Vas al gimnasio?", qb:"¿Llevas tu toalla?"},
  {a:"suena la alarma", na:"no suena la alarma", b:"te levantas", nb:"no te levantas", qa:"¿Suena la alarma?", qb:"¿Te levantas?"},
];
const reglaAB = r => `<div class="regla">${K("Si")} ${r.a}, ${K("entonces")} ${r.b}.</div>`;

/* ========= 2. ¿Qué caso rompe la regla? ========= */
function tRompe(){
  const r = elige(IMPL);
  const casos = revuelve([[r.a, r.b, false], [r.a, r.nb, true], [r.na, r.b, false], [r.na, r.nb, false]]);
  return { tipo:"¿Qué caso rompe la regla?", preg:"¿En cuál de estos casos NO se cumplió la regla?", html: reglaAB(r),
    ops: casos.map(c => `${may(c[0])} y ${c[1]}`), correcta: casos.findIndex(c => c[2]),
    explica:`La regla solo se rompe cuando la condición es verdad y la acción no ocurre: ${r.a} y ${r.nb}. Si ${r.na}, la regla no dice nada.` };
}

/* ========= 3. ¿Se puede concluir? ========= */
// quiero = true → la respuesta es "No se puede saber"
function tConcluir(quiero){
  const r = elige(IMPL), ops = ["Sí", "No", "No se puede saber"];
  const f = elige(quiero ? ["afirmaB", "niegaA"] : ["afirmaA", "niegaB"]); let hecho, preg, correcta, explica;
  if (f==="afirmaA"){ hecho = r.a; preg = r.qb; correcta = 0; explica = `La condición se cumple (${r.a}), así que la acción ocurre: sí.`; }
  if (f==="niegaB"){ hecho = r.nb; preg = r.qa; correcta = 1; explica = `Si ${r.a}, la regla diría que ${r.b}. Pero ${r.nb}, así que ${r.na}: no.`; }
  if (f==="afirmaB"){ hecho = r.b; preg = r.qa; correcta = 2; explica = `La regla no se lee al revés: puede ser por otra razón. No se puede saber.`; }
  if (f==="niegaA"){ hecho = r.na; preg = r.qb; correcta = 2; explica = `La regla solo dice qué pasa cuando ${r.a}. Si ${r.na}, no dice nada: no se puede saber.`; }
  return { tipo:"¿Se puede concluir?", preg:`La regla siempre se cumple. Hoy ${hecho}. ${preg}`, html: reglaAB(r), ops, correcta, explica };
}

/* ========= 4. Reglas en orden ========= */
const NOMBRES = ["Ana","Beto","Caro","Diego","Elena","Fer","Gabo","Irene","Luis","Mariana","Óscar","Paty"];
function tOrden(){
  const n = elige(NOMBRES), tipo = elige(["descuento","calificacion","tarifa"]);
  let lineas, ficha, ops, correcta, explica;
  if (tipo==="descuento"){
    const X = elige([400, 500, 1000]), compra = elige([X - 100, X, X, X + 100, X + 300]), socio = rnd() < .5;
    lineas = [`${K("1. Si")} compras <b>más de $${X}</b> → 10 % de descuento`, `${K("2. Si no, si")} eres socio → 5 %`, `${K("3. Si no")} → sin descuento`];
    ficha = [`Compra: <b>$${compra}</b>`, `¿Socio? <b>${socio ? "Sí" : "No"}</b>`];
    ops = ["10 %", "5 %", "Sin descuento"];
    correcta = compra > X ? 0 : socio ? 1 : 2;
    explica = compra > X ? `Compra más de $${X}: la regla 1 decide${socio ? ", aunque también sea socio" : ""}.`
            : `$${compra} no es más de $${X}${compra === X ? " (es igual)" : ""}. ${socio ? "Es socio: la regla 2 decide." : "No es socio: queda la regla 3."}`;
  }
  if (tipo==="calificacion"){
    const c = elige([6, 6.5, 7, 7.5, 8, 8.9, 9, 9.5, 10]);
    lineas = [`${K("1. Si")} sacas <b>9 o más</b> → Excelente`, `${K("2. Si no, si")} sacas <b>7 o más</b> → Aprobado`, `${K("3. Si no")} → Repetir`];
    ficha = [`Calificación: <b>${c}</b>`];
    ops = ["Excelente", "Aprobado", "Repetir"];
    correcta = c >= 9 ? 0 : c >= 7 ? 1 : 2;
    explica = c >= 9 ? `${c} es 9 o más: la regla 1 decide (también es 7 o más, pero ya decidió la 1).` : c >= 7 ? `${c} no llega a 9, pero es 7 o más: la regla 2 decide.` : `${c} no es 9 o más ni 7 o más: queda la regla 3.`;
  }
  if (tipo==="tarifa"){
    const e = elige([5, 11, 12, 30, 45, 59, 60, 70]);
    lineas = [`${K("1. Si")} tienes <b>menos de 12 años</b> → $40`, `${K("2. Si no, si")} tienes <b>60 años o más</b> → $50`, `${K("3. Si no")} → $80`];
    ficha = [`Edad: <b>${e} años</b>`];
    ops = ["$40", "$50", "$80"];
    correcta = e < 12 ? 0 : e >= 60 ? 1 : 2;
    explica = e < 12 ? `${e} es menos de 12: la regla 1 decide.` : e >= 60 ? `${e} no es menos de 12, pero es 60 o más: la regla 2 decide.` : `${e} no es menos de 12${e === 12 ? " (12 no cuenta)" : ""} ni 60 o más: queda la regla 3.`;
  }
  return { tipo:"Reglas en orden", preg:`¿Qué le toca a ${n}? Revisa las reglas de arriba abajo.`,
    html:`<div class="regla">${lineas.join("<br>")}</div><div class="ficha"><span><b>${n}</b></span>${ficha.map(f=>`<span>${f}</span>`).join("")}</div>`,
    ops, correcta, explica };
}

/* ========= 5. El camino de Cuadri ========= */
const PREGS = ["¿Es fin de semana?", "¿Hace sol?", "¿Tienes tarea?", "¿Hay dinero?", "¿Llueve?", "¿Tienes hambre?", "¿Es de noche?"];
function tCuadri(){
  const [p1, p2, p3] = revuelve(PREGS).slice(0, 3), v = [rnd()<.5, rnd()<.5, rnd()<.5];
  const salida = v[0] ? (v[1] ? "A" : "B") : (v[2] ? "C" : "D");
  const lin = (x1,y1,x2,y2) => `<path d="M ${x1} ${y1} L ${x2} ${y2}" stroke="#13294b" stroke-width="5" stroke-linecap="round"/>`;
  const letrero = (x, y, t) => `<rect x="${x-95}" y="${y-16}" width="190" height="32" rx="6" fill="#fff8e6" stroke="#c9a227" stroke-width="2"/><text x="${x}" y="${y+6}" text-anchor="middle" font-size="15" font-weight="700" fill="#13294b">${t}</text>`;
  const et = (x, y, t, a) => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="13" font-weight="700" fill="#b45309">${t}</text>`;
  const sal = (x, l) => `<circle cx="${x}" cy="34" r="20" fill="#13294b"/><text x="${x}" y="41" text-anchor="middle" font-size="20" font-weight="800" fill="#fff">${l}</text>`;
  const svg = `<svg viewBox="0 0 560 330" width="100%" style="max-width:560px;display:block;margin:6px 0 10px;font-family:Segoe UI,Arial">` +
    lin(280,320,280,250) + lin(280,250,140,165) + lin(280,250,420,165) + lin(140,165,70,54) + lin(140,165,210,54) + lin(420,165,350,54) + lin(420,165,490,54) +
    et(195,215,"SI (V)","end") + et(365,215,"SI NO (F)","start") + et(95,112,"SI","end") + et(185,112,"SI NO","start") + et(375,112,"SI","end") + et(465,112,"SI NO","start") +
    letrero(280,262,p1) + letrero(140,177,p2) + letrero(420,177,p3) + sal(70,"A") + sal(210,"B") + sal(350,"C") + sal(490,"D") +
    `<text x="292" y="314" text-anchor="start" font-size="13" fill="#6b7280">← Cuadri empieza aquí</text></svg>`;
  const datos = `<div class="datos">${[p1,p2,p3].map((p,i)=>`<div class="dato">${VF(v[i])} ${p.slice(1,-1)}</div>`).join("")}</div>`;
  const camino = v[0] ? `“${p1.slice(1,-1)}” es V: va a la izquierda. “${p2.slice(1,-1)}” es ${v[1]?"V":"F"}: va a la ${v[1]?"izquierda":"derecha"}.`
                      : `“${p1.slice(1,-1)}” es F: va a la derecha. “${p3.slice(1,-1)}” es ${v[2]?"V":"F"}: va a la ${v[2]?"izquierda":"derecha"}.`;
  return { tipo:"El camino de Cuadri", preg:"En cada letrero, Cuadri va a la izquierda si la respuesta es V y a la derecha si es F. ¿A qué salida llega?",
    html: svg + datos, ops:["A","B","C","D"], correcta:["A","B","C","D"].indexOf(salida), explica: camino + ` Llega a ${salida}. El otro letrero ni lo revisa.` };
}

/* ========= Armar un intento de 10 ========= */
// 3 + 2 + 2 + 2 + 1. En "¿Qué camino?" y "¿Se puede concluir?" se reparten las respuestas para que no se pueda adivinar.
const RECETA = [tCamino, tCamino, tCamino, tRompe, tRompe, tConcluir, tConcluir, tOrden, tOrden, tCuadri];
const APRUEBA = 9;   // regla de todos los cursos: 90 %
let actuales = [];

  function intento(semilla) {
    rnd = mulberry32(semilla)
  const reparto = new Map([[tCamino, revuelve([true, false, rnd() < .5])], [tConcluir, revuelve([true, false])]]);
      return revuelve(RECETA).map(t => reparto.has(t) ? t(reparto.get(t).pop()) : t())
  }
  return { intento }
}
