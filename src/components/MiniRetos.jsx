// "Pruébalo ahora": un reto corto por curso, sin cuenta, que se califica al momento.
import { useEffect, useRef, useState } from 'react'
import { MUESTRAS, ORDEN_MUESTRAS, ETIQUETA_PESTANA } from '../config/muestras.js'
import { Sprite } from './Sprite.jsx'

export function MiniRetos({ activo, setActivo }) {
  return (
    <section id="pruebalo" className="bg-hall-dark text-hall-cream scroll-mt-4">
      <div className="max-w-6xl mx-auto px-4 py-16 sm:py-20 grid lg:grid-cols-[minmax(0,22rem)_1fr] gap-10 lg:gap-16 items-start">
        <div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-4 text-balance">Pruébalo ahora, sin cuenta</h2>
          <p className="text-hall-cream/75 text-lg mb-8 max-w-prose">
            Una pregunta de muestra de cada curso. Así se siente practicar aquí: contestas y al momento sabes si vas bien.
          </p>
          <div role="tablist" aria-label="Elige un curso" className="flex flex-wrap gap-2">
            {ORDEN_MUESTRAS.map((id) => (
              <button
                key={id}
                role="tab"
                aria-selected={activo === id}
                aria-controls="panel-reto"
                onClick={() => setActivo(id)}
                className={`px-4 py-2 rounded-full text-sm font-semibold border ${
                  activo === id
                    ? 'bg-hall-gold border-hall-gold text-hall-navy'
                    : 'border-hall-cream/25 text-hall-cream/85 hover:border-hall-gold hover:text-hall-gold'
                }`}
              >
                {ETIQUETA_PESTANA[id]}
              </button>
            ))}
          </div>
        </div>
        {/* key: al cambiar de curso, el reto empieza de cero */}
        <Reto key={activo} id={activo} />
      </div>
    </section>
  )
}

