// Certificados Hall (2026-12-24). Se emiten solos al aprobar el examen final abierto.
// OJO: por ahora el examen se califica en el navegador; antes de vender de verdad, la emisión
// debe pasar al servidor (Cloud Functions), porque alguien con conocimientos podría falsear un "aprobado".
// campus_certificados/{folio}: { folio, uid, nombre, curso, titulo, calificacion, total, fecha }
// Cualquiera puede consultar un folio (página /verificar), pero nadie puede listar los certificados.
import { collection, doc, getDoc, getDocs, query, serverTimestamp, setDoc, where } from 'firebase/firestore'
import { db } from '../firebase.js'

const COL = 'campus_certificados'
const LETRAS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789' // sin 0/O ni 1/I/L, para que se dicte sin confusión

const nuevoFolio = () => {
  const r = crypto.getRandomValues(new Uint32Array(8))
  const parte = (a) => Array.from(a, (x) => LETRAS[x % LETRAS.length]).join('')
  return `HALL-${parte(r.slice(0, 4))}-${parte(r.slice(4))}`
}

export async function misCertificados(uid) {
  const s = await getDocs(query(collection(db, COL), where('uid', '==', uid)))
  return s.docs.map((d) => d.data()).sort((a, b) => (b.fecha?.seconds ?? 0) - (a.fecha?.seconds ?? 0))
}

export async function certificadoDe(uid, cursoId) {
  return (await misCertificados(uid)).find((c) => c.curso === cursoId) || null
}

// Emite el certificado si todavía no tiene uno de ese curso. Devuelve el certificado.
export async function emitir({ usuario, curso, titulo, calificacion, total }) {
  const previo = await certificadoDe(usuario.uid, curso)
  if (previo) return previo
  const folio = nuevoFolio()
  const datos = {
    folio, uid: usuario.uid, nombre: (usuario.displayName || usuario.email).slice(0, 120),
    curso, titulo: titulo.slice(0, 160), calificacion, total, fecha: serverTimestamp(),
  }
  await setDoc(doc(db, COL, folio), datos)
  return { ...datos, fecha: { seconds: Math.floor(Date.now() / 1000) } }
}

export async function verificar(folio) {
  const d = await getDoc(doc(db, COL, folio.trim().toUpperCase()))
  return d.exists() ? d.data() : null
}

export const fechaLarga = (t) =>
  t?.seconds ? new Date(t.seconds * 1000).toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' }) : ''
