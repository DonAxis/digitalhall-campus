// Azar reproducible: con la misma semilla salen siempre los mismos ejercicios.
// Es el mismo mulberry32 que usan los prototipos de todos los cursos.
export function mulberry32(a) {
  return function () {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export const semillaNueva = () => Math.floor(Math.random() * 1e6)
