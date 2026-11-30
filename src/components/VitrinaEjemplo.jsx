// Vista de EJEMPLO de la gamificación en "Mi cuenta" (solo con sesión iniciada).
// Los datos son inventados y así se dice en pantalla (regla de veracidad).
// Cuando exista la base de datos de Campus, se cambia por los datos del alumno.
import { useState } from 'react'
import { Sprite } from './Sprite.jsx'

const METALES = {
  oro: { cara: '#e2b84a', borde: '#a9812a', nombre: 'Oro', regla: '100 %' },
  plata: { cara: '#c9d0da', borde: '#8b95a3', nombre: 'Plata', regla: '95 % o más' },
  bronce: { cara: '#c98a52', borde: '#8f5a2e', nombre: 'Bronce', regla: '90 % o más' },
}

const MEDALLAS = [
  { leccion: 'Sumar y restar mentalmente', metal: 'oro' },
  { leccion: 'Las tablas no son 100 datos', metal: 'plata' },
  { leccion: 'Las tablas difíciles', metal: 'bronce' },
  { leccion: 'Multiplicar números grandes', metal: 'oro' },
  { leccion: 'Lección 5', pendiente: true },
  { leccion: 'Medalla oculta', oculta: true },
]

// Días practicados en noviembre (ejemplo fijo, sin azar).
const DIAS = new Set([2, 3, 5, 6, 9, 10, 12, 13, 16, 17, 19, 23, 24, 26, 27, 30])
// El 1 de noviembre de 2026 es domingo: con la semana empezando en lunes, hay 6 huecos.
const HUECOS = 6

const SALON = [
  ['Cometa', 22],
  ['La de las tablas', 20],
  ['Profe en pausa', 18],
  ['Tú', 16],
  ['Nopalito', 15],
]

function Medalla({ metal, oculta, pendiente }) {
  if (oculta || pendiente) {
    return (
      <svg viewBox="0 0 64 80" className="w-14 h-auto" aria-hidden="true">
        <path d="M22 4 L32 26 L42 4" fill="none" stroke="#1a2744" strokeOpacity=".15" strokeWidth="8" />
        <circle cx="32" cy="50" r="24" fill="#f5f0e8" stroke="#1a2744" strokeOpacity=".2" strokeWidth="3" strokeDasharray={pendiente ? '5 5' : undefined} />
        {oculta && <text x="32" y="59" textAnchor="middle" fontFamily="Georgia, serif" fontWeight="700" fontSize="26" fill="#1a2744" fillOpacity=".35">?</text>}
      </svg>
    )
  }
  const m = METALES[metal]
  return (
    <svg viewBox="0 0 64 80" className="w-14 h-auto drop-shadow-[0_6px_6px_rgba(26,39,68,0.25)]" aria-hidden="true">
      <path d="M18 2 L28 28 L36 28 L26 2 Z" fill="#1a2744" />
      <path d="M46 2 L36 28 L28 28 L38 2 Z" fill="#c9a84c" />
      <circle cx="32" cy="50" r="24" fill={m.cara} stroke={m.borde} strokeWidth="3" />
      <circle cx="32" cy="50" r="17" fill="none" stroke={m.borde} strokeOpacity=".55" strokeWidth="1.5" />
      <path d="M32 39 l3.2 6.6 7.3 1 -5.3 5.1 1.3 7.2 -6.5-3.4 -6.5 3.4 1.3-7.2 -5.3-5.1 7.3-1 z" fill={m.borde} fillOpacity=".8" />
    </svg>
  )
}

