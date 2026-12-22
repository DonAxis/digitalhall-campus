import { Link, useParams } from 'react-router-dom'
import { cursoPorId, nombreCompleto, etiquetaLeccion, tieneContenido } from '../config/cursos.js'
import { useSesion, puedeVer } from '../auth/Sesion.jsx'
import { useGratis, esGratis } from '../datos/campus.js'
import NoEncontrado from './NoEncontrado.jsx'
import { CursoNoActivo } from '../components/CursoNoActivo.jsx'

export default function Curso() {
  const { id } = useParams()
  const curso = cursoPorId(id)
  const { usuario, accesos, cargando } = useSesion()
  const gratis = useGratis()
  if (!curso) return <NoEncontrado />
  const activo = puedeVer(accesos, curso.id)

  return (
    <section className="max-w-3xl mx-auto px-4 py-12 sm:py-16">
      <Link to="/cursos" className="text-sm text-hall-navy/70 hover:text-hall-gold">← Todos los cursos</Link>
      {curso.rutaTitulo && <p className="mt-6 text-sm uppercase tracking-widest text-hall-navy/60">{curso.rutaTitulo} · Nivel {curso.nivel}</p>}
      <h1 className="font-serif text-4xl font-bold text-hall-navy mt-1 mb-6">{curso.titulo}</h1>

      {!cargando && usuario && !activo && <CursoNoActivo curso={curso} />}
      {!cargando && !usuario && (
        <p className="bg-white border border-hall-navy/10 rounded-lg p-4 mb-6 text-sm">
          Para entrar a las lecciones, <Link to="/entrar" state={{ volverA: `/cursos/${curso.id}` }} className="font-semibold text-hall-navy underline">inicia sesión</Link>.
        </p>
      )}

      <ol className="divide-y divide-hall-navy/10 bg-white rounded-lg border border-hall-navy/10">
        {curso.lecciones.map((l) => {
          const lista = tieneContenido(l)
          const libre = esGratis(gratis, curso.id, l.n)
          return (
            <li key={l.n}>
              {lista ? (
                <Link to={`/cursos/${curso.id}/${l.n}`} className="flex items-center gap-4 px-5 py-4 hover:bg-hall-cream/60">
                  <Fila leccion={l} />
                  <span className="ml-auto text-xs shrink-0 text-hall-navy/60">
                    {libre ? 'Gratis' : activo ? 'Entrar →' : 'Requiere acceso'}
                  </span>
                </Link>
              ) : (
                <div className="flex items-center gap-4 px-5 py-4 text-hall-dark/50">
                  <Fila leccion={l} />
                  <span className="ml-auto text-xs shrink-0">En preparación</span>
                </div>
              )}
            </li>
          )
        })}
      </ol>
      <p className="mt-4 text-xs text-hall-dark/50">{nombreCompleto(curso)}</p>
    </section>
  )
}

const Fila = ({ leccion }) => (
  <span>
    <span className="block text-xs uppercase tracking-wider text-hall-navy/50">{etiquetaLeccion(leccion.n)}</span>
    <span className="font-semibold text-hall-navy">{leccion.titulo}</span>
  </span>
)
