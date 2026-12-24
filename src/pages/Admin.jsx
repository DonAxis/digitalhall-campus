import { useEffect, useMemo, useState } from 'react'
import { CURSOS, nombreCompleto, nombreCorto } from '../config/cursos.js'
import { useSesion } from '../auth/Sesion.jsx'
import {
  listarUsuarios, pagosDe, darAcceso, quitarAcceso, marcarPrueba, suspender, guardarNota,
  cambiarRol, borrarDatos, enviarAviso, useGratis, cambiarGratis, cambiarAccesos, referenciaUsada,
} from '../datos/campus.js'
import AdminAccesos from './AdminAccesos.jsx'

const fecha = (t) => (t?.seconds ? new Date(t.seconds * 1000).toLocaleDateString('es-MX', { day: 'numeric', month: 'short', year: 'numeric' }) : '—')
const claseInput = 'w-full rounded border border-hall-navy/20 bg-white px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-hall-gold'
const BotonChico = ({ peligro, ...p }) => (
  <button
    {...p}
    className={`text-sm px-3 py-1.5 rounded border disabled:opacity-50 ${
      peligro ? 'border-red-300 text-red-700 hover:bg-red-50' : 'border-hall-navy/30 text-hall-navy hover:border-hall-gold hover:text-hall-gold'
    }`}
  />
)

export default function Admin() {
  const [usuarios, setUsuarios] = useState(null)
  const [error, setError] = useState('')
  const [buscar, setBuscar] = useState('')
  const [elegido, setElegido] = useState(null)
  const [pestana, setPestana] = useState('accesos')
  const [borrador, setBorrador] = useState({}) // cambios sin guardar de la tabla de accesos
  const { usuario: yo } = useSesion()

  const recargar = () =>
    listarUsuarios().then(setUsuarios).catch((e) => { console.warn(e); setError('No se pudieron cargar los usuarios.') })
  useEffect(() => { recargar() }, [])

  const filtrados = useMemo(() => {
    const q = buscar.trim().toLowerCase()
    return (usuarios || []).filter((u) => !q || `${u.nombre} ${u.correo}`.toLowerCase().includes(q))
  }, [usuarios, buscar])

  const guardarAccesos = async ({ u, dar, quitar, pago }) => {
    await cambiarAccesos({
      uid: u.uid, dar: dar.map((c) => ({ id: c.id, titulo: nombreCorto(c) })), quitar, porUid: yo.uid, pago,
      conservar: u.accesos?.todo
        ? CURSOS.filter((c) => !quitar.includes(c) && !u.accesos.cursos?.[c.id]).map((c) => c.id)
        : undefined,
    })
    await recargar()
  }

  const reales = (usuarios || []).filter((u) => u.etiqueta !== 'prueba' && !u.rol)
  const conCurso = reales.filter((u) => Object.keys(u.accesos?.cursos || {}).length > 0)
  const actual = usuarios?.find((u) => u.uid === elegido)

  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="font-serif text-3xl font-bold text-hall-navy mb-1">Panel del manager</h1>
      <p className="text-sm text-hall-dark/60 mb-6">
        {usuarios ? `${reales.length} alumnos (sin contar pruebas ni equipo) · ${conCurso.length} con algún curso` : 'Cargando…'}
      </p>

      <div className="flex gap-2 mb-6" role="tablist">
        {[['accesos', 'Accesos'], ['usuarios', 'Fichas de usuarios'], ['gratis', 'Lecciones gratis']].map(([id, t]) => (
          <button key={id} role="tab" aria-selected={pestana === id} onClick={() => setPestana(id)}
            className={`px-4 py-2 rounded text-sm font-semibold ${pestana === id ? 'bg-hall-navy text-white' : 'bg-white text-hall-navy border border-hall-navy/15'}`}>
            {t}
          </button>
        ))}
      </div>

      {error && <p role="alert" className="text-sm bg-red-50 text-red-800 rounded px-3 py-2 mb-4">{error}</p>}

      {pestana === 'accesos' ? (
        <AdminAccesos usuarios={usuarios} borrador={borrador} setBorrador={setBorrador} guardar={guardarAccesos} referenciaUsada={referenciaUsada} />
      ) : pestana === 'gratis' ? <Gratis /> : (
        <div className="grid lg:grid-cols-[22rem_1fr] gap-6 items-start">
          <div className="bg-white rounded-lg border border-hall-navy/10">
            <div className="p-3 border-b border-hall-navy/10">
              <input className={claseInput} placeholder="Buscar por nombre o correo" value={buscar} onChange={(e) => setBuscar(e.target.value)} />
              <p className="text-xs text-hall-dark/50 mt-2">Aparece quien ya entró a Campus al menos una vez.</p>
            </div>
            <ul className="max-h-[70vh] overflow-y-auto divide-y divide-hall-navy/10">
              {filtrados.map((u) => (
                <li key={u.uid}>
                  <button onClick={() => setElegido(u.uid)}
                    className={`w-full text-left px-4 py-3 hover:bg-hall-cream/60 ${elegido === u.uid ? 'bg-hall-cream' : ''}`}>
                    <span className="block font-semibold text-hall-navy truncate">{u.nombre || 'Sin nombre'}</span>
                    <span className="block text-xs text-hall-dark/60 truncate">{u.correo}</span>
                    <Etiquetas u={u} />
                  </button>
                </li>
              ))}
              {usuarios && filtrados.length === 0 && <li className="px-4 py-6 text-sm text-hall-dark/60">Nadie coincide.</li>}
            </ul>
          </div>
          {actual ? <Ficha key={actual.uid} u={actual} recargar={recargar} /> : (
            <p className="text-sm text-hall-dark/60 bg-white rounded-lg border border-hall-navy/10 p-6">Elige un usuario de la lista.</p>
          )}
        </div>
      )}
    </section>
  )
}

