// GENERADO por scripts/importar-ejercicios.mjs desde
// cursos/logica-1-razonamiento/lecciones/03-verdadero-o-falso/ejercicios/condiciones.html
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
const SINO = ["Sí se cumple", "No se cumple"];

/* ========= 1. ¿Sirve como condición? (banco fijo) ========= */
const FRASES = [
  ["El Sol sale por el este.", "V"], ["Una semana tiene siete días.", "V"], ["El agua se congela a 0 °C.", "V"],
  ["Un triángulo tiene tres lados.", "V"], ["La Luna gira alrededor de la Tierra.", "V"], ["Diez es mayor que tres.", "V"],
  ["Un año tiene 15 meses.", "F"], ["Los peces respiran fuera del agua.", "F"], ["Cinco más cinco es once.", "F"],
  ["Un cuadrado tiene cinco lados.", "F"], ["Las arañas tienen seis patas.", "F"], ["El hielo está caliente.", "F"],
  ["¿Cuántos años tienes?", "N"], ["¿Ya comiste?", "N"], ["¿Dónde está la estación?", "N"],
  ["¡Apaga la luz!", "N"], ["Cierra la ventana, por favor.", "N"], ["¡Corre!", "N"], ["Pásame la sal.", "N"], ["¿Qué hora es?", "N"],
];
function tSirve(){
  const [f, v] = elige(FRASES);
  const ops = ["Verdadera", "Falsa", "No es V ni F"];
  const correcta = {V:0, F:1, N:2}[v];
  const explica = v==="N" ? "Es una pregunta o una orden: no se puede decir si es verdadera o falsa, así que no sirve como condición."
                          : `Se puede revisar: es ${v==="V" ? "verdadera" : "falsa"}.`;
  return { tipo:"¿Sirve como condición?", preg:"¿Esta frase es verdadera, falsa, o no es ninguna de las dos?",
    html:`<div class="frase">${f}</div>`, ops, correcta, explica };
}

/* ========= Frases cotidianas para AND / OR ========= */
// [resultado, parte 1, parte 2] — partes en segunda persona
const REGLAS = [
  ["Puedes ver la tele", "terminaste la tarea", "es antes de las 9"],
  ["Sales al parque", "hace sol", "tienes tiempo libre"],
  ["Te dan el descuento", "eres estudiante", "tienes más de 60 años"],
  ["Pides pizza", "hay dinero", "nadie cocinó"],
  ["Vas a la fiesta", "te invitaron", "terminaste tus pendientes"],
  ["Llevas paraguas", "está nublado", "dijeron que va a llover"],
  ["Entras al concierto", "tienes boleto", "llegas antes de las 8"],
  ["Tomas el camión", "llueve", "vas tarde"],
];
function regla(op, r, no1, no2){
  const p = (t, no) => no ? `<b class="c">NO</b> ${t}` : t;
  return `<div class="regla">${r[0]} si ${p(r[1], no1)} <b class="c">${op}</b> ${p(r[2], no2)}.</div>`;
}
const datos = (r, a, b) => `<div class="datos"><div class="dato">${VF(a)} ${r[1][0].toUpperCase()+r[1].slice(1)}.</div><div class="dato">${VF(b)} ${r[2][0].toUpperCase()+r[2].slice(1)}.</div></div>`;

// Elige valores para que salga la respuesta pedida (así se equilibran sí y no)
function valores(op, no1, no2, quiero){
  const casos = revuelve([[true,true],[true,false],[false,true],[false,false]]);
  for (const [a,b] of casos){
    const x = no1 ? !a : a, y = no2 ? !b : b;
    if ((op==="AND" ? x && y : x || y) === quiero) return [a,b];
  }
}

/* ========= 2. Condición AND / OR ========= */
function tAndOr(quiero){
  const r = elige(REGLAS), op = elige(["AND","OR"]);
  const [a,b] = valores(op, false, false, quiero);
  const explica = op==="AND" ? `La condición AND pide las dos. ${a&&b ? "Las dos son V: se cumple." : "Al menos una es F: no se cumple."}`
                             : `La condición OR se cumple con una. ${a||b ? "Al menos una es V: se cumple." : "Las dos son F: no se cumple."}`;
  return { tipo:`Condición ${op}`, preg:"¿Se cumple la condición?", html: regla(op, r) + datos(r, a, b),
    ops: SINO, correcta: quiero ? 0 : 1, explica };
}

