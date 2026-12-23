// GENERADO por scripts/importar-ejercicios.mjs desde
// cursos/logica-4-python/lecciones/01-de-pseudocodigo-a-python/ejercicios/ejercicios.html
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

/* ========= py.js (Python de verdad con Pyodide) ========= */
// py.js — Nivel 4 de Lógica para pensar mejor. Python de verdad dentro de la página, con Pyodide (MPL-2.0) desde jsDelivr.
//   await cargarPython()       → carga Pyodide (la primera vez descarga unos MB; luego el navegador lo guarda)
//   py(codigo, entradas, extra) → corre el código y devuelve { salida, lineas, error, linea, mensaje }
//       entradas: lo que "escribe la persona" en cada input() (en orden); los mensajes de input() no se muestran.
//       extra: código que se agrega al final (para probar funciones: print(doble(3))).
//       error: null o el nombre del error de Python (SyntaxError, NameError, …) o "Tarde" si no termina.
//       linea: la línea del código del alumno donde ocurrió el error (contando desde 1).
// Todo es síncrono una vez cargado, así que los generadores de ejercicios pueden correr Python mientras arman las preguntas.
const PYODIDE_URL = "https://cdn.jsdelivr.net/pyodide/v314.0.8/full/";
const PRELUDIO = String.raw`
import sys, io, builtins, traceback
class _Tarde(Exception):
    pass
def __correr(codigo, entradas, limite=200000):
    out = io.StringIO()
    datos = [str(x) for x in entradas]
    def _input(msg=""):
        if not datos:
            raise EOFError("faltan datos de entrada")
        return datos.pop(0)
    cuenta = [0]
    def traza(frame, evento, arg):
        if frame.f_code.co_filename == "<alumno>" and evento == "line":
            cuenta[0] += 1
            if cuenta[0] > limite:
                raise _Tarde()
        return traza
    res = {"salida": "", "error": None, "linea": None, "mensaje": None}
    try:
        cod = compile(codigo, "<alumno>", "exec")
    except SyntaxError as e:
        res["error"] = type(e).__name__; res["linea"] = e.lineno; res["mensaje"] = e.msg
        return res
    g = {"__name__": "__main__"}
    viejo_out, viejo_in = sys.stdout, builtins.input
    sys.stdout = out; builtins.input = _input; sys.settrace(traza)
    try:
        exec(cod, g)
    except _Tarde:
        res["error"] = "Tarde"; res["mensaje"] = "no terminó (más de %d pasos)" % limite
    except Exception as e:
        tb = [f.lineno for f in traceback.extract_tb(e.__traceback__) if f.filename == "<alumno>"]
        res["error"] = type(e).__name__; res["linea"] = tb[-1] if tb else None; res["mensaje"] = str(e)
    finally:
        sys.settrace(None); sys.stdout = viejo_out; builtins.input = viejo_in
    res["salida"] = out.getvalue()
    return res
`;
let __PY = null, __correrPy = null;
const __cachePy = new Map();
async function cargarPython(){
  __PY = await loadPyodide({ indexURL: PYODIDE_URL });
  __PY.runPython(PRELUDIO);
  __correrPy = __PY.globals.get("__correr");
}
function py(codigo, entradas, extra){
  const src = extra ? codigo.replace(/\s*$/, "") + "\n" + extra : codigo;
  const clave = src + "\u0000" + JSON.stringify(entradas || []);
  if (__cachePy.has(clave)) return __cachePy.get(clave);
  const e = __PY.toPy((entradas || []).map(String));
  const r = __correrPy(src, e);
  const o = r.toJs({ dict_converter: Object.fromEntries });
  r.destroy(); e.destroy();
  o.lineas = o.salida === "" ? [] : o.salida.replace(/\n$/, "").split("\n");
  __cachePy.set(clave, o);
  return o;
}
// Compara dos salidas sin fijarse en espacios al final de cada línea ni en líneas vacías del final.
function mismaSalida(a, b){
  const n = (s) => s.split("\n").map((l) => l.replace(/\s+$/, "")).join("\n").replace(/\n+$/, "");
  return n(a) === n(b);
}

