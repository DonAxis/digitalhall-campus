// De dónde salen los ejercicios de cada lección:
//  1. src/paquetes/<curso>/NN.js: generadores sin respuestas escritas; van dentro de Campus.
//  2. ejercicios.js en Storage (campus/cursos/<curso>/<NN>/): bancos con respuestas escritas.
//     Los escribe scripts/importar-ejercicios.mjs en protegido/ (fuera de git) y los sube
//     scripts/subir-contenido.mjs. Solo los descarga quien tiene acceso a la lección.
// Cada módulo exporta `formato`; src/motor/adaptar.js lo traduce al formato único de pregunta.
import { urlProtegida } from '../datos/campus.js'
import { rutaArchivo } from '../config/cursos.js'

const modulos = import.meta.glob('../paquetes/*/[0-9][0-9].js')

async function importarTexto(texto) {
  const url = URL.createObjectURL(new Blob([texto], { type: 'text/javascript' }))
  try { return await import(/* @vite-ignore */ url) } finally { URL.revokeObjectURL(url) }
}

async function cargarProtegido(cursoId, n) {
  const u = await urlProtegida(rutaArchivo(cursoId, n, 'ejercicios.js'))
  try { return await importarTexto(await (await fetch(u)).text()) } finally { URL.revokeObjectURL(u) }
}

// `local`: solo en `npm run dev` (página /prueba-motor): lee protegido/ del servidor de desarrollo.
// En el sitio publicado esa carpeta no existe.
export function cargador(cursoId, n, archivos = [], { local = false } = {}) {
  const dentro = modulos[`../paquetes/${cursoId}/${n}.js`]
  if (dentro) return dentro
  if (local) return () => import(/* @vite-ignore */ `/protegido/${cursoId}/${n}.js`)
  if (archivos.includes('ejercicios.js')) return () => cargarProtegido(cursoId, n)
  return null
}
