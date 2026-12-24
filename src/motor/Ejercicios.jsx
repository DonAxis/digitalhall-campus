// Motor único de ejercicios, flujo "todo junto" (lógica, matemáticas, Ponle precio):
// contestar → Enviar (avisa si faltan) → calificación con la explicación de cada
// error y "Para repasar" → "Practicar con otros ejercicios".
// Por ahora califica en el navegador (práctica). La calificación que cuente para
// el certificado la hará el servidor con la semilla guardada (siguiente etapa).
import { useEffect, useMemo, useRef, useState } from 'react'
import { semillaNueva } from './azar.js'
import { cargador } from './paquetes.js'
import { adaptar } from './adaptar.js'
import { leerMejor, guardarIntento } from '../datos/calificaciones.js'
import { EjerciciosLectura } from './EjerciciosLectura.jsx'
import { EjerciciosReloj, Orden } from './EjerciciosReloj.jsx'

export const tieneEjercicios = (cursoId, n, archivos) => Boolean(cargador(cursoId, n, archivos))

const claveMejor = (uid, cursoId, n) => `campus-mejor:${uid || 'anon'}:${cursoId}:${n}`
const vacio = (p) => (p.tipo === 'numero' ? [] : p.tipo === 'codigo' ? p.inicial : p.tipo === 'tabla' || p.tipo === 'orden' ? [] : null)
const contestada = (p, v) =>
  p.tipo === 'numero' ? p.campos.every((_, k) => String(v?.[k] ?? '').trim() !== '')
  : p.tipo === 'opciones' ? v !== null && v !== undefined
  : p.tipo === 'orden' ? v?.length === p.fichas.length
  : p.tipo === 'tabla' ? (v || []).filter((f) => f?.length).length >= Math.min(3, p.filas)
  : String(v ?? '').trim() !== '' && v !== p.inicial
const okDe = (r) => (typeof r === 'object' && r !== null ? r.ok : Boolean(r))

