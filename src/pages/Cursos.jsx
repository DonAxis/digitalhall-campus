import { Link } from 'react-router-dom'
import { CURSOS, verBorradores, tieneContenido } from '../config/cursos.js'
import { useSesion, puedeVer } from '../auth/Sesion.jsx'
import { precioTexto } from '../config/pago.js'
import portadas from '../config/portadas.generado.json'

// Quién presenta cada línea (personajes de los cursos).
const PRESENTA = {
  logica: 'Profesor Levi', matematicas: 'Profesor Levi y Roberto', dibujo: 'Diana', caligrafia: 'Tinta',
  comprension: 'Profesor Levi y Renglón', 'gramatica-y-ortografia': 'Profesor Levi',
  'tecnicas-de-estudio': 'Profesor Levi y Sofía', hidroponia: 'Diana', microverdes: 'Diana', 'ponle-precio': 'Diana',
}
const COLUMNAS = { 2: 'lg:grid-cols-2', 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4' }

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
      <div className="space-y-12 mb-16">
        {rutas.map((r) => {
          const niveles = visibles.filter((c) => c.ruta === r)
          return (
            <div key={r}>
              <h3 className="font-serif text-xl font-bold text-hall-navy mb-4">{niveles[0].rutaTitulo} <span className="font-sans text-sm font-normal text-hall-dark/60">· {niveles.length} niveles</span></h3>
              <div className={`grid sm:grid-cols-2 ${COLUMNAS[niveles.length] || 'lg:grid-cols-3'} gap-5`}>
                {niveles.map((c) => <TarjetaCurso key={c.id} curso={c} total={niveles.length} activo={puedeVer(accesos, c.id)} />)}
              </div>
            </div>
          )
        })}
      </div>

      <h2 className="font-serif text-2xl font-bold text-hall-navy mb-1">Cursos de una pieza</h2>
      <p className="text-sm text-hall-dark/60 mb-5">Un tema concreto, con su certificado.</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {sueltos.map((c) => <TarjetaCurso key={c.id} curso={c} activo={puedeVer(accesos, c.id)} />)}
      </div>
    </section>
  )
}

function TarjetaCurso({ curso, activo, total }) {
  const listas = curso.lecciones.filter(tieneContenido).length
  const extra = portadas[curso.id] || {}
  const linea = curso.ruta || curso.id
  return (
    <Link
      to={`/cursos/${curso.id}`}
      className="presionable group flex flex-col bg-white rounded-xl overflow-hidden border border-hall-navy/10 shadow-sm hover:shadow-lg hover:-translate-y-0.5 hover:border-hall-gold/60 transition-[transform,box-shadow,border-color] duration-200"
    >
      <div className="relative aspect-video bg-hall-navy overflow-hidden">
        {extra.portada && (
          <img
            src={`/portadas/${curso.id}.webp`}
            alt=""
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        )}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-3 pb-2 text-xs font-semibold text-white">
          <span>{curso.nivel ? `Nivel ${curso.nivel} de ${total}` : 'Curso completo'}</span>
          {extra.minutos > 0 && <span className="flex items-center gap-1.5 tabular-nums"><svg viewBox="0 0 10 10" className="w-2.5 h-2.5 fill-current" aria-hidden="true"><path d="M2 1l7 4-7 4z" /></svg>{extra.minutos} min de video</span>}
        </div>
        {activo && <span className="absolute top-2 right-2 text-xs font-semibold bg-hall-gold text-hall-navy rounded px-2 py-0.5 shadow">Ya es tuyo</span>}
      </div>
      <div className="flex flex-col flex-1 p-4">
        <p className="font-serif text-lg font-bold text-hall-navy leading-snug mb-1">{curso.titulo}</p>
        {PRESENTA[linea] && <p className="text-sm text-hall-dark/70 mb-3">Presenta: {PRESENTA[linea]}</p>}
        <p className="text-sm text-hall-dark/70 mt-auto mb-4">
          {curso.lecciones.length} {curso.lecciones.length === 1 ? 'lección' : 'lecciones'}
          {listas < curso.lecciones.length && ` · ${listas ? `${listas} listas` : 'en preparación'}`}
          {' · Certificado'}
        </p>
        {!activo && <p className="font-serif text-xl font-bold text-hall-navy mb-3">{precioTexto(curso.id)}</p>}
        <span className="block text-center rounded-lg bg-hall-navy text-white font-semibold py-2.5 group-hover:bg-hall-gold group-hover:text-hall-navy transition-colors">
          {activo ? 'Entrar al curso' : 'Ver curso'}
        </span>
        {curso.borrador && <p className="mt-2 text-xs text-amber-800">Borrador: solo lo ven managers y probadores.</p>}
      </div>
    </Link>
  )
}
