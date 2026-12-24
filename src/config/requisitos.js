// Requisito extra para el certificado, además de aprobar el examen final (2026-12-24).
// Cada curso puede pedir uno. Tipos:
//   entrega: la entrega con foto de la lección `n` debe estar aprobada por el manager.
// Para agregar otro curso: una línea en EXTRA, o una regla en requisitoDe().
import { cursoPorId } from './cursos.js'

const EXTRA = {
  // 'id-del-curso': { tipo: 'entrega', n: '06' },
}

export function requisitoDe(cursoId) {
  if (EXTRA[cursoId]) return EXTRA[cursoId]
  // Dibujo y caligrafía: el proyecto final (la última lección) con su foto aprobada.
  if (/^(dibujo|caligrafia)-/.test(cursoId)) {
    const ultima = cursoPorId(cursoId)?.lecciones.filter((l) => l.n !== 'guia').at(-1)
    if (ultima) return { tipo: 'entrega', n: ultima.n }
  }
  return null
}

export const textoRequisito = (r, curso) => {
  if (!r) return ''
  const l = curso.lecciones.find((x) => x.n === r.n)
  return `la entrega con foto de la lección ${Number(r.n)}${l ? ` (${l.titulo})` : ''}, aprobada`
}
