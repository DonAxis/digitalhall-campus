// GENERADO por scripts/importar-ejercicios.mjs desde
// cursos/logica-3-pseudocodigo/lecciones/06-partes-y-errores/ejercicios/ejercicios.html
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
/* ========= Generadores de la lección ========= */
// Lección 6 del Nivel 3: Partes y errores (banco.md). 10 por intento: 3 + 3 + 1 + 3.
// Subalgoritmos y depuración: los errores se fabrican cambiando UNA línea de un algoritmo correcto,
// y solo se usan si de verdad cambian el resultado con los datos de prueba (se comprueba corriendo).
const TITULO_LECCION = "Partes y errores";

/* ========= 1. Subalgoritmos: ¿qué escribe? ========= */
const SUBS = [
  [{ nombre: "Doble", res: "r", params: ["x"], cuerpo: [["<-", "r", "x * 2"]] }, "Doble"],
  [{ nombre: "Cuadrado", res: "r", params: ["x"], cuerpo: [["<-", "r", "x * x"]] }, "Cuadrado"],
  [{ nombre: "Mayor", res: "m", params: ["a", "b"], cuerpo: [["si", "a > b", [["<-", "m", "a"]], [["<-", "m", "b"]]]] }, "Mayor"],
  [{ nombre: "ConIVA", res: "total", params: ["precio"], cuerpo: [["<-", "total", "precio + precio * 16 / 100"]] }, "ConIVA"],
  [{ nombre: "Perimetro", res: "p", params: ["base", "altura"], cuerpo: [["<-", "p", "2 * base + 2 * altura"]] }, "Perimetro"],
];
function tSub(){
  const [sb] = elige(SUBS), dos = sb.params.length === 2;
  const a = sb.nombre === "ConIVA" ? ent(1, 9) * 25 : ent(2, 12), b = ent(2, 12);
  const llamada = dos ? elige([`${sb.nombre}(x, y)`, `${sb.nombre}(y, x)`, `${sb.nombre}(x, 3) + ${sb.nombre}(y, 1)`]) : elige([`${sb.nombre}(x)`, `${sb.nombre}(x) + ${sb.nombre}(y)`, `${sb.nombre}(${sb.nombre}(x))`, `${sb.nombre}(x + 1)`]);
  const p = { nombre: "Principal", subs: [sb], cuerpo: [["leer", "x"], ["leer", "y"], ["escribir", llamada]] };
  const r = correr(p, [a, b]); if (r.error) return null;
  const bien = r.salidas[0];
  const malos = [String(+bien + 1), String(+bien * 2), String(a + b), String(a), String(b)];
  const o = opciones(bien, revuelve(malos.filter(m => m !== bien)));
  return { tipo: "Subalgoritmos", preg: `La persona escribe ${N(a)} y luego ${N(b)}. ¿Qué escribe el algoritmo?`, html: PS(p) + `<p class="entrada">${C("x")} = ${a}, ${C("y")} = ${b}</p>`, ...o,
    explica: `${sb.nombre} recibe los valores entre paréntesis en ${sb.params.join(" y ")}, hace su cuenta y regresa ${sb.res}. Se resuelve de adentro hacia afuera: ${llamada} da ${bien}.` };
}

