// Conexión con Firebase. Proyecto compartido con la Biblioteca Digital
// (biblioteca-digital-ub), así una sola cuenta sirve en los dos sitios.
// Esta configuración es pública por diseño (va en el navegador); lo que protege
// los datos son las reglas de Firestore y Storage, no esta clave.
import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

const config = {
  apiKey: 'AIzaSyBhfqUAhwLOxA50U5PxE4UvR1zLgppX_rc',
  authDomain: 'biblioteca-digital-ub.firebaseapp.com',
  projectId: 'biblioteca-digital-ub',
  messagingSenderId: '669098535763',
  appId: '1:669098535763:web:672c195f11f7edbac0cfa6', // app web "HALL Campus"
  // Bucket compartido con la biblioteca: Campus usa la carpeta campus/ (storage.rules).
  storageBucket: 'biblioteca-digital-ub.firebasestorage.app',
}

export const app = initializeApp(config)
export const auth = getAuth(app)
auth.languageCode = 'es' // correos de verificación y de contraseña en español

// Base (default): compartida con la biblioteca. Campus usa las colecciones campus_*
// (las reglas viven en el taller: administracion/firebase/firestore.rules).
export const db = getFirestore(app)
export const storage = getStorage(app)
