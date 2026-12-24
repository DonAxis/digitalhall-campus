// Tabla de accesos del panel: alumnos en filas, cursos en columnas.
// Casilla marcada = con acceso. Los cambios quedan pendientes hasta pulsar "Guardar",
// para que un clic por error no abra ni quite un curso.
import { useEffect, useMemo, useRef, useState } from 'react'
import { CURSOS, nombreCompleto } from '../config/cursos.js'

// Una columna por ruta (con sus niveles) o por curso suelto.
const COLUMNAS = CURSOS.reduce((cols, c) => {
  const id = c.ruta || c.id
  const col = cols.find((x) => x.id === id)
  if (col) col.cursos.push(c)
  else cols.push({ id, titulo: c.rutaTitulo || c.titulo, cursos: [c] })
  return cols
}, [])

const pagoVacio = { forma: '', monto: '', referencia: '', fecha: '' }
const claseInput = 'w-full rounded border border-hall-navy/20 bg-white px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-hall-gold'

function Casilla({ estado, cambiada, ...p }) {
  const ref = useRef(null)
  useEffect(() => { ref.current.indeterminate = estado === 'algunos' }, [estado])
  return (
    <input ref={ref} type="checkbox" checked={estado === 'todos'} {...p}
      className={`w-5 h-5 accent-hall-navy cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 ${cambiada ? 'outline outline-2 outline-offset-2 outline-hall-gold' : ''}`} />
  )
}

