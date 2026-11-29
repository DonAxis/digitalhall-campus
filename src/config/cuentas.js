// Reglas de las cuentas de alumnos.
//
// El registro público NO se abre hasta que el aviso de privacidad tenga
// nombre, domicilio y correo del responsable (administracion/PENDIENTES.md).
// Mientras tanto solo funciona en la vista local (npm run dev), para probar.
// Entrar y recuperar contraseña sí funcionan siempre.
export const CUENTAS = {
  registroAbierto: import.meta.env.DEV,
  // Versión del aviso que acepta quien se registra (se guardará en su perfil).
  avisoVersion: '2026-11-15',
  largoMinimoContrasena: 8,
}
