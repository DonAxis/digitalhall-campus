// Sube el contenido de las lecciones (carpetas entrega/ del taller de cursos) al
// bucket de Firebase, en campus/cursos/<id>/<NN>/. Ahí lo protege storage.rules:
// solo lo descarga quien tiene acceso al curso (o la lección está gratis).
//
// Requiere gcloud con una cuenta dueña del proyecto. Solo sube lo que cambió (rsync).
// Uso: node scripts/subir-contenido.mjs [id-del-curso ...]   (sin ids: todos)
import { execSync } from 'node:child_process'
import { join, dirname } from 'node:path'
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { leerCatalogo, TALLER_CURSOS, CURSOS, ARCHIVOS } from './armar-catalogo.mjs'

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..')
const BUCKET = 'gs://biblioteca-digital-ub.firebasestorage.app'
const gcloud = process.platform === 'win32' ? 'gcloud.cmd' : 'gcloud'
const pedidos = process.argv.slice(2)
for (const id of pedidos) if (!CURSOS.some((c) => c.id === id)) { console.error(`No existe el curso ${id}`); process.exit(1) }

// Solo los archivos que muestra Campus; todo lo demás de entrega/ se ignora.
const soloEstos = `^(?!(${ARCHIVOS.map((a) => a.replace('.', '\\.')).join('|')})$)`

let lecciones = 0
for (const c of leerCatalogo()) {
  if (pedidos.length && !pedidos.includes(c.id)) continue
  for (const l of c.lecciones) {
    if (!l.archivos.length) continue
    // Ejercicios con respuestas (protegido/<id>/NN.js): se suben como ejercicios.js, con tipo JavaScript.
    const protegido = join(RAIZ, 'protegido', c.id, `${l.n}.js`)
    if (existsSync(protegido)) {
      execSync(`${gcloud} storage cp "${protegido}" "${BUCKET}/campus/cursos/${c.id}/${l.n}/ejercicios.js" --content-type=text/javascript --cache-control=no-cache`, { stdio: 'inherit' })
    }
    if (!l.archivos.some((a) => a !== 'ejercicios.js')) { lecciones++; continue }
    const origen = join(TALLER_CURSOS, c.carpeta, 'lecciones', l.carpeta, 'entrega')
    const destino = `${BUCKET}/campus/cursos/${c.id}/${l.n}/`
    console.log(`→ ${c.id}/${l.n}  (${l.archivos.join(', ')})`)
    // Entre comillas dobles: así ni cmd ni bash interpretan | ( ) ! del filtro.
    execSync(`${gcloud} storage rsync "${origen}" "${destino}" "--exclude=${soloEstos}"`, { stdio: 'inherit' })
    lecciones++
  }
}
console.log(`\nListo: ${lecciones} lecciones revisadas. Recuerda: node scripts/armar-catalogo.mjs si cambiaron las lecciones.`)