/* ========= pseudo.js (pseudocódigo, correr y diagramas) ========= */
// pseudo.js — Nivel 3 de Lógica para pensar mejor. Un mismo algoritmo, descrito con datos, sirve para:
//   lineas(prog)   → las líneas de pseudocódigo (palabras de PSeInt) con su sangría
//   pseuHTML(prog) → esas líneas en HTML (palabras clave en negritas)
//   correr(prog, entradas) → lo que escribe, el valor final de las variables y la prueba de escritorio
//   diagrama(prog, opciones) → el diagrama de flujo en SVG (óvalo, paralelogramo, rectángulo, rombo, hexágono)
// Funciona en el navegador (ejercicios y examen) y en Node (dibujos del PDF y del video). Sin azar.
//
// Un programa: { nombre: "Doble", subs: [sub…], cuerpo: [nodo…] }   (sub = { nombre, res, params: [..], cuerpo })
// Nodos:
//   ["leer", "n"]                         Leer n
//   ["escribir", "n * 2"]                 Escribir n * 2        (varias cosas: '"Total: ", t')
//   ["<-", "t", "a + b"]                  t <- a + b
//   ["dim", "notas", 5]                   Dimension notas[5]
//   ["si", "n > 10", [sí…], [no…]]        Si … Entonces … SiNo … FinSi   (sin "no": sin SiNo)
//   ["mientras", "n < 10", [cuerpo…]]     Mientras … Hacer … FinMientras
//   ["para", "i", "1", "5", [cuerpo…]]    Para i <- 1 Hasta 5 Hacer … FinPara
// Expresiones con la escritura de PSeInt: + - * / MOD, = <> < > <= >=, Y O NO, "texto", notas[i], Doble(x).
(function (raiz) {
  "use strict";

  /* ================= Pseudocódigo ================= */
  const CLAVES = ["FinAlgoritmo", "Algoritmo", "FinSubAlgoritmo", "SubAlgoritmo", "Leer", "Escribir", "Dimension", "Si", "Entonces", "SiNo", "FinSi",
    "Mientras", "Hacer", "FinMientras", "Para", "Hasta", "Con Paso", "FinPara", "Y", "O", "NO", "MOD"];

  function lineasCuerpo(cuerpo, s, out) {
    for (const n of cuerpo) {
      const t = n[0];
      if (t === "leer") out.push([s, `Leer ${n[1]}`, n]);
      else if (t === "escribir") out.push([s, `Escribir ${n[1]}`, n]);
      else if (t === "<-") out.push([s, `${n[1]} <- ${n[2]}`, n]);
      else if (t === "dim") out.push([s, `Dimension ${n[1]}[${n[2]}]`, n]);
      else if (t === "si") {
        out.push([s, `Si ${n[1]} Entonces`, n]); lineasCuerpo(n[2], s + 1, out);
        if (n[3] && n[3].length) { out.push([s, "SiNo", n]); lineasCuerpo(n[3], s + 1, out); }
        out.push([s, "FinSi", n]);
      } else if (t === "mientras") {
        out.push([s, `Mientras ${n[1]} Hacer`, n]); lineasCuerpo(n[2], s + 1, out); out.push([s, "FinMientras", n]);
      } else if (t === "para") {
        out.push([s, `Para ${n[1]} <- ${n[2]} Hasta ${n[3]} Hacer`, n]); lineasCuerpo(n[4], s + 1, out); out.push([s, "FinPara", n]);
      } else throw new Error("nodo desconocido: " + t);
    }
    return out;
  }
  // [[sangría, texto, nodo], …]
  function lineas(prog) {
    const out = [];
    for (const sb of prog.subs || []) {
      out.push([0, `SubAlgoritmo ${sb.res ? sb.res + " <- " : ""}${sb.nombre}(${sb.params.join(", ")})`, null]);
      lineasCuerpo(sb.cuerpo, 1, out); out.push([0, "FinSubAlgoritmo", null]); out.push([0, "", null]);
    }
    out.push([0, `Algoritmo ${prog.nombre}`, null]);
    lineasCuerpo(prog.cuerpo, 1, out);
    out.push([0, "FinAlgoritmo", null]);
    return out;
  }
  const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  // Palabras clave en negritas, sin tocar lo que va entre comillas.
  function resalta(texto) {
    return texto.split(/("[^"]*")/).map((p, i) => {
      if (i % 2) return `<span class="txt">${esc(p)}</span>`;
      let h = esc(p);
      h = h.replace(/\b(FinSubAlgoritmo|SubAlgoritmo|FinAlgoritmo|Algoritmo|Leer|Escribir|Dimension|Entonces|SiNo|FinSi|Si|Mientras|Hacer|FinMientras|Para|Hasta|FinPara|MOD|Y|O|NO)\b/g, "<b>$1</b>");
      return h;
    }).join("");
  }
  // opciones: { numeros: true } pone el número de línea; { marca: k } resalta la línea k (desde 1)
  function pseuHTML(prog, o) {
    o = o || {};
    const ls = lineas(prog);
    const filas = ls.map(([s, t], i) => `<div class="ln${o.marca === i + 1 ? " marca" : ""}">${o.numeros ? `<span class="nl">${i + 1}</span>` : ""}<span style="padding-left:${s * 1.6}em">${t ? resalta(t) : "&nbsp;"}</span></div>`);
    return `<div class="pseudo">${filas.join("")}</div>`;
  }

  /* ================= Expresiones ================= */
  function tokens(e) {
    const re = /\s*("[^"]*"|\d+(?:\.\d+)?|<=|>=|<>|<-|[A-Za-zÁÉÍÓÚáéíóúñÑ_][\wÁÉÍÓÚáéíóúñÑ]*|[-+*/()=<>,\[\]])/y;
    const out = []; let m; re.lastIndex = 0;
    while (re.lastIndex < e.length) {
      const antes = re.lastIndex; m = re.exec(e);
      if (!m) { if (/^\s*$/.test(e.slice(antes))) break; throw new Error("no entiendo: " + e); }
      out.push(m[1]);
    }
    return out;
  }
  // Traduce a JavaScript: variables → V["x"], arreglos → V["a"][i], subalgoritmos → F["Nombre"](…)
  function aJS(e) {
    const t = tokens(e), out = [];
    for (let i = 0; i < t.length; i++) {
      const k = t[i];
      if (k[0] === '"') out.push(JSON.stringify(k.slice(1, -1)));
      else if (/^\d/.test(k)) out.push(k);
      else if (k === "=") out.push("===");
      else if (k === "<>") out.push("!==");
      else if (k === "Y") out.push("&&");
      else if (k === "O") out.push("||");
      else if (k === "NO") out.push("!");
      else if (k === "MOD") out.push("%");
      else if (k === "Verdadero") out.push("true");
      else if (k === "Falso") out.push("false");
      else if (/^[A-Za-zÁÉÍÓÚáéíóúñÑ_]/.test(k)) {
        if (t[i + 1] === "(") out.push(`F[${JSON.stringify(k)}]`);
        else out.push(`V(${JSON.stringify(k)})`);
      } else out.push(k);
    }
    return out.join(" ");
  }
  const cache = {};
  function evalua(e, V, F) {
    const f = cache[e] || (cache[e] = new Function("V", "F", "return (" + aJS(e) + ");"));
    return f(V, F);
  }
  // Partes de un Escribir separadas por comas (fuera de comillas y paréntesis)
  function partes(e) {
    const out = []; let nivel = 0, dentro = false, cur = "";
    for (const ch of e) {
      if (ch === '"') dentro = !dentro;
      if (!dentro && (ch === "(" || ch === "[")) nivel++;
      if (!dentro && (ch === ")" || ch === "]")) nivel--;
      if (ch === "," && !dentro && !nivel) { out.push(cur.trim()); cur = ""; } else cur += ch;
    }
    out.push(cur.trim());
    return out;
  }
  const muestra = (v) => typeof v === "boolean" ? (v ? "VERDADERO" : "FALSO") : typeof v === "number" ? String(Math.round(v * 1e6) / 1e6) : String(v);

  /* ================= Correr ================= */
  // entradas: lista de valores para cada Leer, en orden. Devuelve
  //   { salidas: ["…", …], vars: {…}, pasos: [{linea, texto, vars}], termina, error }
  function correr(prog, entradas, o) {
    o = o || {};
    const MAX = o.max || 2000, ls = lineas(prog);
    const pos = new Map(); ls.forEach(([, , n], i) => { if (n && !pos.has(n)) pos.set(n, i + 1); });
    const ent = [...(entradas || [])], salidas = [], pasos = [];
    let cuenta = 0;
    const F = {};
    const correrCuerpo = (cuerpo, mem) => {
      const V = (k) => { if (!(k in mem)) throw new Error(`la variable ${k} no tiene valor`); return mem[k]; };
      const foto = () => JSON.parse(JSON.stringify(mem));
      const anota = (n) => { if (++cuenta > MAX) throw { noTermina: true }; if (mem === global) pasos.push({ linea: pos.get(n), texto: ls[pos.get(n) - 1][1], vars: foto() }); };
      const asigna = (dest, val) => {
        const m = /^(\w+)\[(.+)\]$/.exec(dest);
        if (m) { const i = evalua(m[2], V, F); if (!(m[1] in mem)) throw new Error(`falta Dimension ${m[1]}`); mem[m[1]][i] = val; }
        else mem[dest] = val;
      };
      const Vx = (k) => V(k);
      const ev = (e) => evalua(e, (k) => {
        return Vx(k);
      }, F);
      for (const n of cuerpo) {
        const t = n[0];
        if (t === "leer") { if (!ent.length) throw new Error("faltan datos de entrada"); asigna(n[1], ent.shift()); anota(n); }
        else if (t === "escribir") { salidas.push(partes(n[1]).map((p) => muestra(ev(p))).join("")); anota(n); }
        else if (t === "<-") { asigna(n[1], ev(n[2])); anota(n); }
        else if (t === "dim") { mem[n[1]] = {}; anota(n); }
        else if (t === "si") { anota(n); correrCuerpo(ev(n[1]) ? n[2] : (n[3] || []), mem); }
        else if (t === "mientras") { while (true) { anota(n); if (!ev(n[1])) break; correrCuerpo(n[2], mem); } }
        else if (t === "para") {
          mem[n[1]] = ev(n[2]); const fin = ev(n[3]);
          while (true) { anota(n); if (mem[n[1]] > fin) break; correrCuerpo(n[4], mem); mem[n[1]] = mem[n[1]] + 1; }
        }
      }
    };
    const global = {};
    for (const sb of prog.subs || []) {
      F[sb.nombre] = (...args) => {
        const mem = {}; sb.params.forEach((p, i) => { mem[p] = args[i]; });
        correrCuerpo(sb.cuerpo, mem);
        return sb.res ? mem[sb.res] : undefined;
      };
    }
    try { correrCuerpo(prog.cuerpo, global); }
    catch (err) {
      if (err && err.noTermina) return { salidas, vars: global, pasos, termina: false };
      return { salidas, vars: global, pasos, termina: true, error: err.message };
    }
    return { salidas, vars: global, pasos, termina: true };
  }

  /* ================= Diagrama de flujo (SVG) ================= */
  // Cada bloque: { L, R, h, d(cx, y) } — L y R: cuánto ocupa a la izquierda y a la derecha del eje; d dibuja con la parte de arriba en y.
  function diagrama(prog, o) {
    o = Object.assign({ tinta: "#13294b", papel: "#ffffff", rombo: "#fff8e6", fuente: "Segoe UI, Arial, sans-serif", tam: 16, letra: 0.56, grosor: 2, texto: null, sub: null }, o || {});
    const TT = o.tam, AH = 44, G = 26;              // alto de figura y espacio entre figuras
    const ancho = (t) => Math.max(110, t.length * TT * o.letra + 34);
    const tx = o.texto || o.tinta;
    const ST = `fill="none" stroke="${o.tinta}" stroke-width="${o.grosor}" stroke-linejoin="round" stroke-linecap="round"`;
    const FI = (c) => `fill="${c}" stroke="${o.tinta}" stroke-width="${o.grosor}" stroke-linejoin="round"`;
    const T = (x, y, t, extra) => `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-family="${o.fuente}" font-size="${TT}" fill="${tx}"${extra || ""}>${esc(t)}</text>`;
    const linea = (pts) => `<path ${ST} d="M${pts.map((p) => p.join(",")).join(" L")}"/>`;
    const punta = (x, y, dir) => {           // punta de flecha que llega a (x,y)
      const k = 7, D = { abajo: [[-k, -k * 1.4], [k, -k * 1.4]], der: [[-k * 1.4, -k], [-k * 1.4, k]], izq: [[k * 1.4, -k], [k * 1.4, k]], arriba: [[-k, k * 1.4], [k, k * 1.4]] }[dir];
      return `<path fill="${o.tinta}" stroke="none" d="M${x},${y} L${x + D[0][0]},${y + D[0][1]} L${x + D[1][0]},${y + D[1][1]} Z"/>`;
    };
    const flecha = (x, y1, y2) => linea([[x, y1], [x, y2]]) + punta(x, y2, "abajo");
    const figura = (tipo, t) => {
      const w = ancho(t), h = AH;
      return { L: w / 2 + 8, R: w / 2 + 8, h, d: (cx, y) => {
        let f;
        if (tipo === "ovalo") f = `<rect x="${cx - w / 2}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" ${FI(o.papel)}/>`;
        else if (tipo === "para") f = `<path ${FI(o.papel)} d="M${cx - w / 2 + 12},${y} L${cx + w / 2 + 8},${y} L${cx + w / 2 - 12},${y + h} L${cx - w / 2 - 8},${y + h} Z"/>`;
        else f = `<rect x="${cx - w / 2}" y="${y}" width="${w}" height="${h}" ${FI(o.papel)}/>`;
        return f + T(cx, y + h / 2, t);
      } };
    };
    const seq = (bs) => {
      if (!bs.length) return { L: 0, R: 0, h: 0, d: () => "" };
      const L = Math.max(...bs.map((b) => b.L)), R = Math.max(...bs.map((b) => b.R));
      const h = bs.reduce((s, b) => s + b.h, 0) + G * (bs.length - 1);
      return { L, R, h, d: (cx, y) => { let s = "", yy = y; bs.forEach((b, i) => { s += b.d(cx, yy); yy += b.h; if (i < bs.length - 1) { s += flecha(cx, yy, yy + G); yy += G; } }); return s; } };
    };
    const rombo = (t) => { const w = Math.max(140, t.length * TT * o.letra + 70), h = 64; return { w, h }; };
    const etq = (x, y, t, a) => `<text x="${x}" y="${y}" text-anchor="${a || "middle"}" font-family="${o.fuente}" font-size="${TT * 0.82}" font-weight="700" fill="${tx}">${t}</text>`;
    const bloque = (n) => {
      const t = n[0];
      if (t === "leer") return figura("para", `Leer ${n[1]}`);
      if (t === "escribir") return figura("para", `Escribir ${n[1]}`);
      if (t === "<-") return figura("rect", `${n[1]} <- ${n[2]}`);
      if (t === "dim") return figura("rect", `Dimension ${n[1]}[${n[2]}]`);
      if (t === "si") {
        const r = rombo(n[1]), A = seq(n[2].map(bloque)), B = seq((n[3] || []).map(bloque));
        const dR = Math.max(r.w / 2 + 16, A.L + 22), dL = Math.max(r.w / 2 + 16, B.R + 22);
        const hb = Math.max(A.h, B.h), h = r.h + G + hb + G;
        return { L: dL + Math.max(B.L, 10), R: dR + Math.max(A.R, 10), h, d: (cx, y) => {
          const ym = y + r.h / 2, xr = cx + dR, xl = cx - dL, yb = y + r.h + G, yf = yb + hb + G - 8;
          let s = `<path ${FI(o.rombo)} d="M${cx},${y} L${cx + r.w / 2},${ym} L${cx},${y + r.h} L${cx - r.w / 2},${ym} Z"/>` + T(cx, ym, n[1]);
          s += etq(cx + r.w / 2 + 6, ym - 8, "Sí", "start") + etq(cx - r.w / 2 - 6, ym - 8, "No", "end");
          s += linea([[cx + r.w / 2, ym], [xr, ym], [xr, yb]]) + (A.h ? punta(xr, yb, "abajo") + A.d(xr, yb) : "");
          s += linea([[cx - r.w / 2, ym], [xl, ym], [xl, yb]]) + (B.h ? punta(xl, yb, "abajo") + B.d(xl, yb) : "");
          s += linea([[xr, yb + A.h], [xr, yf], [cx, yf]]) + linea([[xl, yb + B.h], [xl, yf], [cx, yf]]);
          s += `<circle cx="${cx}" cy="${yf}" r="4" fill="${o.tinta}"/>` + linea([[cx, yf], [cx, y + h]]);
          return s;
        } };
      }
      if (t === "mientras" || t === "para") {
        const txt = t === "mientras" ? n[1] : `${n[1]} <- ${n[2]} Hasta ${n[3]}`;
        const r = rombo(txt), C = seq((t === "mientras" ? n[2] : n[4]).map(bloque));
        const L = Math.max(r.w / 2, C.L) + 30, dR = Math.max(r.w / 2, C.R) + 30;
        const h = 14 + r.h + G + C.h + 18 + 18;
        return { L, R: dR + 6, h, d: (cx, y) => {
          const yr = y + 14, ym = yr + r.h / 2, yc = yr + r.h + G, yv = yc + C.h + 18, xl = cx - L + 4, xr = cx + dR;
          let s = linea([[cx, y], [cx, yr]]) + punta(cx, yr, "abajo");
          if (t === "mientras") s += `<path ${FI(o.rombo)} d="M${cx},${yr} L${cx + r.w / 2},${ym} L${cx},${yr + r.h} L${cx - r.w / 2},${ym} Z"/>`;
          else { const k = 18; s += `<path ${FI(o.rombo)} d="M${cx - r.w / 2},${ym} L${cx - r.w / 2 + k},${yr} L${cx + r.w / 2 - k},${yr} L${cx + r.w / 2},${ym} L${cx + r.w / 2 - k},${yr + r.h} L${cx - r.w / 2 + k},${yr + r.h} Z"/>`; }
          s += T(cx, ym, txt);
          s += etq(cx + 8, yr + r.h + 16, "Sí", "start") + etq(cx + r.w / 2 + 6, ym - 8, "No", "start");
          s += flecha(cx, yr + r.h, yc) + C.d(cx, yc);
          s += linea([[cx, yc + C.h], [cx, yv], [xl, yv], [xl, y + 7], [cx - 1, y + 7]]) + punta(cx, y + 7, "der");
          s += linea([[cx + r.w / 2, ym], [xr, ym], [xr, y + h - 8], [cx, y + h - 8], [cx, y + h]]);
          return s;
        } };
      }
      throw new Error("nodo desconocido: " + t);
    };
    const cuerpo = o.sub ? o.sub.cuerpo : prog.cuerpo;
    const ini = o.sub ? `${o.sub.nombre}(${o.sub.params.join(", ")})` : "Inicio";
    const fin = o.sub ? (o.sub.res ? `Regresa ${o.sub.res}` : "Fin") : "Fin";
    const todo = seq([figura("ovalo", ini), ...cuerpo.map(bloque), figura("ovalo", fin)]);
    const M = 14, W = todo.L + todo.R + 2 * M, H = todo.h + 2 * M;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${Math.ceil(W)} ${Math.ceil(H)}" width="${Math.ceil(W * (o.escala || 1))}" height="${Math.ceil(H * (o.escala || 1))}" class="diagrama">${todo.d(M + todo.L, M)}</svg>`;
    return svg;
  }

  /* ================= Leer texto PSeInt ================= */
  // El inverso de lineas(): convierte el texto (una instrucción por línea) en un programa.
  function leerTexto(texto) {
    const prog = { nombre: "", subs: [], cuerpo: [] };
    const pila = [];                 // [lista donde se agregan nodos, nodo abierto, parte]
    let actual = null;
    for (let raw of texto.split(/\r?\n/)) {
      const l = raw.replace(/\/\/.*$/, "").trim();
      if (!l) continue;
      let m;
      if ((m = /^SubAlgoritmo\s+(?:(\w+)\s*<-\s*)?(\w+)\s*\(([^)]*)\)$/.exec(l))) {
        const sb = { nombre: m[2], res: m[1] || null, params: m[3].split(",").map((x) => x.trim()).filter(Boolean), cuerpo: [] };
        prog.subs.push(sb); actual = sb.cuerpo; pila.length = 0; continue;
      }
      if (/^FinSubAlgoritmo$/.test(l) || /^FinAlgoritmo$/.test(l)) { actual = null; continue; }
      if ((m = /^Algoritmo\s+(\w+)$/.exec(l))) { prog.nombre = m[1]; actual = prog.cuerpo; pila.length = 0; continue; }
      if (!actual) throw new Error("línea fuera de un algoritmo: " + l);
      if ((m = /^Leer\s+(.+)$/.exec(l))) actual.push(["leer", m[1].trim()]);
      else if ((m = /^Escribir\s+(.+)$/.exec(l))) actual.push(["escribir", m[1].trim()]);
      else if ((m = /^Dimension\s+(\w+)\[(\d+)\]$/.exec(l))) actual.push(["dim", m[1], +m[2]]);
      else if ((m = /^Si\s+(.+)\s+Entonces$/.exec(l))) { const n = ["si", m[1].trim(), [], []]; actual.push(n); pila.push(actual); actual = n[2]; actual._n = n; }
      else if (/^SiNo$/.test(l)) { const n = actual._n; actual = n[3]; actual._n = n; }
      else if (/^FinSi$/.test(l)) { const n = actual._n; if (!n[3].length) n.length = 3; actual = pila.pop(); }
      else if ((m = /^Mientras\s+(.+)\s+Hacer$/.exec(l))) { const n = ["mientras", m[1].trim(), []]; actual.push(n); pila.push(actual); actual = n[2]; }
      else if (/^FinMientras$/.test(l)) actual = pila.pop();
      else if ((m = /^Para\s+(\w+)\s*<-\s*(.+?)\s+Hasta\s+(.+?)\s+Hacer$/.exec(l))) { const n = ["para", m[1], m[2].trim(), m[3].trim(), []]; actual.push(n); pila.push(actual); actual = n[4]; }
      else if (/^FinPara$/.test(l)) actual = pila.pop();
      else if ((m = /^([\w\[\]]+)\s*<-\s*(.+)$/.exec(l))) actual.push(["<-", m[1], m[2].trim()]);
      else throw new Error("no entiendo la línea: " + l);
    }
    if (!prog.subs.length) delete prog.subs;
    return prog;
  }

  const API = { lineas, pseuHTML, resalta, correr, diagrama, aJS, partes, muestra, leerTexto };
  if (typeof module !== "undefined" && module.exports) module.exports = API;
  else Object.assign(raiz, { PSEU: API });
})(typeof window !== "undefined" ? window : globalThis);

