// Examen final abierto: junta las preguntas de todas las lecciones del curso con los
// mismos generadores de la práctica. 20 preguntas repartidas entre las lecciones
// (en comprensión lectora, 2 textos por lección) y se aprueba con 90 %.
// Si no se aprueba: "puedes intentarlo otra vez, pero te recomiendo tomar el curso" + lecciones a repasar.
import { cargador } from './paquetes.js'
import { adaptar } from './adaptar.js'
import { tieneEjercicios } from './Ejercicios.jsx'

const TOTAL = 20
const reparto = (total, n) => Array.from({ length: n }, (_, i) => Math.floor(total / n) + (i < total % n ? 1 : 0))

export const tieneExamen = (curso) => curso.lecciones.some((l) => tieneEjercicios(curso.id, l.n, l.archivos))

export async function armarExamen(curso, { local = false } = {}) {
  const lecciones = curso.lecciones.filter((l) => tieneEjercicios(curso.id, l.n, l.archivos))
  const gens = await Promise.all(lecciones.map(async (l) => adaptar(await cargador(curso.id, l.n, l.archivos, { local })())))
  const flujo = gens[0].flujo
  const etiqueta = (l) => `Lección ${Number(l.n)}: ${l.titulo}`

  const repaso = (fallidas, bien, aprueba) => {
    if (!fallidas.length) return ''
    const cuales = [...new Set(fallidas.map((q) => q.leccionDe).filter(Boolean))]
    return `<p>${bien >= aprueba ? 'Aprobaste. Aun así, te conviene repasar' : 'Puedes intentarlo otra vez, pero te recomiendo tomar el curso. Te conviene repasar'}:</p><ul class="list-disc pl-5 mt-1">${cuales.map((c) => `<li>${c}</li>`).join('')}</ul>`
  }

  if (flujo === 'lectura') {
    const mensajes = {}
    gens.forEach((g, i) => Object.entries(g.mensajes).forEach(([k, m]) => { mensajes[`${i}:${k}`] = m }))
    const aprueba = Math.ceil(lecciones.length * 2 * 0.9)
    return {
      flujo, aprueba, mensajes,
      repaso: (fallidas, bien) => repaso(fallidas, bien, aprueba),
      intento(semilla) {
        return gens.flatMap((g, i) => {
          const elegidos = []
          let n = 0
          for (const t of g.intento(semilla * 7 + i + 1)) {
            if (n >= 2) break
            elegidos.push({ ...t, nombre: `${etiqueta(lecciones[i])} · ${t.nombre}`, preguntas: t.preguntas.map((q) => ({ ...q, leccionDe: etiqueta(lecciones[i]), error: (v) => `${i}:${q.error(v)}` })) })
            n += t.preguntas.length
          }
          return elegidos
        })
      },
    }
  }

  const cuantas = reparto(TOTAL, gens.length)
  const aprueba = Math.ceil(TOTAL * 0.9)
  return {
    flujo: gens[0].flujo,
    columnas: gens[0].columnas,
    aprueba,
    async preparar() { for (const g of gens) if (g.preparar) await g.preparar() },
    repaso: (fallidas, bien) => repaso(fallidas, bien, aprueba),
    intento(semilla) {
      return gens.flatMap((g, i) =>
        g.intento(semilla * 7 + i + 1).slice(0, cuantas[i]).map((q) => ({ ...q, leccionDe: etiqueta(lecciones[i]), tema: `${etiqueta(lecciones[i])}${q.tema ? ' · ' + q.tema : ''}` })),
      )
    },
  }
}
