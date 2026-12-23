// Lectura de respuestas numéricas, igual para todos los cursos.
// Acepta: enteros y decimales con punto; coma de miles (12,500); "$" y "%";
// unidades al final ("h", "piezas", "días", "kg"…); fracciones "3/4",
// mixtos "1 1/4" y "x = 7". Con { comaDecimal: true } la coma es decimal (lógica).
const UNIDADES = /\s*(h|hr|hrs|horas?|min|minutos?|piezas?|pzas?|d[ií]as?|kg|g|l|ml|cm|m|km|pesos)\.?$/i

export function leerNumero(texto, { comaDecimal = false } = {}) {
  let s = String(texto ?? '').trim().toLowerCase()
  if (!s) return null
  s = s.replace(/^[a-z]\s*=\s*/, '').replace(UNIDADES, '').replace(/[$%]/g, '').trim()
  const mixto = s.match(/^(-?)(\d+)\s+(\d+)\s*\/\s*(\d+)$/)
  if (mixto) {
    const [, signo, e, a, b] = mixto
    if (+b === 0) return null
    return (signo ? -1 : 1) * (+e + +a / +b)
  }
  const frac = s.match(/^(-?\d+)\s*\/\s*(\d+)$/)
  if (frac) return +frac[2] === 0 ? null : +frac[1] / +frac[2]
  s = s.replace(/\s+/g, '')
  if (comaDecimal) s = s.replace(',', '.')
  else if (/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s)) s = s.replace(/,/g, '')
  return /^-?(\d+\.?\d*|\.\d+)$/.test(s) ? parseFloat(s) : null
}

export function esCorrecta(texto, correcta, { tol = 1e-9, comaDecimal } = {}) {
  const v = leerNumero(texto, { comaDecimal })
  return v !== null && Math.abs(v - correcta) <= tol
}
