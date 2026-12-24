// Lecturas y escrituras de Campus en Firestore (colecciones campus_*).
// Las reglas que las protegen están en el taller: administracion/firebase/firestore.rules.
import { useEffect, useState } from 'react'
import {
  addDoc, collection, deleteDoc, deleteField, doc, getDocs, onSnapshot, query,
  serverTimestamp, setDoc, updateDoc, where, writeBatch,
} from 'firebase/firestore'
import { getBlob, ref } from 'firebase/storage'
import { db, storage } from '../firebase.js'

// ---------- Lecciones gratis (campus_config/gratis: { <cursoId>: ['01', ...] }) ----------
export function useGratis() {
  const [gratis, setGratis] = useState(null)
  useEffect(
    () => onSnapshot(doc(db, 'campus_config', 'gratis'), (d) => setGratis(d.exists() ? d.data() : {}), () => setGratis({})),
    [],
  )
  return gratis
}
export const esGratis = (gratis, cursoId, n) => Boolean(gratis?.[cursoId]?.includes(n))

export const cambiarGratis = (cursoId, lecciones) =>
  setDoc(doc(db, 'campus_config', 'gratis'), { [cursoId]: lecciones.length ? lecciones : deleteField() }, { merge: true })

// ---------- Archivos protegidos ----------
// Se descargan con la sesión del alumno (getBlob), así storage.rules revisa el acceso
// en cada petición y nunca existe un enlace público al archivo.
export async function urlProtegida(ruta) {
  const blob = await getBlob(ref(storage, ruta))
  return URL.createObjectURL(blob)
}

// ---------- Avisos del alumno ----------
export function useAvisos(uid) {
  const [avisos, setAvisos] = useState([])
  useEffect(() => {
    if (!uid) return
    const q = query(collection(db, 'campus_avisos'), where('uid', '==', uid))
    return onSnapshot(q, (s) => setAvisos(s.docs.map((d) => ({ id: d.id, ...d.data() })).sort(porFechaYTexto)), () => setAvisos([]))
  }, [uid])
  return avisos
}
export const marcarLeido = (id) => updateDoc(doc(db, 'campus_avisos', id), { leido: true })
const porFecha = (a, b) => (b.fecha?.seconds ?? 0) - (a.fecha?.seconds ?? 0)
const porFechaYTexto = (a, b) => porFecha(a, b) || (a.texto || '').localeCompare(b.texto || '', 'es', { numeric: true })

// ---------- Panel de administración ----------
export async function listarUsuarios() {
  const [usuarios, accesos, roles] = await Promise.all(
    ['campus_usuarios', 'campus_accesos', 'campus_roles'].map((c) => getDocs(collection(db, c))),
  )
  const mapa = (s) => Object.fromEntries(s.docs.map((d) => [d.id, d.data()]))
  const a = mapa(accesos)
  const r = mapa(roles)
  return usuarios.docs
    .map((d) => ({ uid: d.id, ...d.data(), accesos: a[d.id] || null, rol: r[d.id]?.rol || '' }))
    .sort((x, y) => (y.ultimoInicio?.seconds ?? 0) - (x.ultimoInicio?.seconds ?? 0))
}

export async function pagosDe(uid) {
  const s = await getDocs(query(collection(db, 'campus_pagos'), where('uid', '==', uid)))
  return s.docs.map((d) => ({ id: d.id, ...d.data() })).sort(porFecha)
}

const avisar = (batch, uid, texto) =>
  batch.set(doc(collection(db, 'campus_avisos')), { uid, texto, fecha: serverTimestamp(), leido: false })

const avisoDeAcceso = (titulo) => `Ya tienes acceso a: ${titulo}`

// Da acceso a un curso; si hay datos del depósito, los guarda aparte (solo admin los ve).
export async function darAcceso({ uid, cursoId, titulo, porUid, pago }) {
  const batch = writeBatch(db)
  batch.set(
    doc(db, 'campus_accesos', uid),
    { cursos: { [cursoId]: { desde: serverTimestamp(), por: porUid } } },
    { merge: true },
  )
  if (pago && (pago.monto || pago.referencia || pago.fecha)) {
    batch.set(doc(collection(db, 'campus_pagos')), {
      uid, curso: cursoId, forma: pago.forma || '', monto: pago.monto || '', referencia: pago.referencia || '',
      fechaDeposito: pago.fecha || '', nota: pago.nota || '', fecha: serverTimestamp(), por: porUid,
    })
  }
  avisar(batch, uid, avisoDeAcceso(titulo))
  await batch.commit()
}

