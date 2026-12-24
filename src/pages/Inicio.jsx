import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AREAS } from '../config/catalogo.js'
import { MUESTRAS } from '../config/muestras.js'
import { precioTexto } from '../config/pago.js'
import portadas from '../config/portadas.generado.json'
import { useSesion, puedeVer } from '../auth/Sesion.jsx'
import { MiniRetos } from '../components/MiniRetos.jsx'
import { QueCurso } from '../components/QueCurso.jsx'
import { Elenco } from '../components/Elenco.jsx'
import { Salon } from '../components/Salon.jsx'

const PASOS = [
  { titulo: 'Ves el video', texto: 'Corto y paso a paso.' },
  { titulo: 'Repasas con la guía', texto: 'Un PDF por lección, para leer o imprimir.' },
  { titulo: 'Practicas', texto: 'Los ejercicios se califican al momento y siempre hay otros nuevos.' },
  { titulo: 'Te certificas', texto: 'Al aprobar el curso con 90 % o más recibes tu certificado HALL, con folio verificable.' },
]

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
      <section className="bg-hall-navy text-white overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 pt-10 pb-12 xl:pt-6 xl:pb-14 grid xl:grid-cols-[minmax(0,20rem)_1fr] items-center gap-8">
          <div>
            <h1 className="font-serif text-5xl lg:text-6xl font-bold leading-[1.08] mb-5 text-balance">Pasa al salón</h1>
            <p className="text-gray-300 text-lg max-w-md mb-7">
              Cursos en línea para aprender a tu ritmo: video, guía en PDF y ejercicios que se califican al momento.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#rutas" className="presionable bg-hall-gold text-hall-navy font-semibold px-6 py-3 rounded hover:brightness-110">Ver los cursos</a>
              <a href="#que-curso" className="presionable border border-white/40 text-white font-semibold px-6 py-3 rounded hover:border-hall-gold hover:text-hall-gold">¿Cuál me conviene?</a>
            </div>
          </div>
          <Salon />
        </div>
      </section>

      <MiniRetos activo={reto} setActivo={setReto} />

      {/* #rutas es el ancla de "Ver los cursos" */}
      <section id="rutas" className="max-w-6xl mx-auto px-4 py-16 sm:py-20 scroll-mt-4">
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-hall-navy mb-2">Nuestros cursos</h2>
        <p className="text-hall-dark/75 mb-14 max-w-2xl">
          Compra solo el curso o nivel que necesitas. Cada uno tiene su propio certificado.
        </p>
        <div className="space-y-16">
          {AREAS.map((a) => (
            <div key={a.id} id={`area-${a.id}`} className="scroll-mt-6">
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-hall-navy pb-3 border-b-2 border-hall-gold">{a.titulo}</h3>
              {a.rutas.map((r) => (
                <Fila key={r.id} id={`curso-${r.id}`} titulo={r.titulo} texto={r.lema ?? r.publico} probar={MUESTRAS[r.id] && (() => probar(r.id))}>
                  {r.niveles.map((n) => <Curso key={n.id} id={n.id} titulo={`Nivel ${n.n}. ${n.titulo}`} />)}
                </Fila>
              ))}
              {a.sueltos.length > 0 && (
                <Fila titulo="De un solo tema" texto="Cursos completos en un solo nivel.">
                  {a.sueltos.map((c) => (
                    <Curso key={c.id} id={c.id} ancla={`curso-${c.id}`} titulo={c.titulo} texto={c.lema} probar={MUESTRAS[c.id] && (() => probar(c.id))} />
                  ))}
                </Fila>
              )}
            </div>
          ))}
        </div>
      </section>

      <div className="bg-white">
        <QueCurso alProbar={probar} />
      </div>

      <section id="como-funciona" className="scroll-mt-4">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-hall-navy mb-8">Así es cada lección</h2>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PASOS.map((p) => (
              <li key={p.titulo} className="border-t-2 border-hall-gold pt-4">
                <h3 className="font-serif text-xl font-bold text-hall-navy mb-1">{p.titulo}</h3>
                <p className="text-hall-dark/75">{p.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Elenco />
    </>
  )
}

const BotonProbar = ({ onClick }) => (
  <button onClick={onClick} className="mt-2 py-1 text-sm font-semibold text-hall-navy underline decoration-hall-gold decoration-2 hover:text-hall-dark">
    Prueba una pregunta
  </button>
)

// En el celular los cursos se deslizan de lado; en pantalla grande van en columnas.
const Fila = ({ id, titulo, texto, probar, children }) => (
  <article id={id} className="grid lg:grid-cols-[13rem_minmax(0,1fr)] gap-4 lg:gap-8 py-8 border-b border-hall-navy/15 last:border-b-0 scroll-mt-4">
    <div>
      <h4 className="font-serif text-xl font-bold text-hall-navy leading-snug">{titulo}</h4>
      <p className="mt-1.5 text-hall-dark/75 max-w-prose">{texto}</p>
      {probar && <BotonProbar onClick={probar} />}
    </div>
    <ul className="flex lg:grid lg:grid-cols-4 gap-4 lg:gap-5 overflow-x-auto lg:overflow-visible snap-x scroll-px-4 -mx-4 px-4 pb-3 lg:m-0 lg:p-0 [scrollbar-width:thin] overscroll-x-contain">
      {children}
    </ul>
  </article>
)

function Curso({ id, ancla, titulo, texto, probar }) {
  const { accesos } = useSesion()
  const minutos = portadas[id]?.minutos
  return (
    <li id={ancla} className="shrink-0 w-60 lg:w-auto snap-start flex flex-col scroll-mt-4">
      <Link to={`/cursos/${id}`} className="group flex flex-col flex-1 text-hall-navy">
        <span className="block aspect-video rounded-md overflow-hidden bg-hall-navy mb-2.5">
          <img src={`/portadas/${id}.webp`} alt="" loading="lazy" width="800" height="450" className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]" />
        </span>
        <span className="font-semibold leading-snug group-hover:underline decoration-hall-gold decoration-2">{titulo}</span>
        {texto && <span className="mt-1 text-sm text-hall-dark/75">{texto}</span>}
        <span className="mt-auto pt-2 flex justify-between gap-2 text-sm text-hall-dark/75">
          <span>{minutos ? `${minutos} min de video` : ''}</span>
          <strong className="text-hall-navy">{puedeVer(accesos, id) ? 'Ya es tuyo' : precioTexto(id)}</strong>
        </span>
      </Link>
      {probar && <div><BotonProbar onClick={probar} /></div>}
    </li>
  )
}