const { lineas, pseuHTML, correr, diagrama } = PSEU;
const PS = (prog, o) => pseuHTML(prog, o);
const SALIDA = (ls) => `<div class="salida">${ls.length ? ls.map(x => x.replace(/&/g,'&amp;').replace(/</g,'&lt;')).join('\n') : '(no escribe nada)'}</div>`;
// Código Python con colores y número de línea. o: { numeros: true, marca: k }
const PYCLAVES = /\b(def|return|if|elif|else|while|for|in|and|or|not|True|False|None|break|continue|pass)\b/g;
const PYFN = /\b(print|input|int|float|str|len|range|max|min|sum|abs|round|append)\b/g;
function pyResalta(t){
  const esc = x => x.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
  let com = ""; const k = t.search(/#(?=(?:[^"']|"[^"]*"|'[^']*')*$)/); if (k >= 0) { com = t.slice(k); t = t.slice(0, k); }
  return t.split(/("[^"]*"|'[^']*')/).map((p, i) => i % 2 ? `<span class="txt">${esc(p)}</span>` : esc(p).replace(PYCLAVES, "<b>$1</b>").replace(PYFN, '<span class="fn">$1</span>')).join("") + (com ? `<span class="com">${esc(com)}</span>` : "");
}
function CODIGO(src, o){
  o = o || {};
  const ls = src.replace(/\s+$/, "").split("\n");
  return `<div class="pseudo py">${ls.map((l, i) => `<div class="ln${o.marca === i + 1 ? " marca" : ""}">${o.numeros ? `<span class="nl">${i + 1}</span>` : ""}${l ? pyResalta(l) : "&nbsp;"}</div>`).join("")}</div>`;
}
// Salida de un programa en una caja oscura (para opciones y explicaciones)
const CAJA = (lineas) => `<div class="salida">${lineas.length ? lineas.map(x => x.replace(/&/g,"&amp;").replace(/</g,"&lt;")).join("\n") : "(no imprime nada)"}</div>`;
const ERRORES_ES = { Tarde: "no terminó: parece un ciclo que nunca acaba", EOFError: "pidió más datos con input() de los que hay", SyntaxError: "error de escritura (SyntaxError)", IndentationError: "error de sangría (IndentationError)", NameError: "usa un nombre que no existe (NameError)", TypeError: "mezcla tipos que no se pueden combinar (TypeError)", IndexError: "pide una casilla que no existe (IndexError)", ValueError: "un valor que no se puede convertir (ValueError)", ZeroDivisionError: "divide entre cero (ZeroDivisionError)" };
const errorEs = (r) => `${ERRORES_ES[r.error] || r.error}${r.linea ? ` en la línea ${r.linea}` : ""}${r.mensaje && r.error !== "Tarde" ? `: ${r.mensaje}` : ""}`;
// Ejercicios de escribir código: e.codigo = { inicial, solucion, pruebas: [{ entradas: [...], extra: "print(f(3))" }] }
function revisaCodigo(e, src){
  for (const p of e.codigo.pruebas) {
    const esp = py(e.codigo.solucion, p.entradas, p.extra), obt = py(src, p.entradas, p.extra);
    const datos = p.entradas.length ? `con los datos ${p.entradas.join(", ")}` : (p.extra ? `con <code>${p.extra.replace(/</g,"&lt;").split("\n").join("; ")}</code>` : "");
    if (obt.error) return { ok: false, detalle: `Tu programa ${datos}: ${errorEs(obt)}.` };
    if (!mismaSalida(obt.salida, esp.salida)) return { ok: false, detalle: `Tu programa ${datos} imprime ${CAJA(obt.lineas)} y debería imprimir ${CAJA(esp.lineas)}` };
  }
  return { ok: true, detalle: `Pasó las ${e.codigo.pruebas.length} pruebas.` };
}
/* ========= Generadores de la lección ========= */
// Lección 1 del Nivel 4: De pseudocódigo a Python (banco.md). 10 por intento: 3 + 1 + 1 + 1 + 2 + 2.
// Todas las respuestas se calculan corriendo Python de verdad (py.js con Pyodide). Los distractores también.
const TITULO_LECCION = "De pseudocódigo a Python";

// [para qué sirve, variables que se leen con rango, expresión, texto antes, expresión equivocada típica]
const CASOS = [
  ["escribir el doble de un número", [["n", 2, 40]], "n * 2", "", "n + 2"],
  ["decir qué edad tendrás en 10 años", [["edad", 8, 60]], "edad + 10", "En 10 años tendrás", "edad * 10"],
  ["calcular el perímetro de un cuadrado", [["lado", 2, 25]], "lado * 4", "Perímetro:", "lado + 4"],
  ["pasar minutos a segundos", [["minutos", 2, 15]], "minutos * 60", "", "minutos + 60"],
  ["sumar dos números", [["a", 2, 50], ["b", 2, 50]], "a + b", "Suma:", "a * b"],
  ["calcular el área de un rectángulo", [["base", 2, 12], ["altura", 2, 12]], "base * altura", "Área:", "base + altura"],
  ["restar el gasto al dinero que tienes", [["dinero", 60, 200], ["gasto", 5, 50]], "dinero - gasto", "Te quedan", "gasto - dinero"],
  ["repartir dulces entre amigos", [["dulces", 10, 60], ["amigos", 2, 7]], "dulces // amigos", "A cada uno le tocan", "dulces / amigos"],
  ["sacar la mitad de un número", [["n", 3, 41]], "n / 2", "Mitad:", "n // 2"],
];
const lee = (c) => c[1].map(([v]) => `${v} = int(input())`).join("\n");
const prog = (c, expr) => `${lee(c)}\nprint(${c[3] ? `"${c[3]}", ` : ""}${expr || c[2]})`;
const datos = (c) => c[1].map(([, a, b]) => String(ent(a, b)));
const ENTRA = (c, e) => `<p class="entrada">La persona escribe: ${c[1].map(([v], i) => `${C(v)} = ${N(e[i])}`).join(", ")}</p>`;
const salida = (src, e) => { const r = py(src, e); return r.error ? `Error: ${r.error}` : r.lineas.join("\n"); };

/* ========= 1. ¿Qué imprime? ========= */
function tImprime(){
  const c = elige(CASOS), e = datos(c), src = prog(c), bien = salida(src, e);
  const variantes = [prog(c, c[4]), `${lee(c)}\nprint(${c[3] ? `"${c[3]} " + ` : ""}"${c[2]}")`, `${lee(c)}\nprint(${c[3] ? `"${c[3]}" + ` : ""}${c[2]})`];
  const malos = variantes.map(v => salida(v, e)).concat([`${c[3] ? c[3] + " " : ""}${c[2]}`]);
  const o = opciones(bien, malos.filter(m => m !== bien));
  if (o.ops.length < 3) return null;
  const div = c[2].includes(" / ") ? " Ojo: en Python <code>/</code> siempre da un número con punto (5.0); <code>//</code> divide sin decimales." : c[2].includes("//") ? " <code>//</code> divide y quita los decimales." : "";
  return { tipo: "¿Qué imprime?", preg: `Este programa sirve para ${c[0]}. ¿Qué imprime?`, html: CODIGO(src) + ENTRA(c, e), ...o,
    explica: `input() lee lo que escribe la persona e int() lo convierte en número. print muestra ${c[3] ? "el texto entre comillas, un espacio y " : ""}el resultado de ${c[2]}: <b>${bien}</b>.${div}` };
}

/* ========= 2. Sin int() ========= */
function tSinInt(){
  const n = String(ent(2, 9)), op = elige(["n + n", "n * 3"]);
  const src = `n = input()\nprint(${op})`, r = py(src, [n]);
  const bien = r.error ? `Sale un error (${r.error})` : r.lineas[0];
  const con = py(`n = int(input())\nprint(${op})`, [n]).lineas[0];
  const o = opciones(bien, [con, `Sale un error (TypeError)`, `${n}${n}${op.includes("3") ? "" : n}`, String(+n * 2)].filter(x => x !== bien));
  return { tipo: "Sin int()", preg: `La persona escribe ${N(n)}. ¿Qué imprime este programa?`, html: CODIGO(src), ...o,
    explica: `Sin int(), lo que regresa input() es <b>texto</b>: "${n}". Con texto, ${op === "n + n" ? "+ pega los dos textos" : "* 3 repite el texto tres veces"}: ${bien}. Con int() saldría ${con}.` };
}

/* ========= 3. Texto o variable ========= */
const NOMBRES = ["Ana", "Luis", "Sofía", "Pedro", "Mariana", "Diego", "Valeria", "Jorge"];
function tTexto(){
  const nom = elige(NOMBRES), saludo = elige(["Hola", "Bienvenida", "Buenos días"]), forma = ent(0, 2);
  const src = `nombre = input()\nprint(${["`\"" + saludo + ", nombre\"`", `"${saludo},", nombre`, `"${saludo}, " + nombre`][forma].replace(/`/g, "")})`;
  const bien = salida(src, [nom]);
  const o = opciones(bien, [`${saludo}, ${nom}`, `${saludo}, nombre`, `${saludo},nombre`, `"${saludo}," ${nom}`].filter(x => x !== bien));
  return { tipo: "Texto o variable", preg: `La persona escribe <b>${nom}</b>. ¿Qué aparece en la pantalla?`, html: CODIGO(src), ...o,
    explica: forma === 0 ? "Todo lo que va entre comillas sale tal cual: aparece la palabra “nombre”, no lo que guarda la variable." : forma === 1 ? `Con coma, print pone un espacio entre las dos cosas y cambia <b>nombre</b> por su valor: ${bien}.` : `Con +, los textos se pegan sin espacio extra; el espacio ya va dentro de las comillas: ${bien}.` };
}

/* ========= 4. / o // ========= */
function tDivide(){
  const a = ent(7, 40), b = ent(2, 6), op = elige(["/", "//", "%"]);
  const src = `print(${a} ${op} ${b})`, bien = salida(src, []);
  const otros = ["/", "//", "%"].filter(x => x !== op).map(x => salida(`print(${a} ${x} ${b})`, [])).concat([String(a / b), String(Math.round(a / b))]);
  const o = opciones(bien, otros.filter(x => x !== bien));
  return { tipo: "Dividir", preg: "¿Qué imprime?", html: CODIGO(src), ...o,
    explica: `En Python, <code>/</code> divide y da un número con punto; <code>//</code> divide y quita los decimales; <code>%</code> da el residuo (como MOD en PSeInt). ${a} ${op} ${b} da <b>${bien}</b>.` };
}

/* ========= 5. De PSeInt a Python: ¿qué línea va? ========= */
function tTraduce(){
  const c = elige(CASOS.filter(x => x[2].indexOf("/") < 0));
  const v = c[1][0][0];
  const pares = [
    [`Leer ${v}`, `${v} = int(input())`, [`${v} = input`, `input(${v})`, `Leer(${v})`]],
    [`Escribir ${c[2]}`, `print(${c[2]})`, [`print("${c[2]}")`, `Escribir(${c[2]})`, `${c[2]} = print()`]],
    [`total <- ${c[2]}`, `total = ${c[2]}`, [`total <- ${c[2]}`, `${c[2]} = total`, `total == ${c[2]}`]],
  ];
  const [ps, bien, malos] = elige(pares);
  const o = opciones(`<code>${bien}</code>`, malos.map(m => `<code>${m.replace(/</g, "&lt;")}</code>`));
  return { tipo: "De PSeInt a Python", preg: `¿Cómo se escribe en Python la línea de PSeInt <code>${ps.replace(/</g, "&lt;")}</code>?`, ...o,
    explica: `Leer x se vuelve <code>x = int(input())</code> (input lee texto; int lo vuelve número). Escribir se vuelve <code>print(…)</code>, con paréntesis. La flecha &lt;- se vuelve un solo signo =. Respuesta: <code>${bien}</code>.` };
}

/* ========= 6. Escribe tu programa ========= */
const TAREAS = [
  ["Lee un número entero y escribe su <b>doble</b>.", "n = int(input())\nprint(n * 2)", 1, [1, 50]],
  ["Lee dos números enteros (uno en cada línea) y escribe su <b>suma</b>.", "a = int(input())\nb = int(input())\nprint(a + b)", 2, [1, 99]],
  ["Lee una cantidad de <b>minutos</b> y escribe cuántos <b>segundos</b> son.", "m = int(input())\nprint(m * 60)", 1, [1, 30]],
  ["Lee el <b>precio</b> de un artículo y la <b>cantidad</b> (en ese orden) y escribe el <b>total</b> a pagar.", "precio = int(input())\ncantidad = int(input())\nprint(precio * cantidad)", 2, [1, 40]],
  ["Lee tu <b>edad</b> y escribe la edad que tendrás <b>dentro de 5 años</b>.", "edad = int(input())\nprint(edad + 5)", 1, [5, 70]],
  ["Lee un número de <b>días</b> y escribe cuántas <b>horas</b> son.", "d = int(input())\nprint(d * 24)", 1, [1, 20]],
];
function tEscribe(){
  const [txt, sol, nent, [a, b]] = elige(TAREAS);
  const pruebas = Array.from({ length: 3 }, () => ({ entradas: Array.from({ length: nent }, () => String(ent(a, b))), extra: "" }));
  if (new Set(pruebas.map(p => py(sol, p.entradas).salida)).size < 2) return null;
  return { tipo: "Escribe tu programa", preg: `${txt} Escribe solo el número (sin texto extra). Los mensajes dentro de <code>input("…")</code> no cuentan.`,
    codigo: { inicial: "# Escribe tu programa aquí\n", solucion: sol, pruebas, malo: sol.replace(/print\((.*)\)/, "print($1 + 1)") },
    explica: " Se califica corriendo tu programa con tres juegos de datos distintos y comparando lo que imprime." };
}

const RECETA = [tImprime, tImprime, tImprime, tSinInt, tTexto, tDivide, tTraduce, tTraduce, tEscribe, tEscribe];
const EXAMEN = [tImprime, tSinInt, tEscribe];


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