function Reto({ id }) {
  const muestra = MUESTRAS[id]
  const [n, setN] = useState(0)
  const pregunta = muestra.preguntas[n % muestra.preguntas.length]
  const faseInicial = pregunta.tipo === 'numero' ? 'inicio' : pregunta.tipo === 'lectura' ? 'leyendo' : 'jugando'
  const [fase, setFase] = useState(faseInicial)
  const [resultado, setResultado] = useState(null) // { acierto, elegida, sinTiempo }
  const [escrito, setEscrito] = useState('')
  const campo = useRef(null)

  const siguiente = () => {
    const sig = muestra.preguntas[(n + 1) % muestra.preguntas.length]
    setN(n + 1)
    setResultado(null)
    setEscrito('')
    setFase(sig.tipo === 'numero' ? 'jugando' : sig.tipo === 'lectura' ? 'leyendo' : 'jugando')
  }

  const terminar = (r) => {
    setResultado(r)
    setFase('resultado')
  }

  // Reloj de las preguntas con tiempo
  useEffect(() => {
    if (fase !== 'jugando' || !pregunta.segundos) return
    campo.current?.focus()
    const t = setTimeout(() => terminar({ acierto: false, sinTiempo: true }), pregunta.segundos * 1000)
    return () => clearTimeout(t)
  }, [fase, pregunta])

  const contestarNumero = (e) => {
    e.preventDefault()
    if (escrito.trim() === '') return
    terminar({ acierto: Number(escrito) === pregunta.respuesta })
  }

  return (
    <div
      id="panel-reto"
      role="tabpanel"
      className="relative rounded-xl bg-hall-navy border border-hall-cream/10 shadow-[0_24px_48px_-16px_rgba(0,0,0,0.6)] p-6 sm:p-10 min-h-[22rem] flex flex-col"
    >
      <p className="text-sm text-hall-cream/60 mb-6">
        {muestra.curso} · {muestra.instruccion}
      </p>

      {fase === 'inicio' && (
        <div className="flex-1 flex flex-col items-start justify-center gap-6">
          <p className="font-serif text-2xl sm:text-3xl">Tienes {pregunta.segundos} segundos para una multiplicación.</p>
          <button onClick={() => setFase('jugando')} className="bg-hall-gold text-hall-navy font-semibold px-6 py-3 rounded hover:brightness-110">
            Empezar
          </button>
        </div>
      )}

      {fase === 'leyendo' && (
        <div className="flex-1 flex flex-col gap-6">
          <p className="font-serif text-xl sm:text-2xl leading-relaxed max-w-prose">{pregunta.texto}</p>
          <button onClick={() => setFase('jugando')} className="self-start bg-hall-gold text-hall-navy font-semibold px-6 py-3 rounded hover:brightness-110">
            Ya lo leí
          </button>
        </div>
      )}

      {fase === 'jugando' && pregunta.tipo === 'numero' && (
        <form onSubmit={contestarNumero} className="flex-1 flex flex-col justify-center gap-6">
          <div className="h-1.5 rounded-full bg-hall-cream/10 overflow-hidden" aria-hidden="true">
            <div className="h-full bg-hall-gold origin-left reloj" style={{ animationDuration: `${pregunta.segundos}s` }} />
          </div>
          <label className="flex flex-wrap items-baseline gap-4">
            <span className="font-serif text-5xl sm:text-6xl font-bold tabular-nums">{pregunta.enunciado} =</span>
            <input
              ref={campo}
              inputMode="numeric"
              pattern="[0-9]*"
              autoComplete="off"
              aria-label={`Resultado de ${pregunta.enunciado}`}
              value={escrito}
              onChange={(e) => setEscrito(e.target.value.replace(/\D/g, '').slice(0, 5))}
              className="w-32 bg-transparent border-b-2 border-hall-gold font-serif text-5xl sm:text-6xl font-bold tabular-nums text-hall-gold focus:outline-none focus-visible:outline-none caret-hall-gold"
            />
          </label>
          <button type="submit" disabled={!escrito} className="self-start bg-hall-gold text-hall-navy font-semibold px-6 py-3 rounded hover:brightness-110 disabled:opacity-40">
            Contestar
          </button>
        </form>
      )}

      {fase === 'jugando' && pregunta.tipo !== 'numero' && (
        <div className="flex-1 flex flex-col gap-6">
          <p className="font-serif text-2xl sm:text-3xl text-balance">{pregunta.enunciado}</p>
          <div className="grid gap-3">
            {pregunta.opciones.map((op, i) => (
              <button
                key={op}
                onClick={() => terminar({ acierto: i === pregunta.correcta, elegida: i })}
                className="text-left px-5 py-4 rounded-lg border border-hall-cream/20 text-lg hover:border-hall-gold hover:bg-hall-cream/5"
              >
                {op}
              </button>
            ))}
          </div>
        </div>
      )}

      {fase === 'resultado' && resultado.acierto && (
        <div className="absolute inset-x-0 bottom-0 flex justify-center pointer-events-none">
          <Sprite efecto="confeti" escala={3} />
        </div>
      )}

      {fase === 'resultado' && (
        <div className="relative flex-1 flex flex-col gap-5 aparecer" aria-live="polite">
          <p className={`font-serif text-4xl font-bold ${resultado.acierto ? 'text-hall-gold' : 'text-hall-cream'}`}>
            {resultado.acierto ? '¡Correcto!' : resultado.sinTiempo ? 'Se acabó el tiempo.' : 'Casi.'}
          </p>
          {pregunta.tipo !== 'numero' && (
            <p className="text-hall-cream/80">
              La respuesta es: <strong className="text-hall-cream">{pregunta.opciones[pregunta.correcta]}</strong>
            </p>
          )}
          {pregunta.tipo === 'numero' && !resultado.acierto && (
            <p className="text-hall-cream/80">
              {pregunta.enunciado} = <strong className="text-hall-cream tabular-nums">{pregunta.respuesta}</strong>
            </p>
          )}
          <p className="text-lg max-w-prose">{pregunta.explicacion}</p>
          <div className="flex flex-wrap gap-3 mt-auto pt-4">
            <button onClick={siguiente} className="bg-hall-gold text-hall-navy font-semibold px-6 py-3 rounded hover:brightness-110">
              Otra pregunta
            </button>
            <a href={`#curso-${id}`} className="presionable px-6 py-3 rounded border border-hall-cream/25 hover:border-hall-gold hover:text-hall-gold">
              Ver el curso
            </a>
          </div>
        </div>
      )}
    </div>
  )
}
