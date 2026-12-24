// El salón de la portada: cada letrero es un área y baja a sus cursos.
// El dibujo (public/salon.svg) sale de pruebas/portada-campus/salon.js; se conserva
// igual aunque haya cursos nuevos: solo cambia el número del letrero.
import { AREAS } from '../config/catalogo.js'

// Coordenadas dentro del dibujo (980 × 700): punto que señala y esquina del letrero.
const LUGAR = {
  pensar: { punto: [546, 134], letrero: [530, 48] },
  leer: { punto: [746, 266], letrero: [770, 132] },
  dibujo: { punto: [486, 456], letrero: [670, 568] },
  casa: { punto: [178, 264], letrero: [36, 506] },
}
const total = (a) => `${a.total} cursos`

export function Salon() {
  return (
    <div className="relative w-full max-w-4xl mx-auto">
      <div aria-hidden="true" className="absolute inset-x-[-12%] top-[22%] bottom-[-14%] bg-[radial-gradient(closest-side,rgb(233_183_90/0.3),transparent)]" />
      <img src="/salon.svg" alt="" width="980" height="700" className="relative w-full h-auto" />
      <svg viewBox="0 0 980 700" aria-hidden="true" className="hidden md:block absolute inset-0 w-full h-full">
        {AREAS.map((a) => {
          const { punto: [x, y], letrero: [lx, ly] } = LUGAR[a.id]
          return (
            <g key={a.id} stroke="#f4e3a8" strokeWidth="2">
              <path d={`M${x} ${y}L${lx + 80} ${ly + 27}`} />
              <circle cx={x} cy={y} r="4.5" fill="#f4e3a8" />
            </g>
          )
        })}
      </svg>
      {/* En el celular los letreros no caben sobre el dibujo: van debajo, como botones */}
      <nav aria-label="Áreas de cursos" className="relative mt-4 grid grid-cols-2 gap-2.5 md:mt-0 md:static md:block">
        {AREAS.map((a) => {
          const [lx, ly] = LUGAR[a.id].letrero
          return (
            <a key={a.id} href={`#area-${a.id}`}
              style={{ left: `${(lx / 980) * 100}%`, top: `${(ly / 700) * 100}%` }}
              className="presionable block md:absolute rounded-md bg-[#fffaf0] text-hall-navy px-3.5 py-2 hover:bg-hall-gold">
              <span className="block font-serif font-bold leading-snug md:whitespace-nowrap">{a.titulo}</span>
              <span className="block text-sm leading-snug">{total(a)}</span>
            </a>
          )
        })}
      </nav>
    </div>
  )
}
