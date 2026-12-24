// Campana de avisos del encabezado (solo con sesión iniciada).
import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useAvisos, marcarLeido } from '../datos/campus.js'

const fecha = (t) => (t?.seconds ? new Date(t.seconds * 1000).toLocaleDateString('es-MX', { day: 'numeric', month: 'short' }) : '')
const leer = (a) => marcarLeido(a.id).catch((e) => console.warn('No se pudo marcar el aviso', e))

export function Campana({ uid }) {
  const avisos = useAvisos(uid)
  const [abierta, setAbierta] = useState(false)
  const caja = useRef(null)
  const boton = useRef(null)
  const { pathname } = useLocation()
  const nuevos = avisos.filter((a) => !a.leido)

  useEffect(() => setAbierta(false), [pathname])

  useEffect(() => {
    if (!abierta) return
    const afuera = (e) => { if (!caja.current?.contains(e.target)) setAbierta(false) }
    const tecla = (e) => { if (e.key === 'Escape') { setAbierta(false); boton.current?.focus() } }
    document.addEventListener('pointerdown', afuera)
    document.addEventListener('keydown', tecla)
    return () => {
      document.removeEventListener('pointerdown', afuera)
      document.removeEventListener('keydown', tecla)
    }
  }, [abierta])

  return (
    <div ref={caja} className="sm:relative">
      <button ref={boton} type="button" onClick={() => setAbierta((v) => !v)} aria-expanded={abierta}
        aria-label={nuevos.length ? `Avisos: ${nuevos.length} sin leer` : 'Avisos'}
        className="relative w-10 h-10 -mx-2 flex items-center justify-center rounded text-gray-300 hover:text-hall-gold transition-colors">
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M18 9a6 6 0 0 0-12 0c0 6-2.5 7.5-2.5 7.5h17S18 15 18 9" />
          <path d="M10 20a2.2 2.2 0 0 0 4 0" />
        </svg>
        {nuevos.length > 0 && (
          <span aria-hidden="true" className="absolute top-0 right-0 min-w-[1.15rem] h-[1.15rem] px-1 rounded-full bg-red-600 text-white text-[11px] font-bold leading-[1.15rem] text-center">
            {nuevos.length > 9 ? '9+' : nuevos.length}
          </span>
        )}
      </button>

      {abierta && (
        <section aria-label="Avisos"
          className="absolute z-50 top-full mt-2 left-4 right-4 sm:left-auto sm:right-0 sm:w-80 bg-white text-hall-dark rounded-lg shadow-xl border border-hall-navy/15 overflow-hidden">
          <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-hall-navy/10">
            <h2 className="font-semibold text-hall-navy">Avisos</h2>
            {nuevos.length > 0 && (
              <button type="button" onClick={() => nuevos.forEach(leer)} className="text-xs underline text-hall-navy hover:text-hall-gold">Marcar todo como leído</button>
            )}
          </div>
          {avisos.length === 0 ? <p className="px-4 py-6 text-sm text-hall-dark/70">No tienes avisos.</p> : (
            <ul className="max-h-[60vh] overflow-y-auto overscroll-contain divide-y divide-hall-navy/10">
              {avisos.map((a) => (
                <li key={a.id} className={`px-4 py-3 text-sm ${a.leido ? 'text-hall-dark/70' : 'bg-hall-gold/15'}`}>
                  <p className="[overflow-wrap:anywhere]">{a.texto}</p>
                  <div className="mt-1 flex items-center justify-between gap-3 text-xs text-hall-dark/70">
                    <span>{fecha(a.fecha)}</span>
                    {!a.leido && <button type="button" onClick={() => leer(a)} className="underline text-hall-navy hover:text-hall-gold">Leído</button>}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  )
}
