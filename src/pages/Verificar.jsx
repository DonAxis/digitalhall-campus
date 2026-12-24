import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { verificar, fechaLarga } from '../datos/certificados.js'

// Verificar un certificado Hall por su folio. Muestra solo nombre, curso, fecha y folio.
export default function Verificar() {
  const { folio } = useParams()
  const ir = useNavigate()
  const [texto, setTexto] = useState(folio || '')
  const [r, setR] = useState(folio ? undefined : 'nada') // 'nada' | undefined (buscando) | null | certificado

  useEffect(() => {
    if (!folio) return setR('nada')
    let vivo = true
    setR(undefined)
    verificar(folio).then((d) => vivo && setR(d)).catch(() => vivo && setR(null))
    return () => { vivo = false }
  }, [folio])

  const buscar = (e) => {
    e.preventDefault()
    const f = texto.trim().toUpperCase().replace(/\s+/g, '')
    if (f) ir(`/verificar/${encodeURIComponent(f)}`)
  }

  return (
    <section className="max-w-xl mx-auto px-4 py-12 sm:py-16">
      <h1 className="font-serif text-3xl sm:text-4xl font-bold text-hall-navy">Verificar un certificado</h1>
      <p className="mt-3 text-hall-dark/70">Escribe el folio que aparece al pie del certificado, por ejemplo HALL-ABCD-2345.</p>
      <form onSubmit={buscar} className="mt-6 flex gap-2">
        <label htmlFor="folio" className="sr-only">Folio</label>
        <input id="folio" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="HALL-XXXX-XXXX" autoComplete="off" spellCheck="false"
          className="flex-1 min-w-0 border border-hall-navy/20 rounded-lg px-4 py-3 text-base uppercase tracking-wider focus:outline-none focus:ring-2 focus:ring-hall-gold" />
        <button className="bg-hall-navy text-white font-semibold rounded-lg px-5 py-3 hover:bg-hall-navy/90">Verificar</button>
      </form>

      {r === undefined && <p className="mt-8 text-hall-dark/60">Buscando…</p>}
      {r === null && (
        <div className="mt-8 bg-red-50 border border-red-200 rounded-lg p-5 text-red-900">
          <p className="font-semibold">No existe un certificado con el folio {folio}.</p>
          <p className="text-sm mt-1">Revisa que esté bien escrito. Si lo copiaste de un certificado impreso y no aparece, ese certificado no es válido.</p>
        </div>
      )}
      {r && r !== 'nada' && (
        <div className="mt-8 bg-white border border-hall-gold/60 rounded-lg p-6">
          <p className="text-sm font-semibold text-emerald-700">✓ Certificado válido</p>
          <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
            <dt className="text-hall-dark/60">Nombre</dt><dd className="font-semibold text-hall-navy break-words">{r.nombre}</dd>
            <dt className="text-hall-dark/60">Curso</dt><dd className="break-words">{r.titulo}</dd>
            <dt className="text-hall-dark/60">Fecha</dt><dd>{fechaLarga(r.fecha)}</dd>
            <dt className="text-hall-dark/60">Folio</dt><dd className="font-mono">{r.folio}</dd>
          </dl>
          <Link to={`/certificado/${r.folio}`} className="inline-block mt-4 text-sm text-hall-navy underline">Ver el certificado</Link>
        </div>
      )}
    </section>
  )
}
