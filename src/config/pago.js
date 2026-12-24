// Cómo se paga un curso. El pago se hace fuera de Campus (depósito con comprobante)
// y el acceso se da desde el panel (pestaña "Compras").
//
// modoPrueba (2026-12-24): el producto aún no se vende; los testers fingen ser clientes.
// El alumno "paga" escribiendo una referencia inventada y el admin aprueba la compra.
// Para vender de verdad: modoPrueba: false y poner la CLABE y el titular.
//
// precio: el mismo para todos los cursos y niveles ($1 mientras prueban los testers).
// Para un precio distinto, agrega el curso en `precios`: { 'dibujo-1-fundamentos': 250 }.
//
// conFoto: pide forma de pago y foto del comprobante. Necesita publicadas las reglas de
// campus_solicitudes (forma, comprobante) y de Storage (campus/comprobantes).
export const PAGO = {
  precio: 1,
  precios: {},
  conFoto: true,
  formas: ['OXXO', 'Transferencia'],
  modoPrueba: true,
  clabe: '',
  titular: '',
  instrucciones: 'Haz un depósito o transferencia por el precio del curso y luego avísanos aquí con tu referencia. Al confirmar tu pago activamos el curso.',
}

export const precioDe = (cursoId) => PAGO.precios[cursoId] ?? PAGO.precio
export const precioTexto = (cursoId) => `$${precioDe(cursoId).toLocaleString('es-MX')} MXN`
