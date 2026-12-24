// Entrega con foto de la lección (dibujo y caligrafía). Se dibuja o escribe en papel, se toma
// la foto con el código a la vista y una persona la revisa con la rúbrica.
import { useEffect, useState } from 'react'
import { cargador } from '../motor/paquetes.js'
import { codigoAlumno, enviarEntrega, useMiEntrega, abrirFoto } from '../datos/entregas.js'
import { requisitoDe } from '../config/requisitos.js'

export const tieneEntrega = (cursoId) => /^(dibujo|caligrafia)-/.test(cursoId)

export function Entrega({ curso, leccion, usuario }) {
  const [datos, setDatos] = useState(null)
  const [fallo, setFallo] = useState('')
  useEffect(() => {
    let vivo = true
    const c = cargador(curso.id, leccion.n, leccion.archivos)
    if (!c) return
    c().then((m) => vivo && setDatos(m.DATOS)).catch((e) => { console.warn(e); if (vivo) setFallo('No se pudo cargar la entrega. Revisa tu conexión y vuelve a abrir la página.') })
    return () => { vivo = false }
  }, [curso.id, leccion.n]) // eslint-disable-line react-hooks/exhaustive-deps
  const mia = useMiEntrega(usuario?.uid, curso.id, leccion.n)

  if (fallo) return <p className="text-sm text-red-800">{fallo}</p>
  if (!datos?.entrega || mia === undefined) return <p className="text-sm text-hall-dark/60">Cargando…</p>
  const e = datos.entrega
  const codigo = codigoAlumno(datos.codigo, usuario.uid, curso.id, leccion.n)
  const pasos = e.pasos || [e.instruccion, e.texto && `Texto: «${e.texto}»`].filter(Boolean)

  return (
    <div className="space-y-5">
      <div>
        <h3 className="font-semibold text-hall-navy text-lg">{e.titulo}</h3>
        <ol className="list-decimal pl-5 mt-2 space-y-1">{pasos.map((p, i) => <li key={i}>{p}</li>)}</ol>
        {requisitoDe(curso.id)?.n === leccion.n && <p className="mt-2 text-sm font-semibold text-hall-navy">Esta entrega cuenta para tu certificado, junto con el examen final.</p>}
        {e.natural && <p className="mt-2 text-sm">Sube también una foto de lo que dibujaste del natural (el objeto o la referencia).</p>}
      </div>

      <div className="flex flex-wrap items-center gap-4 bg-hall-cream border border-hall-gold/50 rounded-lg p-4">
        <div>
          <p className="text-xs uppercase tracking-widest text-hall-navy/60">Tu código de entrega</p>
          <p className="font-mono text-2xl font-bold text-hall-navy tracking-wider">{codigo}</p>
        </div>
        <p className="text-sm flex-1 min-w-[12rem]">Escríbelo a mano en la hoja (en el recuadro de la hoja de entrega o en una esquina). Debe verse completo en la foto.</p>
      </div>

      <div>
        <p className="font-semibold text-hall-navy">Así se revisa</p>
        <ul className="mt-1 space-y-1 text-sm">{e.rubrica.map((r, i) => <li key={i} className="flex gap-2"><span aria-hidden="true">☐</span>{r}</li>)}</ul>
        <p className="mt-2 text-xs text-hall-dark/60">Se aprueba con el 90 % de los puntos o más.</p>
      </div>

      <Estado mia={mia} rubrica={e.rubrica} />
      {(!mia || mia.estado === 'rehacer') && (
        <Subir curso={curso} leccion={leccion} usuario={usuario} codigo={codigo} titulo={e.titulo} reenvio={Boolean(mia)} />
      )}
    </div>
  )
}

