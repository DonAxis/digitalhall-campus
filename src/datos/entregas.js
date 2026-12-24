// Entregas con foto (dibujo y caligrafía, 2026-12-24).
// campus_entregas/<uid>_<curso>_<NN>: { uid, nombre, correo, curso, titulo, n, codigo, fotos[], estado, fecha }
// + al revisar: { criterios[], comentario, por, revisada }. Estados: enviada → aprobada | rehacer.
// Fotos en Storage: campus/entregas/<uid>/<curso>/<NN>/<uuid>.jpg (solo las ven el alumno y el admin).
import { useEffect, useState } from 'react'
import { collection, doc, getDoc, getDocs, onSnapshot, query, serverTimestamp, setDoc, updateDoc, where } from 'firebase/firestore'
import { getBlob, ref, uploadBytes } from 'firebase/storage'
import { db, storage } from '../firebase.js'
import { enviarAviso } from './campus.js'
import { requisitoDe } from '../config/requisitos.js'

const COL = 'campus_entregas'
const MAX = 5 * 1024 * 1024
const LETRAS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'
export const idEntrega = (uid, curso, n) => `${uid}_${curso}_${n}`

// Parte del alumno del código de entrega: siempre la misma para esa cuenta y lección.
export function codigoAlumno(base, uid, curso, n) {
  let h = 2166136261
  for (const c of `${uid}|${curso}|${n}`) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0
  let s = ''
  for (let i = 0; i < 4; i++) { s += LETRAS[h % LETRAS.length]; h = Math.floor(h / LETRAS.length) || (h ^ 0x9e3779b9) >>> 0 }
  return `${base}-${s}`
}

// Reduce la foto a 2000 px de lado y la pasa a JPG (también convierte PNG o HEIC si el navegador lo abre).
async function prepararFoto(archivo) {
  let img
  try { img = await createImageBitmap(archivo) } catch { throw new Error('foto-formato') }
  const k = Math.min(1, 2000 / Math.max(img.width, img.height))
  const lienzo = document.createElement('canvas')
  lienzo.width = Math.round(img.width * k)
  lienzo.height = Math.round(img.height * k)
  const ctx = lienzo.getContext('2d')
  ctx.fillStyle = '#fff'
  ctx.fillRect(0, 0, lienzo.width, lienzo.height)
  ctx.drawImage(img, 0, 0, lienzo.width, lienzo.height)
  let blob = await new Promise((r) => lienzo.toBlob(r, 'image/jpeg', 0.85))
  if (blob && blob.size >= MAX) blob = await new Promise((r) => lienzo.toBlob(r, 'image/jpeg', 0.6))
  if (!blob || blob.size >= MAX) throw new Error('foto-grande')
  return blob
}

export function useMiEntrega(uid, curso, n) {
  const [e, setE] = useState(undefined)
  useEffect(() => {
    if (!uid) return
    return onSnapshot(doc(db, COL, idEntrega(uid, curso, n)), (d) => setE(d.exists() ? d.data() : null), (err) => { console.warn(err); setE(null) })
  }, [uid, curso, n])
  return e
}

export async function enviarEntrega({ usuario, curso, titulo, n, codigo, archivos }) {
  const fotos = []
  for (const a of archivos.slice(0, 3)) {
    const blob = await prepararFoto(a)
    const ruta = `campus/entregas/${usuario.uid}/${curso}/${n}/${crypto.randomUUID()}.jpg`
    await uploadBytes(ref(storage, ruta), blob, { contentType: 'image/jpeg' })
    fotos.push(ruta)
  }
  // Sin merge: al reenviar se reemplaza todo (se borran la revisión anterior y sus criterios).
  await setDoc(doc(db, COL, idEntrega(usuario.uid, curso, n)), {
    uid: usuario.uid, nombre: (usuario.displayName || usuario.email).slice(0, 120), correo: usuario.email,
    curso, titulo: titulo.slice(0, 160), n, codigo, fotos, estado: 'enviada', fecha: serverTimestamp(),
  })
}

export const abrirFoto = (ruta) => getBlob(ref(storage, ruta))

// Admin
export async function entregasPendientes() {
  const s = await getDocs(query(collection(db, COL), where('estado', '==', 'enviada')))
  return s.docs.map((d) => ({ id: d.id, ...d.data() })).sort((a, b) => (a.fecha?.seconds ?? 0) - (b.fecha?.seconds ?? 0))
}

export async function revisar(e, { aprobada, criterios, comentario, por }) {
  await updateDoc(doc(db, COL, e.id), { estado: aprobada ? 'aprobada' : 'rehacer', criterios, comentario, por, revisada: serverTimestamp() })
  const lec = `lección ${Number(e.n)} (${e.titulo})`
  const cuenta = requisitoDe(e.curso)?.n === e.n ? ' Si ya aprobaste el examen final, entra a él por tu certificado.' : ''
  await enviarAviso(e.uid, aprobada ? `Tu entrega de la ${lec} quedó aprobada.${cuenta}` : `Revisamos tu entrega de la ${lec}: hay que rehacerla. Entra a la lección para ver qué falta.`)
}

export const leerEntrega = async (id) => { const d = await getDoc(doc(db, COL, id)); return d.exists() ? d.data() : null }
