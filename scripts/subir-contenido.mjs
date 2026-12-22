// Sube el contenido de las lecciones (carpetas entrega/ del taller de cursos) al
// bucket de Firebase, en campus/cursos/<id>/<NN>/. Ahí lo protege storage.rules:
// solo lo descarga quien tiene acceso al curso (o la lección está gratis).
//
// Requiere gcloud con una cuenta dueña del proyecto. Solo sube lo que cambió (rsync).
// Uso: node scripts/subir-contenido.mjs [id-del-curso ...]   (sin ids: todos)
import { execSync } from 'node:child_process'
import { join } from 'node:path'
import { leerCatalogo, TALLER_CURSOS, CURSOS, ARCHIVOS } from './armar-catalogo.mjs'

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
    const origen = join(TALLER_CURSOS, c.carpeta, 'lecciones', l.carpeta, 'entrega')
    const destino = `${BUCKET}/campus/cursos/${c.id}/${l.n}/`
    console.log(`→ ${c.id}/${l.n}  (${l.archivos.join(', ')})`)
    // Entre comillas dobles: así ni cmd ni bash interpretan | ( ) ! del filtro.
    execSync(`${gcloud} storage rsync "${origen}" "${destino}" "--exclude=${soloEstos}"`, { stdio: 'inherit' })
    lecciones++
  }
}
console.log(`\nListo: ${lecciones} lecciones revisadas. Recuerda: node scripts/armar-catalogo.mjs si cambiaron las lecciones.`)