function Estado({ mia, rubrica }) {
  if (!mia) return null
  const fallados = mia.criterios ? rubrica.filter((_, i) => mia.criterios[i] === false) : []
  const estilos = { enviada: 'bg-blue-50 border-blue-200 text-blue-900', aprobada: 'bg-emerald-50 border-emerald-200 text-emerald-900', rehacer: 'bg-amber-50 border-amber-200 text-amber-900' }
  return (
    <div role="status" className={`border rounded-lg p-4 ${estilos[mia.estado] || ''}`}>
      <p className="font-semibold">
        {mia.estado === 'enviada' ? 'Tu entrega está en revisión.' : mia.estado === 'aprobada' ? '✓ Tu entrega quedó aprobada.' : 'Hay que rehacer tu entrega.'}
      </p>
      {mia.estado === 'enviada' && <p className="text-sm mt-1">Te avisamos en la campana cuando esté revisada.</p>}
      {fallados.length > 0 && (
        <>
          <p className="text-sm mt-2">Falta:</p>
          <ul className="list-disc pl-5 text-sm">{fallados.map((f) => <li key={f}>{f}</li>)}</ul>
        </>
      )}
      {mia.comentario && <p className="text-sm mt-2"><b>Comentario:</b> {mia.comentario}</p>}
      <Fotos rutas={mia.fotos} />
    </div>
  )
}

export function Fotos({ rutas }) {
  const [urls, setUrls] = useState([])
  useEffect(() => {
    let vivo = true
    const hechas = []
    Promise.all(rutas.map((r) => abrirFoto(r).then((b) => { const u = URL.createObjectURL(b); hechas.push(u); return u }).catch(() => null)))
      .then((u) => vivo && setUrls(u))
    return () => { vivo = false; hechas.forEach((u) => URL.revokeObjectURL(u)) }
  }, [rutas.join('|')]) // eslint-disable-line react-hooks/exhaustive-deps
  if (!urls.length) return null
  return (
    <div className="flex flex-wrap gap-2 mt-3">
      {urls.map((u, i) => u
        ? <a key={i} href={u} target="_blank" rel="noreferrer"><img src={u} alt={`Foto ${i + 1} de la entrega`} className="h-32 w-auto rounded border border-black/10 bg-white" /></a>
        : <span key={i} className="text-xs">No se pudo abrir la foto {i + 1}.</span>)}
    </div>
  )
}

function Subir({ curso, leccion, usuario, codigo, titulo, reenvio }) {
  const [archivos, setArchivos] = useState([])
  const [estado, setEstado] = useState('') // '' | subiendo | error texto
  const elegir = (ev) => {
    const lista = [...ev.target.files].filter((f) => f.type.startsWith('image/'))
    setArchivos(lista.slice(0, 3))
    setEstado(lista.length > 3 ? 'Solo se suben 3 fotos; tomamos las primeras 3.' : '')
  }
  const enviar = async () => {
    setEstado('subiendo')
    try {
      await enviarEntrega({ usuario, curso: curso.id, titulo, n: leccion.n, codigo, archivos })
      setArchivos([])
      setEstado('')
    } catch (e) {
      console.warn(e)
      setEstado(e.message === 'foto-formato' ? 'No pudimos abrir una de las fotos. Usa JPG o PNG.' : e.message === 'foto-grande' ? 'Una foto es demasiado grande. Tómala con menos resolución.' : 'No se pudo enviar. Revisa tu conexión e inténtalo otra vez.')
    }
  }
  return (
    <div className="bg-white border border-hall-navy/10 rounded-lg p-4">
      <label className="block font-semibold text-hall-navy" htmlFor={`fotos-${leccion.n}`}>{reenvio ? 'Sube tus fotos nuevas' : 'Sube tus fotos'} (de 1 a 3)</label>
      <p className="text-sm text-hall-dark/70 mt-1">De frente, con buena luz, que se vea toda la hoja y el código.</p>
      <input id={`fotos-${leccion.n}`} type="file" accept="image/*" multiple onChange={elegir} className="mt-3 block w-full text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-hall-navy file:text-white file:px-4 file:py-2" />
      {archivos.length > 0 && <p className="text-sm mt-2">{archivos.length} {archivos.length === 1 ? 'foto lista' : 'fotos listas'}.</p>}
      {estado && estado !== 'subiendo' && <p role="alert" className="text-sm mt-2 text-red-800">{estado}</p>}
      <button disabled={!archivos.length || estado === 'subiendo'} onClick={enviar}
        className="mt-3 bg-hall-navy text-white font-semibold rounded-lg px-5 py-2.5 disabled:opacity-40 hover:bg-hall-navy/90">
        {estado === 'subiendo' ? 'Enviando…' : 'Enviar entrega'}
      </button>
    </div>
  )
}