// cargar (opcional): función que devuelve el generador ya armado (el examen final junta varias lecciones).
// alTerminar (opcional): se llama con { bien, total, aprueba } al terminar cada intento.
export function Ejercicios({ cursoId, n, uid, esAdmin, archivos = [], local = false, cargar = null, alTerminar = null }) {
  const [gen, setGen] = useState(null)
  const [error, setError] = useState('')
  const [semilla, setSemilla] = useState(semillaNueva)
  const [valores, setValores] = useState(null)
  const [resultados, setResultados] = useState(null) // al enviar: true/false o { ok, detalle } por pregunta
  const [segundos, setSegundos] = useState(0)
  const [estado, setEstado] = useState('contestando') // contestando | confirmar | enviado | otros
  const [verRespuestas, setVerRespuestas] = useState(false)
  const [guardado, setGuardado] = useState('') // '' | guardando | ok | error
  const [mejor, setMejor] = useState(() => Number(localStorage.getItem(claveMejor(uid, cursoId, n))) || null)
  const inicio = useRef(Date.now())
  const arriba = useRef(null)

  useEffect(() => {
    let vivo = true
    const armar = cargar || (async () => adaptar(await cargador(cursoId, n, archivos, { local })()))
    armar()
      .then(async (g) => {
        if (g.preparar) await g.preparar()
        if (vivo) setGen(g)
      })
      .catch((err) => {
        console.warn(err)
        if (vivo) setError(/pyodide|Python/i.test(String(err)) ? 'No se pudo cargar Python. Revisa tu conexión a internet y vuelve a abrir la página.' : 'No se pudieron cargar los ejercicios. Revisa tu conexión y vuelve a abrir la página.')
      })
    return () => { vivo = false }
  }, [cursoId, n]) // eslint-disable-line react-hooks/exhaustive-deps

  // La mejor calificación de la cuenta (si hay sesión) manda sobre la del dispositivo.
  useEffect(() => {
    if (!uid || uid === 'prueba') return
    let vivo = true
    leerMejor(uid, cursoId, n)
      .then((m) => { if (vivo && m !== null) setMejor((x) => Math.max(x || 0, m)) })
      .catch((err) => console.warn('No se pudo leer la calificación', err))
    return () => { vivo = false }
  }, [uid, cursoId, n])

  const preguntas = useMemo(() => (gen && !gen.flujo ? gen.intento(semilla) : null), [gen, semilla])
  useEffect(() => { if (preguntas) { setValores(preguntas.map(vacio)); inicio.current = Date.now() } }, [preguntas])

  // Guarda un intento terminado: mejor calificación en el dispositivo y en la cuenta.
  const registrar = (bien, total, aprueba) => {
    alTerminar?.({ bien, total, aprueba })
    const nuevoMejor = Math.max(mejor || 0, bien)
    setMejor(nuevoMejor)
    try { localStorage.setItem(claveMejor(uid, cursoId, n), String(nuevoMejor)) } catch { /* sin espacio: no pasa nada */ }
    if (uid && uid !== 'prueba') {
      setGuardado('guardando')
      guardarIntento(uid, cursoId, n, { mejor: nuevoMejor, total, aprueba })
        .then(() => setGuardado('ok'))
        .catch((err) => { console.warn('No se pudo guardar la calificación', err); setGuardado('error') })
    }
  }
  const pie = <PieGuardado guardado={guardado} examen={n === 'examen'} />

  if (error) return <Aviso>{error}</Aviso>
  if (gen?.flujo === 'lectura') return <EjerciciosLectura gen={gen} cursoId={cursoId} esAdmin={esAdmin} mejor={mejor} registrar={registrar} pie={pie} />
  if (gen?.flujo === 'reloj') return <EjerciciosReloj gen={gen} cursoId={cursoId} esAdmin={esAdmin} mejor={mejor} registrar={registrar} pie={pie} />
  if (!preguntas || !valores) return <Aviso>{gen === null && cursoId.startsWith('logica-4') ? 'Cargando Python… (la primera vez tarda unos segundos)' : 'Cargando los ejercicios…'}</Aviso>

  const total = preguntas.length
  const aprueba = gen.aprueba ?? Math.ceil(total * 0.9)
  const enviado = estado === 'enviado' || estado === 'otros'
  const faltan = preguntas.filter((p, i) => !contestada(p, valores[i])).length
  const aciertos = resultados ? resultados.filter(okDe).length : 0
  const fijar = (i, v) => { setValores((vs) => vs.map((x, j) => (j === i ? v : x))); if (estado === 'confirmar') setEstado('contestando') }

  const enviar = () => {
    if (faltan > 0 && estado !== 'confirmar') return setEstado('confirmar')
    const rs = preguntas.map((p, i) => { try { return p.revisa(valores[i]) } catch (err) { console.warn(err); return false } })
    const bien = rs.filter(okDe).length
    setResultados(rs)
    setSegundos(Math.round((Date.now() - inicio.current) / 1000))
    setEstado('enviado')
    registrar(bien, total, aprueba)
  }
  const nuevo = (s = semillaNueva()) => {
    setResultados(null)
    setEstado('contestando')
    setSemilla(s)
    arriba.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const fallidas = enviado ? preguntas.filter((_, i) => !okDe(resultados[i])) : []
  const repaso = enviado ? gen.repaso(fallidas, aciertos) : ''
  const paq = `paq-${cursoId}`

  return (
    <section ref={arriba} className="mt-6 scroll-mt-4" aria-labelledby="titulo-ejercicios">
      <div className="flex flex-wrap items-end justify-between gap-3 mb-2">
        <h2 id="titulo-ejercicios" className="sr-only">Ejercicios</h2>
        {mejor !== null && <p className="text-sm text-hall-dark/70 tabular-nums">Tu mejor calificación: <b className="text-hall-navy">{mejor} de {total}</b></p>}
      </div>
      <p className="text-hall-dark/70 mb-6">
        {total} {n === 'examen' ? 'preguntas' : 'ejercicios'}. Se aprueba con {aprueba} de {total}. Puedes intentarlo las veces que quieras; cada vez salen {n === 'examen' ? 'preguntas nuevas' : 'ejercicios nuevos'}.
      </p>

      {esAdmin && (
        <div className="flex flex-wrap items-center gap-3 mb-6 text-sm bg-hall-navy/5 border border-dashed border-hall-navy/30 rounded-lg px-4 py-3">
          <span className="font-semibold text-hall-navy">Modo profe</span>
          <span className="tabular-nums">Semilla {semilla}</span>
          <button onClick={() => setVerRespuestas((v) => !v)} className="underline hover:text-hall-gold">{verRespuestas ? 'Ocultar' : 'Ver'} respuestas</button>
          <button onClick={() => nuevo()} className="underline hover:text-hall-gold">Otra semilla</button>
        </div>
      )}

      {gen.intro && <div className={`${paq} mb-5 text-hall-dark/80`} dangerouslySetInnerHTML={{ __html: gen.intro }} />}

      <ol className={`${paq} grid gap-4 ${gen.columnas === 2 ? 'sm:grid-cols-2' : ''}`}>
        {preguntas.map((p, i) => {
          const r = resultados?.[i]
          const ok = enviado && okDe(r)
          return (
            <li
              key={`${semilla}-${i}`}
              className={`ejercicio min-w-0 bg-white rounded-lg border p-5 ${p.ancho && gen.columnas === 2 ? 'sm:col-span-2' : ''} ${enviado ? (ok ? 'border-emerald-600/40' : 'border-red-600/50') : 'border-hall-navy/10'}`}
            >
              <p className="text-sm font-semibold text-hall-navy/60 mb-2">{i + 1}. {p.tema}</p>
              <div
                className={`enunciado overflow-x-auto ${enviado || verRespuestas ? 'mostrar-sol' : ''} ${p.tipo === 'tabla' && enviado ? (ok ? 'tabla-bien' : 'tabla-mal') : ''}`}
                onClick={(ev) => tocarCasilla(ev, p, i, enviado, fijar)}
                dangerouslySetInnerHTML={{ __html: p.html }}
              />
              {p.tipo === 'numero' && <Campos p={p} i={i} valor={valores[i]} fijar={fijar} enviado={enviado} ok={ok} profe={verRespuestas} />}
              {p.tipo === 'opciones' && <Opciones p={p} i={i} valor={valores[i]} fijar={fijar} enviado={enviado} marcar={enviado || verRespuestas} />}
              {p.tipo === 'orden' && <Orden p={p} valor={valores[i]} setValor={(v) => fijar(i, v)} enviado={enviado} />}
              {p.tipo === 'codigo' && <Codigo p={p} i={i} valor={valores[i]} fijar={fijar} enviado={enviado} ok={ok} profe={verRespuestas} />}
              {enviado && <p className={`mt-2 text-sm font-semibold ${ok ? 'text-emerald-700' : 'text-red-700'}`}>{ok ? 'Bien' : 'Revisa'}</p>}
              {enviado && typeof r === 'object' && r?.detalle && <div className="mt-2 text-sm" dangerouslySetInnerHTML={{ __html: (r.ok ? '✓ ' : '✕ ') + r.detalle }} />}
              {((enviado && !ok) || verRespuestas) && (
                <div className="explica mt-3 text-sm bg-hall-cream/70 rounded px-3 py-2">
                  Respuesta: <b dangerouslySetInnerHTML={{ __html: p.solucion }} />. <span dangerouslySetInnerHTML={{ __html: p.explica }} />
                </div>
              )}
            </li>
          )
        })}
      </ol>

      <div className="mt-6" aria-live="polite">
        {!enviado && (
          <div className="flex flex-wrap items-center gap-3">
            <button onClick={enviar} className="presionable bg-hall-gold text-hall-navy font-semibold px-6 py-3 rounded hover:brightness-105">
              {estado === 'confirmar' ? 'Enviar de todos modos' : 'Enviar'}
            </button>
            {estado === 'confirmar' && <p className="text-sm text-hall-dark/80">Te {faltan === 1 ? 'falta 1 ejercicio' : `faltan ${faltan} ejercicios`} por contestar.</p>}
          </div>
        )}

        {enviado && (
          <div className={`rounded-lg border p-5 ${aciertos >= aprueba ? 'bg-emerald-50 border-emerald-600/30' : 'bg-white border-hall-navy/15'}`}>
            <p className="font-serif text-2xl font-bold text-hall-navy tabular-nums">
              {aciertos} de {total} · {aciertos >= aprueba ? '¡Aprobado!' : `Necesitas ${aprueba} para aprobar`}
            </p>
            <p className="text-sm text-hall-dark/70 mt-1 tabular-nums">Tiempo: {Math.floor(segundos / 60)} min {segundos % 60} s</p>
            {repaso && <div className={`${paq} mt-3`} dangerouslySetInnerHTML={{ __html: repaso }} />}
            <div className="flex flex-wrap items-center gap-3 mt-4">
              {estado === 'enviado' ? (
                <button onClick={() => setEstado('otros')} className="presionable border border-hall-navy/30 text-hall-navy font-semibold px-5 py-2.5 rounded hover:border-hall-gold">
                  Practicar con otros ejercicios
                </button>
              ) : (
                <>
                  <p className="text-sm">Se cargarán {total} ejercicios nuevos. Tu calificación ya quedó guardada.</p>
                  <button onClick={() => nuevo()} className="presionable bg-hall-gold text-hall-navy font-semibold px-5 py-2.5 rounded">Sí, cargar</button>
                  <button onClick={() => setEstado('enviado')} className="text-sm underline">Cancelar</button>
                </>
              )}
            </div>
          </div>
        )}
        {pie}
      </div>
    </section>
  )
}

export function Campos({ p, i, valor, fijar, enviado, ok, profe }) {
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-2 mt-1">
      {p.campos.map((c, k) => (
        <label key={k} className="flex items-center gap-2">
          {c.etiqueta && <span className="text-sm text-hall-dark/80">{c.etiqueta}</span>}
          {c.prefijo && <span className="text-lg text-hall-dark/70">{c.prefijo}</span>}
          <input
            value={valor?.[k] ?? ''}
            onChange={(ev) => { const v = [...(valor || [])]; v[k] = ev.target.value; fijar(i, v) }}
            disabled={enviado}
            inputMode={c.texto ? 'text' : 'decimal'}
            autoCapitalize={c.texto ? 'characters' : undefined}
            maxLength={c.largo}
            autoComplete="off"
            placeholder={c.pista || ''}
            data-sol={profe ? String(c.valor) : undefined}
            aria-label={c.etiqueta ? `${c.etiqueta}, ejercicio ${i + 1}` : `Respuesta del ejercicio ${i + 1}`}
            className={`w-36 text-lg tabular-nums px-3 py-2 rounded border bg-white disabled:bg-hall-cream/60 placeholder:text-sm placeholder:text-hall-dark/40 ${
              enviado ? (ok ? 'border-emerald-600 text-emerald-800' : 'border-red-600 text-red-800') : 'border-hall-navy/25 focus:border-hall-navy'
            }`}
          />
          {c.sufijo && <span className="text-lg text-hall-dark/70">{c.sufijo}</span>}
        </label>
      ))}
    </div>
  )
}

