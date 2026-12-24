// Importa los generadores de ejercicios de los prototipos de cada curso a
// paquetes de Campus (src/paquetes/<id>/NN.js + estilos.css). Los generadores
// se copian tal cual, envueltos en un módulo; no se editan a mano: si cambia un
// prototipo, se vuelve a correr este script.
//
//   node scripts/importar-ejercicios.mjs
//
// Formatos (los traduce src/motor/adaptar.js al formato único del motor):
//   receta  · Matemáticas 1 a 4: TIPOS + RECETA + `let rnd;` en ejercicios.html
//   logica  · Lógica 2 a 4: base.html con intento(semilla) (+ pseudo.js y py.js)
//   precio  · Ponle precio: herramientas/ejercicios.js (window.PRECIO_EJ)
//   logica1 · Lógica 1: cada lección arma su intento dentro de generar() (se rescata ese armado)
//   pasos   · Lógica 1, lección 1: opciones, ordenar pasos y casilla de la cuadrícula (protegido)
//   gramatica · Escribe sin errores: bancos A–D + RECETA/TIEMPO/NOMBRE (una a la vez, con reloj; protegido)
//   estudio · Primero tú, luego la IA: RECETA de constructores (opciones, verdadero o falso, ordenar); reloj; protegido
//   lectura · Comprensión lectora 1 y 2: textos con reloj de lectura y preguntas (lee y contesta); protegido
//   datos   · Dibujo y Caligrafía: const DATOS = {...} con el cuestionario (caligrafía lleva su motor de letras); protegido
//   huerto  · Hidroponía y Microverdes: banco + herramientas/huerto/ejercicios/motor.html (una a la vez, con reloj)
//
// Los paquetes con `protegido: true` llevan respuestas escritas: se escriben en
// protegido/<id>/NN.js (fuera de git) y subir-contenido.mjs los sube a Storage como
// campus/cursos/<id>/<NN>/ejercicios.js, con la misma protección que el video.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..')
const CURSOS = join(RAIZ, '..', 'cursos')

const IMPORTAR = [
  { id: 'matematicas-1-calculo-mental', formato: 'receta' },
  { id: 'matematicas-2-fracciones-decimales-porcentajes', formato: 'receta' },
  { id: 'matematicas-3-proporciones-y-graficas', formato: 'receta' },
  { id: 'matematicas-4-algebra-basica', formato: 'receta' },
  { id: 'logica-2-algoritmos', formato: 'logica' },
  { id: 'logica-3-pseudocodigo', formato: 'logica' },
  { id: 'logica-4-python', formato: 'logica' },
  { id: 'ponle-precio', formato: 'precio' },
  // Lección 1: sus ejercicios fijos llevan respuestas escritas, así que va aparte y protegida.
  { id: 'logica-1-razonamiento', formato: 'logica1', saltar: ['01'] },
  { id: 'logica-1-razonamiento', formato: 'pasos', solo: ['01'], protegido: true },
  // Bancos con respuestas escritas: van protegidos (protegido/ → Storage), nunca en el código público.
  { id: 'hidroponia', formato: 'huerto', protegido: true },
  { id: 'microverdes', formato: 'huerto', protegido: true },
  { id: 'gramatica-y-ortografia', formato: 'gramatica', protegido: true },
  { id: 'tecnicas-de-estudio', formato: 'estudio', protegido: true },
  { id: 'comprension-lectora', formato: 'lectura', protegido: true },
  { id: 'comprension-lectora-2', carpeta: 'comprension-lectora/nivel-2', formato: 'lectura', protegido: true },
  { id: 'dibujo-1-fundamentos', carpeta: 'dibujo/1-fundamentos', formato: 'datos', protegido: true },
  { id: 'dibujo-2-paisaje', carpeta: 'dibujo/2-paisaje', formato: 'datos', protegido: true },
  { id: 'dibujo-3-rostros', carpeta: 'dibujo/3-rostros', formato: 'datos', protegido: true },
  { id: 'caligrafia-1-cursiva', carpeta: 'caligrafia/1-cursiva', formato: 'datos', protegido: true },
  { id: 'caligrafia-2-gotica', carpeta: 'caligrafia/2-gotica', formato: 'datos', protegido: true },
  { id: 'caligrafia-3-lettering', carpeta: 'caligrafia/3-lettering', formato: 'datos', protegido: true },
]

