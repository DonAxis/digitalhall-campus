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
      <nav className="flex items-center gap-5 text-sm">
        <Link to="/cursos" className="text-gray-300 hover:text-hall-gold transition-colors">Cursos</Link>
        <a href="/#como-funciona" className="text-gray-300 hover:text-hall-gold transition-colors hidden sm:inline">Cómo funciona</a>
        <a href={MARCA.biblioteca} className="text-gray-300 hover:text-hall-gold transition-colors hidden sm:inline">Biblioteca</a>
        <CampanaSiHaySesion />
        <BotonCuenta />
      </nav>
    </div>
  </header>
)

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
      className="border border-hall-gold text-hall-gold px-3 py-1.5 rounded hover:bg-hall-gold hover:text-hall-navy transition-colors"
    >
      {usuario ? 'Mi cuenta' : 'Entrar'}
    </Link>
  )
}
