// Calificaciones de práctica de los ejercicios, en la cuenta del alumno:
// campus_calificaciones/<uid> = { lecciones: { "<curso>_<NN>": {mejor, total, aprobado, intentos, ultima} }, actualizado }.
// Las escribe el navegador, así que no cuentan para el certificado (eso lo hará el servidor).
import { doc, getDoc, setDoc, serverTimestamp, increment } from 'firebase/firestore'
import { db } from '../firebase.js'

const clave = (cursoId, n) => `${cursoId}_${n}`
const ref = (uid) => doc(db, 'campus_calificaciones', uid)

export async function leerCalificaciones(uid) {
  if (!uid) return {}
  const d = await getDoc(ref(uid))
  return d.exists() ? d.data().lecciones || {} : {}
}

export async function leerMejor(uid, cursoId, n) {
  const l = (await leerCalificaciones(uid))[clave(cursoId, n)]
  return l ? l.mejor : null
}

// Guarda un intento; `mejor` es la mejor calificación ya incluyendo este intento.
export function guardarIntento(uid, cursoId, n, { mejor, total, aprueba }) {
  if (!uid) return Promise.resolve()
  return setDoc(
    ref(uid),
    {
      lecciones: { [clave(cursoId, n)]: { mejor, total, aprobado: mejor >= aprueba, intentos: increment(1), ultima: serverTimestamp() } },
      actualizado: serverTimestamp(),
    },
    { merge: true },
  )
}