const Etiquetas = ({ u }) => {
  const n = Object.keys(u.accesos?.cursos || {}).length
  const chips = [
    u.rol && [u.rol === 'admin' ? 'Manager' : 'Profesor', 'bg-hall-navy text-white'],
    u.etiqueta === 'prueba' && ['Prueba', 'bg-sky-100 text-sky-900'],
    u.accesos?.suspendido && ['Suspendida', 'bg-red-100 text-red-800'],
    n > 0 && [`${n} curso${n > 1 ? 's' : ''}`, 'bg-hall-gold/30 text-hall-navy'],
  ].filter(Boolean)
  return chips.length ? (
    <span className="flex flex-wrap gap-1 mt-1">
      {chips.map(([t, c]) => <span key={t} className={`text-[11px] font-semibold rounded px-1.5 py-0.5 ${c}`}>{t}</span>)}
    </span>
  ) : null
}

function Ficha({ u, recargar }) {
  const { usuario: yo } = useSesion()
  const [msg, setMsg] = useState({ tipo: 'ok', texto: '' })
  const [ocupado, setOcupado] = useState(false)
  const [pagos, setPagos] = useState([])
  const [nota, setNota] = useState(u.nota || '')
  const [aviso, setAviso] = useState('')
  const [confirmar, setConfirmar] = useState('')
  const [nuevo, setNuevo] = useState({ cursoId: '', monto: '', referencia: '', fecha: '', nota: '' })
  const cursos = u.accesos?.cursos || {}
  const esYo = yo?.uid === u.uid

  useEffect(() => { pagosDe(u.uid).then(setPagos).catch(() => setPagos([])) }, [u.uid])

  const hacer = async (accion, ok) => {
    setOcupado(true)
    setMsg({ tipo: 'ok', texto: '' })
    try {
      await accion()
      setMsg({ tipo: 'ok', texto: ok })
      await recargar()
      pagosDe(u.uid).then(setPagos).catch(() => {})
    } catch (e) {
      console.warn(e)
      setMsg({ tipo: 'error', texto: 'No se pudo guardar. Revisa tu conexión o tus permisos.' })
    }
    setOcupado(false)
  }

  const dar = (e) => {
    e.preventDefault()
    const c = CURSOS.find((x) => x.id === nuevo.cursoId)
    if (!c) return
    hacer(
      () => darAcceso({ uid: u.uid, cursoId: c.id, titulo: nombreCorto(c), porUid: yo.uid, pago: nuevo }),
      `Listo: ${nombreCompleto(c)} quedó activo y se le dejó un aviso.`,
    ).then(() => setNuevo({ cursoId: '', monto: '', referencia: '', fecha: '', nota: '' }))
  }

  return (
    <div className="bg-white rounded-lg border border-hall-navy/10 p-6 space-y-8">
      <div>
        <h2 className="font-serif text-2xl font-bold text-hall-navy break-words">{u.nombre || 'Sin nombre'}</h2>
        <p className="text-sm break-words [overflow-wrap:anywhere]">{u.correo}</p>
        <p className="text-xs text-hall-dark/60 mt-1">Alta: {fecha(u.creado)} · Último inicio de sesión: {fecha(u.ultimoInicio)}</p>
        <Etiquetas u={u} />
      </div>

      {msg.texto && (
        <p role={msg.tipo === 'error' ? 'alert' : 'status'}
          className={`text-sm rounded px-3 py-2 ${msg.tipo === 'error' ? 'bg-red-50 text-red-800' : 'bg-green-50 text-green-800'}`}>{msg.texto}</p>
      )}

      {/* Accesos */}
      <div>
        <h3 className="font-semibold text-hall-navy mb-2">Cursos activos</h3>
        {u.accesos?.todo && <p className="text-sm mb-2 text-sky-900">Tiene abiertos <b>todos</b> los cursos (cuenta de prueba o del equipo).</p>}
        {Object.keys(cursos).length === 0 ? <p className="text-sm text-hall-dark/60">Ninguno.</p> : (
          <ul className="space-y-2">
            {Object.entries(cursos).map(([id, a]) => {
              const c = CURSOS.find((x) => x.id === id)
              return (
                <li key={id} className="flex items-center justify-between gap-3 text-sm border border-hall-navy/10 rounded px-3 py-2">
                  <span><b className="text-hall-navy">{c ? nombreCompleto(c) : id}</b><span className="text-hall-dark/60"> · desde {fecha(a.desde)}</span></span>
                  <BotonChico peligro disabled={ocupado}
                    onClick={() => window.confirm(`¿Quitar el acceso a ${c ? nombreCompleto(c) : id}? La cuenta no se borra.`) && hacer(() => quitarAcceso(u.uid, id), 'Acceso quitado.')}>
                    Quitar
                  </BotonChico>
                </li>
              )
            })}
          </ul>
        )}

        <form onSubmit={dar} className="mt-4 grid sm:grid-cols-2 gap-3 bg-hall-cream/50 rounded p-4">
          <label className="sm:col-span-2 text-sm">
            <span className="block font-semibold text-hall-navy mb-1">Dar acceso a</span>
            <select required className={claseInput} value={nuevo.cursoId} onChange={(e) => setNuevo({ ...nuevo, cursoId: e.target.value })}>
              <option value="">Elige el curso o nivel que pagó…</option>
              {CURSOS.filter((c) => !cursos[c.id]).map((c) => <option key={c.id} value={c.id}>{nombreCompleto(c)}{c.borrador ? ' (borrador)' : ''}</option>)}
            </select>
          </label>
          {[['monto', 'Monto (opcional)', 'Ej. 350'], ['fecha', 'Fecha del depósito (opcional)', 'Ej. 22/12/2026'], ['referencia', 'Referencia o folio (opcional)', ''], ['nota', 'Nota (opcional)', '']].map(([k, t, ph]) => (
            <label key={k} className="text-sm">
              <span className="block font-semibold text-hall-navy mb-1">{t}</span>
              <input className={claseInput} placeholder={ph} value={nuevo[k]} onChange={(e) => setNuevo({ ...nuevo, [k]: e.target.value })} />
            </label>
          ))}
          <div className="sm:col-span-2">
            <button disabled={ocupado} className="bg-hall-navy text-white font-semibold px-5 py-2.5 rounded hover:bg-hall-dark disabled:opacity-60">Dar acceso</button>
          </div>
        </form>
      </div>

      {/* Pagos */}
      <div>
        <h3 className="font-semibold text-hall-navy mb-2">Depósitos registrados</h3>
        {pagos.length === 0 ? <p className="text-sm text-hall-dark/60">Ninguno.</p> : (
          <ul className="text-sm space-y-1">
            {pagos.map((p) => {
              const titulos = (p.cursos || [p.curso]).map((id) => { const c = CURSOS.find((x) => x.id === id); return c ? nombreCompleto(c) : id }).join('; ')
              return <li key={p.id}>{fecha(p.fecha)} · {titulos} · {p.forma && `${p.forma} ·`} {p.monto && `$${p.monto}`} {p.fechaDeposito && `· depositó ${p.fechaDeposito}`} {p.referencia && `· ref. ${p.referencia}`} {p.nota && `· ${p.nota}`}</li>
            })}
          </ul>
        )}
      </div>

      {/* Cuenta */}
      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <h3 className="font-semibold text-hall-navy mb-2">Tipo de cuenta</h3>
          <div className="flex flex-wrap gap-2">
            <BotonChico disabled={ocupado} onClick={() => hacer(() => marcarPrueba(u.uid, u.etiqueta !== 'prueba'), u.etiqueta === 'prueba' ? 'Ya no es de prueba.' : 'Ahora es de prueba: ve todos los cursos.')}>
              {u.etiqueta === 'prueba' ? 'Quitar "prueba"' : 'Marcar como prueba'}
            </BotonChico>
            <BotonChico peligro={!u.accesos?.suspendido} disabled={ocupado || esYo}
              onClick={() => hacer(() => suspender(u.uid, !u.accesos?.suspendido), u.accesos?.suspendido ? 'Cuenta reactivada.' : 'Cuenta suspendida: no puede ver ningún curso.')}>
              {u.accesos?.suspendido ? 'Reactivar' : 'Suspender'}
            </BotonChico>
          </div>
          <label className="block text-sm mt-4">
            <span className="block font-semibold text-hall-navy mb-1">Rol</span>
            <select className={claseInput} disabled={ocupado || esYo} value={u.rol}
              onChange={(e) => hacer(() => cambiarRol(u.uid, e.target.value), 'Rol cambiado.')}>
              <option value="">Alumno</option>
              <option value="profesor">Profesor (revisa tareas; todavía sin funciones)</option>
              <option value="admin">Manager (da accesos y roles)</option>
            </select>
          </label>
        </div>
        <div>
          <label className="block text-sm">
            <span className="block font-semibold text-hall-navy mb-1">Nota interna (no la ve el alumno)</span>
            <textarea rows={3} className={claseInput} value={nota} onChange={(e) => setNota(e.target.value)} />
          </label>
          <BotonChico disabled={ocupado || nota === (u.nota || '')} onClick={() => hacer(() => guardarNota(u.uid, nota), 'Nota guardada.')}>Guardar nota</BotonChico>
        </div>
      </div>

      {/* Aviso */}
      <div>
        <label className="block text-sm">
          <span className="block font-semibold text-hall-navy mb-1">Dejarle un aviso (lo ve en su campana)</span>
          <textarea rows={2} className={claseInput} value={aviso} onChange={(e) => setAviso(e.target.value)} />
        </label>
        <BotonChico disabled={ocupado || !aviso.trim()} onClick={() => hacer(() => enviarAviso(u.uid, aviso.trim()), 'Aviso enviado.').then(() => setAviso(''))}>Enviar aviso</BotonChico>
      </div>

      {/* Borrar */}
      {!esYo && (
        <details className="border border-red-200 rounded p-4">
          <summary className="text-sm font-semibold text-red-800 cursor-pointer">Borrar los datos de esta cuenta</summary>
          <p className="text-sm text-hall-dark/70 mt-3">
            Borra su perfil, accesos, avisos y rol en Campus. Los depósitos registrados se conservan como comprobante contable.
            La cuenta para iniciar sesión se borra aparte, en la consola de Firebase (Authentication).
          </p>
          <label className="block text-sm mt-3">
            <span className="block mb-1">Escribe su correo para confirmar:</span>
            <input className={claseInput} value={confirmar} onChange={(e) => setConfirmar(e.target.value)} />
          </label>
          <BotonChico peligro disabled={ocupado || confirmar.trim().toLowerCase() !== (u.correo || '').toLowerCase()}
            onClick={() => hacer(() => borrarDatos(u.uid), 'Datos borrados.')}>Borrar datos</BotonChico>
        </details>
      )}
    </div>
  )
}

