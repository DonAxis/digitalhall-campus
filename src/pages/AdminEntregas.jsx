// Panel: revisar entregas con foto (dibujo y caligrafía). Rúbrica sí/no + comentario → aprobada o rehacer.
import { useEffect, useState } from 'react'
import { cursoPorId } from '../config/cursos.js'
import { cargador } from '../motor/paquetes.js'
import { entregasPendientes, revisar } from '../datos/entregas.js'
import { Fotos } from '../components/Entrega.jsx'
import { useSesion } from '../auth/Sesion.jsx'

export function AdminEntregas() {
  const [lista, setLista] = useState(null)
  const [error, setError] = useState('')
  const cargar = () => entregasPendientes().then(setLista).catch((e) => { console.warn(e); setError('No se pudieron cargar las entregas.') })
  useEffect(() => { cargar() }, [])
  if (error) return <p role="alert" className="text-red-800">{error}</p>
  if (!lista) return <p className="text-hall-dark/60">Cargando…</p>
  if (!lista.length) return <p className="bg-white border border-hall-navy/10 rounded-lg p-5">No hay entregas por revisar.</p>
  return (
    <div className="space-y-6">
      <p className="text-sm text-hall-dark/70">{lista.length} por revisar, de la más antigua a la más nueva. Revisa que el código de la foto sea el mismo que aparece aquí.</p>
      {lista.map((e) => <Revision key={e.id} e={e} listo={() => setLista((l) => l.filter((x) => x.id !== e.id))} />)}
    </div>
  )
}

function Revision({ e, listo }) {
  const { usuario } = useSesion()
  const curso = cursoPorId(e.curso)
  const leccion = curso?.lecciones.find((l) => l.n === e.n)
  const [rubrica, setRubrica] = useState(null)
  const [marcas, setMarcas] = useState([])
  const [comentario, setComentario] = useState('')
  const [estado, setEstado] = useState('')
  useEffect(() => {
    const c = leccion && cargador(e.curso, e.n, leccion.archivos)
    if (!c) return setRubrica([])
    c().then((m) => { const r = m.DATOS?.entrega?.rubrica || []; setRubrica(r); setMarcas(r.map(() => null)) }).catch(() => setRubrica([]))
  }, [e.id]) // eslint-disable-line react-hooks/exhaustive-deps

  const si = marcas.filter((m) => m === true).length
  const completa = rubrica && marcas.every((m) => m !== null)
  const pasa = rubrica?.length ? si * 10 >= rubrica.length * 9 : false
  const guardar = async (aprobada) => {
    setEstado('Guardando…')
    try {
      await revisar(e, { aprobada, criterios: marcas.map((m) => m === true), comentario: comentario.trim().slice(0, 1000), por: usuario.uid })
      listo()
    } catch (err) { console.warn(err); setEstado('No se pudo guardar. Inténtalo otra vez.') }
  }

  return (
    <article className="bg-white border border-hall-navy/15 rounded-lg p-5">
      <header className="flex flex-wrap gap-x-4 gap-y-1 items-baseline">
        <h3 className="font-semibold text-hall-navy">{e.nombre}</h3>
        <span className="text-sm text-hall-dark/60">{e.correo}</span>
        <span className="text-sm ml-auto">{curso?.titulo || e.curso} · Lección {Number(e.n)}: {e.titulo}</span>
      </header>
      <p className="mt-2 text-sm">Código esperado: <b className="font-mono text-base">{e.codigo}</b></p>
      <Fotos rutas={e.fotos} />
      {rubrica === null ? <p className="text-sm mt-3">Cargando rúbrica…</p> : (
        <fieldset className="mt-4">
          <legend className="font-semibold text-hall-navy text-sm">Rúbrica ({si} de {rubrica.length} · se aprueba con 90 %)</legend>
          <ul className="mt-2 space-y-2">
            {rubrica.map((r, i) => (
              <li key={i} className="flex flex-wrap items-center gap-2 text-sm">
                {[['Sí', true], ['No', false]].map(([t, v]) => (
                  <button key={t} type="button" aria-pressed={marcas[i] === v} onClick={() => setMarcas((m) => m.map((x, j) => (j === i ? v : x)))}
                    className={`w-12 rounded border px-2 py-1 font-semibold ${marcas[i] === v ? (v ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-red-600 text-white border-red-600') : 'border-hall-navy/20 text-hall-navy'}`}>{t}</button>
                ))}
                <span className="flex-1 min-w-[12rem]">{r}</span>
              </li>
            ))}
          </ul>
        </fieldset>
      )}
      <label className="block mt-4 text-sm font-semibold text-hall-navy" htmlFor={`com-${e.id}`}>Comentario para el alumno (opcional)</label>
      <textarea id={`com-${e.id}`} value={comentario} onChange={(ev) => setComentario(ev.target.value)} rows={2} className="mt-1 w-full border border-hall-navy/20 rounded-lg p-2 text-sm" />
      <div className="mt-3 flex flex-wrap gap-2 items-center">
        <button disabled={!completa || !pasa || estado === 'Guardando…'} onClick={() => guardar(true)} className="bg-emerald-700 text-white font-semibold rounded-lg px-4 py-2 disabled:opacity-40">Aprobar</button>
        <button disabled={!completa || estado === 'Guardando…'} onClick={() => guardar(false)} className="bg-amber-600 text-white font-semibold rounded-lg px-4 py-2 disabled:opacity-40">Pedir que la rehaga</button>
        {!completa && rubrica?.length > 0 && <span className="text-xs text-hall-dark/60">Marca todos los puntos.</span>}
        {estado && <span role="status" className="text-sm">{estado}</span>}
      </div>
    </article>
  )
}
