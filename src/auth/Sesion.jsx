import { createContext, useContext, useEffect, useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { onAuthStateChanged } from 'firebase/auth'
import { doc, getDoc, onSnapshot, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore'
import { auth, db } from '../firebase.js'

const vacio = { usuario: null, cargando: true, accesos: null, rol: '' }
const SesionContext = createContext(vacio)

// Guarda el perfil del alumno y la fecha de su último inicio de sesión
// (servirá para quitar accesos tras un año sin entrar, cuando se decida).
async function registrarInicio(usuario) {
  const ref = doc(db, 'campus_usuarios', usuario.uid)
  const datos = { nombre: usuario.displayName || '', correo: usuario.email || '', ultimoInicio: serverTimestamp() }
  try {
    const actual = await getDoc(ref)
    if (actual.exists()) await updateDoc(ref, datos)
    else await setDoc(ref, { ...datos, creado: serverTimestamp() }, { merge: true })
  } catch (err) {
    console.warn('No se pudo guardar el inicio de sesión', err)
  }
}

export function SesionProvider({ children }) {
  const [estado, setEstado] = useState(vacio)

  useEffect(() => {
    let quitar = []
    const limpiar = () => { quitar.forEach((f) => f()); quitar = [] }
    const salir = onAuthStateChanged(auth, (usuario) => {
      limpiar()
      if (!usuario) return setEstado({ ...vacio, cargando: false })
      setEstado({ usuario, cargando: true, accesos: null, rol: '' })
      registrarInicio(usuario)
      let listos = 0
      const listo = () => { if (++listos === 2) setEstado((e) => ({ ...e, cargando: false })) }
      const escuchar = (coleccion, aplicar) =>
        onSnapshot(
          doc(db, coleccion, usuario.uid),
          (d) => { aplicar(d.exists() ? d.data() : null); listo() },
          () => { aplicar(null); listo() },
        )
      quitar.push(escuchar('campus_accesos', (a) => setEstado((e) => ({ ...e, accesos: a }))))
      quitar.push(escuchar('campus_roles', (r) => setEstado((e) => ({ ...e, rol: r?.rol || '' }))))
    })
    return () => { salir(); limpiar() }
  }, [])

  return <SesionContext.Provider value={estado}>{children}</SesionContext.Provider>
}

export const useSesion = () => useContext(SesionContext)

// ¿Esta cuenta puede ver el curso? (la regla real está en storage.rules; esto solo decide qué se muestra)
export function puedeVer(accesos, cursoId) {
  if (!accesos || accesos.suspendido) return false
  return accesos.todo === true || Boolean(accesos.cursos?.[cursoId])
}

// Envuelve páginas que piden sesión. Si no hay, manda a /entrar y regresa después.
export function SoloConSesion({ children }) {
  const { usuario, cargando } = useSesion()
  const location = useLocation()
  if (cargando) return <p className="text-center py-24 text-hall-dark/60">Cargando…</p>
  if (!usuario) return <Navigate to="/entrar" replace state={{ volverA: location.pathname }} />
  return children
}

export function SoloAdmin({ children }) {
  const { rol, cargando } = useSesion()
  if (cargando) return <p className="text-center py-24 text-hall-dark/60">Cargando…</p>
  if (rol !== 'admin') return <Navigate to="/" replace />
  return children
}