// Tabla de accesos: da y quita varios cursos de un alumno en una sola operación.
// Solo toca los cursos que cambian, así dos managers pueden trabajar a la vez.
// conservar: ids que se quedan al pasar una cuenta de "ve todo" a cursos sueltos (sin aviso ni pago).
export async function cambiarAccesos({ uid, dar, quitar, porUid, pago, conservar }) {
  const batch = writeBatch(db)
  const cursos = {}
  conservar?.forEach((id) => { cursos[id] = { desde: serverTimestamp(), por: porUid } })
  dar.forEach((c) => { cursos[c.id] = { desde: serverTimestamp(), por: porUid } })
  quitar.forEach((c) => { cursos[c.id] = deleteField() })
  batch.set(doc(db, 'campus_accesos', uid), conservar ? { cursos, todo: false } : { cursos }, { merge: true })
  if (dar.length && pago && (pago.forma || pago.monto || pago.referencia || pago.fecha)) {
    batch.set(doc(collection(db, 'campus_pagos')), {
      uid, curso: dar[0].id, cursos: dar.map((c) => c.id), forma: pago.forma, monto: pago.monto,
      referencia: pago.referencia, fechaDeposito: pago.fecha, nota: '', fecha: serverTimestamp(), por: porUid,
    })
  }
  dar.forEach((c) => avisar(batch, uid, avisoDeAcceso(c.titulo))) // un aviso por curso o nivel
  await batch.commit()
}

// ¿Ese folio ya está en otro depósito? Ayuda a detectar recibos repetidos.
export async function referenciaUsada(referencia) {
  const s = await getDocs(query(collection(db, 'campus_pagos'), where('referencia', '==', referencia)))
  return !s.empty
}

export const quitarAcceso = (uid, cursoId) =>
  updateDoc(doc(db, 'campus_accesos', uid), { [`cursos.${cursoId}`]: deleteField() })

// Usuario de prueba: etiqueta "prueba" + acceso a todo. No cuenta en estadísticas.
export async function marcarPrueba(uid, si) {
  const batch = writeBatch(db)
  batch.update(doc(db, 'campus_usuarios', uid), { etiqueta: si ? 'prueba' : deleteField() })
  batch.set(doc(db, 'campus_accesos', uid), { todo: si }, { merge: true })
  if (si) avisar(batch, uid, 'Tu cuenta es de prueba: tienes abiertos todos los cursos.')
  await batch.commit()
}

export async function suspender(uid, si) {
  const batch = writeBatch(db)
  batch.set(doc(db, 'campus_accesos', uid), { suspendido: si }, { merge: true })
  if (!si) avisar(batch, uid, 'Tu cuenta se reactivó.')
  await batch.commit()
}

export const guardarNota = (uid, nota) => updateDoc(doc(db, 'campus_usuarios', uid), { nota })

export const cambiarRol = (uid, rol) =>
  rol ? setDoc(doc(db, 'campus_roles', uid), { rol }) : deleteDoc(doc(db, 'campus_roles', uid))

// Borra los datos de Campus del alumno (perfil, accesos, avisos, rol).
// Los datos del depósito se conservan: son registro contable de un pago.
// La cuenta de inicio de sesión se borra aparte, en la consola de Firebase (Authentication).
export async function borrarDatos(uid) {
  const avisos = await getDocs(query(collection(db, 'campus_avisos'), where('uid', '==', uid)))
  const batch = writeBatch(db)
  avisos.docs.forEach((d) => batch.delete(d.ref))
  ;['campus_usuarios', 'campus_accesos', 'campus_roles'].forEach((c) => batch.delete(doc(db, c, uid)))
  await batch.commit()
}

export const enviarAviso = (uid, texto) =>
  addDoc(collection(db, 'campus_avisos'), { uid, texto, fecha: serverTimestamp(), leido: false })