/* ========= Algoritmos correctos para fabricar errores ========= */
const BASES = [
  () => { const d = Array.from({ length: 5 }, () => ent(2, 20));
    return ["sumar los 5 datos", d, { nombre: "Total", cuerpo: [["dim", "d", 5], ["para", "i", "1", "5", [["leer", "d[i]"]]], ["<-", "total", "0"], ["para", "i", "1", "5", [["<-", "total", "total + d[i]"]]], ["escribir", "total"]] }]; },
  () => { const d = Array.from({ length: 5 }, () => ent(1, 50));
    return ["encontrar el mayor de los 5 datos", d, { nombre: "Mayor", cuerpo: [["dim", "d", 5], ["para", "i", "1", "5", [["leer", "d[i]"]]], ["<-", "mayor", "d[1]"], ["para", "i", "2", "5", [["si", "d[i] > mayor", [["<-", "mayor", "d[i]"]]]]], ["escribir", "mayor"]] }]; },
  () => { const a = ent(2, 20) * 2, b = ent(2, 20) * 2;
    return ["sacar el promedio de dos números", [a, b], { nombre: "Promedio", cuerpo: [["leer", "a"], ["leer", "b"], ["<-", "prom", "(a + b) / 2"], ["escribir", "prom"]] }]; },
  () => { const d = Array.from({ length: 5 }, () => ent(3, 10));
    return ["contar cuántas calificaciones son de 6 o más", d, { nombre: "Aprobados", cuerpo: [["dim", "d", 5], ["para", "i", "1", "5", [["leer", "d[i]"]]], ["<-", "cuenta", "0"], ["para", "i", "1", "5", [["si", "d[i] >= 6", [["<-", "cuenta", "cuenta + 1"]]]]], ["escribir", "cuenta"]] }]; },
  () => { const n = ent(2, 9);
    return ["escribir el resultado de multiplicar n por 1, 2, 3, 4 y 5, y al final la suma de esos resultados", [n], { nombre: "Tabla", cuerpo: [["leer", "n"], ["<-", "s", "0"], ["para", "i", "1", "5", [["escribir", "n * i"], ["<-", "s", "s + n * i"]]], ["escribir", "s"]] }]; },
  () => { const c = ent(5, 15);
    return ["contar de 1 hasta el número que escriba la persona y decir cuántos números escribió", [c], { nombre: "Contar", cuerpo: [["leer", "fin"], ["<-", "n", "1"], ["<-", "veces", "0"], ["mientras", "n <= fin", [["<-", "veces", "veces + 1"], ["<-", "n", "n + 1"]]], ["escribir", "veces"]] }]; },
];
// Todos los nodos (con su lista y posición) de un programa
function nodos(cuerpo, out){ out = out || []; for (const n of cuerpo) { out.push(n); if (n[0] === "si") { nodos(n[2], out); nodos(n[3] || [], out); } if (n[0] === "mientras") nodos(n[2], out); if (n[0] === "para") nodos(n[4], out); } return out; }
// Cambios posibles en una línea: devuelven [campo, valor nuevo] o null
function cambios(n){
  const c = [];
  const ops = (e, k) => { const r = []; if (/\+/.test(e)) r.push(e.replace("+", "-")); if (/ - /.test(e)) r.push(e.replace(" - ", " + ")); if (/\* /.test(e)) r.push(e.replace("*", "+")); if (/\/ 2/.test(e)) r.push(e.replace("/ 2", "/ 3")); if (/^0$/.test(e)) r.push("1"); if (/^1$/.test(e)) r.push("0"); if (/^d\[1\]$/.test(e)) r.push("0"); if (/\(a \+ b\)/.test(e)) r.push("a + b / 2"); return r.map(v => [k, v]); };
  if (n[0] === "<-") c.push(...ops(n[2], 2));
  if (n[0] === "si" || n[0] === "mientras") { const e = n[1]; [[">=", ">"], [">", "<"], ["<=", "<"]].forEach(([a, b]) => { if (e.includes(` ${a} `)) c.push([1, e.replace(` ${a} `, ` ${b} `)]); }); }
  if (n[0] === "para") { if (n[3] === "5") c.push([3, "4"]); if (n[2] === "1") c.push([2, "2"]); if (n[2] === "2") c.push([2, "3"]); }
  return c;
}
const clon = (x) => JSON.parse(JSON.stringify(x));
function fabricaError(){
  const [que, datos, bueno] = elige(BASES)();
  const esperado = correr(bueno, datos).salidas;
  const malo = clon(bueno), todos = nodos(malo.cuerpo).filter(n => !(n[0] === "para" && n[4].length === 1 && n[4][0][0] === "leer") && cambios(n).length);
  const n = elige(todos); if (!n) return null;
  const original = clon(n), [k, v] = elige(cambios(n)); n[k] = v;
  const r = correr(malo, datos, { max: 800 });
  if (!r.termina || r.error || r.salidas.join("|") === esperado.join("|")) return null;
  const linea = lineas(malo).findIndex(l => l[2] === n) + 1;
  return { que, datos, bueno, malo, esperado, obtenido: r.salidas, linea, nodo: n, original, campo: k };
}
const FICHA = (f) => `<div class="ficha"><span>Debería ${f.que}.</span><span>Datos: ${f.datos.join(", ")}</span><span>Debería escribir: <b>${f.esperado.join(" · ")}</b></span><span>Escribe: <span class="rojo">${f.obtenido.join(" · ")}</span></span></div>`;
const textoLinea = (prog, k) => lineas(prog)[k - 1][1];

