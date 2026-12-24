// Solo en desarrollo (npm run dev): /prueba-motor/<curso>/<NN>, sin sesión, en modo profe.
// Con <NN> = examen se arma el examen final del curso.
import { useParams } from 'react-router-dom'
import { Ejercicios } from './Ejercicios.jsx'
import { armarExamen } from './examen.js'
import { cursoPorId } from '../config/cursos.js'

export function PruebaMotor() {
  const { id, n } = useParams()
  const examen = n === 'examen'
  return (
    <section className="max-w-4xl mx-auto px-4 py-10">
      <p className="text-sm text-hall-dark/60">Prueba del motor · {id} · {examen ? 'examen final' : `lección ${n}`}</p>
      <Ejercicios key={`${id}/${n}`} cursoId={id} n={n} uid="prueba" esAdmin local
        cargar={examen ? () => armarExamen(cursoPorId(id), { local: true }) : null}
        alTerminar={examen ? (r) => console.log('EXAMEN', JSON.stringify(r)) : null} />
    </section>
  )
}