export function Opciones({ p, i, valor, fijar, enviado, marcar }) {
  const figuras = p.ops.some((o) => String(o).includes('<svg'))
  const largas = p.ops.some((o) => String(o).replace(/<[^>]+>/g, '').length > 28 || /<div/.test(String(o)))
  return (
    <div role="radiogroup" aria-label={`Opciones del ejercicio ${i + 1}`} className={`grid gap-2 mt-2 ${figuras ? 'sm:grid-cols-2' : largas ? '' : 'sm:grid-cols-2'}`}>
      {p.ops.map((o, j) => {
        const sel = valor === j
        const correcta = marcar && j === p.correcta
        const mal = enviado && sel && j !== p.correcta
        return (
          <button
            key={j}
            type="button"
            role="radio"
            aria-checked={sel}
            disabled={enviado}
            onClick={() => fijar(i, j)}
            className={`text-left min-w-0 overflow-x-auto rounded border px-3 py-2 ${
              correcta ? 'border-emerald-600 bg-emerald-50' : mal ? 'border-red-600 bg-red-50' : sel ? 'border-hall-navy bg-hall-navy/5 ring-1 ring-hall-navy' : 'border-hall-navy/20 bg-white hover:border-hall-gold'
            }`}
          >
            <span dangerouslySetInnerHTML={{ __html: o }} />
          </button>
        )
      })}
    </div>
  )
}

