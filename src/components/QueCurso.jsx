// "¿Qué curso es para ti?": tres preguntas y una recomendación.
import { useState } from 'react'
import { LINEAS } from '../config/catalogo.js'

// Cada opción suma puntos a uno o varios cursos. La primera pregunta pesa más.
const PREGUNTAS = [
  {
    texto: '¿Qué te gustaría mejorar primero?',
    peso: 3,
    opciones: [
      ['Entender lo que leo', ['comprension-lectora']],
      ['Escribir sin faltas', ['gramatica-y-ortografia']],
      ['Hacer cuentas sin calculadora', ['matematicas']],
      ['Resolver problemas con orden', ['logica']],
      ['Estudiar y recordar mejor', ['tecnicas-de-estudio']],
    ],
  },
  {
    texto: '¿Cuál de estas te pasa más?',
    peso: 2,
    opciones: [
      ['Leo un párrafo y al final no sé qué decía', ['comprension-lectora']],
      ['Dudo si una palabra lleva acento', ['gramatica-y-ortografia']],
      ['Saco el celular para calcular la propina', ['matematicas']],
      ['Me trabo cuando un problema tiene varios pasos', ['logica']],
      ['Le pido a la IA que me haga el resumen', ['tecnicas-de-estudio']],
    ],
  },
  {
    texto: '¿Para qué lo quieres?',
    peso: 1,
    opciones: [
      ['Para la escuela o la universidad', ['comprension-lectora', 'tecnicas-de-estudio', 'gramatica-y-ortografia']],
      ['Para el trabajo', ['gramatica-y-ortografia', 'matematicas', 'logica']],
      ['Para mí, por gusto', ['logica', 'matematicas']],
    ],
  },
]

const CURSOS = Object.fromEntries(LINEAS.flatMap((l) => l.cursos).map((c) => [c.id, c]))

export function QueCurso({ alProbar }) {
  const [elegidas, setElegidas] = useState([])
  const paso = elegidas.length
  const terminado = paso === PREGUNTAS.length

  let ganador = null
  if (terminado) {
    const puntos = {}
    elegidas.forEach((i, p) => PREGUNTAS[p].opciones[i][1].forEach((id) => (puntos[id] = (puntos[id] ?? 0) + PREGUNTAS[p].peso)))
    // En empate gana el de la primera respuesta (sort es estable).
    const primero = PREGUNTAS[0].opciones[elegidas[0]][1][0]
    ganador = Object.keys(puntos).sort((a, b) => puntos[b] - puntos[a] || (b === primero) - (a === primero))[0]
  }
  const curso = ganador && CURSOS[ganador]

  return (
    <section id="que-curso" className="max-w-6xl mx-auto px-4 py-16 sm:py-20 scroll-mt-4">
      <div className="grid md:grid-cols-[minmax(0,20rem)_1fr] gap-10 items-start">
        <div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-hall-navy mb-4 text-balance">¿Qué curso es para ti?</h2>
          <p className="text-hall-dark/70 text-lg">Tres preguntas rápidas y te decimos por dónde empezar.</p>
        </div>

        <div className="bg-white rounded-xl border border-hall-navy/10 shadow-[0_16px_40px_-20px_rgba(26,39,68,0.35)] p-6 sm:p-8">
          <ol className="flex gap-2 mb-6" aria-label={`Pregunta ${Math.min(paso + 1, 3)} de 3`}>
            {PREGUNTAS.map((_, i) => (
              <li key={i} className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${i < paso ? 'bg-hall-gold' : 'bg-hall-navy/10'}`} />
            ))}
          </ol>

          {!terminado ? (
            <div key={paso} className="aparecer">
              <p className="font-serif text-2xl font-bold text-hall-navy mb-5">{PREGUNTAS[paso].texto}</p>
              <div className="grid gap-2.5">
                {PREGUNTAS[paso].opciones.map(([texto], i) => (
                  <button
                    key={texto}
                    onClick={() => setElegidas([...elegidas, i])}
                    className="text-left px-4 py-3 rounded-lg border border-hall-navy/15 hover:border-hall-gold hover:bg-hall-cream/60"
                  >
                    {texto}
                  </button>
                ))}
              </div>
              {paso > 0 && (
                <button onClick={() => setElegidas(elegidas.slice(0, -1))} className="mt-5 text-sm text-hall-navy/70 underline hover:text-hall-navy">
                  Volver
                </button>
              )}
            </div>
          ) : (
            <div className="aparecer" aria-live="polite">
              <p className="text-hall-dark/60 mb-1">Te recomendamos empezar con</p>
              <p className="font-serif text-3xl font-bold text-hall-navy mb-2">{curso.titulo}</p>
              <p className="text-hall-dark/75 mb-6">{curso.lema ?? curso.publico}</p>
              <div className="flex flex-wrap gap-3">
                <button onClick={() => alProbar(ganador)} className="bg-hall-navy text-white font-semibold px-5 py-3 rounded hover:bg-hall-dark">
                  Probar una pregunta
                </button>
                <a href={`#curso-${ganador}`} className="presionable px-5 py-3 rounded border border-hall-navy/25 text-hall-navy hover:border-hall-gold">
                  Ver el curso
                </a>
                <button onClick={() => setElegidas([])} className="px-2 py-3 text-sm text-hall-navy/70 underline hover:text-hall-navy">
                  Empezar de nuevo
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
