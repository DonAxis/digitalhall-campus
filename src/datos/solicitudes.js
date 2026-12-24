// Solicitudes de compra: el alumno avisa que pagó y el admin activa el curso desde el panel.
// En el sitio de prueba el pago es simulado (config/pago.js → modoPrueba).
import { useEffect, useState } from 'react'
import { addDoc, collection, doc, onSnapshot, query, serverTimestamp, updateDoc, where } from 'firebase/firestore'
import { getBlob, ref, uploadBytes } from 'firebase/storage'
import { db, storage } from '../firebase.js'
import { precioDe } from '../config/pago.js'
import { darAcceso } from './campus.js'

const COL = 'campus_solicitudes'

const MAX = 5 * 1024 * 1024

// Deja la foto en JPEG de 1600 px como máximo: pesa poco y pierde la ubicación que guarda el celular.
async function prepararComprobante(archivo) {
  if (archivo.type === 'application/pdf') {
    if (archivo.size >= MAX) throw new Error('comprobante-grande')
    return archivo
  }
  let img
  try { img = await createImageBitmap(archivo) } catch { throw new Error('comprobante-formato') }
  const k = Math.min(1, 1600 / Math.max(img.width, img.height))
  const lienzo = document.createElement('canvas')
  lienzo.width = Math.round(img.width * k)
  lienzo.height = Math.round(img.height * k)
  const ctx = lienzo.getContext('2d')
  ctx.fillStyle = '#fff'
  ctx.fillRect(0, 0, lienzo.width, lienzo.height)
  ctx.drawImage(img, 0, 0, lienzo.width, lienzo.height)
  const blob = await new Promise((r) => lienzo.toBlob(r, 'image/jpeg', 0.85))
  if (!blob || blob.size >= MAX) throw new Error('comprobante-grande')
  return blob
}

async function subirComprobante(uid, archivo) {
  const blob = await prepararComprobante(archivo)
  const ruta = `campus/comprobantes/${uid}/${crypto.randomUUID()}.${blob.type === 'application/pdf' ? 'pdf' : 'jpg'}`
  await uploadBytes(ref(storage, ruta), blob, { contentType: blob.type })
  return ruta
}

export const abrirComprobante = (ruta) => getBlob(ref(storage, ruta))

// forma y archivo solo llegan con PAGO.conFoto.
export async function pedirCompra({ usuario, curso, titulo, referencia, forma, archivo }) {
  const extra = archivo ? { forma, comprobante: await subirComprobante(usuario.uid, archivo) } : {}
  return addDoc(collection(db, COL), {
    uid: usuario.uid,
    nombre: (usuario.displayName || '').slice(0, 120),
    correo: usuario.email,
    curso: curso.id,
    titulo: titulo.slice(0, 160),
    referencia: referencia.trim().slice(0, 80),
    estado: 'pendiente',
    fecha: serverTimestamp(),
    ...extra,
  })
}

const ordenar = (lista) => lista.sort((a, b) => (b.fecha?.seconds ?? 0) - (a.fecha?.seconds ?? 0))

// Solicitudes del alumno (en vivo), para mostrar "en revisión".
export function useMisSolicitudes(uid) {
  const [lista, setLista] = useState(null)
  useEffect(() => {
    if (!uid) return setLista([])
    return onSnapshot(
      query(collection(db, COL), where('uid', '==', uid)),
      (s) => setLista(ordenar(s.docs.map((d) => ({ id: d.id, ...d.data() })))),
      () => setLista([]),
    )
  }, [uid])
  return lista
}

// Solicitudes pendientes (solo admin), en vivo.
export function usePendientes() {
  const [lista, setLista] = useState(null)
  useEffect(
    () =>
      onSnapshot(
        query(collection(db, COL), where('estado', '==', 'pendiente')),
        (s) => setLista(ordenar(s.docs.map((d) => ({ id: d.id, ...d.data() })))),
        () => setLista([]),
      ),
    [],
  )
  return lista
}

export async function aprobar(s, porUid, prueba) {
  await darAcceso({
    uid: s.uid, cursoId: s.curso, titulo: s.titulo, porUid,
    pago: { forma: s.forma || '', monto: String(precioDe(s.curso)), referencia: s.referencia, nota: prueba ? 'Compra simulada (sitio de prueba)' : 'Solicitud de compra' },
  })
  await updateDoc(doc(db, COL, s.id), { estado: 'aprobada', resuelta: serverTimestamp(), por: porUid })
}

export const rechazar = (s, porUid, motivo) =>
  updateDoc(doc(db, COL, s.id), { estado: 'rechazada', resuelta: serverTimestamp(), por: porUid, motivo: motivo.slice(0, 300) })
