import { PAGO } from '../config/pago.js'

// Se muestra a quien tiene sesión pero no tiene el curso.
export const CursoNoActivo = ({ curso }) => (
  <div className="bg-white border-l-4 border-hall-gold rounded-lg p-5 mb-6">
    <p className="font-semibold text-hall-navy mb-2">Este curso aún no está activo en tu cuenta.</p>
    <p className="text-sm text-hall-dark/80">{PAGO.instrucciones}</p>
    <p className="text-sm text-hall-dark/60 mt-2">
      Cuando confirmemos tu pago, «{curso.titulo}» se abrirá aquí y te dejaremos un aviso en Mi cuenta.
    </p>
  </div>
)
