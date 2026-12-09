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
  const puntos = {}
  if (terminado) {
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
            <div className="aparecer grid sm:grid-cols-[15rem_1fr] gap-6 items-center" aria-live="polite">
              <Radar puntos={puntos} ganador={ganador} alElegir={alProbar} />
              <div>
                <p className="text-hall-dark/60 mb-1">Según tus respuestas, empieza con</p>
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
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

// Mapa de lo que quieres mejorar: cada eje es un curso y crece con los puntos de
// tus respuestas (máximo posible: 3 + 2 + 1 = 6; la figura se dibuja relativa a la más alta). Tocar un área prueba ese curso.
const EJES = [
  ['comprension-lectora', 'Lectura'],
  ['gramatica-y-ortografia', 'Escritura'],
  ['matematicas', 'Cálculo'],
  ['logica', 'Lógica'],
  ['tecnicas-de-estudio', 'Estudio'],
]
const MAXIMO = 6

function Radar({ puntos, ganador, alElegir }) {
  const c = 120
  const r = 78
  const punto = (i, f) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / EJES.length
    return [c + Math.cos(a) * r * f, c + Math.sin(a) * r * f]
  }
  // Escala relativa: el área con más puntos toca la orilla.
  const tope = Math.max(1, ...Object.values(puntos))
  const anillo = (f) => EJES.map((_, i) => punto(i, f).join(',')).join(' ')
  // un mínimo para que la figura nunca sea una línea
  const forma = EJES.map(([id], i) => punto(i, 0.12 + 0.88 * (puntos[id] ?? 0) / tope).join(',')).join(' ')

  return (
    <svg viewBox="0 0 240 240" className="w-full max-w-[15rem] mx-auto overflow-visible" role="img"
      aria-label={`Tu mapa: ${EJES.map(([id, n]) => `${n} ${puntos[id] ?? 0} de ${MAXIMO}`).join(', ')}`}>
      {[1 / 3, 2 / 3, 1].map((f) => (
        <polygon key={f} points={anillo(f)} fill="none" stroke="#1a2744" strokeOpacity=".12" />
      ))}
      {EJES.map((_, i) => {
        const [x, y] = punto(i, 1)
        return <line key={i} x1={c} y1={c} x2={x} y2={y} stroke="#1a2744" strokeOpacity=".12" />
      })}
      <polygon points={forma} className="radar-forma" fill="#c9a84c" fillOpacity=".35" stroke="#c9a84c" strokeWidth="2.5" strokeLinejoin="round" />
      {EJES.map(([id], i) => {
        const [x, y] = punto(i, 0.12 + 0.88 * (puntos[id] ?? 0) / tope)
        return <circle key={id} cx={x} cy={y} r={id === ganador ? 5 : 3} className="radar-forma" fill={id === ganador ? '#1a2744' : '#c9a84c'} />
      })}
      {EJES.map(([id, nombre], i) => {
        const [x, y] = punto(i, 1.32)
        return (
          <text
            key={id}
            x={x}
            y={y + 4}
            textAnchor="middle"
            onClick={() => alElegir(id)}
            className={`cursor-pointer text-[12px] hover:fill-[#c9a84c] ${id === ganador ? 'font-bold fill-[#1a2744]' : 'fill-[#0d1424]/60'}`}
          >
            {nombre}
          </text>
        )
      })}
    </svg>
  )
}
