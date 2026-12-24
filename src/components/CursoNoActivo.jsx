import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PAGO, precioTexto } from '../config/pago.js'
import { nombreCompleto } from '../config/cursos.js'
import { useSesion } from '../auth/Sesion.jsx'
import { pedirCompra, useMisSolicitudes } from '../datos/solicitudes.js'

const fecha = (t) => (t?.seconds ? new Date(t.seconds * 1000).toLocaleDateString('es-MX', { day: 'numeric', month: 'long' }) : 'hoy')

const ERRORES = {
  'comprobante-grande': 'El archivo pesa demasiado. Sube una foto o una captura de pantalla.',
  'comprobante-formato': 'No pudimos abrir esa imagen. Toma una captura de pantalla del comprobante y súbela.',
}

// Se muestra a quien tiene sesión pero no tiene el curso: compra (simulada en el sitio de prueba).
export function CursoNoActivo({ curso }) {
  const { usuario } = useSesion()
  const mias = useMisSolicitudes(usuario?.uid)
  const [abierto, setAbierto] = useState(false)
  const [referencia, setReferencia] = useState('')
  const [forma, setForma] = useState('')
  const [archivo, setArchivo] = useState(null)
  const [acepta, setAcepta] = useState(false)
  const [estado, setEstado] = useState({ ocupado: false, error: '' })
  const deEste = (mias || []).filter((s) => s.curso === curso.id)
  const pendiente = deEste.find((s) => s.estado === 'pendiente')
  const rechazada = !pendiente && deEste.find((s) => s.estado === 'rechazada')

  const enviar = async (e) => {
    e.preventDefault()
    if (!referencia.trim()) return setEstado({ ocupado: false, error: 'Escribe la referencia de tu pago.' })
    if (PAGO.conFoto) {
      if (!forma) return setEstado({ ocupado: false, error: 'Elige cómo pagaste.' })
      if (!archivo) return setEstado({ ocupado: false, error: 'Agrega la foto de tu comprobante.' })
      if (!acepta) return setEstado({ ocupado: false, error: 'Marca la casilla para que podamos revisar tu comprobante.' })
    }
    setEstado({ ocupado: true, error: '' })
    try {
      await pedirCompra({ usuario, curso, titulo: nombreCompleto(curso), referencia, ...(PAGO.conFoto && { forma, archivo }) })
      setAbierto(false)
      setEstado({ ocupado: false, error: '' })
    } catch (err) {
      console.warn(err)
      setEstado({ ocupado: false, error: ERRORES[err.message] || 'No se pudo enviar. Revisa tu conexión y vuelve a intentarlo.' })
    }
  }

  return (
    <div className="bg-white border-l-4 border-hall-gold rounded-lg p-5 mb-6">
      {pendiente ? (
        <>
          <p className="font-semibold text-hall-navy mb-1">Tu compra está en revisión.</p>
          <p className="text-sm text-hall-dark/80">
            Nos avisaste el {fecha(pendiente.fecha)} con la referencia «{pendiente.referencia}». Cuando la confirmemos,
            «{curso.titulo}» se abrirá aquí y te dejaremos un aviso en Mi cuenta.
          </p>
        </>
      ) : (
        <>
          <p className="font-semibold text-hall-navy mb-1">Este curso aún no está activo en tu cuenta.</p>
          <p className="text-sm text-hall-dark/80">Costo: <b className="text-lg text-hall-navy">{precioTexto(curso.id)}</b></p>
          {rechazada && (
            <p className="text-sm bg-red-50 text-red-800 rounded px-3 py-2 my-2">
              No pudimos confirmar tu compra anterior{rechazada.motivo ? `: ${rechazada.motivo}` : '.'} Puedes volver a intentarlo.
            </p>
          )}
          {!abierto ? (
            <button onClick={() => setAbierto(true)} className="presionable mt-3 bg-hall-navy text-white font-semibold px-5 py-2.5 rounded-lg hover:bg-hall-gold hover:text-hall-navy transition-colors">
              Comprar este curso
            </button>
          ) : (
            <form onSubmit={enviar} className="mt-3 space-y-3">
              {PAGO.modoPrueba && (
                <p className="text-sm bg-sky-50 text-sky-900 border border-sky-200 rounded px-3 py-2">
                  <b>Sitio en prueba: no hagas ningún depósito.</b> Escribe cualquier referencia inventada (por ejemplo, PRUEBA-123) y
                  aprieta «Ya pagué». Así probamos la compra como la haría un cliente.
                </p>
              )}
              <p className="text-sm text-hall-dark/80">{PAGO.instrucciones}</p>
              {PAGO.clabe && (
                <p className="text-sm">CLABE: <b className="font-mono">{PAGO.clabe}</b>{PAGO.titular && ` · a nombre de ${PAGO.titular}`}</p>
              )}
              {PAGO.conFoto && (
                <fieldset>
                  <legend className="text-sm font-semibold text-hall-navy mb-1">¿Cómo pagaste?</legend>
                  <div className="flex flex-wrap gap-5">
                    {PAGO.formas.map((f) => (
                      <label key={f} className="flex items-center gap-2 text-sm py-1.5">
                        <input type="radio" name="forma" className="w-4 h-4 accent-hall-navy" checked={forma === f} onChange={() => setForma(f)} />{f}
                      </label>
                    ))}
                  </div>
                </fieldset>
              )}
              <label className="block text-sm">
                <span className="block font-semibold text-hall-navy mb-1">Referencia o folio de tu pago</span>
                <input value={referencia} onChange={(e) => setReferencia(e.target.value)} maxLength={80}
                  className="w-full rounded border border-hall-navy/20 bg-white px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-hall-gold" />
              </label>
              {PAGO.conFoto && (
                <>
                  <label className="block text-sm">
                    <span className="block font-semibold text-hall-navy mb-1">Foto o captura de tu comprobante</span>
                    <input type="file" accept="image/*,application/pdf" onChange={(e) => { setArchivo(e.target.files[0] || null); setEstado({ ocupado: false, error: '' }) }} className="block w-full text-sm" />
                    {PAGO.modoPrueba && <span className="block text-xs text-hall-dark/70 mt-1">En la prueba, sube cualquier imagen que no sea personal.</span>}
                  </label>
                  <label className="flex items-start gap-2 text-sm">
                    <input type="checkbox" className="mt-0.5 w-4 h-4 accent-hall-navy" checked={acepta} onChange={(e) => setAcepta(e.target.checked)} />
                    <span>Acepto que revisen mi comprobante para confirmar el pago. <Link to="/privacidad" target="_blank" className="underline text-hall-navy">Aviso de privacidad</Link></span>
                  </label>
                </>
              )}
              {estado.error && <p role="alert" className="text-sm text-red-800">{estado.error}</p>}
              <div className="flex flex-wrap gap-3">
                <button disabled={estado.ocupado} className="presionable bg-hall-navy text-white font-semibold px-5 py-2.5 rounded-lg hover:bg-hall-gold hover:text-hall-navy transition-colors disabled:opacity-60">
                  {estado.ocupado ? 'Enviando…' : 'Ya pagué'}
                </button>
                <button type="button" onClick={() => setAbierto(false)} className="text-sm underline text-hall-navy">Cancelar</button>
              </div>
            </form>
          )}
        </>
      )}
    </div>
  )
}
