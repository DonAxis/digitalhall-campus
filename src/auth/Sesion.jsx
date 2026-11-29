import { createContext, useContext, useEffect, useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '../firebase.js'

const SesionContext = createContext({ usuario: null, cargando: true })

export function SesionProvider({ children }) {
  const [estado, setEstado] = useState({ usuario: null, cargando: true })
  useEffect(
    () => onAuthStateChanged(auth, (usuario) => setEstado({ usuario, cargando: false })),
    [],
  )
  return <SesionContext.Provider value={estado}>{children}</SesionContext.Provider>
}

export const useSesion = () => useContext(SesionContext)

// Envuelve páginas que piden sesión. Si no hay, manda a /entrar y regresa después.
export function SoloConSesion({ children }) {
  const { usuario, cargando } = useSesion()
  const location = useLocation()
  if (cargando) return <p className="text-center py-24 text-hall-dark/60">Cargando…</p>
  if (!usuario) return <Navigate to="/entrar" replace state={{ volverA: location.pathname }} />
  return children
}