function Codigo({ p, i, valor, fijar, enviado, ok, profe }) {
  const [salida, setSalida] = useState('')
  const tab = (ev) => {
    if (ev.key !== 'Tab') return
    ev.preventDefault()
    const t = ev.target
    const a = t.selectionStart
    fijar(i, t.value.slice(0, a) + '    ' + t.value.slice(t.selectionEnd))
    requestAnimationFrame(() => { t.selectionStart = t.selectionEnd = a + 4 })
  }
  return (
    <div className="mt-2">
      <textarea
        value={valor ?? ''}
        onChange={(ev) => fijar(i, ev.target.value)}
        onKeyDown={tab}
        readOnly={enviado}
        data-sol={profe ? p.valor : undefined}
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        rows={Math.max(6, String(valor ?? '').split('\n').length + 1)}
        aria-label={`Tu código, ejercicio ${i + 1}`}
        className={`w-full font-mono text-sm leading-6 p-3 rounded border bg-hall-dark text-hall-cream ${enviado ? (ok ? 'border-emerald-600' : 'border-red-600') : 'border-hall-navy/25'}`}
      />
      {!enviado && (
        <button type="button" onClick={() => { try { setSalida(p.probar(valor ?? '')) } catch (err) { setSalida(String(err)) } }} className="mt-2 text-sm font-semibold text-hall-navy border border-hall-navy/25 rounded px-3 py-1.5 hover:border-hall-gold">
          ▶ Probar con un ejemplo
        </button>
      )}
      {salida && <div className="mt-2 text-sm" dangerouslySetInnerHTML={{ __html: salida }} />}
    </div>
  )
}