const ENCABEZADO = (origen) => `// GENERADO por scripts/importar-ejercicios.mjs desde\n// ${origen}\n// No editar a mano: corrige el prototipo y vuelve a importar.\n/* eslint-disable */\n`

const scriptEnLinea = (html) => {
  const ini = html.indexOf('<script>')
  return html.slice(ini + 8, html.indexOf('</script>', ini))
}
const aprueba = (s) => (s.match(/const APRUEBA\s*=\s*(\d+)/) || s.match(/"aprueba":\s*(\d+)/) || [, 9])[1]

// ---------- gramatica: bancos A–D y receta; el armado se reproduce sin pantalla ----------
function moduloGramatica(script, origen) {
  script = script.replace(/\r\n/g, "\n")
  const fin = script.indexOf('\nlet ejercicios')
  const tokens = script.match(/function tokens\(t\)\{[\s\S]*?\n\}\n/)
  const mostrar = script.match(/function mostrar\(\)\{[\s\S]*?\n\}\n/)
  if (fin < 0 || !tokens || !mostrar || !/const RECETA/.test(script)) throw new Error(`${origen}: no tiene el patrón gramatica`)
  const texto = (re, def) => JSON.stringify((mostrar[0].match(re) || [, def])[1])
  return `export const formato = 'gramatica'

export function crear() {
${script.slice(0, fin)}
${tokens[0]}
  const SI_C = ${texto(/data-j="1">([^<]+)<\/button>/, 'Sí, está bien')}
  const NO_C = ${texto(/data-j="0">([^<]+)<\/button>/, 'No, tiene un error')}
  const INS_B = ${texto(/e\.ins \|\| '([^']+)'/, 'Toca la palabra con error, o elige “No hay error”.')}
  function intento(semilla) {
    rnd = mulberry32(semilla)
    const banco = { A, B, C, D }, lista = []
    RECETA.forEach(([t, n]) => revuelve(banco[t].map((e, i) => ({ t, i }))).slice(0, n).forEach((x) => lista.push(x)))
    const ej = revuelve(lista).map((x) => ({ ...banco[x.t][x.i], t: x.t, id: x.t + (x.i + 1) }))
    ej.forEach((e) => {
      if (e.ops) { const ord = revuelve(e.ops.map((_, j) => j)); e.okTxt = e.ops[e.ok]; e.ops = ord.map((j) => e.ops[j]); e.ok = e.ops.indexOf(e.okTxt) }
      if (e.t === 'B') e.tk = tokens(e.txt)
    })
    return ej
  }
  return { intento, SECCION, TIEMPO, NOMBRE, APRUEBA, SI_C, NO_C, INS_B }
}
`
}