function Gratis() {
  const gratis = useGratis()
  const [msg, setMsg] = useState('')
  if (gratis === null) return <p className="text-sm text-hall-dark/60">Cargando…</p>
  const cambiar = async (c, n, si) => {
    const actual = gratis[c.id] || []
    const nuevo = si ? [...new Set([...actual, n])].sort() : actual.filter((x) => x !== n)
    try { await cambiarGratis(c.id, nuevo); setMsg('Guardado.') } catch (e) { console.warn(e); setMsg('No se pudo guardar.') }
  }
  return (
    <div className="bg-white rounded-lg border border-hall-navy/10 p-6">
      <p className="text-sm text-hall-dark/70 mb-4">
        Una lección gratis la puede ver cualquiera con sesión iniciada, sin pagar. Se cambia al momento.
      </p>
      {msg && <p role="status" className="text-sm text-green-800 mb-3">{msg}</p>}
      <ul className="divide-y divide-hall-navy/10">
        {CURSOS.map((c) => {
          const l1 = c.lecciones[0]
          if (!l1) return null
          const si = (gratis[c.id] || []).includes(l1.n)
          return (
            <li key={c.id} className="py-3 flex items-center justify-between gap-4 text-sm">
              <span><b className="text-hall-navy">{nombreCompleto(c)}</b>{c.borrador && ' (borrador)'}<span className="block text-hall-dark/60">Lección 1: {l1.titulo}{l1.archivos.length === 0 && ' · aún sin contenido'}</span></span>
              <label className="flex items-center gap-2 shrink-0">
                <input type="checkbox" checked={si} onChange={(e) => cambiar(c, l1.n, e.target.checked)} /> Gratis
              </label>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
