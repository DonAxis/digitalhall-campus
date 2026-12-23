// GENERADO por scripts/importar-ejercicios.mjs desde
// cursos/ponle-precio/herramientas/ejercicios.js
// No editar a mano: corrige el prototipo y vuelve a importar.
/* eslint-disable */
const __raiz = {};
/* Generadores de ejercicios del curso "Ponle precio a lo que haces" (todas las lecciones y el examen final).
   Cada generador devuelve un ejercicio:
     { tema, html, campos:[{l, r, tol, u}], resp }   respuesta numérica (uno o varios campos; todos deben estar bien)
     { tema, html, ops:[...], c, resp }               opción múltiple (c = índice correcto)
   Todo sale de un azar con semilla (mulberry32), así que un intento se puede repetir con su semilla.
   Las respuestas las calcula el generador: no hay respuestas escritas a mano. Todos los negocios y precios son inventados.
   Prototipo de contenido: en Campus la calificación que cuenta se hace en el servidor con la semilla guardada. */
(function (root) {
  let rnd = Math.random;
  const semilla = (s) => { let a = s >>> 0; rnd = function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  const ent = (a, b, p = 1) => a + p * Math.floor(rnd() * (Math.floor((b - a) / p) + 1));
  const elige = (arr) => arr[Math.floor(rnd() * arr.length)];
  const r2 = (x) => Math.round((x + 1e-9) * 100) / 100;
  const techo = (x) => Math.ceil(x - 1e-9);
  const num = (x, d) => { const v = d == null ? r2(x) : Number(x.toFixed(d)); return v.toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(v) ? 0 : (d == null ? 2 : Math.min(d, 2)), maximumFractionDigits: d == null ? 2 : d }); };
  const m = (x) => (x < 0 ? "−$" : "$") + num(Math.abs(x));
  const pc = (x) => num(x, 1) + " %";
  const b = (t) => `<b>${t}</b>`;
  function barajar(ops, c) { const idx = ops.map((_, i) => i); for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; } return { ops: idx.map((i) => ops[i]), c: idx.indexOf(c) }; }
  const NUM = (tema, html, campos, resp) => ({ tema, html, campos, resp });
  const OP = (tema, html, ops, resp) => { const s = barajar(ops, 0); return { tema, html, ops: s.ops, c: s.c, resp }; };
  const C = (r, u = "$", tol, l = "") => ({ l, r, u, tol: tol == null ? (u === "$" ? .011 : u === "%" ? .051 : u === "h" ? .011 : 0) : tol });

  // ---------- Catálogos (inventados)
  const PROD = ["galletas", "jabones", "velas", "pulseras", "cojines", "pares de aretes", "llaveros", "bolsas de tela", "macetas pintadas", "alfajores", "tarjetas de felicitación", "playeras estampadas", "separadores de libro", "cuadernos artesanales"];
  const PAQ = [
    { mat: "harina", u: "g", paq: 1000, lbl: "una bolsa de 1 kg", p: [28, 46], uso: [150, 750, 50] },
    { mat: "listón", u: "cm", paq: 2000, lbl: "un rollo de 20 m", p: [40, 90, 2], uso: [30, 150, 10] },
    { mat: "tela", u: "cm", paq: 100, lbl: "un metro", p: [60, 180, 5], uso: [20, 90, 10] },
    { mat: "cera de soya", u: "g", paq: 1000, lbl: "un kilo", p: [90, 160, 2], uso: [100, 450, 50] },
    { mat: "hilo", u: "m", paq: 500, lbl: "un cono de 500 m", p: [30, 70], uso: [10, 60, 5] },
    { mat: "pintura acrílica", u: "ml", paq: 1000, lbl: "un litro", p: [120, 260, 4], uso: [50, 300, 25] },
    { mat: "mantequilla", u: "g", paq: 1000, lbl: "un kilo", p: [140, 220, 2], uso: [100, 500, 50] },
    { mat: "resina", u: "ml", paq: 1000, lbl: "un litro", p: [280, 480, 4], uso: [50, 250, 25] },
  ];
  const MERMA = [["papa", "pelada"], ["manzana", "pelada y sin corazón"], ["zanahoria", "pelada y sin puntas"], ["piña", "sin cáscara ni centro"], ["mango", "sin cáscara ni hueso"], ["cebolla", "pelada"]];
  const TIRAS = [["una tabla de pino", "repisas", 240, [150, 260, 10], [35, 70, 5]], ["un rollo de tela", "fundas", 300, [180, 420, 10], [40, 90, 5]], ["un perfil de aluminio", "marcos", 600, [300, 600, 20], [55, 120, 5]], ["un rollo de papel kraft", "pliegos", 1000, [90, 200, 10], [60, 140, 10]]];
  const HERR = [["una máquina de coser", 3000, 7200], ["un horno eléctrico", 2400, 6000], ["una impresora", 2000, 5400], ["una plancha para estampar", 3600, 9000], ["un taladro", 1200, 3000], ["una batidora", 1800, 4800]];
  const FIJOS = [["Renta del local", 800, 3000, 100], ["Internet y celular", 300, 700, 50], ["Cuota del bazar", 200, 800, 50], ["Desgaste de herramientas", 100, 400, 50], ["Publicidad en redes", 100, 500, 50]];
  const MIN = [15, 20, 30, 40, 45, 50];

  // ================================================================ LECCIÓN 1: costo de material por pieza
  const L1 = {
    parte() {
      const o = elige(PAQ), p = ent(o.p[0], o.p[1], o.p[2] || 1), uso = ent(o.uso[0], o.uso[1], o.uso[2]), r = r2(p * uso / o.paq);
      return NUM("Lo que usaste", `Compras ${o.lbl} de ${o.mat} en ${b(m(p))}. Un lote usa ${b(uso + " " + o.u)}. ¿Cuánto cuesta el ${o.mat} del lote?`, [C(r)],
        `Precio entre lo que trae, por lo que usaste: ${m(p)} ÷ ${num(o.paq)} ${o.u} × ${uso} ${o.u} = ${b(m(r))}.`);
    },
    lote() {
      const pr = elige(PROD), P = ent(12, 40), S = P - ent(1, Math.min(6, P - 8)), M = ent(60, 900, 10), r = r2(M / S);
      return NUM("Divide entre lo que salió", `El material de un lote de ${pr} cuesta ${b(m(M))}. Esperabas ${P}, pero salieron bien ${b(S)}. ¿Cuánto cuesta el material de cada pieza?`, [C(r)],
        `Se divide entre las que salieron, no entre ${P}: ${m(M)} ÷ ${S} = ${b(m(r))}.`);
    },
    empaque() {
      const mat = ent(5, 80) + elige([0, .5]), items = [["bolsa", .5, 4], ["etiqueta", .5, 3], ["listón", .5, 2], ["caja", 4, 15], ["sticker", .5, 2], ["papel de china", .5, 2]];
      const usa = []; while (usa.length < 3) { const it = elige(items); if (!usa.some((u) => u[0] === it[0])) usa.push([it[0], ent(it[1] * 2, it[2] * 2) / 2]); }
      const r = r2(mat + usa.reduce((a, u) => a + u[1], 0));
      return NUM("El empaque también cuenta", `Cada pieza lleva ${b(m(mat))} de material. Además va en ${usa.map((u) => `${u[0]} de ${m(u[1])}`).join(", ").replace(/, ([^,]*)$/, " y $1")}. ¿Cuál es el costo de material de cada pieza?`, [C(r)],
        `${m(mat)} + ${usa.map((u) => m(u[1])).join(" + ")} = ${b(m(r))}.`);
    },
    estima() {
      const k = elige([2, 3, 4, 5, 6, 8, 12, 15, 25]), S = ent(8, 30), M = k * S + ent(-1, 1) * elige([0, 1, 2]);
      const ops = [`cerca de ${m(k)}`, `cerca de ${m(k * 10)}`, `cerca de ${m(k / 10)}`, `cerca de ${m(k * 100)}`];
      return OP("Estima primero", `Sin calcular exacto: un lote de ${b(S)} piezas lleva ${b(m(M))} de material. ¿A qué se parece más el costo por pieza?`, ops,
        `${m(M)} ÷ ${S} es poco más o poco menos de ${b(m(k))}: ${S} × ${k} = ${S * k}.`);
    },
    error() {
      const t = ent(1, 3), pr = elige(PROD);
      if (t === 1) {
        const P = ent(15, 30), S = P - ent(2, 5), M = P * ent(4, 20);
        return OP("Encuentra el error", `Calcularon así el material por pieza de un lote de ${pr}: ${m(M)} ÷ ${P} piezas planeadas = ${m(M / P)}. Salieron bien ${S}. ¿Qué está mal?`,
          ["Dividió entre las planeadas y no entre las que salieron", "Debió multiplicar por las piezas", "Debió sumar las planeadas y las que salieron", "Nada: está bien"],
          `Las piezas que fallan también se pagaron: ${m(M)} ÷ ${S} = ${b(m(r2(M / S)))}.`);
      }
      if (t === 2) {
        const p = ent(30, 60), g = ent(2, 6) * 50;
        return OP("Encuentra el error", `La harina cuesta ${m(p)} el kilo y un lote usa ${g} g. Calcularon: ${m(p)} × ${g} = ${m(p * g)}. ¿Qué está mal?`,
          ["Mezcló kilos y gramos: debía dividir el precio entre 1000 antes", "Debió dividir entre el número de piezas", "Debió sumar en lugar de multiplicar", "Nada: está bien"],
          `1 kg = 1000 g: ${m(p)} ÷ 1000 × ${g} = ${b(m(r2(p * g / 1000)))}.`);
      }
      const p = ent(80, 200, 10), f = elige([2, 4, 5]);
      return OP("Encuentra el error", `Un frasco de pintura de ${m(p)} alcanza para ${f} lotes. Al calcular un lote, contaron ${m(p)} de pintura. ¿Qué está mal?`,
        [`Contó el frasco completo: a cada lote le toca la ${f === 2 ? "mitad" : "parte que usó"}`, "Debió contar dos frascos", "Debió dividir entre las piezas planeadas", "Nada: está bien"],
        `A cada lote le toca ${m(p)} ÷ ${f} = ${b(m(r2(p / f)))}.`);
    },
    caso() {
      const kg = ent(3, 6), pk = ent(18, 30), rel = ent(150, 400, 10), hoj = ent(30, 70, 5), P = ent(40, 70, 5), S = P - ent(2, 6), tot = kg * pk + rel + hoj;
      return NUM("Caso: los tamales de Lupita", `Lupita (es un caso inventado) hace tamales. Para un lote compra ${b(kg + " kg")} de masa a ${b(m(pk))} el kilo, ${b(m(rel))} de relleno y ${b(m(hoj))} de hojas. Esperaba ${P} tamales y salieron ${b(S)}.`,
        [C(tot, "$", null, "Material del lote"), C(r2(tot / S), "$", null, "Material por tamal")],
        `${kg} × ${m(pk)} + ${m(rel)} + ${m(hoj)} = ${b(m(tot))}. Entre los que salieron: ${m(tot)} ÷ ${S} = ${b(m(r2(tot / S)))}.`);
    },
  };

  // ================================================================ LECCIÓN 2: merma y rendimiento
  const L2 = {
    rend() {
      const [p, est] = elige(MERMA), Q = ent(2, 6), rp = ent(60, 90, 5), u = r2(Q * rp / 100);
      return NUM("Rendimiento", `Compras ${b(Q + " kg")} de ${p}. Ya ${est}, quedan ${b(u + " kg")} que sí sirven. ¿Cuál es el rendimiento, en por ciento?`, [C(rp, "%")],
        `Lo que sirve entre lo que compraste: ${u} ÷ ${Q} = ${num(u / Q, 2)} = ${b(rp + " %")}.`);
    },
    util() {
      const [p, est] = elige(MERMA), Q = ent(2, 6), rp = ent(60, 90, 5), u = r2(Q * rp / 100), P = Q * ent(18, 45), r = r2(P / u);
      return NUM("Costo útil", `Pagaste ${b(m(P))} por ${Q} kg de ${p}. Ya ${est}, quedan ${b(u + " kg")}. ¿Cuánto cuesta cada kilo que sí sirve?`, [C(r)],
        `Lo que pagaste entre lo que sirvió: ${m(P)} ÷ ${u} = ${b(m(r))} (no ${m(P / Q)}, que es el kilo comprado).`);
    },
    corte() {
      const [o, pz, L, pr, pl] = elige(TIRAS), P = ent(pr[0], pr[1], pr[2]), l = ent(pl[0], pl[1], pl[2]), n = Math.floor(L / l);
      if (n < 2 || L % l === 0) return L2.corte();
      const r = r2(P / n);
      return NUM("Lo que sobra también se paga", `De ${o} de ${L} cm, que cuesta ${b(m(P))}, cortas ${pz} de ${b(l + " cm")}. Lo que sobra no sirve.`,
        [C(n, "piezas", 0, `¿Cuántas ${pz} salen?`), C(r, "$", null, "¿Cuánto cuesta cada una?")],
        `${L} ÷ ${l} = ${num(L / l, 2)} → salen ${b(n)}. ${m(P)} ÷ ${n} = ${b(m(r))}.`);
    },
    falla() {
      const pr = elige(PROD), N = ent(15, 40), k = ent(1, 4), c = ent(8, 45), M = N * c, r = r2(M / (N - k));
      return NUM("Las que salen mal", `Un lote de ${N} ${pr} lleva ${b(m(c))} de material por pieza. ${k === 1 ? "Una sale mal" : k + " salen mal"} y no se ${k === 1 ? "vende" : "venden"}. ¿Cuánto cuesta el material de cada pieza buena?`, [C(r)],
        `Material del lote: ${N} × ${m(c)} = ${m(M)}. Entre las buenas: ${m(M)} ÷ ${N - k} = ${b(m(r))}.`);
    },
    prom() {
      const base = ent(65, 85), a = base + ent(-4, 4), bb = base + ent(-4, 4), c = 3 * base - a - bb;
      return NUM("Mide tu merma", `Mediste el rendimiento de tres lotes: ${b(a + " %")}, ${b(bb + " %")} y ${b(c + " %")}. ¿Cuál es el promedio?`, [C(base, "%")],
        `(${a} + ${bb} + ${c}) ÷ 3 = ${3 * base} ÷ 3 = ${b(base + " %")}.`);
    },
    op() {
      const Q = ent(2, 5), P = Q * ent(20, 40), rp = ent(60, 85, 5), u = r2(Q * rp / 100);
      return OP("¿Cuál cuenta está bien?", `Compraste ${Q} kg en ${m(P)} y sirvió ${u} kg. ¿Cómo sacas el costo del kilo que sí sirve?`,
        [`${m(P)} ÷ ${u}`, `${m(P)} ÷ ${Q}`, `${m(P)} × ${u}`, `${m(P)} ÷ ${Q} × ${u}`],
        `Lo que pagaste entre lo que sirvió: ${m(P)} ÷ ${u} = ${b(m(r2(P / u)))}.`);
    },
    caso() {
      const n = 100, rot = ent(5, 15), P = ent(60, 110, 5), r = r2(P / (n - rot));
      return NUM("Caso: los tamales de Lupita", `Lupita (caso inventado) compra un paquete de ${n} hojas de maíz en ${b(m(P))}. ${b(rot)} vienen rotas y no sirven.`,
        [C(n - rot, "%", 0, "Rendimiento (%)"), C(r, "$", null, "Costo de cada hoja útil")],
        `Sirven ${n - rot} de ${n}: ${b((n - rot) + " %")}. ${m(P)} ÷ ${n - rot} = ${b(m(r))}.`);
    },
  };

  // ================================================================ LECCIÓN 3: mano de obra
  const L3 = {
    tarifa() {
      const H = ent(60, 160, 10), t = ent(50, 150, 5), G = H * t;
      return NUM("Tu hora", `Quieres ganar ${b(m(G))} al mes con tu trabajo y trabajas ${b(H + " horas")} al mes. ¿Cuánto vale tu hora?`, [C(t)],
        `${m(G)} ÷ ${H} = ${b(m(t))} la hora.`);
    },
    horas() {
      const h = ent(0, 4), mi = elige(MIN), r = r2(h + mi / 60);
      return NUM("Minutos a horas", `¿Cuántas horas son ${b((h ? h + " h " : "") + mi + " min")}? Escríbelo con decimales (redondea a centésimos).`, [C(r, "h")],
        `${mi} ÷ 60 = ${num(mi / 60, 2)}, así que son ${b(num(r) + " h")}.`);
    },
    mo() {
      const h = ent(1, 6), mi = elige([0, 15, 30, 45]), t = ent(60, 140, 10), n = ent(6, 40), H = h + mi / 60, r = r2(H * t / n);
      return NUM("Mano de obra por pieza", `Un lote de ${b(n)} ${elige(PROD)} te toma ${b(h + " h" + (mi ? " " + mi + " min" : ""))}, y tu hora vale ${b(m(t))}. ¿Cuánta mano de obra lleva cada pieza?`, [C(r)],
        `${num(H)} h × ${m(t)} = ${m(H * t)}; entre ${n} piezas = ${b(m(r))}.`);
    },
    lote() {
      const f = ent(1, 3), mi = elige([3, 4, 5, 6, 10, 12, 15]), n = ent(10, 40, 2), t = ent(60, 120, 10), H = r2(f + n * mi / 60);
      return NUM("El lote grande rinde más", `Cada lote tiene ${b(f + " h")} fijas (comprar, limpiar y entregar) y ${b(mi + " min")} por pieza. Haces ${b(n)} piezas y tu hora vale ${b(m(t))}.`,
        [C(H, "h", null, "Horas del lote"), C(r2(H * t / n), "$", null, "Mano de obra por pieza")],
        `${f} h + ${n} × ${mi} min = ${f} h + ${num(n * mi / 60)} h = ${b(num(H) + " h")}. ${num(H)} × ${m(t)} ÷ ${n} = ${b(m(r2(H * t / n)))}.`);
    },
    op() {
      const h = ent(1, 3), mi = elige([20, 30, 40, 45]), t = ent(60, 120, 10), mal = Number(h + "." + mi);
      return OP("Encuentra el error", `Alguien trabajó ${h} h ${mi} min y calculó: ${num(mal)} h × ${m(t)}. ¿Qué está mal?`,
        [`Los minutos se dividen entre 60: son ${num(h + mi / 60)} h, no ${num(mal)}`, "Debió multiplicar los minutos por 60", "Debió sumar la tarifa a las horas", "Nada: está bien"],
        `${mi} ÷ 60 = ${num(mi / 60, 2)}; ${num(h + mi / 60)} h × ${m(t)} = ${b(m(r2((h + mi / 60) * t)))}.`);
    },
    caso() {
      const t = ent(60, 100, 5), n = ent(40, 80, 10), a = elige([[1, 0], [0, 45], [1, 30]]), p = elige([[3, 0], [3, 30], [4, 0]]), c = elige([[1, 30], [2, 0]]);
      const H = r2(a[0] + a[1] / 60 + p[0] + p[1] / 60 + c[0] + c[1] / 60), hm = (x) => (x[0] ? x[0] + " h" : "") + (x[1] ? (x[0] ? " " : "") + x[1] + " min" : "");
      return NUM("Caso: los tamales de Lupita", `Para un lote de ${b(n)} tamales, Lupita (caso inventado) tarda ${hm(a)} en comprar, ${hm(p)} en preparar y ${hm(c)} en cocer y vender. Decidió que su hora vale ${b(m(t))}.`,
        [C(H, "h", null, "Horas del lote"), C(r2(H * t / n), "$", null, "Mano de obra por tamal")],
        `Total: ${b(num(H) + " h")}. ${num(H)} × ${m(t)} = ${m(H * t)}; entre ${n} = ${b(m(r2(H * t / n)))}.`);
    },
  };

  // ================================================================ LECCIÓN 4: gastos fijos, desgaste y comisiones
  const L4 = {
    fijos() {
      const k = ent(2, 4), usa = []; while (usa.length < k) { const f = elige(FIJOS); if (!usa.some((u) => u[0] === f[0])) usa.push([f[0], ent(f[1], f[2], f[3])]); }
      const tot = usa.reduce((a, u) => a + u[1], 0), n = ent(100, 600, 20), r = r2(tot / n);
      return NUM("Reparte los fijos", `Tus gastos fijos del mes: ${usa.map((u) => `${u[0].toLowerCase()} ${m(u[1])}`).join(", ")}. Vendes ${b(n)} piezas al mes. ¿Cuánto le toca a cada pieza?`, [C(r)],
        `Fijos: ${usa.map((u) => m(u[1])).join(" + ")} = ${m(tot)}. ${m(tot)} ÷ ${n} = ${b(m(r))}.`);
    },
    desgaste() {
      const [h, a, z] = elige(HERR), P = ent(a, z, 120), A = ent(2, 5), r = r2(P / (A * 12));
      return NUM("Lo que se desgasta", `Compraste ${h} en ${b(m(P))} y calculas que te dura ${b(A + " años")}. ¿Cuánto debes apartar al mes?`, [C(r)],
        `${A} años = ${A * 12} meses. ${m(P)} ÷ ${A * 12} = ${b(m(r))} al mes.`);
    },
    comision() {
      const V = ent(80, 900, 10), c = elige([2.5, 3, 3.5, 4, 4.5, 5]), r = r2(V * c / 100);
      return NUM("Comisiones", `Supongamos que cobrar con tarjeta te cuesta ${b(num(c) + " %")} de cada venta. ¿Cuánto se va de una venta de ${b(m(V))}?`, [C(r)],
        `Sobre el precio: ${m(V)} × ${num(c / 100, 3)} = ${b(m(r))}.`);
    },
    total() {
      const a = ent(5, 80) + elige([0, .5]), bb = ent(8, 60) + elige([0, .5]), c = ent(2, 15) + elige([0, .5]), e = elige([0, ent(2, 6)]);
      const r = r2(a + bb + c + e);
      return NUM("Costo total", `Una pieza lleva ${b(m(a))} de material, ${b(m(bb))} de mano de obra y ${b(m(c))} de gastos fijos${e ? `; además, la entrega le toca ${b(m(e))}` : ""}. ¿Cuál es su costo total?`, [C(r)],
        `${[a, bb, c].concat(e ? [e] : []).map(m).join(" + ")} = ${b(m(r))}.`);
    },
    entrega() {
      const E = ent(30, 120, 10), n = ent(4, 20), r = r2(E / n);
      return NUM("Entregas", `Entregar un pedido de ${b(n)} piezas te cuesta ${b(m(E))} de transporte. ¿Cuánto le toca a cada pieza?`, [C(r)], `${m(E)} ÷ ${n} = ${b(m(r))}.`);
    },
    op() {
      const fijo = elige(["La renta del local", "El internet del mes", "La cuota mensual del bazar", "Lo que apartas por el desgaste del horno"]);
      return OP("¿Fijo o variable?", "¿Cuál de estos es un gasto fijo (se paga igual aunque ese mes vendas poco)?",
        [fijo, "La tela de cada cojín", "La bolsa de cada pieza", "La comisión de cada venta con tarjeta"],
        `${b(fijo)} se paga igual cada mes; los demás crecen con cada pieza o con cada venta.`);
    },
    caso() {
      const cuota = ent(300, 900, 50), gas = ent(200, 500, 50), n = ent(300, 800, 50), mat = ent(5, 9) + elige([0, .5]), mo = ent(3, 7) + elige([0, .5]), fp = r2((cuota + gas) / n);
      return NUM("Caso: los tamales de Lupita", `Lupita (caso inventado) paga ${b(m(cuota))} al mes por su lugar en el tianguis y ${b(m(gas))} de su celular e internet. Vende ${b(n)} tamales al mes. Cada tamal lleva ${m(mat)} de material y ${m(mo)} de mano de obra.`,
        [C(fp, "$", null, "Fijos por tamal"), C(r2(mat + mo + fp), "$", null, "Costo total por tamal")],
        `(${m(cuota)} + ${m(gas)}) ÷ ${n} = ${b(m(fp))}. ${m(mat)} + ${m(mo)} + ${m(fp)} = ${b(m(r2(mat + mo + fp)))}.`);
    },
  };

  // ================================================================ LECCIÓN 5: margen y sobreprecio
  const L5 = {
    pct() {
      const p = elige([5, 10, 15, 20, 25, 50]), N = p === 25 ? ent(4, 60) * 4 * 5 : ent(4, 90) * 10, r = r2(N * p / 100);
      const como = { 5: "la mitad del 10 %", 10: "mueve el punto", 15: "10 % + 5 %", 20: "el doble del 10 %", 25: "la cuarta parte", 50: "la mitad" }[p];
      return NUM("Porcentajes", `Mentalmente: ¿cuánto es el ${b(p + " %")} de ${b(m(N))}?`, [C(r)], `${p} % = ${como}: ${b(m(r))}.`);
    },
    sobre() {
      const c = ent(20, 300, 5), s = elige([20, 25, 40, 50, 60, 75, 100]), r = r2(c * (1 + s / 100));
      return NUM("Sobreprecio", `Una pieza te cuesta ${b(m(c))} y le sumas ${b(s + " %")} del costo. ¿A cuánto la vendes?`, [C(r)],
        `${m(c)} + ${s} % de ${m(c)} = ${m(c)} + ${m(c * s / 100)} = ${b(m(r))}.`);
    },
    margen() {
      const c = ent(20, 300, 5), P = c + ent(5, 200, 5), r = Number(((P - c) / P * 100).toFixed(1));
      return NUM("Margen", `Una pieza te cuesta ${b(m(c))} y la vendes en ${b(m(P))}. ¿Qué margen tienes? (en %, con un decimal)`, [C(r, "%")],
        `Ganancia entre precio: (${m(P)} − ${m(c)}) ÷ ${m(P)} = ${m(P - c)} ÷ ${m(P)} = ${b(pc(r))}.`);
    },
    precio() {
      const mg = elige([20, 25, 30, 40, 50, 60]), d = 1 - mg / 100, c = ent(10, 200) * (mg === 30 ? 7 : mg === 40 ? 3 : mg === 60 ? 2 : mg === 20 ? 4 : mg === 25 ? 3 : 1), r = r2(c / d);
      return NUM("Precio desde el margen", `Te cuesta ${b(m(c))} y quieres un margen de ${b(mg + " %")}. ¿En cuánto la vendes?`, [C(r)],
        `${m(c)} ÷ (1 − ${num(mg / 100)}) = ${m(c)} ÷ ${num(d)} = ${b(m(r))}.`);
    },
    comision() {
      const c = ent(20, 250, 5), mg = elige([25, 30, 35, 40]), k = elige([3, 3.5, 4, 5]), d = r2(1 - mg / 100 - k / 100), x = c / d, r = techo(x);
      return NUM("Precio con comisión", `Te cuesta ${b(m(c))}, quieres ${b(mg + " %")} de margen y pagas ${b(num(k) + " %")} de comisión. ¿A cuánto la vendes? Redondea hacia arriba al peso.`, [C(r, "$", 0)],
        `1 − ${num(mg / 100)} − ${num(k / 100, 3)} = ${num(d)}. ${m(c)} ÷ ${num(d)} = ${num(x)} → ${b(m(r))}.`);
    },
    op() {
      const pares = [[25, "20 %"], [50, "33.3 %"], [100, "50 %"], [200, "66.7 %"]], [s, mg] = elige(pares), otros = ["20 %", "33.3 %", "50 %", "66.7 %", "100 %", "25 %"].filter((x) => x !== mg && x !== s + " %");
      return OP("Margen contra sobreprecio", `Le sumas ${b(s + " %")} al costo. ¿Qué parte del precio te queda como margen?`,
        [mg, s + " %", otros[0], otros[1]], `Margen = sobreprecio ÷ (1 + sobreprecio) = ${num(s / 100)} ÷ ${num(1 + s / 100)} = ${b(mg)}.`);
    },
    caso() {
      const c = ent(10, 16) + elige([0, .5]), mg = elige([30, 35, 40]), x = c / (1 - mg / 100), r = techo(x);
      return NUM("Caso: los tamales de Lupita", `A Lupita (caso inventado) cada tamal le cuesta ${b(m(c))} en total y quiere ${b(mg + " %")} de margen. Cobra en efectivo, sin comisión.`,
        [C(r, "$", 0, "Precio (redondeado hacia arriba al peso)"), C(r2(r - c), "$", null, "Ganancia por tamal a ese precio")],
        `${m(c)} ÷ ${num(1 - mg / 100)} = ${num(x)} → ${b(m(r))}. ${m(r)} − ${m(c)} = ${b(m(r2(r - c)))}.`);
    },
  };

  // ================================================================ LECCIÓN 6: punto de equilibrio
  const L6 = {
    queda() {
      const v = ent(10, 200, 5), P = v + ent(5, 150, 5);
      return NUM("Lo que te queda", `Vendes en ${b(m(P))} y el costo variable de cada pieza es ${b(m(v))}. ¿Cuánto te queda por pieza para pagar los fijos?`, [C(P - v)], `${m(P)} − ${m(v)} = ${b(m(P - v))}.`);
    },
    pe() {
      const q = ent(8, 80, 2), F = ent(600, 6000, 100), r = techo(F / q);
      return NUM("Punto de equilibrio", `Tus fijos son ${b(m(F))} al mes y te quedan ${b(m(q))} por pieza. ¿Cuántas piezas necesitas vender para no perder?`, [C(r, "piezas", 0)],
        `${m(F)} ÷ ${m(q)} = ${num(F / q)}${Number.isInteger(F / q) ? "" : ", hacia arriba"} → ${b(r)} piezas.`);
    },
    meta() {
      const q = ent(10, 60, 5), F = ent(800, 4000, 100), G = ent(1000, 6000, 500), r = techo((F + G) / q);
      return NUM("Para la ganancia que quieres", `Fijos de ${b(m(F))}, quieres que el negocio gane ${b(m(G))} al mes y te quedan ${b(m(q))} por pieza. ¿Cuántas piezas necesitas vender?`, [C(r, "piezas", 0)],
        `(${m(F)} + ${m(G)}) ÷ ${m(q)} = ${num((F + G) / q)} → ${b(r)} piezas.`);
    },
    dia() {
      const n = ent(60, 400, 5), d = elige([20, 24, 26, 30]), r = techo(n / d);
      return NUM("¿Es posible?", `Necesitas vender ${b(n)} piezas al mes y vendes ${b(d)} días al mes. ¿Cuántas al día, redondeando hacia arriba?`, [C(r, "piezas", 0)], `${n} ÷ ${d} = ${num(n / d)} → ${b(r)} al día.`);
    },
    precioN() {
      const v = ent(15, 120, 5), N = elige([50, 80, 100, 120, 150, 200]), F = N * ent(5, 30), r = v + F / N;
      return NUM("Precio para no perder", `Costo variable ${b(m(v))}, fijos ${b(m(F))} al mes, y calculas vender ${b(N)} piezas. ¿Cuál es el precio mínimo para no perder?`, [C(r)],
        `Cada pieza debe cubrir su costo y su parte de fijos: ${m(v)} + ${m(F)} ÷ ${N} = ${m(v)} + ${m(F / N)} = ${b(m(r))}.`);
    },
    op() {
      const P = ent(40, 120, 10), v = P - ent(10, 30, 5), F = ent(1000, 3000, 100);
      return OP("Encuentra el error", `Fijos ${m(F)}, precio ${m(P)}, costo variable ${m(v)}. Calcularon: ${m(F)} ÷ ${m(P)} = ${num(F / P)} piezas. ¿Qué está mal?`,
        [`Debió dividir entre lo que queda (${m(P - v)}), no entre el precio`, "Debió multiplicar los fijos por el precio", "Debió sumar los fijos y el precio", "Nada: está bien"],
        `${m(F)} ÷ ${m(P - v)} = ${num(F / (P - v))} → ${b(techo(F / (P - v)))} piezas.`);
    },
    caso() {
      const P = ent(18, 26), v = ent(10, P - 4), F = ent(800, 1600, 100), G = ent(1500, 4000, 500), q = P - v;
      return NUM("Caso: los tamales de Lupita", `Lupita (caso inventado) vende cada tamal en ${b(m(P))}; su costo variable es ${b(m(v))}. Sus fijos son ${b(m(F))} al mes y quiere que el negocio gane ${b(m(G))}.`,
        [C(techo(F / q), "piezas", 0, "Tamales para no perder"), C(techo((F + G) / q), "piezas", 0, "Tamales para la ganancia que quiere")],
        `Le quedan ${m(q)} por tamal. ${m(F)} ÷ ${m(q)} → ${b(techo(F / q))}. (${m(F)} + ${m(G)}) ÷ ${m(q)} → ${b(techo((F + G) / q))}.`);
    },
  };

  // ================================================================ LECCIÓN 7: competencia
  const L7 = {
    rango() {
      const base = ent(8, 40) * 10, ps = []; while (ps.length < 5) { const p = base + ent(-6, 6) * 10; if (p > 0 && !ps.includes(p)) ps.push(p); }
      const o = [...ps].sort((x, y) => x - y);
      return NUM("Tu rango", `Precios de productos parecidos al tuyo: ${ps.map((p) => b(m(p))).join(", ")}.`,
        [C(o[0], "$", 0, "El más bajo"), C(o[2], "$", 0, "El de en medio"), C(o[4], "$", 0, "El más alto")],
        `Ordenados: ${o.map(m).join(" · ")}. Bajo ${b(m(o[0]))}, en medio ${b(m(o[2]))}, alto ${b(m(o[4]))}.`);
    },
    costomax() {
      const P = ent(10, 80) * 10, mg = elige([25, 30, 35, 40, 50]), r = r2(P * (1 - mg / 100));
      return NUM("Costo máximo", `El precio de mercado es ${b(m(P))} y quieres ${b(mg + " %")} de margen. ¿Cuál es tu costo máximo por pieza?`, [C(r)],
        `${m(P)} × (1 − ${num(mg / 100)}) = ${m(P)} × ${num(1 - mg / 100)} = ${b(m(r))}.`);
    },
    margenReal() {
      const P = ent(10, 60) * 10, c = P - ent(1, 12) * 5 * (P >= 200 ? 4 : 1), r = Number(((P - c) / P * 100).toFixed(1));
      if (c <= 0) return L7.margenReal();
      return NUM("Margen a precio de mercado", `Tu costo es ${b(m(c))} y el mercado paga ${b(m(P))}. ¿Qué margen tendrías a ese precio? (en %, con un decimal)`, [C(r, "%")],
        `(${m(P)} − ${m(c)}) ÷ ${m(P)} = ${b(pc(r))}.`);
    },
    unidad() {
      const g1 = elige([100, 200, 250]), g2 = elige([150, 300, 400, 500].filter((g) => g !== g1)), p1 = ent(4, 20) * g1 / 50, p100b = ent(4, 20) * 2;
      const p2 = p100b * g2 / 100, a = r2(p1 / g1 * 100), r = r2(p2 / g2 * 100);
      return NUM("Compara lo mismo", `Jabón A: ${g1} g en ${m(p1)}. Jabón B: ${b(g2 + " g")} en ${b(m(p2))}. ¿Cuánto cuestan 100 g del jabón B?`, [C(r)],
        `${m(p2)} ÷ ${g2} × 100 = ${b(m(r))} (el A sale a ${m(a)} por 100 g).`);
    },
    op() {
      const c = ent(150, 300, 10), alto = c - ent(1, 5) * 10;
      return OP("Si tu costo no cabe", `Tu costo es ${m(c)} y el precio más alto que ves en el mercado es ${m(alto)}. ¿Qué conviene?`,
        ["Revisar tu lote, tu merma y tu presentación, o no vender ese producto", `Vender en ${m(alto)} aunque pierdas en cada pieza`, "Copiar el precio más bajo para vender más", "Ignorar tu costo y vender a ojo"],
        `Vender debajo del costo hace perder en ${b("cada pieza")}: vender más solo pierde más.`);
    },
    caso() {
      const base = ent(18, 26), ps = []; while (ps.length < 5) { const p = base + ent(-4, 4); if (!ps.includes(p)) ps.push(p); }
      const o = [...ps].sort((x, y) => x - y), mg = elige([30, 35, 40]);
      return NUM("Caso: los tamales de Lupita", `En su colonia, Lupita (caso inventado) vio tamales parecidos a ${ps.map(m).join(", ")}. Quiere ${b(mg + " %")} de margen al precio de en medio.`,
        [C(o[2], "$", 0, "Precio de en medio"), C(r2(o[2] * (1 - mg / 100)), "$", null, "Su costo máximo por tamal")],
        `Ordenados: ${o.map(m).join(" · ")} → ${b(m(o[2]))}. ${m(o[2])} × ${num(1 - mg / 100)} = ${b(m(r2(o[2] * (1 - mg / 100))))}.`);
    },
  };

  // ================================================================ LECCIÓN 8: descuentos, mayoreo y paquetes
  const L8 = {
    desc() {
      const P = ent(5, 60) * 10, c = r2(P * elige([.4, .5, .55, .6])), d = elige([5, 10, 15, 20]), r = r2(P * (1 - d / 100) - c);
      return NUM("El descuento sale de tu ganancia", `Precio ${b(m(P))}, costo ${b(m(c))}. Con ${b(d + " %")} de descuento, ¿cuánto ganas por pieza?`, [C(r)],
        `Precio con descuento: ${m(P)} − ${m(P * d / 100)} = ${m(P * (1 - d / 100))}. Menos el costo: ${b(m(r))} (antes ganabas ${m(P - c)}).`);
    },
    piezas() {
      const g = ent(20, 90, 5), g2 = g - ent(1, Math.floor(g / 10)) * 5, n = ent(10, 60, 5), r = techo(n * g / g2);
      if (g2 <= 0) return L8.piezas();
      return NUM("Cuántas más vender", `Vendías ${b(n)} piezas ganando ${b(m(g))} en cada una. Con descuento ganas ${b(m(g2))}. ¿Cuántas necesitas vender para ganar lo mismo?`, [C(r, "piezas", 0)],
        `Ganancia de antes: ${n} × ${m(g)} = ${m(n * g)}. ${m(n * g)} ÷ ${m(g2)} = ${num(n * g / g2)} → ${b(r)} piezas.`);
    },
    piso() {
      const mm = elige([10, 15, 20, 25]), c = ent(10, 200), x = c / (1 - mm / 100), r = techo(x);
      return NUM("El piso del mayoreo", `Tu costo es ${b(m(c))} y tu margen mínimo es ${b(mm + " %")}. ¿Cuál es tu precio piso? (redondea hacia arriba al peso)`, [C(r, "$", 0)],
        `${m(c)} ÷ ${num(1 - mm / 100)} = ${num(x)} → ${b(m(r))}.`);
    },
    promo() {
      const P = ent(5, 30) * 10, c = r2(P * elige([.4, .5, .6, .7])), t = elige(["2 × 1", "3 × 2"]), [lleva, paga] = t === "2 × 1" ? [2, 1] : [3, 2], r = r2(paga * P - lleva * c);
      return NUM("Promociones", `Precio ${b(m(P))}, costo ${b(m(c))}. Con un ${b(t)}, ¿cuánto ganas (o pierdes) por cada promoción? Si pierdes, escribe el número con signo menos.`, [C(r)],
        `Cobras ${paga} × ${m(P)} = ${m(paga * P)}; entregas ${lleva} piezas que cuestan ${m(lleva * c)}. ${m(paga * P)} − ${m(lleva * c)} = ${b(m(r))}.`);
    },
    paquete() {
      const ps = [ent(6, 20) * 10, ent(5, 15) * 10, ent(4, 12) * 10], cs = ps.map((p) => r2(p * elige([.5, .6, .65]))), suel = ps.reduce((a, x) => a + x, 0), cos = r2(cs.reduce((a, x) => a + x, 0)), paq = suel - ent(1, 6) * 10;
      return NUM("Paquetes", `Tres productos sueltos valen ${ps.map(m).join(", ")} y cuestan ${cs.map(m).join(", ")}. Los vendes juntos en un paquete de ${b(m(paq))}. ¿Cuánto ganas con el paquete?`, [C(r2(paq - cos))],
        `Costo de los tres: ${m(cos)}. ${m(paq)} − ${m(cos)} = ${b(m(r2(paq - cos)))} (sueltos ganarías ${m(r2(suel - cos))}).`);
    },
    op() {
      return OP("Mayoreo", "Tu precio de mayoreo es desde 12 piezas. Un cliente compra 2 y pide precio de mayoreo «porque es cliente frecuente». ¿Qué conviene?",
        ["Explicar que el precio baja por volumen y ofrecerlo desde 12 piezas", "Darle el precio de mayoreo para no perderlo", "Bajarle más que el mayoreo", "Subirle el precio"],
        `${b("El precio baja por volumen, no por regateo.")}`);
    },
    caso() {
      const P = ent(18, 25), c = ent(10, P - 5), d = elige([10, 15]), n = 12, pd = r2(P * n * (1 - d / 100)), g = r2(pd - c * n);
      return NUM("Caso: los tamales de Lupita", `Lupita (caso inventado) vende el tamal en ${b(m(P))} (costo ${b(m(c))}) y quiere dar ${b(d + " %")} de descuento por docena.`,
        [C(pd, "$", null, "Precio de la docena con descuento"), C(g, "$", null, "Ganancia por docena")],
        `${n} × ${m(P)} = ${m(n * P)}; menos ${d} % = ${b(m(pd))}. Costo: ${n} × ${m(c)} = ${m(n * c)}. Ganancia: ${b(m(g))}.`);
    },
  };

  // ================================================================ LECCIÓN 9: cotizar trabajos a la medida
  const L9 = {
    desp() {
      const M = ent(5, 80) * 100, d = elige([5, 8, 10, 12, 15]), r = r2(M * (1 + d / 100));
      return NUM("Material con desperdicio", `El material de un trabajo a la medida suma ${b(m(M))}. Le agregas ${b(d + " %")} de desperdicio. ¿Cuánto cotizas de material?`, [C(r)],
        `${m(M)} + ${d} % = ${m(M)} + ${m(M * d / 100)} = ${b(m(r))}.`);
    },
    costo() {
      const M = ent(5, 40) * 100, h = ent(4, 30), t = ent(60, 150, 10), i = elige([5, 10, 15]), s = M + h * t, r = r2(s * (1 + i / 100));
      return NUM("Horas e imprevistos", `Material ${b(m(M))}, ${b(h + " h")} de trabajo a ${b(m(t))} la hora e imprevistos de ${b(i + " %")}. ¿Cuál es el costo?`, [C(r)],
        `${m(M)} + ${h} × ${m(t)} = ${m(s)}. Más ${i} %: ${m(s)} × ${num(1 + i / 100)} = ${b(m(r))}.`);
    },
    precio() {
      const c = ent(10, 120) * 50, mg = elige([25, 30, 35, 40]), x = c / (1 - mg / 100), r = techo(x / 10) * 10;
      return NUM("Precio de la cotización", `El costo de un trabajo es ${b(m(c))} y quieres ${b(mg + " %")} de margen. ¿Cuánto cotizas? Redondea hacia arriba al siguiente múltiplo de 10.`, [C(r, "$", 0)],
        `${m(c)} ÷ ${num(1 - mg / 100)} = ${num(x)} → ${b(m(r))}.`);
    },
    anticipo() {
      const P = ent(10, 200) * 50, a = elige([30, 40, 50, 60]), r = r2(P * a / 100);
      return NUM("Anticipo", `Cotizaste ${b(m(P))} y pides ${b(a + " %")} de anticipo. ¿De cuánto es el anticipo?`, [C(r)], `${m(P)} × ${num(a / 100)} = ${b(m(r))}.`);
    },
    dias() {
      const h = ent(10, 60), hd = elige([3, 4, 5, 6]), r = techo(h / hd);
      return NUM("Fecha de entrega", `Un trabajo lleva ${b(h + " h")} y le puedes dedicar ${b(hd + " h")} al día. ¿Cuántos días de trabajo necesitas, redondeando hacia arriba?`, [C(r, "días", 0)], `${h} ÷ ${hd} = ${num(h / hd)} → ${b(r)} días.`);
    },
    op() {
      const falta = elige([["la vigencia", "Precio, anticipo y fecha de entrega"], ["el anticipo", "Precio, vigencia y fecha de entrega"], ["las medidas", "Precio, anticipo, vigencia y fecha"]]);
      return OP("¿Qué le falta?", `Una cotización de un librero a la medida dice: «${falta[1]}». ¿Qué le falta?`,
        [falta[0].charAt(0).toUpperCase() + falta[0].slice(1), "Nada: está completa", "El nombre de la competencia", "Una foto de otro librero"],
        `Le falta ${b(falta[0])}. Una cotización lleva medidas, material, precio, anticipo, vigencia y fecha.`);
    },
    caso() {
      const n = elige([100, 150, 200]), c = ent(10, 15) + elige([0, .5]), i = 5, mg = elige([30, 35]), cost = r2(n * c * (1 + i / 100)), P = techo(cost / (1 - mg / 100) / 10) * 10;
      return NUM("Caso: los tamales de Lupita", `Le piden a Lupita (caso inventado) ${b(n)} tamales para una fiesta. Cada uno le cuesta ${b(m(c))}; suma ${i} % de imprevistos y quiere ${b(mg + " %")} de margen. Pide 50 % de anticipo.`,
        [C(cost, "$", null, "Costo con imprevistos"), C(P, "$", 0, "Precio (al siguiente múltiplo de 10)"), C(r2(P / 2), "$", null, "Anticipo")],
        `${n} × ${m(c)} × 1.05 = ${b(m(cost))}. ${m(cost)} ÷ ${num(1 - mg / 100)} → ${b(m(P))}. Anticipo: ${b(m(r2(P / 2)))}.`);
    },
  };

  const LECCIONES = { 1: L1, 2: L2, 3: L3, 4: L4, 5: L5, 6: L6, 7: L7, 8: L8, 9: L9 };
  // Receta de cada intento: 8 de la lección (o 10 en la lección 1) + 2 de repaso de lecciones anteriores.
  const RECETAS = {
    1: ["parte", "parte", "lote", "lote", "empaque", "empaque", "estima", "error", "lote", "caso"],
    2: ["rend", "util", "util", "corte", "falla", "prom", "op", "caso"],
    3: ["tarifa", "horas", "horas", "mo", "mo", "lote", "op", "caso"],
    4: ["fijos", "fijos", "desgaste", "comision", "total", "entrega", "op", "caso"],
    5: ["pct", "pct", "sobre", "margen", "precio", "comision", "op", "caso"],
    6: ["queda", "pe", "pe", "meta", "dia", "precioN", "op", "caso"],
    7: ["rango", "costomax", "costomax", "margenReal", "unidad", "op", "margenReal", "caso"],
    8: ["desc", "desc", "piezas", "piso", "promo", "paquete", "op", "caso"],
    9: ["desp", "costo", "precio", "precio", "anticipo", "dias", "op", "caso"],
  };
  const REPASO = { 1: ["lote", "parte"], 2: ["util", "falla"], 3: ["mo", "horas"], 4: ["fijos", "total"], 5: ["precio", "margen"], 6: ["pe", "meta"], 7: ["costomax"], 8: ["desc", "piezas"], 9: ["costo"] };
  const TITULOS = { 1: "¿Cuánto te cuesta una pieza?", 2: "Lo que se tira también se paga", 3: "Tu hora también cuesta", 4: "Los gastos que no se ven", 5: "Margen no es lo mismo que sobreprecio", 6: "¿Cuántas tienes que vender?", 7: "Mirar a la competencia sin copiarla", 8: "Descuentos, mayoreo y paquetes", 9: "Cotizar trabajos a la medida" };

  function intentoLeccion(n, s) {
    semilla(s);
    const out = RECETAS[n].map((g) => Object.assign(LECCIONES[n][g](), { lec: n }));
    if (n > 1) for (let k = 0; k < 2; k++) { const l = ent(1, n - 1), g = elige(REPASO[l]); out.splice(out.length - 1, 0, Object.assign(LECCIONES[l][g](), { lec: l, repaso: true })); }
    return out;
  }
  // Examen final: 20 ejercicios; de cada lección 2 (uno de concepto y uno de cuenta) y 2 casos extra al azar.
  function intentoExamen(s) {
    semilla(s);
    const out = [];
    for (let n = 1; n <= 9; n++) {
      const gs = Object.keys(LECCIONES[n]).filter((g) => g !== "caso");
      const a = elige(gs); let bb = elige(gs); let k = 0; while (bb === a && k++ < 10) bb = elige(gs);
      out.push(Object.assign(LECCIONES[n][a](), { lec: n }), Object.assign(LECCIONES[n][bb](), { lec: n }));
    }
    const l1 = ent(4, 9); let l2 = ent(4, 9); while (l2 === l1) l2 = ent(4, 9);
    out.push(Object.assign(LECCIONES[l1].caso(), { lec: l1 }), Object.assign(LECCIONES[l2].caso(), { lec: l2 }));
    return out;
  }

  function leer(txt) { const s = String(txt).replace(/[\s$,%]/g, "").replace(/[−–]/g, "-").replace(/(h|piezas|días|dias)$/i, ""); return /^-?\d+(\.\d+)?$/.test(s) ? parseFloat(s) : null; }
  function califica(e, valores) {
    if (e.ops) return valores[0] === e.c;
    return e.campos.every((c, i) => { const v = leer(valores[i] ?? ""); return v !== null && Math.abs(v - c.r) <= c.tol + 1e-9; });
  }

  // Autoprueba: corre muchos intentos y revisa que cada respuesta sea un número válido y que el último número en negritas
  // de la explicación coincida con la respuesta del último campo.
  function autoprueba(n, veces = 500) {
    const err = [];
    for (let s = 1; s <= veces && err.length < 6; s++) {
      const lista = n === "examen" ? intentoExamen(s) : intentoLeccion(n, s);
      if (n !== "examen" && lista.length !== 10) err.push(`semilla ${s}: ${lista.length} ejercicios`);
      lista.forEach((e) => {
        if (e.ops) { if (!(e.c >= 0 && e.c < e.ops.length) || new Set(e.ops).size !== e.ops.length) err.push(`semilla ${s} L${e.lec} ${e.tema}: opciones`); return; }
        e.campos.forEach((c) => { if (!Number.isFinite(c.r)) err.push(`semilla ${s} L${e.lec} ${e.tema}: ${c.r}`); });
        const bs = [...e.resp.matchAll(/<b>([^<]*)<\/b>/g)].map((x) => leer(x[1].replace(/ piezas| al día| días| h| la hora| al mes/g, ""))).filter((v) => v !== null);
        const ult = e.campos[e.campos.length - 1].r;
        if (!bs.length || Math.abs(bs[bs.length - 1] - ult) > .011) err.push(`semilla ${s} L${e.lec} ${e.tema}: explicación ${bs[bs.length - 1]} ≠ ${ult}`);
        if (e.html.includes("NaN") || e.resp.includes("NaN")) err.push(`semilla ${s} L${e.lec} ${e.tema}: NaN`);
      });
    }
    return err;
  }

  root.PRECIO_EJ = { intentoLeccion, intentoExamen, califica, leer, autoprueba, TITULOS, RECETAS, LECCIONES, m };
})(__raiz);

export const PRECIO_EJ = __raiz.PRECIO_EJ
