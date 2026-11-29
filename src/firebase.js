// Conexión con Firebase. Proyecto compartido con la Biblioteca Digital
// (biblioteca-digital-ub), así una sola cuenta sirve en los dos sitios.
// Esta configuración es pública por diseño (va en el navegador); lo que protege
// los datos son las reglas de Firestore y Storage, no esta clave.
import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'

const config = {
  apiKey: 'AIzaSyBhfqUAhwLOxA50U5PxE4UvR1zLgppX_rc',
  authDomain: 'biblioteca-digital-ub.firebaseapp.com',
  projectId: 'biblioteca-digital-ub',
  messagingSenderId: '669098535763',
  appId: '1:669098535763:web:672c195f11f7edbac0cfa6', // app web "HALL Campus"
  // Sin storageBucket a propósito: el bucket por defecto es de la biblioteca.
  // Campus tendrá el suyo (requiere plan Blaze).
}

export const app = initializeApp(config)
export const auth = getAuth(app)
auth.languageCode = 'es' // correos de verificación y de contraseña en español
