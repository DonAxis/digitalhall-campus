// Mensajes de Firebase Auth en español, en palabras sencillas.
const MENSAJES = {
  'auth/invalid-email': 'Ese correo no parece válido. Revisa que esté bien escrito.',
  'auth/missing-email': 'Escribe tu correo.',
  'auth/missing-password': 'Escribe tu contraseña.',
  // Firebase ya no distingue "no existe" de "contraseña incorrecta" (por seguridad).
  'auth/invalid-credential': 'El correo o la contraseña no coinciden.',
  'auth/wrong-password': 'El correo o la contraseña no coinciden.',
  'auth/user-not-found': 'El correo o la contraseña no coinciden.',
  'auth/user-disabled': 'Esta cuenta está desactivada. Escríbenos si crees que es un error.',
  'auth/email-already-in-use':
    'Ya hay una cuenta con ese correo (puede ser de la Biblioteca HALL: es la misma cuenta). Entra con ella o recupera tu contraseña.',
  'auth/weak-password': 'La contraseña es muy débil. Usa al menos 8 caracteres.',
  'auth/too-many-requests': 'Demasiados intentos. Espera unos minutos y vuelve a probar.',
  'auth/network-request-failed': 'No hay conexión. Revisa tu internet y vuelve a intentarlo.',
}

export const mensajeDeError = (error) =>
  MENSAJES[error?.code] ?? 'Algo salió mal. Vuelve a intentarlo en un momento.'