// ---------- estudio: constructores que devuelven {tipo, p, ops, ok, e} o {orden}; se arma sin pantalla ----------
function moduloEstudio(script, origen) {
  script = script.replace(/\r\n/g, '\n')
  const fin = script.indexOf('\nlet actuales')
  if (fin < 0 || !/const RECETA/.test(script) || !/\nfunction mc\(/.test(script)) throw new Error(`${origen}: no tiene el patrón estudio`)
  return `export const formato = 'estudio'

export function crear() {
${script.slice(0, fin)}
  function intento(semilla) {
    rnd = mulberry32(semilla)
    const vistos = new Set()
    return RECETA.map((f) => { let e; let k = 0; do { e = f(); k++ } while (vistos.has(e.p) && k < 30); vistos.add(e.p); return e })
  }
  return { intento, SEG, APRUEBA }
}
`
}

// ---------- lectura: banco o generadores + armar(); calificación con etiquetas de error (MENSAJES) ----------
function moduloLectura(script, origen) {
  script = script.replace(/\r\n/g, '\n')
  const fin = script.indexOf('/* ===================== Aviso con Sí')
  const etiqueta = script.match(/function etiquetaDe\(q, valor\)\{[\s\S]*?\n\}\n/)
  if (fin < 0 || !etiqueta || !/\nfunction armar\(\)/.test(script) || !/const MENSAJES = /.test(script)) throw new Error(`${origen}: no tiene el patrón lectura`)
  let cuerpo = script.slice(0, fin).replace('const Q = new URLSearchParams(location.search);', "const Q = new URLSearchParams('');")
  // Constantes que algunas lecciones declaran después del armado.
  for (const nombre of ['LETRAS', 'LDN', 'palabras']) {
    if (new RegExp(`\\bconst ${nombre}\\b`).test(cuerpo)) continue
    const linea = script.match(new RegExp(`^const ${nombre}\\b.*$`, 'm'))
    if (linea) cuerpo += `\n${linea[0]}`
  }
  if (!/\bconst palabras\b/.test(cuerpo)) cuerpo += '\nconst palabras = html => html.replace(/<[^>]+>/g," ").trim().split(/\\s+/).length;'
  if (!/\bconst LDN\b/.test(cuerpo)) cuerpo += '\nconst LDN = ["Lo dice","Se deduce","No se sabe"];'
  if (!/\bconst LETRAS\b/.test(cuerpo)) cuerpo += '\nconst LETRAS = "ABCD";'
  if (!/\bNS\b\s*=/.test(cuerpo)) cuerpo += '\nconst DI = 0, DE = 1, NS = 2;'
  return `export const formato = 'lectura'

export function crear() {
${cuerpo}
${etiqueta[0]}
  const tiempoLectura = (f) => Math.max(CFG.tMin, (palabras(f.lectura) / CFG.ppm) * 60 * CFG.mult)
  function intento(semilla) { rnd = mulberry32(semilla); return armar() }
  return { intento, CFG, MENSAJES, LDN, LETRAS, etiquetaDe, tiempoLectura }
}
`
}

// ---------- datos: dibujo y caligrafía guardan el banco en `const DATOS = {...};` (JSON) ----------
// Caligrafía dibuja las opciones de "compara" con su motor de letras (_comun/pluma.js y letras.js): va incluido.
function moduloDatos(script, origen, html, dirEj, extra = null) {
  const m = script.match(/const DATOS = (\{[\s\S]*?\});\r?\n/)
  if (!m) throw new Error(`${origen}: no tiene const DATOS`)
  const datos = JSON.parse(m[1])
  // Caligrafía: la entrega con foto no viene en la página; se toma de datos.py (fuente única del curso).
  if (extra && !datos.entrega) Object.assign(datos, extra)
  const motores = [...html.matchAll(/<script[^>]*src="([^"]*(?:pluma|letras)\.js)"/g)].map((x) => readFileSync(join(dirEj, x[1]), 'utf8'))
  if (!motores.length) return `export const formato = 'datos'\nexport const DATOS = ${JSON.stringify(datos)}\n`
  return `export const formato = 'datos'
export const DATOS = ${JSON.stringify(datos)}
const window = globalThis;
${motores.join('\n')}
const NS = 'http://www.w3.org/2000/svg'
// Igual que muestra() del prototipo, pero devuelve el SVG como texto.
export function muestra(m, ancho = 700) {
  const s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', \`0 0 \${ancho} 130\`); s.setAttribute('class', 'w-full h-auto')
  const g = document.createElementNS(NS, 'g'); s.appendChild(g)
  const alf = m.alf || 'cursiva'
  const h = alf === 'gotica' ? 52 : 38, base = alf === 'gotica' ? 92 : 84
  const alta = alf === 'gotica' ? 1.5 : 1.9, baja = alf === 'gotica' ? -.5 : -.9
  window.Pluma.pauta(g, 0, base, ancho, h, [{ y: baja, color: '#e3e8f1' }, { y: 0, color: '#8ea2c6', grosor: 1.6 }, { y: 1, color: '#c3cee2', punteada: '5 5' }, { y: alta, color: '#e3e8f1' }], { grosor: 1 })
  const o = window.Letras.opciones(alf, 16, base, h, Object.assign({ variar: m.variar }, m.opts || {}))
  window.Pluma.escribe(g, m.texto, o, { color: '#1d2433' })
  return s.outerHTML
}
`
}

// ---------- Estilos: se copian solo los del contenido y se aíslan con .paq-<id> ----------
// Lo de la página del prototipo (encabezado, botones, tarjetas, campos) lo pone el motor.
const FUERA = ['*', 'html', 'body', 'header', 'main', 'button', '.ej', '.nota', '.acciones', '.enviar', '.resultado', '.repaso', '.repasa', '.otros', '.profe', '.aviso-profe', '#prueba', '#cargando', '.resp', '.opciones', '.op', '.numero', 'input.num', 'input.bien', 'input.r', '.fila', '.pista', '.campo', '.u', '.ops', 'textarea.cod', '.cod', '.probar', '.prueba-sal', '.detalle']
function aislarSelector(s, scope) {
  s = s.trim()
  if (s === ':root') return scope
  s = s.replace(/^\.ej\s+/, '')
  if (FUERA.some((f) => s === f || s.startsWith(f + ' ') || s.startsWith(f + '.') || s.startsWith(f + ':') || s.startsWith(f + '>') || s.startsWith(f + '['))) return null
  return `${scope} ${s}`
}
function aislarCss(css, scope) {
  css = css.replace(/\/\*[\s\S]*?\*\//g, '')
  let out = ''
  let i = 0
  while (i < css.length) {
    const abre = css.indexOf('{', i)
    if (abre < 0) break
    const sel = css.slice(i, abre).trim()
    let nivel = 1
    let j = abre + 1
    while (j < css.length && nivel) { if (css[j] === '{') nivel++; else if (css[j] === '}') nivel--; j++ }
    const cuerpo = css.slice(abre + 1, j - 1)
    if (/^@(media|supports)/.test(sel)) { const dentro = aislarCss(cuerpo, scope); if (dentro.trim()) out += `${sel}{\n${dentro}}\n` }
    else if (sel.startsWith('@')) out += `${sel}{${cuerpo}}\n`
    else { const sels = sel.split(',').map((s) => aislarSelector(s, scope)).filter(Boolean); if (sels.length) out += `${sels.join(', ')}{${cuerpo.trim()}}\n` }
    i = j
  }
  return out
}
const estilos = (html) => { const m = html.match(/<style>([\s\S]*?)<\/style>/); return m ? m[1] : '' }

// ---------- Módulo de una lección según el formato ----------
function moduloReceta(script, origen) {
  const ini = script.indexOf('let rnd;')
  const fin = script.indexOf('/* ===== Intento de 10')
  if (ini < 0 || fin < 0) throw new Error(`${origen}: no tiene el patrón receta (let rnd; … Intento de 10)`)
  const receta = script.slice(fin).match(/const RECETA\s*=\s*(\[[^\]]*\]);/)
  if (!receta) throw new Error(`${origen}: falta RECETA`)
  return `${ENCABEZADO(origen)}import './estilos.css'\nexport const formato = 'receta'\nexport const APRUEBA = ${aprueba(script)}\n\nexport function crear(rnd) {\n${script.slice(ini + 8, fin)}\n  const RECETA = ${receta[1]}\n  return { TIPOS, RECETA, correcta: typeof correcta === 'function' ? correcta : null, fmt: typeof fmt === 'function' ? fmt : null }\n}\n`
}
function moduloLogica(script, origen) {
  const fin = script.indexOf('\nfunction generar(')
  if (fin < 0 || !/function intento\(/.test(script)) throw new Error(`${origen}: no tiene el patrón lógica (intento … generar)`)
  const si = (n) => `${n}: typeof ${n} !== 'undefined' ? ${n} : null`
  return `${ENCABEZADO(origen)}import './estilos.css'\nexport const formato = 'logica'\nexport const APRUEBA = ${aprueba(script)}\n\nexport function crear() {\n${script.slice(0, fin)}\n  return { intento, ${['REPASO', 'INTRO', 'revisaCodigo', 'py', 'cargarPython', 'CODIGO', 'CAJA', 'errorEs'].map(si).join(', ')} }\n}\n`
}

// Lógica 1: el intento se arma dentro de generar(), mezclado con el DOM. Se toman
// las líneas de reparto (después de `const lista = …`) y la expresión `actuales = …;`.
function moduloLogica1(script, origen) {
  const fin = script.indexOf('\nfunction generar(')
  const gen = script.slice(fin)
  const ini = gen.indexOf('\n', gen.indexOf('const lista = '))
  const act = gen.indexOf('actuales = ')
  if (fin < 0 || ini < 0 || act < 0) throw new Error(`${origen}: no tiene el patrón de Lógica 1`)
  const reparto = gen.slice(ini + 1, act)
  const expr = (gen.slice(act + 11).match(/^([^\r\n]*?);\s*\r?\n/) || [])[1]
  if (!expr) throw new Error(`${origen}: no encontré el fin de "actuales = …;"`)
  return `${ENCABEZADO(origen)}import './estilos.css'\nexport const formato = 'logica'\nexport const APRUEBA = ${aprueba(script)}\n\nexport function crear() {\n${script.slice(0, fin)}\n  function intento(semilla) {\n    rnd = mulberry32(semilla)\n${reparto}    return ${expr}\n  }\n  return { intento }\n}\n`
}

// Módulo protegido: se carga desde Storage, así que lleva sus estilos adentro.
function conEstilos(id, css, cuerpo) {
  return `const CSS = ${JSON.stringify(css)}\nif (typeof document !== 'undefined' && !document.getElementById('css-paq-${id}')) {\n  const st = document.createElement('style'); st.id = 'css-paq-${id}'; st.textContent = CSS; document.head.appendChild(st)\n}\n${cuerpo}`
}
function moduloHuerto(script, origen) {
  const fin = script.indexOf('/* ===== Pantallas')
  if (fin < 0 || !/function hazPregunta\(/.test(script) || !/const CONF = /.test(script)) throw new Error(`${origen}: no tiene el patrón huerto`)
  return `export const formato = 'huerto'\n\nexport function crear() {\n${script.slice(0, fin)}\n  function intento(semilla) {\n    rnd = mulberry32(semilla)\n    const lista = []\n    const vistos = new Set()\n    for (const g of receta()) { let e; let k = 0; do { e = hazPregunta(g); k++ } while (vistos.has(e.p) && k < 30); vistos.add(e.p); lista.push(e) }\n    return lista\n  }\n  return { intento, fmt, leeNum, CONF }\n}\n`
}

// Lógica 1, lección 1. "malla", "reglas" y "cmds" cambian de nombre: las lecciones 2 a 6 usan
// .malla para otra cosa y sus estilos siguen cargados al pasar de una lección a otra.
const renombrarPasos = (t) => t.replace(/\b(malla|reglas|cmds|lado)\b(?=[^;{}\n]*[{">])/g, 'cuadri-$1')
function moduloPasos(script, origen) {
  const fin = script.indexOf('let actuales = [];')
  if (fin < 0 || !/const RECETA/.test(script) || !/\nfunction mc\(/.test(script)) throw new Error(`${origen}: no tiene el patrón pasos`)
  // mc() original dibuja los botones; aquí devuelve los datos y los botones los pone el motor.
  const cuerpo = script.slice(0, fin).replace('\nfunction mc(', '\nfunction mcPrototipo(')
  return `export const formato = 'pasos'\nexport const APRUEBA = ${aprueba(script)}\n\nexport function crear() {\n${renombrarPasos(cuerpo)}\n  function mc(tipo, pregunta, ops, ok, explica, extra = '') { return { tipo, ops, ok, explica, html: '<p class="preg">' + pregunta + '</p>' + extra } }\n  function intento(semilla) {\n    rnd = mulberry32(semilla)\n    const vistos = new Set()\n    const clave = (e) => (e.orden ? e.orden.join() : e.html) // el mismo procedimiento revuelto cuenta como repetido\n    return RECETA.map((f) => { let e; let k = 0; do { e = f(); k++ } while (vistos.has(clave(e)) && k < 30); vistos.add(clave(e)); return e })\n  }\n  return { intento, simula, autoprueba }\n}\n`
}

for (const { id, carpeta = id, formato, saltar = [], solo = null, protegido = false } of IMPORTAR) {
  const dirCurso = join(CURSOS, carpeta)
  const dirLecciones = join(dirCurso, 'lecciones')
  const salida = join(RAIZ, protegido ? 'protegido' : join('src', 'paquetes'), id)
  mkdirSync(salida, { recursive: true })
  const scope = `.paq-${id}`
  let css = ''
  const hechas = []

  if (formato === 'precio') {
    const fuente = readFileSync(join(dirCurso, 'herramientas', 'ejercicios.js'), 'utf8')
    const cierre = '})(typeof window !== "undefined" ? window : globalThis);'
    if (!fuente.includes(cierre)) throw new Error('ponle-precio: cambió el cierre de herramientas/ejercicios.js')
    writeFileSync(join(salida, '_motor.js'), `${ENCABEZADO(`cursos/${id}/herramientas/ejercicios.js`)}const __raiz = {};\n${fuente.replace(cierre, '})(__raiz);')}\nexport const PRECIO_EJ = __raiz.PRECIO_EJ\n`)
  }

  // Entregas con foto de caligrafía, desde datos.py: { <num>: { entrega, codigo } }.
  let entregas = null
  if (formato === 'datos' && existsSync(join(dirCurso, 'datos.py'))) {
    const py = "import json,runpy,sys; d=runpy.run_path(sys.argv[1]); c=d['CURSO']; print(json.dumps({str(l['num']): {'entrega': l.get('entrega'), 'codigo': 'CAL%d-%02d' % (c['numero'], l['num'])} for l in d['LECCIONES']}))"
    entregas = JSON.parse(execFileSync('python', ['-c', py, join(dirCurso, 'datos.py')], { encoding: 'utf8' }))
  }

  for (const d of readdirSync(dirLecciones).sort()) {
    const dirEj = join(dirLecciones, d, 'ejercicios')
    const nombre = existsSync(join(dirEj, 'ejercicios.html')) ? 'ejercicios.html' : existsSync(dirEj) && readdirSync(dirEj).find((f) => f.endsWith('.html'))
    const n = d.slice(0, 2)
    if (!/^\d\d-/.test(d) || !nombre || saltar.includes(n) || (solo && !solo.includes(n))) continue
    const html = join(dirEj, nombre)
    const origen = `cursos/${id}/lecciones/${d}/ejercicios/${nombre}`
    const fuente = readFileSync(html, 'utf8')
    const script = scriptEnLinea(fuente)
    const cssLeccion = aislarCss(estilos(fuente), scope)
    css += `/* ${d} */\n` + cssLeccion
    if (formato === 'pasos') {
      const suyos = cssLeccion.split('\n').filter((l) => /^\.paq-\S+\{|\.(malla|reglas|cmds|preg)\b/.test(l)).join('\n')
      writeFileSync(join(salida, `${n}.js`), ENCABEZADO(origen) + conEstilos(`${id}-${n}`, renombrarPasos(suyos), moduloPasos(script, origen)))
      hechas.push(n)
      continue
    }
    if (formato === 'datos') {
      writeFileSync(join(salida, `${n}.js`), ENCABEZADO(origen) + conEstilos(id, cssLeccion, moduloDatos(script, origen, fuente, dirEj, entregas?.[String(Number(n))])))
      hechas.push(n)
      continue
    }
    if (formato === 'lectura') {
      writeFileSync(join(salida, `${n}.js`), ENCABEZADO(origen) + conEstilos(id, cssLeccion, moduloLectura(script, origen)))
      hechas.push(n)
      continue
    }
    if (formato === 'gramatica' || formato === 'estudio') {
      writeFileSync(join(salida, `${n}.js`), ENCABEZADO(origen) + (formato === 'gramatica' ? moduloGramatica : moduloEstudio)(script, origen))
      hechas.push(n)
      continue
    }
    if (protegido) {
      writeFileSync(join(salida, `${n}.js`), ENCABEZADO(origen) + conEstilos(id, cssLeccion, moduloHuerto(script, origen)))
      hechas.push(n)
      continue
    }
    const codigo =
      formato === 'receta' ? moduloReceta(script, origen)
      : formato === 'logica' ? moduloLogica(script, origen)
      : formato === 'logica1' ? moduloLogica1(script, origen)
      : `${ENCABEZADO(origen)}import './estilos.css'\nexport { PRECIO_EJ as motor } from './_motor.js'\nexport const formato = 'precio'\nexport const APRUEBA = ${aprueba(script)}\nexport const leccion = ${Number((script.match(/"leccion":\s*(\d+)/) || [, n])[1])}\n`
    writeFileSync(join(salida, `${n}.js`), codigo)
    hechas.push(n)
  }
  // Las 6 o 9 hojas suelen traer las mismas reglas: se quitan las repetidas.
  const vistas = new Set()
  css = css.split('\n').filter((l) => l.startsWith('/*') || l.startsWith('@') || l === '}' || !l.trim() || (!vistas.has(l) && vistas.add(l))).filter((l) => !l.startsWith('/*')).join('\n')
  if (!protegido) writeFileSync(join(salida, 'estilos.css'), `/* GENERADO por scripts/importar-ejercicios.mjs: estilos del contenido de los prototipos, aislados en ${scope} */\n${css}`)
  console.log(`${id.padEnd(48)} ${formato.padEnd(7)} ${hechas.length} lecciones`)
}
