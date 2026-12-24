import { Link } from 'react-router-dom'
import { MARCA } from '../config/marca.js'
import { useSesion } from '../auth/Sesion.jsx'
import { Campana } from './Campana.jsx'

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

// Solo lo ven los managers: lleva a la tabla para activar y desactivar cursos.
const EnlaceManager = () => {
  const { rol } = useSesion()
  return rol === 'admin' ? <Link to="/admin" className="font-semibold text-hall-gold hover:text-white transition-colors">Accesos</Link> : null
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
