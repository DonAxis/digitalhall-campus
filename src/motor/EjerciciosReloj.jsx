// Motor único, flujo "una a la vez con reloj" (Huertos, Microverdes; después gramática,
// técnicas, dibujo y caligrafía): pantalla de reglas → cada pregunta con su cuenta
// regresiva, sin poder regresar (si se acaba el tiempo, cuenta como no contestada)
// → resultado con la revisión de todas las preguntas.
// El reloj usa la hora real: salir de la pestaña no lo detiene.
import { useEffect, useMemo, useRef, useState } from 'react'
import { semillaNueva } from './azar.js'
import { Campos, Opciones } from './Ejercicios.jsx'

const quitarEtiquetas = (h) => String(h ?? '').replace(/<svg[\s\S]*?<\/svg>/g, '[dibujo]').replace(/<[^>]+>/g, '')

export function EjerciciosReloj({ gen, cursoId, esAdmin, mejor, registrar, pie }) {
  const [semilla, setSemilla] = useState(semillaNueva)
  const preguntas = useMemo(() => gen.intento(semilla), [gen, semilla])
  const total = preguntas.length
  const aprueba = gen.aprueba ?? Math.ceil(total * 0.9)
  const [fase, setFase] = useState('inicio') // inicio | pregunta | final
  const [i, setI] = useState(0)
  const [valor, setValor] = useState(null)
  const [respuestas, setRespuestas] = useState([])
  const [verRespuestas, setVerRespuestas] = useState(false)
  const [ahora, setAhora] = useState(Date.now())
  const fin = useRef(0)
  const arriba = useRef(null)
  const paq = `paq-${cursoId}`
  const p = preguntas[i]

  const empezarPregunta = (k) => {
    setI(k)
    setValor(preguntas[k].tipo === 'numero' || preguntas[k].tipo === 'orden' ? [] : null)
    fin.current = Date.now() + preguntas[k].seg * 1000
    setAhora(Date.now())
    setFase('pregunta')
    arriba.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const listo = p && (p.tipo === 'opciones' || p.tipo === 'tocar' ? valor !== null : p.tipo === 'orden' ? valor?.length === p.fichas.length : String(valor?.[0] ?? '').trim() !== '')

  const avanzar = (sinTiempo) => {
    const contestada = !sinTiempo || listo
    let bien = false
    if (contestada) { try { bien = Boolean(p.revisa(valor)) } catch (err) { console.warn(err) } }
    const nuevas = [...respuestas, { valor: contestada ? valor : null, bien, sinTiempo: sinTiempo && !listo }]
    setRespuestas(nuevas)
    if (i + 1 < total) empezarPregunta(i + 1)
    else {
      setFase('final')
      registrar(nuevas.filter((r) => r.bien).length, total, aprueba)
      arriba.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  // Reloj: revisa cada 200 ms; al llegar a 0 pasa a la siguiente.
  const avanzarRef = useRef(avanzar)
  avanzarRef.current = avanzar
  useEffect(() => {
    if (fase !== 'pregunta') return
    const t = setInterval(() => {
      setAhora(Date.now())
      if (Date.now() >= fin.current) avanzarRef.current(true)
    }, 200)
    return () => clearInterval(t)
  }, [fase, i])

  const otra = (s = semillaNueva()) => { setSemilla(s); setRespuestas([]); setI(0); setFase('inicio') }

  const segs = preguntas.map((q) => q.seg)
  const resta = Math.max(0, fin.current - ahora)
  const s = Math.ceil(resta / 1000)
  const bien = respuestas.filter((r) => r.bien).length

  return (
    <section ref={arriba} className="mt-6 scroll-mt-4" aria-labelledby="titulo-ejercicios">
      <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
        <h2 id="titulo-ejercicios" className="sr-only">Ejercicios</h2>
        {mejor !== null && <p className="text-sm text-hall-dark/70 tabular-nums">Tu mejor calificación: <b className="text-hall-navy">{mejor} de {total}</b></p>}
      </div>

      {esAdmin && (
        <div className="flex flex-wrap items-center gap-3 mb-6 text-sm bg-hall-navy/5 border border-dashed border-hall-navy/30 rounded-lg px-4 py-3">
          <span className="font-semibold text-hall-navy">Modo profe</span>
          <span className="tabular-nums">Semilla {semilla}</span>
          <button onClick={() => setVerRespuestas((v) => !v)} className="underline hover:text-hall-gold">{verRespuestas ? 'Ocultar' : 'Ver'} respuestas</button>
          <button onClick={() => otra()} className="underline hover:text-hall-gold">Otra semilla</button>
        </div>
      )}

      {fase === 'inicio' && (
        <div className="bg-white rounded-lg border border-hall-navy/10 p-6">
          <ul className="list-disc pl-5 space-y-1.5 text-hall-dark/85">
            <li>{total} preguntas, una a la vez. No puedes regresar.</li>
            <li>Cada pregunta tiene su tiempo: {Math.min(...segs) === Math.max(...segs) ? `${segs[0]} segundos` : `de ${Math.min(...segs)} a ${Math.max(...segs)} segundos`}. Si se acaba, pasa a la siguiente.</li>
            <li>Para aprobar necesitas <b>{aprueba} de {total}</b> (90 %).</li>
            {preguntas.some((q) => q.tipo === 'numero') && <li>En las preguntas con números, escribe solo la cifra (puedes usar punto o coma).</li>}
          </ul>
          <button onClick={() => empezarPregunta(0)} className="presionable mt-5 bg-hall-gold text-hall-navy font-semibold px-6 py-3 rounded hover:brightness-105">Empezar</button>
          {verRespuestas && (
            <ol className="mt-5 text-sm list-decimal pl-5 space-y-1">
              {preguntas.map((q, k) => <li key={k}>{quitarEtiquetas(q.html)} → <b dangerouslySetInnerHTML={{ __html: q.solucion }} /></li>)}
            </ol>
          )}
        </div>
      )}

      {fase === 'pregunta' && p && (
        <div className="bg-white rounded-lg border border-hall-navy/10 p-5 sm:p-6">
          <div className="flex justify-between text-sm text-hall-dark/70 tabular-nums">
            <span>Pregunta {i + 1} de {total}</span>
            <span className={s <= 10 ? 'text-red-700 font-semibold' : ''} aria-live={s <= 10 ? 'polite' : 'off'}>{s} s</span>
          </div>
          <div className="h-1.5 rounded-full bg-hall-navy/10 overflow-hidden mt-2 mb-5" aria-hidden="true">
            <div className={`h-full rounded-full ${s <= 10 ? 'bg-red-600' : 'bg-hall-gold'}`} style={{ width: `${(resta / (p.seg * 1000)) * 100}%` }} />
          </div>
          <p className="text-sm font-semibold text-hall-navy/60 mb-2">{p.tema}</p>
          <div className={`${paq} enunciado overflow-x-auto`} dangerouslySetInnerHTML={{ __html: p.html }} />
          {p.tipo === 'opciones' && <Opciones p={p} i={i} valor={valor} fijar={(_, v) => setValor(v)} enviado={false} marcar={verRespuestas} />}
          {p.tipo === 'numero' && <Campos p={p} i={i} valor={valor} fijar={(_, v) => setValor(v)} enviado={false} ok={false} profe={verRespuestas} />}
          {p.tipo === 'orden' && <Orden p={p} valor={valor} setValor={setValor} />}
          {p.tipo === 'tocar' && <Tocar p={p} valor={valor} setValor={setValor} marcar={verRespuestas} />}
          {verRespuestas && <p className="mt-3 text-sm">Respuesta: <b dangerouslySetInnerHTML={{ __html: p.solucion }} /></p>}
          <div className="mt-5">
            <button
              onClick={() => avanzar(false)}
              disabled={!listo}
              className="presionable bg-hall-gold text-hall-navy font-semibold px-6 py-3 rounded hover:brightness-105 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {i + 1 < total ? 'Siguiente' : 'Terminar'}
            </button>
          </div>
        </div>
      )}

      {fase === 'final' && (
        <div>
          <div className={`rounded-lg border p-5 mb-5 ${bien >= aprueba ? 'bg-emerald-50 border-emerald-600/30' : 'bg-white border-hall-navy/15'}`}>
            <p className="font-serif text-2xl font-bold text-hall-navy tabular-nums">
              {bien} de {total} · {bien >= aprueba ? '¡Aprobado!' : `Necesitas ${aprueba} para aprobar`}
            </p>
            <p className="mt-1 text-hall-dark/80">{bien >= aprueba ? gen.msjOk || '' : gen.msjNo || ''}</p>
            {(() => { const r = gen.repaso(preguntas.filter((_, k) => !respuestas[k]?.bien), bien); return r ? <div className="mt-3" dangerouslySetInnerHTML={{ __html: r }} /> : null })()}
            <button onClick={() => otra()} className="presionable mt-4 border border-hall-navy/30 text-hall-navy font-semibold px-5 py-2.5 rounded hover:border-hall-gold">
              {bien >= aprueba ? 'Practicar con otras preguntas' : 'Intentarlo otra vez'}
            </button>
          </div>
          <ol className={`${paq} space-y-3`}>
            {preguntas.map((q, k) => {
              const r = respuestas[k] || {}
              return (
                <li key={k} className={`bg-white rounded-lg border p-4 ${r.bien ? 'border-emerald-600/40' : 'border-red-600/40'}`}>
                  <p className="text-sm font-semibold text-hall-navy/60 mb-1">{k + 1}. {q.tema}</p>
                  <div className="enunciado overflow-x-auto" dangerouslySetInnerHTML={{ __html: q.html }} />
                  <p className="text-sm mt-1">
                    {r.bien ? <span className="text-emerald-700 font-semibold">✓ Correcto</span>
                      : r.valor === null || r.valor === undefined ? <span className="text-amber-700 font-semibold">⏱ {r.sinTiempo ? 'Sin tiempo' : 'Sin contestar'}</span>
                      : <span className="text-red-700 font-semibold">✗ Incorrecto</span>}
                    {r.valor !== null && r.valor !== undefined && <> · Tu respuesta: <span dangerouslySetInnerHTML={{ __html: textoRespuesta(q, r.valor) }} /></>}
                    {!r.bien && <> · Correcta: <b dangerouslySetInnerHTML={{ __html: q.solucion }} /></>}
                  </p>
                  <p className="explica text-sm mt-2 bg-hall-cream/70 rounded px-3 py-2" dangerouslySetInnerHTML={{ __html: q.explica }} />
                </li>
              )
            })}
          </ol>
        </div>
      )}
      {pie}
    </section>
  )
}

function textoRespuesta(q, v) {
  if (q.tipo === 'opciones') return q.ops[v] ?? ''
  if (q.tipo === 'orden') return v.join(' → ')
  if (q.tipo === 'tocar') return v === 'ninguno' ? 'No hay error' : q.palabras[v] ?? ''
  return `${v[0] ?? ''}${q.campos?.[0]?.sufijo ? ' ' + q.campos[0].sufijo : ''}`
}

// Ordenar pasos: se tocan las fichas en el orden correcto; "Borrar orden" empieza de nuevo.
export function Orden({ p, valor, setValor, enviado = false }) {
  const elegido = valor || []
  return (
    <div className="mt-2">
      <p className="text-sm text-hall-dark/60 mb-2">Toca los pasos en orden.</p>
      <div className="grid gap-2 sm:grid-cols-2">
        {p.fichas.map((f, k) => {
          const usada = elegido.includes(f)
          return (
            <button
              key={k}
              type="button"
              disabled={usada || enviado}
              onClick={() => setValor([...elegido, f])}
              className={`text-left rounded border px-3 py-2 ${usada ? 'border-hall-navy/10 bg-hall-cream/60 text-hall-dark/40' : 'border-hall-navy/20 bg-white hover:border-hall-gold'}`}
            >
              {f}
            </button>
          )
        })}
      </div>
      <div className="mt-3 rounded border border-dashed border-hall-navy/25 px-3 py-2 min-h-[2.75rem] text-sm">
        {elegido.length ? <ol className="list-decimal pl-5 space-y-0.5">{elegido.map((f, k) => <li key={k}>{f}</li>)}</ol> : <em className="text-hall-dark/50">Aquí aparece tu orden…</em>}
      </div>
      {elegido.length > 0 && !enviado && <button type="button" onClick={() => setValor([])} className="mt-2 text-sm underline">Borrar orden</button>}
    </div>
  )
}

// Tocar el error: cada palabra del texto es un botón; también se puede elegir "No hay error".
export function Tocar({ p, valor, setValor, marcar = false }) {
  const clase = (activo, sol) =>
    `rounded px-1 py-0.5 border transition-colors ${activo ? 'bg-hall-gold/40 border-hall-gold text-hall-navy' : 'border-transparent hover:bg-hall-cream'} ${marcar && sol ? 'ring-2 ring-emerald-600' : ''}`
  return (
    <div className="mt-2">
      <p className="text-lg leading-loose bg-hall-cream/50 rounded-lg px-3 py-2">
        {p.palabras.map((w, k) => (
          <span key={k}>
            <button type="button" aria-pressed={valor === k} onClick={() => setValor(k)} className={clase(valor === k, p.errores[k])}>{w}</button>{' '}
          </span>
        ))}
      </p>
      <button type="button" aria-pressed={valor === 'ninguno'} onClick={() => setValor('ninguno')}
        className={`mt-3 text-sm font-semibold px-4 py-2 rounded border ${valor === 'ninguno' ? 'bg-hall-gold/40 border-hall-gold text-hall-navy' : 'border-hall-navy/25 hover:border-hall-gold'} ${marcar && !p.errores.some(Boolean) ? 'ring-2 ring-emerald-600' : ''}`}>
        No hay error
      </button>
    </div>
  )
}