// borrador: { <uid>: { <cursoId>: true|false } }, solo con lo que cambia.
export default function AdminAccesos({ usuarios, borrador, setBorrador, guardar, referenciaUsada }) {
  const [buscar, setBuscar] = useState('')
  const [abiertas, setAbiertas] = useState({})
  const [pago, setPago] = useState(pagoVacio)
  const [msg, setMsg] = useState(null)
  const [ocupado, setOcupado] = useState(false)

  const filas = useMemo(() => {
    const q = buscar.trim().toLowerCase()
    return (usuarios || []).filter((u) => !q || `${u.nombre} ${u.correo}`.toLowerCase().includes(q))
  }, [usuarios, buscar])

  // Una cuenta que "ve todo" (prueba o equipo) cuenta como si tuviera cada curso marcado.
  const tenia = (u, id) => u.accesos?.todo === true || Boolean(u.accesos?.cursos?.[id])
  const tiene = (u, id) => borrador[u.uid]?.[id] ?? tenia(u, id)

  const marcar = (u, cursos, si) => {
    setMsg(null)
    setBorrador((b) => {
      const mio = { ...b[u.uid] }
      cursos.forEach((c) => { if (tenia(u, c.id) === si) delete mio[c.id]; else mio[c.id] = si })
      const nuevo = { ...b, [u.uid]: mio }
      if (!Object.keys(mio).length) delete nuevo[u.uid]
      return nuevo
    })
  }

  const cambios = (usuarios || []).filter((u) => borrador[u.uid]).map((u) => ({
    u,
    dar: CURSOS.filter((c) => borrador[u.uid][c.id] === true),
    quitar: CURSOS.filter((c) => borrador[u.uid][c.id] === false),
  }))
  const conPago = cambios.length === 1 && cambios[0].dar.length > 0

  const alGuardar = async (e) => {
    e.preventDefault()
    setOcupado(true)
    setMsg(null)
    const datosPago = conPago ? { ...pago, referencia: pago.referencia.trim() } : null
    let hechos = 0
    try {
      if (datosPago?.referencia && (await referenciaUsada(datosPago.referencia))
        && !window.confirm(`El folio ${datosPago.referencia} ya está registrado en otro depósito. Podría ser un recibo repetido. ¿Guardar de todos modos?`)) {
        setOcupado(false)
        return
      }
      for (const { u, dar, quitar } of cambios) {
        await guardar({ u, dar, quitar, pago: datosPago })
        hechos++
        setBorrador((b) => { const n = { ...b }; delete n[u.uid]; return n })
      }
      setPago(pagoVacio)
      setMsg({ ok: true, texto: 'Guardado. Los cambios ya están activos.' })
    } catch (err) {
      console.warn(err)
      setMsg({ ok: false, texto: `No se pudo guardar todo${hechos ? ` (${hechos} de ${cambios.length} alumnos sí)` : ''}. Lo que falta sigue marcado: revisa tu conexión e intenta otra vez.` })
    }
    setOcupado(false)
  }

  const nombre = (u) => u.nombre || u.correo || 'Sin nombre'

  return (
    <div>
      <div className="flex flex-wrap items-end gap-x-6 gap-y-2 mb-3">
        <input className={`${claseInput} max-w-sm`} aria-label="Buscar alumno" placeholder="Buscar por nombre o correo" value={buscar} onChange={(e) => setBuscar(e.target.value)} />
        <p className="text-sm text-hall-dark/70">Marcada = con acceso. Vacía = sin acceso. Con raya = solo algunos niveles.</p>
      </div>

      <div className="overflow-auto max-h-[65vh] bg-white rounded-lg border border-hall-navy/10">
        <table className="text-sm border-separate border-spacing-0 w-full">
          <thead>
            <tr>
              <th scope="col" className="sticky left-0 top-0 z-30 bg-hall-cream text-left px-4 py-3 border-b border-r border-hall-navy/15 min-w-[11rem] sm:min-w-[15rem]">Alumno</th>
              {COLUMNAS.flatMap((col) => {
                const abierta = abiertas[col.id]
                const niveles = col.cursos.length > 1
                const base = 'sticky top-0 z-20 bg-hall-cream px-3 py-3 border-b border-hall-navy/15 align-bottom text-center'
                return [
                  <th key={col.id} scope="col" className={`${base} border-l min-w-[8.5rem]`}>
                    <span className="block font-serif font-bold text-hall-navy leading-tight">{col.titulo}</span>
                    {niveles && (
                      <button type="button" aria-expanded={Boolean(abierta)} onClick={() => setAbiertas((a) => ({ ...a, [col.id]: !a[col.id] }))}
                        className="mt-1 text-xs font-normal underline text-hall-navy hover:text-hall-gold">
                        {abierta ? 'Ocultar niveles' : `Ver ${col.cursos.length} niveles`}
                      </button>
                    )}
                  </th>,
                  ...(niveles && abierta ? col.cursos.map((c) => (
                    <th key={c.id} scope="col" className={`${base} min-w-[7.5rem] text-xs font-normal text-hall-dark/80`}>
                      <b className="block text-hall-navy">Nivel {c.nivel}</b>{c.titulo}
                    </th>
                  )) : []),
                ]
              })}
            </tr>
          </thead>
          <tbody>
            {filas.map((u) => {
              const todo = u.accesos?.todo === true
              return (
                <tr key={u.uid} className="group">
                  <th scope="row" className="sticky left-0 z-10 bg-white group-hover:bg-hall-cream text-left font-normal px-4 py-2 border-b border-r border-hall-navy/10 max-w-[11rem] sm:max-w-[15rem]">
                    <span className="block font-semibold text-hall-navy truncate">{u.nombre || 'Sin nombre'}</span>
                    <span className="block text-xs text-hall-dark/60 truncate" title={u.correo}>{u.correo}</span>
                    {todo && <span className="text-[11px] font-semibold rounded px-1.5 py-0.5 bg-sky-100 text-sky-900">Prueba: ve todo</span>}
                    {u.accesos?.suspendido && <span className="text-[11px] font-semibold rounded px-1.5 py-0.5 bg-red-100 text-red-800">Suspendida: no ve nada</span>}
                  </th>
                  {COLUMNAS.flatMap((col) => {
                    const n = col.cursos.filter((c) => tiene(u, c.id)).length
                    const total = col.cursos.length
                    const estado = n === total ? 'todos' : n ? 'algunos' : 'ninguno'
                    const clase = 'text-center px-3 py-2 border-b border-hall-navy/10 group-hover:bg-hall-cream/60'
                    return [
                      <td key={col.id} className={`${clase} border-l`}>
                        <Casilla estado={estado} disabled={ocupado} aria-label={`${nombre(u)}: ${col.titulo}`}
                          cambiada={col.cursos.some((c) => borrador[u.uid]?.[c.id] !== undefined)}
                          onChange={() => marcar(u, col.cursos, n !== total)} />
                        {total > 1 && n > 0 && n < total && <span className="block text-[11px] text-hall-dark/60">{n} de {total}</span>}
                      </td>,
                      ...(total > 1 && abiertas[col.id] ? col.cursos.map((c) => (
                        <td key={c.id} className={`${clase} bg-hall-cream/30`}>
                          <Casilla estado={tiene(u, c.id) ? 'todos' : 'ninguno'} disabled={ocupado} aria-label={`${nombre(u)}: ${nombreCompleto(c)}`}
                            cambiada={borrador[u.uid]?.[c.id] !== undefined}
                            onChange={() => marcar(u, [c], !tiene(u, c.id))} />
                        </td>
                      )) : []),
                    ]
                  })}
                </tr>
              )
            })}
          </tbody>
        </table>
        {!usuarios && <p className="p-6 text-sm text-hall-dark/60">Cargando…</p>}
        {usuarios && !filas.length && <p className="p-6 text-sm text-hall-dark/60">Nadie coincide. Aquí aparece quien ya entró a Campus al menos una vez.</p>}
      </div>

      {msg && <p role={msg.ok ? 'status' : 'alert'} className={`text-sm rounded px-3 py-2 mt-4 ${msg.ok ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>{msg.texto}</p>}

      {cambios.length > 0 && (
        <form onSubmit={alGuardar} className="mt-4 bg-white rounded-lg border-2 border-hall-gold p-5">
          <h2 className="font-semibold text-hall-navy mb-2">Cambios sin guardar</h2>
          <ul className="text-sm space-y-1 mb-4">
            {cambios.map(({ u, dar, quitar }) => (
              <li key={u.uid}>
                <b className="text-hall-navy">{nombre(u)}</b>
                {dar.length > 0 && <span className="block text-green-800">Dar: {dar.map(nombreCompleto).join('; ')}</span>}
                {quitar.length > 0 && <span className="block text-red-800">Quitar: {quitar.map(nombreCompleto).join('; ')}</span>}
                {u.accesos?.todo && <span className="block text-hall-dark/70">Dejará de ver todo: solo verá los cursos que queden marcados.</span>}
              </li>
            ))}
          </ul>
          {conPago ? (
            <fieldset className="grid sm:grid-cols-4 gap-3 mb-4">
              <legend className="text-sm font-semibold text-hall-navy mb-2">Pago (opcional; solo lo ven los managers)</legend>
              <label className="text-sm">Forma de pago
                <select className={claseInput} value={pago.forma} onChange={(e) => setPago({ ...pago, forma: e.target.value })}>
                  <option value="">Elige…</option><option>OXXO</option><option>Transferencia</option><option>Otra</option>
                </select>
              </label>
              <label className="text-sm">Monto
                <input inputMode="decimal" className={claseInput} value={pago.monto} onChange={(e) => setPago({ ...pago, monto: e.target.value })} />
              </label>
              <label className="text-sm">Folio o referencia
                <input className={claseInput} value={pago.referencia} onChange={(e) => setPago({ ...pago, referencia: e.target.value })} />
              </label>
              <label className="text-sm">Fecha del pago
                <input type="date" className={claseInput} value={pago.fecha} onChange={(e) => setPago({ ...pago, fecha: e.target.value })} />
              </label>
            </fieldset>
          ) : cambios.length > 1 && <p className="text-sm text-hall-dark/70 mb-4">Para anotar el pago, guarda un alumno a la vez.</p>}
          <div className="flex flex-wrap gap-3">
            <button disabled={ocupado} className="bg-hall-navy text-white font-semibold px-5 py-2.5 rounded hover:bg-hall-dark disabled:opacity-60">{ocupado ? 'Guardando…' : 'Guardar cambios'}</button>
            <button type="button" disabled={ocupado} onClick={() => { setBorrador({}); setPago(pagoVacio) }} className="px-5 py-2.5 rounded border border-hall-navy/30 text-hall-navy hover:border-hall-gold disabled:opacity-60">Descartar</button>
          </div>
        </form>
      )}
    </div>
  )
}
