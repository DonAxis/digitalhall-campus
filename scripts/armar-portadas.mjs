// Portadas y duración de cada curso para el catálogo.
//
// Imagen: portada.jpg de la lección 1 (o un cuadro de su video si no hay portada)
//   → public/portadas/<id>.webp (pública: es solo la imagen de la tarjeta, no contenido de pago).
// Duración: suma de los video.mp4 de todas las lecciones (ffprobe) → src/config/portadas.generado.json
//
// Uso: node scripts/armar-portadas.mjs   (necesita ffmpeg y ffprobe; solo desde el taller de cursos)
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { leerCatalogo } from './armar-catalogo.mjs'

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const TALLER = resolve(raiz, '..', 'cursos')
const salida = join(raiz, 'public', 'portadas')
mkdirSync(salida, { recursive: true })

const segundos = (f) =>
  Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString().trim()) || 0

const datos = {}
for (const c of leerCatalogo()) {
  const entrega = (l) => join(TALLER, c.carpeta, 'lecciones', l.carpeta, 'entrega')
  const primera = c.lecciones.find((l) => l.archivos.includes('portada.jpg') || l.archivos.includes('video.mp4'))
  let portada = false
  if (primera) {
    const dir = entrega(primera)
    const destino = join(salida, `${c.id}.webp`)
    const entrada = existsSync(join(dir, 'portada.jpg'))
      ? ['-i', join(dir, 'portada.jpg')]
      : ['-ss', '4', '-i', join(dir, 'video.mp4'), '-frames:v', '1']
    execFileSync('ffmpeg', ['-y', '-v', 'error', ...entrada, '-vf', 'scale=800:-2', '-quality', '78', destino])
    portada = true
  }
  const total = c.lecciones
    .filter((l) => l.archivos.includes('video.mp4'))
    .reduce((s, l) => s + segundos(join(entrega(l), 'video.mp4')), 0)
  datos[c.id] = { portada, minutos: Math.round(total / 60) }
  console.log(`${c.id.padEnd(48)} ${portada ? 'portada' : 'SIN portada'}  ${datos[c.id].minutos} min de video`)
}
writeFileSync(join(raiz, 'src', 'config', 'portadas.generado.json'), JSON.stringify(datos, null, 1) + '\n')
