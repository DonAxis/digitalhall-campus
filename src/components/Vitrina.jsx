// Vitrina de premios del alumno en "Mi cuenta": una repisa por curso, con el lugar
// de cada medalla vacío hasta que la gana. Los cursos en sí van en "Mis cursos".
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CURSOS, nombreCorto, etiquetaLeccion } from '../config/cursos.js'
import { leerCalificaciones } from '../datos/calificaciones.js'
import { misCertificados, fechaLarga } from '../datos/certificados.js'

const METALES = [
  { desde: 1, nombre: 'Oro', cara: '#e2b84a', borde: '#a9812a' },
  { desde: 0.95, nombre: 'Plata', cara: '#c9d0da', borde: '#8b95a3' },
  { desde: 0.9, nombre: 'Bronce', cara: '#c98a52', borde: '#8f5a2e' },
]
const metalDe = (c) => (c?.total > 0 ? METALES.find((m) => c.mejor / c.total >= m.desde) : undefined)

const Medalla = ({ metal }) => (
  <svg viewBox="0 0 64 80" className="w-12 h-auto" aria-hidden="true">
    {metal ? (
      <>
        <path d="M18 2 L28 28 L36 28 L26 2 Z" fill="#f5f0e8" />
        <path d="M46 2 L36 28 L28 28 L38 2 Z" fill="#c9a84c" />
        <circle cx="32" cy="50" r="24" fill={metal.cara} stroke={metal.borde} strokeWidth="3" />
        <circle cx="32" cy="50" r="17" fill="none" stroke={metal.borde} strokeOpacity=".55" strokeWidth="1.5" />
        <path d="M32 39 l3.2 6.6 7.3 1 -5.3 5.1 1.3 7.2 -6.5-3.4 -6.5 3.4 1.3-7.2 -5.3-5.1 7.3-1 z" fill={metal.borde} fillOpacity=".8" />
      </>
    ) : (
      <circle cx="32" cy="50" r="24" fill="#0d1424" fillOpacity=".45" stroke="#f5f0e8" strokeOpacity=".4" strokeWidth="2" strokeDasharray="5 5" />
    )}
  </svg>
)

export function Vitrina({ uid, accesos }) {
  const [notas, setNotas] = useState(null)
  const [fallo, setFallo] = useState(false)
  const [certs, setCerts] = useState([])
  useEffect(() => {
    let vivo = true
    misCertificados(uid).then((c) => vivo && setCerts(c)).catch((e) => console.warn('No se pudieron leer los certificados', e))
    leerCalificaciones(uid)
      .then((n) => vivo && setNotas(n))
      .catch((e) => { console.warn('No se pudieron leer las calificaciones', e); if (vivo) { setNotas({}); setFallo(true) } })
    return () => { vivo = false }
  }, [uid])

  const repisas = CURSOS.map((c) => ({
    id: c.id,
    titulo: nombreCorto(c),
    lugares: c.lecciones
      .filter((l) => l.n !== 'guia')
      .map((l) => ({ id: l.n, nombre: etiquetaLeccion(l.n), metal: metalDe(notas?.[`${c.id}_${l.n}`]) })),
  })).filter((r) => accesos?.cursos?.[r.id] || r.lugares.some((l) => l.metal))
  // Sin cursos ni medallas: el mueble se ve igual, con una repisa vacía.
  if (!repisas.length) repisas.push({ id: 'vacia', titulo: 'Medallas', lugares: Array.from({ length: 6 }, (_, i) => ({ id: i })) })
  const hayPremios = certs.length > 0 || repisas.some((r) => r.lugares.some((l) => l.metal))

  return (
    <section className="max-w-3xl mx-auto px-4 pb-20 -mt-6">
      <div className="bg-hall-navy text-hall-cream rounded-xl border-4 border-hall-gold/70 shadow-lg p-5 sm:p-8">
        <h2 className="font-serif text-2xl font-bold text-hall-gold">Tu vitrina</h2>
        <p className="text-sm text-hall-cream/80 mt-1 min-h-[1.25rem]">
          {notas === null ? 'Cargando…' : hayPremios ? 'Una medalla por cada lección aprobada.' : 'Está vacía por ahora. Aprueba una lección con 90 % o más y gana tu primera medalla.'}
        </p>
        {fallo && <p role="alert" className="text-sm bg-red-50 text-red-800 rounded px-3 py-2 mt-4">No pudimos cargar tus medallas. Recarga la página para intentarlo otra vez.</p>}
        {certs.length > 0 && (
          <div className="mt-7">
            <h3 className="text-sm font-semibold mb-3">Certificados Hall</h3>
            <ul className="grid sm:grid-cols-2 gap-3 pb-3 border-b-4 border-hall-gold/70">
              {certs.map((c) => (
                <li key={c.folio}>
                  <Link to={`/certificado/${c.folio}`} className="block h-full rounded-lg bg-hall-cream text-hall-navy p-4 border-2 border-hall-gold hover:bg-white">
                    <span className="block text-xs uppercase tracking-widest text-hall-navy/60">Certificado · {fechaLarga(c.fecha)}</span>
                    <span className="block font-serif font-bold mt-1">{c.titulo}</span>
                    <span className="block text-xs mt-1 text-hall-navy/70">Folio {c.folio} · Ver e imprimir →</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
        {repisas.map((r) => (
          <div key={r.id} className="mt-7">
            <h3 className="text-sm font-semibold mb-3">{r.titulo}</h3>
            <ul className="grid grid-cols-3 sm:grid-cols-6 gap-x-2 gap-y-4 pb-3 border-b-4 border-hall-gold/70">
              {r.lugares.map((l) => (
                <li key={l.id} className="flex flex-col items-center text-center text-xs">
                  <Medalla metal={l.metal} />
                  {l.nombre ? <span className="mt-1.5 text-hall-cream/80">{l.nombre}</span> : <span className="sr-only">Lugar vacío</span>}
                  {l.nombre && (l.metal ? <span className="font-semibold text-hall-gold">{l.metal.nombre}</span> : <span className="sr-only">Sin medalla</span>)}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
