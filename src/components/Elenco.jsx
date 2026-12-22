// "Conoce a los profesores": los personajes de los cursos. Al pasar el mouse
// (o al tocar en el celular) cambian de pose y dicen una frase.
import { useState } from 'react'

const ELENCO = [
  {
    nombre: 'Sofía',
    papel: 'Alumna de 20 años. Comete los errores en Primero tú, luego la IA, para que tú no.',
    img: '/elenco/sofia.webp',
    frase: 'Antes copiaba todo. Ahora lo explico sola.',
  },
  {
    nombre: 'Profesor Levi',
    papel: 'Presenta los cursos. Con levita explica; con mandil se pone a construir.',
    img: '/elenco/levi.webp',
    img2: '/elenco/levi-mandil.webp',
    frase: '¡Manos a la obra!',
  },
  {
    nombre: 'Robot Roberto',
    papel: 'Resuelve los ejercicios de Lógica y Matemáticas paso a paso.',
    img: '/elenco/roberto.webp',
    frase: 'Te enseño cómo se llega a la respuesta.',
    brillo: true,
  },
  {
    nombre: 'Copérnico Actual',
    papel: 'Científico invitado. Da las mini clases de Primero tú, luego la IA.',
    img: '/elenco/bigman.webp',
    img2: '/elenco/bigman-globo.webp',
    frase: '¡Primero lo intentas tú!',
  },
  {
    nombre: 'Diana',
    papel: 'Inventora y colega del Profesor Levi. Presenta los cursos nuevos; su brazo mecánico hace la tarea contigo.',
    img: '/elenco/diana.webp',
    img2: '/elenco/diana-libreta.webp',
    frase: '¡Empieza con lo que tienes!',
  },
]

export function Elenco() {
  return (
    <section id="profesores" className="bg-hall-navy text-hall-cream scroll-mt-4 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 py-16 sm:py-20">
        <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-3 text-balance">Conoce a los profesores</h2>
        <p className="text-hall-cream/75 text-lg mb-10 max-w-2xl">
          Cada curso tiene sus personajes. Pasa el mouse o toca a cada uno.
        </p>
        <ul className="flex lg:grid lg:grid-cols-5 gap-4 overflow-x-auto lg:overflow-visible snap-x snap-mandatory scroll-px-4 -mx-4 px-4 pb-4 lg:pb-0 [scrollbar-width:thin] overscroll-x-contain">
          {ELENCO.map((p, i) => (
            <Personaje key={p.nombre} indice={i} {...p} />
          ))}
        </ul>
      </div>
    </section>
  )
}

function Personaje({ indice, nombre, papel, img, img2, frase, brillo }) {
  const [activo, setActivo] = useState(false)
  return (
    <li className="snap-start shrink-0 w-[72%] sm:w-[40%] lg:w-auto">
      <button
        type="button"
        aria-pressed={activo}
        onClick={() => setActivo(!activo)}
        onPointerEnter={(e) => e.pointerType === 'mouse' && setActivo(true)}
        onPointerLeave={(e) => e.pointerType === 'mouse' && setActivo(false)}
        className="group block w-full text-left [&:active]:!scale-100"
      >
        <span className="relative block aspect-[3/4] rounded-xl overflow-hidden escenario ring-1 ring-hall-cream/10" style={{ '--i': indice }}>
          <img
            src={img}
            alt={nombre}
            width="480"
            height="640"
            loading="lazy"
            className={`absolute inset-0 w-full h-full object-cover transition-[transform,opacity,filter] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
              activo ? (img2 ? 'opacity-0' : 'scale-[1.04] -translate-y-1') : ''
            } ${brillo && activo ? 'brightness-125 saturate-150' : ''}`}
          />
          {img2 && (
            <img
              src={img2}
              alt=""
              width="480"
              height="640"
              loading="lazy"
              className={`absolute inset-0 w-full h-full object-cover transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                activo ? 'opacity-100 scale-[1.03]' : 'opacity-0'
              }`}
            />
          )}
          <span
            aria-hidden={!activo}
            className={`absolute left-3 right-3 bottom-3 rounded-lg bg-hall-cream text-hall-navy font-semibold text-sm px-3 py-2 shadow-[0_8px_20px_-6px_rgba(0,0,0,0.5)] origin-bottom transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
              activo ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-2'
            }`}
          >
            {frase}
          </span>
        </span>
        <span className="block font-serif text-xl font-bold mt-4 mb-1 group-hover:text-hall-gold transition-colors">{nombre}</span>
        <span className="block text-sm text-hall-cream/70 leading-snug">{papel}</span>
      </button>
    </li>
  )
}
