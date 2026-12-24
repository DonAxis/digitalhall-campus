import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { MARCA } from '../config/marca.js'
import { useSesion } from '../auth/Sesion.jsx'
import { Campana } from './Campana.jsx'
import { usePendientes } from '../datos/solicitudes.js'

export const Header = () => (
  <header className="relative bg-hall-navy text-white shadow-md">
    <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
      <Link to="/" className="flex items-center gap-3">
        <img src={MARCA.logo} alt={MARCA.nombre} className="h-12 w-auto" />
        <div className="leading-tight">
          <p className="text-hall-gold font-serif font-bold text-lg tracking-wide">{MARCA.nombre}</p>
          <p className="text-gray-300 text-xs tracking-widest uppercase">{MARCA.plataforma}</p>
        </div>
      </Link>
      <nav className="flex items-center gap-3 sm:gap-5 text-sm">
        <EnlaceCursos />
        <a href="/#como-funciona" className="text-gray-300 hover:text-hall-gold transition-colors hidden sm:inline">Cómo funciona</a>
        <a href={MARCA.biblioteca} className="text-gray-300 hover:text-hall-gold transition-colors hidden sm:inline">Biblioteca</a>
        <EnlaceManager />
        <CampanaSiHaySesion />
        <BotonCuenta />
      </nav>
    </div>
  </header>
)

// En el celular no caben los dos: el manager ve "Accesos" en lugar de "Cursos".
const EnlaceCursos = () => {
  const { rol } = useSesion()
  return <Link to="/cursos" className={`text-gray-300 hover:text-hall-gold transition-colors ${rol === 'admin' ? 'hidden sm:inline' : ''}`}>Cursos</Link>
}

// Solo lo ven los managers: lleva al panel y cuenta en vivo las compras por revisar.
const EnlaceManager = () => {
  const { rol } = useSesion()
  return rol === 'admin' ? <AccesosConPendientes /> : null
}

const AccesosConPendientes = () => {
  const n = usePendientes()?.length || 0
  // El número también sale en la pestaña del navegador, para verlo desde otra página.
  useEffect(() => {
    const base = document.title.replace(/^\(\d+\) /, '')
    document.title = n ? `(${n}) ${base}` : base
    return () => { document.title = base }
  }, [n])
  return (
    <Link to="/admin" className="relative whitespace-nowrap font-semibold text-hall-gold hover:text-white transition-colors">
      Accesos
      {n > 0 && (
        <span className="absolute -top-3 -right-2 min-w-[1.15rem] px-1 rounded-full bg-red-600 text-white text-[11px] font-bold leading-[1.15rem] text-center">
          {n}<span className="sr-only"> compras por revisar</span>
        </span>
      )}
    </Link>
  )
}

const CampanaSiHaySesion = () => {
  const { usuario } = useSesion()
  return usuario ? <Campana key={usuario.uid} uid={usuario.uid} /> : null
}

const BotonCuenta = () => {
  const { usuario, cargando } = useSesion()
  if (cargando) return <span className="w-20" />
  return (
    <Link
      to={usuario ? '/mi-cuenta' : '/entrar'}
      className="whitespace-nowrap border border-hall-gold text-hall-gold px-3 py-1.5 rounded hover:bg-hall-gold hover:text-hall-navy transition-colors"
    >
      {usuario ? 'Mi cuenta' : 'Entrar'}
    </Link>
  )
}
