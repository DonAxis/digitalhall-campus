// Reglas de las cuentas de alumnos.
//
// El registro público NO se abre hasta que el aviso de privacidad tenga
// nombre, domicilio y correo del responsable (administracion/PENDIENTES.md).
// Mientras tanto solo funciona en la vista local y en la página de prueba (npm run pruebas).
// Entrar y recuperar contraseña sí funcionan siempre.
export const CUENTAS = {
  // También se abre en la página de prueba (npm run pruebas, modo "pruebas").
  registroAbierto: import.meta.env.DEV || import.meta.env.MODE === 'pruebas',
  // Versión del aviso que acepta quien se registra (se guardará en su perfil).
  avisoVersion: '2026-11-15',
  largoMinimoContrasena: 8,
}