/* ========= 2. ¿Qué línea tiene el error? ========= */
function tLinea(){
  const f = fabricaError(); if (!f) return null;
  const total = lineas(f.malo).length;
  return { tipo: "¿Qué línea falla?", preg: "Este algoritmo tiene <b>un</b> error. ¿En qué línea está? (escribe el número)", html: PS(f.malo, { numeros: true }) + FICHA(f), num: f.linea,
    explica: `El error está en la línea ${f.linea}: <code>${textoLinea(f.malo, f.linea).replace(/</g, "&lt;")}</code>. Debería decir <code>${textoLinea(f.bueno, f.linea).replace(/</g, "&lt;")}</code>. Una prueba de escritorio con los datos muestra dónde se separa de lo esperado.` };
}

/* ========= 3. ¿Qué le falta? ========= */
function tFalta(){
  const [que, datos, bueno] = elige(BASES)();
  const ls = lineas(bueno).map(l => [l[0], l[1]]);
  const fines = ls.map((l, i) => [l[1], i]).filter(([t]) => /^Fin(Si|Mientras|Para)$/.test(t));
  if (!fines.length) return null;
  const [fin, i] = elige(fines);
  const quitado = ls.filter((_, j) => j !== i);
  const html = `<div class="pseudo">${quitado.map(([s, t]) => `<div><span style="padding-left:${s * 1.6}em">${PSEU.resalta(t)}</span></div>`).join("")}</div>`;
  const o = opciones(fin, ["FinSi", "FinMientras", "FinPara", "FinAlgoritmo"].filter(x => x !== fin));
  return { tipo: "¿Qué le falta?", preg: "A este algoritmo le falta una línea para cerrar un bloque. ¿Cuál?", html, ...o,
    explica: `Cada bloque abierto se cierra con su pareja: Si con FinSi, Mientras con FinMientras, Para con FinPara. Aquí falta <b>${fin}</b>: sin él no se sabe dónde termina el bloque.` };
}

/* ========= 4. ¿Cuál arreglo funciona? ========= */
function tArreglo(){
  const f = fabricaError(); if (!f) return null;
  const correcta = textoLinea(f.bueno, f.linea);
  const otros = cambios(f.original).map(([k, v]) => { const q = clon(f.original); q[k] = v; return q; })
    .concat(cambios(f.nodo).map(([k, v]) => { const q = clon(f.nodo); q[k] = v; return q; }));
  // texto de una versión de la línea: se reemplaza el nodo y se toma esa línea
  const versión = (nodo) => { const p = clon(f.malo), todos = nodos(p.cuerpo); const m = todos.find(x => JSON.stringify(x) === JSON.stringify(f.nodo)); m.splice(0, m.length, ...nodo); return [p, textoLinea(p, f.linea)]; };
  const candidatos = otros.map(versión).filter(([p, t]) => t !== correcta && t !== textoLinea(f.malo, f.linea) && correr(p, f.datos, { max: 800 }).salidas.join("|") !== f.esperado.join("|")).map(([, t]) => t);
  const dist = [...new Set(candidatos.concat([textoLinea(f.malo, f.linea)]))];
  if (dist.length < 2) return null;
  const esc = (t) => `<code>${t.replace(/</g, "&lt;")}</code>`;
  const o = opciones(esc(correcta), dist.map(esc));
  return { tipo: "¿Cuál arreglo?", preg: `El error está en la línea ${f.linea}. ¿Con cuál línea queda bien?`, html: PS(f.malo, { numeros: true, marca: f.linea }) + FICHA(f), ...o,
    explica: `Con ${esc(correcta)} el algoritmo vuelve a escribir ${f.esperado.join(" · ")} con estos datos (se comprobó corriéndolo). Con las otras opciones el resultado sigue mal.` };
}

const RECETA = [tSub, tSub, tSub, tLinea, tLinea, tLinea, tFalta, tArreglo, tArreglo, tArreglo];
const EXAMEN = [tSub, tLinea, tArreglo];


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
