import { Link } from 'react-router-dom'
import { CURSOS, verBorradores, tieneContenido } from '../config/cursos.js'
import { useSesion, puedeVer } from '../auth/Sesion.jsx'

// Catálogo completo: cualquiera lo ve; para entrar a una lección se pide sesión.
export default function Cursos() {
  const { accesos, rol } = useSesion()
  const mostrar = (c) => !c.borrador || verBorradores || rol === 'admin' || accesos?.todo
  const visibles = CURSOS.filter(mostrar)
  const rutas = [...new Set(visibles.filter((c) => c.ruta).map((c) => c.ruta))]
  const sueltos = visibles.filter((c) => !c.ruta)

  return (
    <section className="max-w-6xl mx-auto px-4 py-12 sm:py-16">
      <h1 className="font-serif text-4xl font-bold text-hall-navy mb-3">Cursos</h1>
      <p className="text-hall-dark/70 max-w-2xl mb-10">
        Mira los temas de cada curso sin cuenta. Para entrar a las lecciones, inicia sesión.
      </p>

      <h2 className="font-serif text-2xl font-bold text-hall-navy mb-1">Rutas por niveles</h2>
      <p className="text-sm text-hall-dark/60 mb-5">Cada nivel se compra por separado y tiene su propio certificado.</p>
      <div className="space-y-8 mb-14">
        {rutas.map((r) => {
          const niveles = visibles.filter((c) => c.ruta === r)
          return (
            <div key={r}>
              <h3 className="font-semibold text-hall-navy mb-3">{niveles[0].rutaTitulo}</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {niveles.map((c) => <TarjetaCurso key={c.id} curso={c} activo={puedeVer(accesos, c.id)} />)}
              </div>
            </div>
          )
        })}
      </div>

      <h2 className="font-serif text-2xl font-bold text-hall-navy mb-1">Cursos de una pieza</h2>
      <p className="text-sm text-hall-dark/60 mb-5">Un tema concreto, con su certificado.</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {sueltos.map((c) => <TarjetaCurso key={c.id} curso={c} activo={puedeVer(accesos, c.id)} />)}
      </div>
    </section>
  )
}

function TarjetaCurso({ curso, activo }) {
  const listas = curso.lecciones.filter(tieneContenido).length
  return (
    <Link
      to={`/cursos/${curso.id}`}
      className="presionable block bg-white rounded-lg border border-hall-navy/10 p-5 hover:border-hall-gold transition-colors"
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <p className="font-serif text-lg font-bold text-hall-navy leading-snug">
          {curso.nivel ? `Nivel ${curso.nivel}: ${curso.titulo}` : curso.titulo}
        </p>
        {activo && <span className="shrink-0 text-xs font-semibold bg-hall-gold text-hall-navy rounded px-2 py-0.5">Activo</span>}
      </div>
      <p className="text-sm text-hall-dark/70">
        {curso.lecciones.length} {curso.lecciones.length === 1 ? 'lección' : 'lecciones'}
        {listas < curso.lecciones.length && ` · ${listas ? `${listas} listas` : 'en preparación'}`}
      </p>
      {curso.borrador && <p className="mt-2 text-xs text-amber-800">Borrador: solo lo ven administradores y probadores.</p>}
    </Link>
  )
}
