// Datos del responsable para el aviso de privacidad (src/config/aviso.md).
// Mientras falte alguno, la página lo marca como pendiente.
export const RESPONSABLE = {
  nombre: '',
  domicilio: '',
  correo: '',
  fecha: '', // fecha de publicación del aviso, p. ej. '23 de diciembre de 2026'
}

export const avisoCompleto = () => Object.values(RESPONSABLE).every((v) => v.trim())