/* ========= 3. Con NO ========= */
function tNo(quiero){
  const r = elige(REGLAS), op = elige(["AND","OR"]);
  const no1 = rnd() < .5, no2 = !no1;
  const [a,b] = valores(op, no1, no2, quiero);
  const x = no1 ? !a : a, y = no2 ? !b : b;
  const parte = (t, no, v, w) => no ? `“NO ${t}” es ${w?"V":"F"} (porque “${t}” es ${v?"V":"F"})` : `“${t}” es ${v?"V":"F"}`;
  const explica = `${parte(r[1], no1, a, x)}; ${parte(r[2], no2, b, y)}. Con ${op}, ${quiero ? "se cumple" : "no se cumple"}.`;
  return { tipo:"Con NO", preg:"¿Se cumple la condición?", html: regla(op, r, no1, no2) + datos(r, a, b),
    ops: SINO, correcta: quiero ? 0 : 1, explica };
}

/* ========= 4. El foco ========= */
function interruptor(x, y, on){
  return `<circle cx="${x}" cy="${y}" r="5" fill="#13294b"/><circle cx="${x+60}" cy="${y}" r="5" fill="#13294b"/>` +
    `<line x1="${x}" y1="${y}" x2="${on ? x+60 : x+48}" y2="${on ? y : y-34}" stroke="${on ? "#16a34a" : "#dc2626"}" stroke-width="6" stroke-linecap="round"/>` +
    `<text x="${x+30}" y="${y+28}" text-anchor="middle" font-size="14" fill="#6b7280">${on ? "encendido" : "apagado"}</text>`;
}
function foco(x, y){
  return `<circle cx="${x}" cy="${y}" r="22" fill="#fff" stroke="#13294b" stroke-width="3"/><path d="M ${x-10} ${y+22} L ${x+10} ${y+22} L ${x+8} ${y+34} L ${x-8} ${y+34} Z" fill="#9ca3af" stroke="#13294b" stroke-width="2"/>` +
    `<text x="${x}" y="${y+6}" text-anchor="middle" font-size="18" font-weight="800" fill="#c9a227">?</text>`;
}
function tFoco(quiero){
  const fila = rnd() < .5;   // fila = AND, lado a lado = OR
  const [a,b] = valores(fila ? "AND" : "OR", false, false, quiero);
  const L = 'stroke="#13294b" stroke-width="3" fill="none"';
  let svg;
  if (fila){
    svg = `<svg width="520" height="150" viewBox="0 0 520 150">
      <rect x="20" y="50" width="26" height="54" rx="4" ${L}/><text x="33" y="84" text-anchor="middle" font-size="16">+</text>
      <path d="M 33 50 L 33 30 L 110 30 M 170 30 L 250 30 M 310 30 L 420 30 L 420 48 M 420 104 L 420 130 L 33 130 L 33 104" ${L}/>
      ${interruptor(110,30,a)}${interruptor(250,30,b)}${foco(420,70)}</svg>`;
  } else {
    svg = `<svg width="520" height="190" viewBox="0 0 520 190">
      <rect x="20" y="70" width="26" height="54" rx="4" ${L}/><text x="33" y="104" text-anchor="middle" font-size="16">+</text>
      <path d="M 33 70 L 33 30 L 170 30 M 230 30 L 300 30 L 300 100 M 110 30 L 110 100 L 170 100 M 230 100 L 300 100 M 300 30 L 420 30 L 420 68 M 420 124 L 420 170 L 33 170 L 33 124" ${L}/>
      ${interruptor(170,30,a)}${interruptor(170,100,b)}${foco(420,90)}</svg>`;
  }
  const explica = fila ? `Los interruptores están en fila (como AND): el foco solo prende si los dos están encendidos.`
                       : `Los interruptores están lado a lado (como OR): basta con uno encendido.`;
  return { tipo:"El foco", preg:`Los interruptores están ${fila ? "en fila" : "lado a lado"}. ¿Prende el foco?`, html: svg,
    ops: ["Sí prende", "No prende"], correcta: quiero ? 0 : 1, explica };
}