// Tablas de pistas (Lógica 1): cada toque cambia vacío → ✕ → ✓ → vacío.
// Las de borrador no se califican; la de "resolver" guarda qué columna tiene ✓ en cada fila.
function tocarCasilla(ev, p, i, enviado, fijar) {
  const td = ev.target.closest('td.m')
  if (!td) return
  const resolver = td.closest('.resolver')
  if (resolver && enviado) return
  const est = td.classList.contains('x') ? 'v' : td.classList.contains('v') ? '' : 'x'
  td.classList.remove('x', 'v')
  if (est) td.classList.add(est)
  td.textContent = est === 'x' ? '✕' : est === 'v' ? '✓' : ''
  if (resolver && p.tipo === 'tabla') {
    const filas = [...resolver.querySelectorAll('tr')].slice(1)
    fijar(i, filas.map((tr) => [...tr.querySelectorAll('td.m.v')].map((c) => Number(c.dataset.c))))
  }
}

function PieGuardado({ guardado, examen }) {
  return (
    <p className="mt-4 text-xs text-hall-dark/55">
      {guardado === 'guardando' ? 'Guardando tu calificación…'
        : guardado === 'ok' ? 'Tu calificación quedó guardada en tu cuenta.'
        : guardado === 'error' ? 'No se pudo guardar en tu cuenta (revisa tu conexión); quedó guardada en este dispositivo.'
        : examen ? 'Tu mejor calificación se guarda en tu cuenta. Si apruebas, tu certificado se emite en ese momento.'
        : 'Tu mejor calificación se guarda en tu cuenta. Estos ejercicios son práctica: no cuentan para el certificado; el certificado se gana en el examen final.'}
    </p>
  )
}

export const Aviso = ({ children }) => <p className="mt-10 bg-white border border-hall-navy/10 rounded-lg p-5 text-sm text-hall-dark/70">{children}</p>
