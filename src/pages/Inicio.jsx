import { useEffect, useState } from 'react'
import { MARCA } from '../config/marca.js'
import { LINEAS, ESTADOS, FECHA_AVANCE } from '../config/catalogo.js'
import { MUESTRAS } from '../config/muestras.js'
import { MiniRetos } from '../components/MiniRetos.jsx'
import { QueCurso } from '../components/QueCurso.jsx'
import { Elenco } from '../components/Elenco.jsx'

const PASOS = [
  { n: '01', titulo: 'Aprende', texto: 'Videos cortos que explican cada tema paso a paso.' },
  { n: '02', titulo: 'Repasa', texto: 'Una guía en PDF por lección, para leer y tener a la mano.' },
  { n: '03', titulo: 'Practica', texto: 'Ejercicios que se califican al momento. Siempre hay otros nuevos para seguir practicando.' },
  { n: '04', titulo: 'Certifícate', texto: 'Al aprobar todas las lecciones recibes tu certificado con folio verificable.' },
]

const etiquetaEstado = (estado) =>
  estado === 'proximamente'
    ? 'bg-hall-gold text-hall-navy'
    : 'border border-hall-navy/20 text-hall-navy/60'

export default function Inicio() {
  const [reto, setReto] = useState('matematicas')
  const probar = (id) => {
    setReto(id)
    document.getElementById('pruebalo')?.scrollIntoView({ behavior: 'smooth' })
  }

  // Enlaces desde otras páginas (p. ej. orientación de la biblioteca):
  // #curso-<id> baja a ese curso y #reto-<id> abre su reto de muestra.
  // El navegador no puede bajar solo porque la sección aún no existe al cargar.
  useEffect(() => {
    const ancla = decodeURIComponent(location.hash.slice(1))
    if (!ancla) return
    let destino = ancla
    if (ancla.startsWith('reto-') && MUESTRAS[ancla.slice(5)]) {
      setReto(ancla.slice(5))
      destino = 'pruebalo'
    }
    requestAnimationFrame(() => document.getElementById(destino)?.scrollIntoView())
  }, [])

  return (
    <>
      {/* Portada */}
      <section className="bg-hall-navy text-white">
        <div className="max-w-6xl mx-auto px-4 py-16 sm:py-24 grid md:grid-cols-[1fr_auto] items-center gap-10">
          <div>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold leading-tight mb-5 text-balance">
              {MARCA.lema}
            </h1>
            <p className="text-gray-300 text-lg max-w-xl mb-8">
              Cursos en línea para aprender a tu ritmo: video, guía y ejercicios que se califican
              al momento. Al terminar, un certificado que cualquiera puede verificar.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#pruebalo"
                className="presionable inline-block bg-hall-gold text-hall-navy font-semibold px-6 py-3 rounded hover:brightness-110"
              >
                Haz un reto de 10 segundos
              </a>
              <a
                href="#rutas"
                className="presionable inline-block border border-white/30 text-white px-6 py-3 rounded hover:border-hall-gold hover:text-hall-gold"
              >
                Ver cursos
              </a>
            </div>
          </div>
          <img src={MARCA.logo} alt="" width="224" height="208" className="hidden md:block w-56 h-auto rounded-lg shadow-[0_24px_48px_-12px_rgba(0,0,0,0.45)]" />
        </div>
      </section>

      <MiniRetos activo={reto} setActivo={setReto} />

      {/* Catálogo: todos los cursos en una sola sección (#rutas es el ancla de "Ver cursos") */}
      <section id="rutas" className="max-w-6xl mx-auto px-4 py-16 sm:py-20 scroll-mt-4">
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-hall-navy mb-2">Nuestros cursos</h2>
        <p className="text-hall-dark/70 mb-12 max-w-2xl">
          {LINEAS.reduce((n, l) => n + l.cursos.length, 0)} rutas y cursos: rutas completas por niveles y cursos de una sola pieza.
          El avance que ves es real, al {FECHA_AVANCE}.
        </p>
        {LINEAS.map((linea) => (
          <div key={linea.id} id={linea.id === 'rutas' ? undefined : linea.id} className="mb-14 last:mb-0 scroll-mt-4">
            <h3 className="font-serif text-2xl font-bold text-hall-navy mb-1">{linea.titulo}</h3>
            <p className="text-hall-dark/70 mb-6 max-w-2xl">{linea.descripcion}</p>

            <div className={linea.cursos.some((c) => c.niveles) ? 'space-y-6' : 'grid sm:grid-cols-2 lg:grid-cols-3 gap-5'}>
              {linea.cursos.map((curso) =>
                curso.niveles ? (
                  <article key={curso.id} id={`curso-${curso.id}`} className="bg-white rounded-lg border border-hall-navy/10 shadow-sm p-6 sm:p-8 scroll-mt-4">
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
                      <div className="max-w-2xl">
                        <h3 className="font-serif text-2xl font-bold text-hall-navy mb-1">{curso.titulo}</h3>
                        <p className="text-hall-dark/70">{curso.publico}</p>
                      </div>
                      {MUESTRAS[curso.id] && <BotonProbar onClick={() => probar(curso.id)} />}
                    </div>
                    <Metro niveles={curso.niveles} />
                  </article>
                ) : (
                  <article key={curso.id} id={`curso-${curso.id}`} className="bg-white rounded-lg border border-hall-navy/10 shadow-sm p-6 flex flex-col scroll-mt-4">
                    <h3 className="font-serif text-2xl font-bold text-hall-navy mb-1">{curso.titulo}</h3>
                    <p className="text-hall-navy/80 italic mb-3">{curso.lema}</p>
                    <p className="text-hall-dark/70 flex-1 mb-5">{curso.publico}</p>
                    {curso.avance && <Avance {...curso.avance} />}
                    <div className="flex items-center justify-between gap-3 mt-5">
                      <span className={`text-xs px-2 py-1 rounded ${etiquetaEstado(curso.estado)}`}>{ESTADOS[curso.estado]}</span>
                      {MUESTRAS[curso.id] && <BotonProbar onClick={() => probar(curso.id)} />}
                    </div>
                  </article>
                ),
              )}
            </div>
          </div>
        ))}
      </section>

      <QueCurso alProbar={probar} />

      <Elenco />

      {/* Cómo funciona */}
      <section id="como-funciona" className="bg-white border-b border-hall-navy/10 scroll-mt-4">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <h2 className="font-serif text-3xl font-bold text-hall-navy mb-10">Cómo funciona cada lección</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PASOS.map((p) => (
              <div key={p.n}>
                <p className="font-serif text-hall-gold text-3xl font-bold leading-none mb-3 tabular-nums" aria-hidden="true">{Number(p.n)}</p>
                <h3 className="font-serif text-xl font-bold text-hall-navy mb-2">{p.titulo}</h3>
                <p className="text-hall-dark/70">{p.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

const BotonProbar = ({ onClick }) => (
  <button onClick={onClick} className="shrink-0 text-sm font-semibold text-hall-navy border border-hall-navy/25 px-4 py-2 rounded-full hover:border-hall-gold hover:bg-hall-gold/10">
    Pruébalo
  </button>
)

// Barra de avance real: lecciones con video terminado de cuántas tiene el curso.
const Avance = ({ conVideo, total }) => (
  <div>
    <div className="flex justify-between text-sm mb-1.5">
      <span className="text-hall-dark/70">Lecciones con video</span>
      <span className="tabular-nums text-hall-navy font-semibold">
        {conVideo} de {total}
      </span>
    </div>
    <div
      className="h-2 rounded-full bg-hall-navy/10 overflow-hidden"
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={conVideo}
      aria-label={`${conVideo} de ${total} lecciones con video`}
    >
      <div className="h-full rounded-full bg-hall-gold" style={{ width: `${(conVideo / total) * 100}%` }} />
    </div>
  </div>
)

// Clases fijas para que Tailwind las incluya.
const COLUMNAS = { 2: 'lg:grid-cols-2', 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4' }

// Los niveles de una ruta como líneas de metro: cada nivel es una estación.
// En celular la línea va hacia abajo; en pantalla grande, de izquierda a derecha.
function Metro({ niveles }) {
  return (
    <ol className={`relative grid gap-8 lg:gap-4 ${COLUMNAS[niveles.length] ?? 'lg:grid-cols-4'}`}>
      {niveles.map((nivel, i) => {
        const enMarcha = nivel.estado !== 'planeado'
        const ultimo = i === niveles.length - 1
        return (
          <li key={nivel.n} className="relative pl-12 lg:pl-0 lg:pt-12">
            {/* tramo de vía hacia la siguiente estación */}
            {!ultimo && (
              <>
                <span aria-hidden="true" className={`lg:hidden absolute left-[13px] top-8 -bottom-8 w-1.5 rounded-full ${enMarcha ? 'bg-hall-gold' : 'via-punteada-v'}`} />
                <span aria-hidden="true" className={`hidden lg:block absolute left-8 -right-4 top-[13px] h-1.5 rounded-full ${enMarcha ? 'bg-hall-gold' : 'via-punteada-h'}`} />
              </>
            )}
            {/* estación */}
            <span
              aria-hidden="true"
              className={`absolute left-0 top-0 lg:left-0 w-8 h-8 rounded-full border-[5px] ${
                enMarcha ? 'bg-white border-hall-gold shadow-[0_4px_12px_-2px_rgba(201,168,76,0.6)]' : 'bg-hall-cream border-hall-navy/20'
              }`}
            >
              {enMarcha && <span className="absolute inset-1 rounded-full bg-hall-gold animate-pulse motion-reduce:animate-none" />}
            </span>
            {i === 0 && (
              <span className="absolute left-10 top-1 lg:left-0 lg:-top-8 text-xs font-semibold text-hall-navy bg-hall-gold/20 rounded px-2 py-0.5 whitespace-nowrap">
                Empieza aquí
              </span>
            )}
            <p className={`text-sm font-semibold mb-1 ${i === 0 ? 'mt-7 lg:mt-0' : ''} ${enMarcha ? 'text-hall-gold' : 'text-hall-navy/50'}`}>Nivel {nivel.n}</p>
            <p className={`font-semibold mb-3 ${enMarcha ? 'text-hall-navy' : 'text-hall-navy/70'}`}>{nivel.titulo}</p>
            {nivel.avance ? (
              <Avance {...nivel.avance} />
            ) : (
              <span className={`inline-block text-xs px-2 py-1 rounded ${etiquetaEstado(nivel.estado)}`}>{ESTADOS[nivel.estado]}</span>
            )}
          </li>
        )
      })}
    </ol>
  )
}
