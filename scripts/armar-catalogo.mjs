// Arma el catálogo de cursos de Campus a partir del taller de cursos (../cursos).
//
// Escribe src/config/cursos.generado.json con cada curso o nivel que se vende,
// sus lecciones (número y título reales) y qué archivos tiene cada una.
// El id de cada curso es el mismo que usan los botones de los PDF:
// https://campus.digitalhall.com.mx/cursos/<id>/<NN>, y el mismo de los accesos.
//
// Solo copia títulos y nombres de archivo: nada de contenido de pago ni respuestas.
// Uso: node scripts/armar-catalogo.mjs   (también lo usa scripts/subir-contenido.mjs)
import { readdirSync, readFileSync, writeFileSync, existsSync, statSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..')
export const TALLER_CURSOS = resolve(raiz, '..', 'cursos')

// Lo que no sale de las carpetas: nombre comercial, línea y si sigue en borrador
// (borrador = producido pero sin aprobar; solo lo ven administradores y probadores).
export const CURSOS = [
  // Rutas por niveles
  { id: 'logica-1-razonamiento', carpeta: 'logica-1-razonamiento', ruta: 'logica', rutaTitulo: 'Lógica para pensar mejor', nivel: 1, titulo: 'Lógica y razonamiento' },
  { id: 'logica-2-algoritmos', carpeta: 'logica-2-algoritmos', ruta: 'logica', rutaTitulo: 'Lógica para pensar mejor', nivel: 2, titulo: 'Algoritmos y resolución de problemas' },
  { id: 'logica-3-pseudocodigo', carpeta: 'logica-3-pseudocodigo', ruta: 'logica', rutaTitulo: 'Lógica para pensar mejor', nivel: 3, titulo: 'Pseudocódigo y diagramas de flujo' },
  { id: 'logica-4-python', carpeta: 'logica-4-python', ruta: 'logica', rutaTitulo: 'Lógica para pensar mejor', nivel: 4, titulo: 'Programación en Python y depuración' },
  { id: 'matematicas-1-calculo-mental', carpeta: 'matematicas-1-calculo-mental', ruta: 'matematicas', rutaTitulo: 'Matemáticas Fundamentales', nivel: 1, titulo: 'Cálculo mental y tablas' },
  { id: 'matematicas-2-fracciones-decimales-porcentajes', carpeta: 'matematicas-2-fracciones-decimales-porcentajes', ruta: 'matematicas', rutaTitulo: 'Matemáticas Fundamentales', nivel: 2, titulo: 'Fracciones, decimales y porcentajes' },
  { id: 'matematicas-3-proporciones-y-graficas', carpeta: 'matematicas-3-proporciones-y-graficas', ruta: 'matematicas', rutaTitulo: 'Matemáticas Fundamentales', nivel: 3, titulo: 'Proporciones, regla de tres y gráficas' },
  { id: 'matematicas-4-algebra-basica', carpeta: 'matematicas-4-algebra-basica', ruta: 'matematicas', rutaTitulo: 'Matemáticas Fundamentales', nivel: 4, titulo: 'Álgebra básica' },
  { id: 'dibujo-1-fundamentos', carpeta: 'dibujo/1-fundamentos', ruta: 'dibujo', rutaTitulo: 'Dibujo', nivel: 1, titulo: 'Fundamentos' },
  { id: 'dibujo-2-paisaje', carpeta: 'dibujo/2-paisaje', ruta: 'dibujo', rutaTitulo: 'Dibujo', nivel: 2, titulo: 'Paisaje' },
  { id: 'dibujo-3-rostros', carpeta: 'dibujo/3-rostros', ruta: 'dibujo', rutaTitulo: 'Dibujo', nivel: 3, titulo: 'Rostros' },
  { id: 'caligrafia-1-cursiva', carpeta: 'caligrafia/1-cursiva', ruta: 'caligrafia', rutaTitulo: 'Caligrafía', nivel: 1, titulo: 'Letra cursiva' },
  { id: 'caligrafia-2-gotica', carpeta: 'caligrafia/2-gotica', ruta: 'caligrafia', rutaTitulo: 'Caligrafía', nivel: 2, titulo: 'Letra gótica' },
  { id: 'caligrafia-3-lettering', carpeta: 'caligrafia/3-lettering', ruta: 'caligrafia', rutaTitulo: 'Caligrafía', nivel: 3, titulo: 'Lettering con plumón de pincel' },
  // Cursos de una pieza
  { id: 'comprension-lectora', carpeta: 'comprension-lectora', ruta: 'comprension', rutaTitulo: 'Comprensión lectora', nivel: 1, titulo: 'Comprensión lectora' },
  { id: 'comprension-lectora-2', carpeta: 'comprension-lectora/nivel-2', ruta: 'comprension', rutaTitulo: 'Comprensión lectora', nivel: 2, titulo: 'Lectura académica' },
  { id: 'gramatica-y-ortografia', carpeta: 'gramatica-y-ortografia', titulo: 'Escribe sin errores' },
  { id: 'tecnicas-de-estudio', carpeta: 'tecnicas-de-estudio', titulo: 'Primero tú, luego la IA' },
  { id: 'hidroponia', carpeta: 'hidroponia', titulo: 'Huertos en tu ventana' },
  { id: 'microverdes', carpeta: 'microverdes', titulo: 'Microverdes en tu ventana' },
  { id: 'ponle-precio', carpeta: 'ponle-precio', titulo: 'Ponle precio a lo que haces' },
]

// Archivos de la carpeta entrega/ que Campus muestra (el resto se ignora).
export const ARCHIVOS = ['video.mp4', 'portada.jpg', 'guia-carta.pdf', 'guia-celular.pdf', 'hoja-practica.pdf', 'mini-clase.mp4']

const limpiarTitulo = (t) =>
  t.replace(/^#\s*/, '')
    .replace(/^Nivel \d+\s*·\s*/, '')
    .replace(/^Lección \d+\s*[:—-]\s*/, '')
    .trim()

// Clave de la lección en la dirección: "01"…"09", y "guia" para el anexo de técnicas.
const claveDe = (carpeta) => (/^\d\d-/.test(carpeta) ? carpeta.slice(0, 2) : carpeta.startsWith('guia') ? 'guia' : null)

export function leerCatalogo() {
  return CURSOS.map((c) => {
    const dir = join(TALLER_CURSOS, c.carpeta, 'lecciones')
    const lecciones = existsSync(dir)
      ? readdirSync(dir)
          .filter((d) => statSync(join(dir, d)).isDirectory() && claveDe(d))
          .sort()
          .map((d) => {
            const contenido = join(dir, d, 'contenido.md')
            const linea = existsSync(contenido) ? readFileSync(contenido, 'utf8').split('\n').find((l) => l.startsWith('# ')) : null
            const entrega = join(dir, d, 'entrega')
            const archivos = existsSync(entrega) ? ARCHIVOS.filter((a) => existsSync(join(entrega, a))) : []
            // Ejercicios con respuestas: módulo protegido (scripts/importar-ejercicios.mjs → protegido/), se sube a Storage.
            if (existsSync(join(raiz, 'protegido', c.id, `${claveDe(d)}.js`))) archivos.push('ejercicios.js')
            return { n: claveDe(d), carpeta: d, titulo: linea ? limpiarTitulo(linea) : d.slice(3).replace(/-/g, ' '), archivos }
          })
      : []
    return { ...c, lecciones }
  })
}

// Solo al llamarlo directo (no al importarlo desde otro script).
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (!existsSync(TALLER_CURSOS)) {
    console.error(`No encuentro ${TALLER_CURSOS}. El catálogo solo se arma desde el taller de cursos.`)
    process.exit(1)
  }
  const catalogo = leerCatalogo().map(({ carpeta, lecciones, ...c }) => ({
    ...c,
    lecciones: lecciones.map(({ carpeta: _, ...l }) => l),
  }))
  const destino = join(raiz, 'src', 'config', 'cursos.generado.json')
  writeFileSync(destino, JSON.stringify({ generado: new Date().toISOString().slice(0, 10), cursos: catalogo }, null, 1) + '\n')
  for (const c of catalogo) console.log(`${c.id.padEnd(30)} ${String(c.lecciones.length).padStart(2)} lecciones, ${c.lecciones.filter((l) => l.archivos.includes('video.mp4')).length} con video`)
}