export function VitrinaEjemplo() {
  const [festejo, setFestejo] = useState(0)

  return (
    <section className="max-w-4xl mx-auto px-4 pb-20 -mt-6">
      <div className="rounded-lg border border-dashed border-hall-gold bg-hall-gold/10 px-4 py-3 text-sm text-hall-navy mb-6">
        <strong>Vista de ejemplo.</strong> Así se verá tu vitrina cuando abran los cursos. Los datos de esta sección son inventados.
      </div>

      <div className="grid md:grid-cols-[1.4fr_1fr] gap-6">
        {/* Medallas */}
        <div className="relative bg-white rounded-xl border border-hall-navy/10 shadow-sm p-6">
          <h2 className="font-serif text-2xl font-bold text-hall-navy mb-1">Tus medallas</h2>
          <p className="text-sm text-hall-dark/70 mb-5">Matemáticas Fundamentales · Nivel 1</p>
          <ul className="grid grid-cols-3 gap-x-3 gap-y-5">
            {MEDALLAS.map((m) => (
              <li key={m.leccion}>
                <button
                  type="button"
                  disabled={m.oculta || m.pendiente}
                  onClick={() => setFestejo((n) => n + 1)}
                  className="w-full flex flex-col items-center text-center gap-2 rounded-lg p-2 hover:bg-hall-cream/70 disabled:hover:bg-transparent"
                >
                  <Medalla {...m} />
                  <span className="text-xs leading-snug text-hall-dark/80">{m.leccion}</span>
                  {!m.oculta && !m.pendiente && (
                    <span className="text-[11px] font-semibold text-hall-navy/60">
                      {METALES[m.metal].nombre} · {METALES[m.metal].regla}
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ul>
          {festejo > 0 && (
            <div key={festejo} className="absolute inset-x-0 top-6 flex justify-center pointer-events-none">
              <Sprite efecto="destello" escala={3} />
            </div>
          )}
        </div>

        {/* Constancia */}
        <div className="bg-white rounded-xl border border-hall-navy/10 shadow-sm p-6">
          <h2 className="font-serif text-2xl font-bold text-hall-navy mb-1">Días practicados</h2>
          <p className="text-sm text-hall-dark/70 mb-5">
            Noviembre: <strong className="text-hall-navy tabular-nums">{DIAS.size} días</strong>. Sin rachas que se pierdan: cada día cuenta.
          </p>
          <div className="grid grid-cols-7 gap-1.5 text-center text-[11px] text-hall-dark/50 mb-1.5" aria-hidden="true">
            {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => (
              <span key={i}>{d}</span>
            ))}
          </div>
          <ol className="grid grid-cols-7 gap-1.5">
            {Array.from({ length: HUECOS }, (_, i) => (
              <li key={`h${i}`} aria-hidden="true" />
            ))}
            {Array.from({ length: 30 }, (_, i) => i + 1).map((d) => (
              <li
                key={d}
                className={`aspect-square rounded-md grid place-items-center text-xs tabular-nums ${
                  DIAS.has(d) ? 'bg-hall-gold text-hall-navy font-semibold' : 'bg-hall-navy/5 text-hall-dark/40'
                }`}
              >
                <span className="sr-only">{DIAS.has(d) ? 'Practicaste el ' : 'Sin práctica el '}</span>
                {d}
              </li>
            ))}
          </ol>
        </div>

        {/* Trofeo */}
        <div className="bg-hall-navy text-hall-cream rounded-xl p-6 flex gap-5 items-center md:self-start">
          <img src="/elenco/roberto.webp" alt="" width="96" height="128" className="w-20 rounded-lg ring-1 ring-hall-cream/15 opacity-60 grayscale" />
          <div className="flex-1">
            <h2 className="font-serif text-xl font-bold mb-1">Trofeo del Nivel 1</h2>
            <p className="text-sm text-hall-cream/75 mb-3">Aprueba las 6 lecciones y el examen final para ganarlo con Roberto.</p>
            <div className="h-2 rounded-full bg-hall-cream/15 overflow-hidden">
              <div className="h-full w-2/3 rounded-full bg-hall-gold" />
            </div>
            <p className="text-xs text-hall-cream/60 mt-1.5 tabular-nums">4 de 6 lecciones</p>
          </div>
        </div>

        {/* Salón de fama */}
        <div className="bg-white rounded-xl border border-hall-navy/10 shadow-sm p-6">
          <h2 className="font-serif text-2xl font-bold text-hall-navy mb-1">Salón de fama</h2>
          <p className="text-sm text-hall-dark/70 mb-4">Noviembre · días practicados. Solo aparece quien lo acepta, con el apodo que elige.</p>
          <ol className="divide-y divide-hall-navy/10">
            {SALON.map(([apodo, dias], i) => (
              <li key={apodo} className={`flex items-center gap-3 py-2 ${apodo === 'Tú' ? 'font-semibold text-hall-navy' : ''}`}>
                <span className={`w-6 text-center font-serif font-bold tabular-nums ${i < 3 ? 'text-hall-gold' : 'text-hall-dark/40'}`}>{i + 1}</span>
                <span className="flex-1">{apodo}</span>
                <span className="tabular-nums text-sm text-hall-dark/70">{dias} días</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
