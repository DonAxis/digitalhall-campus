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
//   huerto  · Hidroponía y Microverdes: banco + herramientas/huerto/ejercicios/motor.html (una a la vez, con reloj)
//
// Los paquetes con `protegido: true` llevan respuestas escritas: se escriben en
// protegido/<id>/NN.js (fuera de git) y subir-contenido.mjs los sube a Storage como
// campus/cursos/<id>/<NN>/ejercicios.js, con la misma protección que el video.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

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
]

const ENCABEZADO = (origen) => `// GENERADO por scripts/importar-ejercicios.mjs desde\n// ${origen}\n// No editar a mano: corrige el prototipo y vuelve a importar.\n/* eslint-disable */\n`

const scriptEnLinea = (html) => {
  const ini = html.indexOf('<script>')
  return html.slice(ini + 8, html.indexOf('</script>', ini))
}
const aprueba = (s) => (s.match(/const APRUEBA\s*=\s*(\d+)/) || s.match(/"aprueba":\s*(\d+)/) || [, 9])[1]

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

for (const { id, formato, saltar = [], solo = null, protegido = false } of IMPORTAR) {
  const dirCurso = join(CURSOS, id)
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
