// Vitrina del alumno en "Mi cuenta": solo muestra lo que ya ganó.
// Lo primero es el curso habilitado; después, una medalla por cada lección aprobada.
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CURSOS, nombreCorto, etiquetaLeccion } from '../config/cursos.js'
import { puedeVer } from '../auth/Sesion.jsx'
import { leerCalificaciones } from '../datos/calificaciones.js'
import PORTADAS from '../config/portadas.generado.json'

const METALES = [
  { desde: 1, nombre: 'Oro', cara: '#e2b84a', borde: '#a9812a' },
  { desde: 0.95, nombre: 'Plata', cara: '#c9d0da', borde: '#8b95a3' },
  { desde: 0.9, nombre: 'Bronce', cara: '#c98a52', borde: '#8f5a2e' },
]
const metalDe = (c) => (c?.total > 0 ? METALES.find((m) => c.mejor / c.total >= m.desde) : undefined)

const Medalla = ({ metal }) => (
  <svg viewBox="0 0 64 80" className="w-12 h-auto" aria-hidden="true">
    <path d="M18 2 L28 28 L36 28 L26 2 Z" fill="#1a2744" />
    <path d="M46 2 L36 28 L28 28 L38 2 Z" fill="#c9a84c" />
    <circle cx="32" cy="50" r="24" fill={metal.cara} stroke={metal.borde} strokeWidth="3" />
    <circle cx="32" cy="50" r="17" fill="none" stroke={metal.borde} strokeOpacity=".55" strokeWidth="1.5" />
    <path d="M32 39 l3.2 6.6 7.3 1 -5.3 5.1 1.3 7.2 -6.5-3.4 -6.5 3.4 1.3-7.2 -5.3-5.1 7.3-1 z" fill={metal.borde} fillOpacity=".8" />
  </svg>
)

export function Vitrina({ uid, accesos }) {
  const [notas, setNotas] = useState(null)
  const [fallo, setFallo] = useState(false)
  useEffect(() => {
    let vivo = true
    leerCalificaciones(uid)
      .then((n) => vivo && setNotas(n))
      .catch((e) => { console.warn('No se pudieron leer las calificaciones', e); if (vivo) { setNotas({}); setFallo(true) } })
    return () => { vivo = false }
  }, [uid])

  const ganados = CURSOS.map((c) => ({
    curso: c,
    habilitado: Boolean(accesos?.cursos?.[c.id]),
    medallas: c.lecciones
      .map((l) => ({ leccion: l, metal: metalDe(notas?.[`${c.id}_${l.n}`]) }))
      .filter((m) => m.metal),
  })).filter((g) => g.habilitado || g.medallas.length > 0)

  return (
    <section className="max-w-4xl mx-auto px-4 pb-20 -mt-6">
      <h2 className="font-serif text-2xl font-bold text-hall-navy mb-4">Tu vitrina</h2>
      {accesos?.suspendido ? (
        <p className="text-sm text-red-800">Tu cuenta está suspendida. Si crees que es un error, escríbenos.</p>
      ) : notas === null ? (
        <p className="text-sm text-hall-dark/70">Cargando…</p>
      ) : (
        <>
          {fallo && <p role="alert" className="text-sm bg-red-50 text-red-800 rounded px-3 py-2 mb-4">No pudimos cargar tus medallas. Recarga la página para intentarlo otra vez.</p>}
          {accesos?.todo && <p className="text-sm mb-4">Tu cuenta tiene abiertos <Link to="/cursos" className="font-semibold text-hall-navy underline">todos los cursos</Link>.</p>}
          {ganados.length > 0 ? (
            <ul className="grid md:grid-cols-2 gap-5 items-start">
              {ganados.map((g) => <Curso key={g.curso.id} {...g} abierto={puedeVer(accesos, g.curso.id)} />)}
            </ul>
          ) : (
            <div className="rounded-xl border border-dashed border-hall-navy/25 px-6 py-10 text-center">
              <p className="font-semibold text-hall-navy">Todavía está vacía.</p>
              <p className="text-sm text-hall-dark/70 mt-1">
                {accesos?.todo ? 'Aquí aparecerán tus medallas.' : 'Lo primero que verás aquí es tu curso, cuando lo habilitemos.'}
              </p>
              {!accesos?.todo && <Link to="/cursos" className="inline-block mt-4 text-sm font-semibold text-hall-navy underline">Ver los cursos</Link>}
            </div>
          )}
        </>
      )}
    </section>
  )
}

function Curso({ curso, habilitado, medallas, abierto }) {
  return (
    <li className="bg-white rounded-xl border border-hall-navy/10 shadow-sm overflow-hidden">
      {PORTADAS[curso.id]?.portada && <img src={`/portadas/${curso.id}.webp`} alt="" loading="lazy" className="w-full aspect-video object-cover" />}
      <div className="p-5">
        <h3 className="font-serif text-lg font-bold text-hall-navy leading-snug">
          <Link to={`/cursos/${curso.id}`} className="hover:text-hall-gold">{nombreCorto(curso)}</Link>
        </h3>
        {curso.rutaTitulo && <p className="text-sm text-hall-dark/70">{curso.titulo}</p>}
        {habilitado && <p className="inline-block mt-2 text-xs font-semibold rounded px-2 py-1 bg-hall-gold/30 text-hall-navy">Curso habilitado</p>}
        {medallas.length > 0 && (
          <ul aria-label="Medallas" className="grid grid-cols-3 gap-3 mt-4">
            {medallas.map(({ leccion, metal }) => (
              <li key={leccion.n} className="flex flex-col items-center text-center gap-1">
                <Medalla metal={metal} />
                <span className="text-xs font-semibold text-hall-navy">{etiquetaLeccion(leccion.n)}</span>
                <span className="text-xs text-hall-dark/70">{metal.nombre}</span>
              </li>
            ))}
          </ul>
        )}
        {abierto && <Link to={`/cursos/${curso.id}`} className="inline-block mt-4 text-sm font-semibold text-hall-navy underline hover:text-hall-gold">Entrar al curso</Link>}
      </div>
    </li>
  )
}