/* ========= 5. Regla con datos ========= */
const NOMBRES = ["Ana","Beto","Caro","Diego","Elena","Fer","Gabo","Irene","Luis","Mariana","Óscar","Paty"];
function tDatos(quiero){
  for (;;){
    const tipo = elige(["edad-boleto","altura-adulto","promedio-faltas"]);
    const n = elige(NOMBRES); let txt, ficha, cumple, explica;
    if (tipo==="edad-boleto"){
      const edad = elige([15,16,17,18,18,19,22,30]), boleto = rnd()<.6;
      txt = `Entra a la función si tiene <b>18 años o más</b> <b class="c">AND</b> trae boleto.`;
      ficha = [`Edad: <b>${edad}</b>`, `¿Trae boleto? <b>${boleto?"Sí":"No"}</b>`];
      const p1 = edad>=18; cumple = p1 && boleto;
      explica = `“18 o más”: ${p1?"V":"F"}${edad===18?" (18 sí cuenta)":""}. “Trae boleto”: ${boleto?"V":"F"}. AND pide las dos.`;
    }
    if (tipo==="altura-adulto"){
      const alt = elige([110,115,118,120,120,125,135]), adulto = rnd()<.4;
      txt = `Sube al juego si mide <b>120 cm o más</b> <b class="c">OR</b> va con un adulto.`;
      ficha = [`Estatura: <b>${alt} cm</b>`, `¿Va con un adulto? <b>${adulto?"Sí":"No"}</b>`];
      const p1 = alt>=120; cumple = p1 || adulto;
      explica = `“120 cm o más”: ${p1?"V":"F"}${alt===120?" (120 sí cuenta)":""}. “Va con un adulto”: ${adulto?"V":"F"}. OR se cumple con una.`;
    }
    if (tipo==="promedio-faltas"){
      const prom = elige([7.5,8,8.5,9,9.5]), faltas = elige([0,1,2,3,4,5]);
      txt = `Exenta el examen si tiene promedio de <b>9 o más</b> <b class="c">AND</b> <b class="c">NO</b> tiene más de 3 faltas.`;
      ficha = [`Promedio: <b>${prom}</b>`, `Faltas: <b>${faltas}</b>`];
      const p1 = prom>=9, p2 = !(faltas>3); cumple = p1 && p2;
      explica = `“9 o más”: ${p1?"V":"F"}. “Más de 3 faltas”: ${faltas>3?"V":"F"}, así que “NO tiene más de 3 faltas”: ${p2?"V":"F"}. AND pide las dos.`;
    }
    if (cumple !== quiero) continue;
    return { tipo:"Regla con datos", preg:`¿${n} cumple la regla?`,
      html:`<div class="regla">${txt}</div><div class="ficha"><span><b>${n}</b></span>${ficha.map(f=>`<span>${f}</span>`).join("")}</div>`,
      ops: ["Sí cumple", "No cumple"], correcta: quiero ? 0 : 1, explica };
  }
}

/* ========= Armar un intento de 10 ========= */
// 1 + 3 + 2 + 2 + 2. En los tipos de sí/no, la mitad de las respuestas es "sí" y la otra mitad "no".
const RECETA = [tSirve, tAndOr, tAndOr, tAndOr, tNo, tNo, tFoco, tFoco, tDatos, tDatos];
const APRUEBA = 9;   // regla de todos los cursos: 90 %
let actuales = [];

  function intento(semilla) {
    rnd = mulberry32(semilla)
  // 9 ejercicios de sí/no: 4 o 5 con "sí", repartidos al azar
  const si = revuelve([true,true,true,true,false,false,false,false, rnd()<.5]);
  let k = 0;
      return revuelve(RECETA).map(t => t === tSirve ? t() : t(si[k++]))
  }
  return { intento }
}
