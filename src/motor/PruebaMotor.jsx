// Solo en desarrollo (npm run dev): /prueba-motor/<curso>/<NN>, sin sesión, en modo profe.
import { useParams } from 'react-router-dom'
import { Ejercicios } from './Ejercicios.jsx'

export function PruebaMotor() {
  const { id, n } = useParams()
  return (
    <section className="max-w-4xl mx-auto px-4 py-10">
      <p className="text-sm text-hall-dark/60">Prueba del motor · {id} · lección {n}</p>
      <Ejercicios key={`${id}/${n}`} cursoId={id} n={n} uid="prueba" esAdmin local />
    </section>
  )
}
