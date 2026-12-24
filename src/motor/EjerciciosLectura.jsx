// Motor único, flujo "lee y contesta" (Comprensión lectora 1 y 2):
// reglas → por cada texto: lectura con reloj (al tocar «Ya leí» o al acabarse el tiempo, el texto se oculta)
// → sus preguntas → revisión con el mensaje de cada error → siguiente texto → resultado con el error más frecuente.
import { useEffect, useMemo, useRef, useState } from 'react'
import { semillaNueva } from './azar.js'

const LETRAS = 'ABCDEFGH'

export function EjerciciosLectura({ gen, cursoId, esAdmin, mejor, registrar, pie }) {
  const [semilla, setSemilla] = useState(semillaNueva)
  const textos = useMemo(() => gen.intento(semilla), [gen, semilla])
  const total = textos.reduce((s, t) => s + t.preguntas.length, 0)
  const aprueba = gen.aprueba ?? Math.ceil(total * 0.9)
  const [fase, setFase] = useState('inicio') // inicio | lectura | preguntas | revisado | final
  const [i, setI] = useState(0)
  const [valores, setValores] = useState([])
  const [resultados, setResultados] = useState([]) // por texto: [{bien, error}]
  const [confirmar, setConfirmar] = useState(false)
  const [verRespuestas, setVerRespuestas] = useState(false)
  const [ahora, setAhora] = useState(Date.now())
  const fin = useRef(0)
  const arriba = useRef(null)
  const t = textos[i]
  const paq = `paq-${cursoId}`

  const subir = () => arriba.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  const leer = (k) => {
    setI(k)
    setConfirmar(false)
    fin.current = Date.now() + textos[k].seg * 1000
    setAhora(Date.now())
    setFase('lectura')
    subir()
  }
  const aPreguntas = () => {
    setValores(t.preguntas.map((q) => (q.tipo === 'multi' ? [] : q.tipo === 'opciones' ? null : '')))
    setFase('preguntas')
    subir()
  }

  // Reloj de lectura: al llegar a 0 oculta el texto y pasa a las preguntas.
  const aPreguntasRef = useRef(aPreguntas)
  aPreguntasRef.current = aPreguntas
  useEffect(() => {
    if (fase !== 'lectura') return
    const id = setInterval(() => {
      setAhora(Date.now())
      if (Date.now() >= fin.current) aPreguntasRef.current()
    }, 200)
    return () => clearInterval(id)
  }, [fase, i])

  const contestada = (q, v) => (q.tipo === 'multi' ? v.length > 0 : q.tipo === 'opciones' ? v !== null : String(v).trim() !== '')
  const faltan = fase === 'preguntas' ? t.preguntas.filter((q, k) => !contestada(q, valores[k])).length : 0

  const revisar = () => {
    if (faltan && !confirmar) return setConfirmar(true)
    const r = t.preguntas.map((q, k) => {
      const v = valores[k]
      let bien = false
      try { bien = contestada(q, v) && Boolean(q.revisa(v)) } catch (err) { console.warn(err) }
      return { bien, error: bien ? null : (contestada(q, v) ? q.error(v) : 'PRISA'), valor: v }
    })
    const todos = [...resultados]
    todos[i] = r
    setResultados(todos)
    setFase('revisado')
  }

  const siguiente = () => {
    if (i + 1 < textos.length) return leer(i + 1)
    setFase('final')
    registrar(resultados.flat().filter((r) => r.bien).length, total, aprueba)
    subir()
  }

  const otra = () => { setSemilla(semillaNueva()); setResultados([]); setI(0); setFase('inicio') }

  const resta = Math.max(0, fin.current - ahora)
  const s = Math.ceil(resta / 1000)
  const bienTotal = resultados.flat().filter((r) => r.bien).length
  const hechas = resultados.flat().length

  return (
    <section ref={arriba} className="mt-6 scroll-mt-4" aria-labelledby="titulo-ejercicios">
      <h2 id="titulo-ejercicios" className="sr-only">Ejercicios</h2>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 text-sm text-hall-dark/70 tabular-nums">
        {mejor !== null ? <p>Tu mejor calificación: <b className="text-hall-navy">{mejor} de {total}</b></p> : <span />}
        {fase !== 'inicio' && fase !== 'final' && <p>Llevas <b className="text-hall-navy">{bienTotal} de {hechas}</b> bien</p>}
      </div>

      {esAdmin && (
        <div className="flex flex-wrap items-center gap-3 mb-6 text-sm bg-hall-navy/5 border border-dashed border-hall-navy/30 rounded-lg px-4 py-3">
          <span className="font-semibold text-hall-navy">Modo profe</span>
          <span className="tabular-nums">Semilla {semilla}</span>
          <button onClick={() => setVerRespuestas((v) => !v)} className="underline hover:text-hall-gold">{verRespuestas ? 'Ocultar' : 'Ver'} respuestas</button>
          <button onClick={otra} className="underline hover:text-hall-gold">Otra semilla</button>
        </div>
      )}

      {fase === 'inicio' && (
        <div className="bg-white rounded-lg border border-hall-navy/10 p-6">
          <ul className="list-disc pl-5 space-y-1.5 text-hall-dark/85">
            <li>{textos.length} textos cortos y {total} preguntas en total.</li>
            <li>Primero lees el texto. Un reloj marca el tiempo de lectura; cuando toques «Ya leí» o se acabe el tiempo, <b>el texto se oculta</b>.</li>
            <li>Luego contestas sus preguntas de memoria y revisas: cada error te dice en qué te fallaste.</li>
            <li>Para aprobar necesitas <b>{aprueba} de {total}</b> (90 %).</li>
          </ul>
          <button onClick={() => leer(0)} className="presionable mt-5 bg-hall-gold text-hall-navy font-semibold px-6 py-3 rounded hover:brightness-105">Empezar</button>
        </div>
      )}

      {fase === 'lectura' && t && (
        <div className="bg-white rounded-lg border border-hall-navy/10 p-5 sm:p-6">
          <Cabecera t={t} i={i} n={textos.length} fase="Lectura" />
          <div className="flex justify-between text-sm text-hall-dark/70 tabular-nums mt-3">
            <span>Tiempo de lectura</span>
            <span className={s <= 5 ? 'text-red-700 font-semibold' : ''}>{s} s</span>
          </div>
          <div className="h-1.5 rounded-full bg-hall-navy/10 overflow-hidden mt-2 mb-5" aria-hidden="true">
            <div className={`h-full rounded-full ${resta / (t.seg * 1000) < 0.2 ? 'bg-red-600' : resta / (t.seg * 1000) < 0.5 ? 'bg-amber-500' : 'bg-emerald-600'}`} style={{ width: `${(resta / (t.seg * 1000)) * 100}%` }} />
          </div>
          <div className={paq}>
            <div className="lectura select-none" onCopy={(e) => e.preventDefault()} onContextMenu={(e) => e.preventDefault()}
              dangerouslySetInnerHTML={{ __html: t.lectura }} />
          </div>
          <p className="text-sm text-hall-dark/60 mt-4">Al tocar «Ya leí», el texto desaparece{t.datos ? ' y aparecen los datos' : ''}.</p>
          <button onClick={aPreguntas} className="presionable mt-3 bg-hall-gold text-hall-navy font-semibold px-6 py-3 rounded hover:brightness-105">Ya leí</button>
        </div>
      )}

      {(fase === 'preguntas' || fase === 'revisado') && t && (
        <div className="bg-white rounded-lg border border-hall-navy/10 p-5 sm:p-6">
          <Cabecera t={t} i={i} n={textos.length} fase={fase === 'revisado' ? 'Revisión' : 'Preguntas'} />
          {t.datos && <div className={`${paq} mt-3`}><div className="datos" dangerouslySetInnerHTML={{ __html: t.datos }} /></div>}
          <ol className="mt-4 space-y-6">
            {t.preguntas.map((q, k) => (
              <Pregunta key={`${i}-${k}`} q={q} k={k} valor={valores[k]} revisado={fase === 'revisado'} r={resultados[i]?.[k]}
                mensajes={gen.mensajes} marcar={verRespuestas} paq={paq}
                fijar={(v) => { const nv = [...valores]; nv[k] = v; setValores(nv); setConfirmar(false) }} />
            ))}
          </ol>
          {fase === 'preguntas' ? (
            <div className="mt-6">
              {confirmar && <p role="alert" className="text-sm text-amber-800 mb-2">Te falta{faltan > 1 ? 'n' : ''} {faltan} pregunta{faltan > 1 ? 's' : ''}. ¿Revisar de todos modos?</p>}
              <button onClick={revisar} className="presionable bg-hall-gold text-hall-navy font-semibold px-6 py-3 rounded hover:brightness-105">
                {confirmar ? 'Revisar de todos modos' : 'Revisar respuestas'}
              </button>
            </div>
          ) : (
            <button onClick={siguiente} className="presionable mt-6 bg-hall-navy text-white font-semibold px-6 py-3 rounded hover:bg-hall-dark">
              {i + 1 < textos.length ? 'Siguiente texto →' : 'Ver resultado'}
            </button>
          )}
        </div>
      )}

      {fase === 'final' && (() => {
        const errores = {}
        resultados.flat().forEach((r) => { if (!r.bien && r.error) errores[r.error] = (errores[r.error] || 0) + 1 })
        const peor = Object.entries(errores).sort((a, b) => b[1] - a[1])[0]
        const aprobo = bienTotal >= aprueba
        return (
          <div className={`rounded-lg border p-6 ${aprobo ? 'bg-emerald-50 border-emerald-600/30' : 'bg-white border-hall-navy/15'}`}>
            <p className="font-serif text-2xl font-bold text-hall-navy tabular-nums">
              {bienTotal} de {total} · {aprobo ? '¡Aprobaste la lección!' : `Necesitas ${aprueba} para aprobar`}
            </p>
            {peor ? (
              <p className="mt-3 text-sm bg-amber-50 border border-amber-200 rounded px-3 py-2">
                <b>Tu error más frecuente ({peor[1]} {peor[1] > 1 ? 'veces' : 'vez'}):</b> {gen.mensajes[peor[0]] || 'Vuelve a leer con calma antes de contestar.'}
              </p>
            ) : <p className="mt-3 text-sm">¡Sin errores!</p>}
            {gen.repaso && (() => {
              const fallidas = textos.flatMap((tx, a) => tx.preguntas.filter((_, b) => !resultados[a]?.[b]?.bien))
              const r = gen.repaso(fallidas, bienTotal)
              return r ? <div className="mt-3 text-sm" dangerouslySetInnerHTML={{ __html: r }} /> : null
            })()}
            <button onClick={otra} className="presionable mt-4 border border-hall-navy/30 text-hall-navy font-semibold px-5 py-2.5 rounded hover:border-hall-gold">
              {aprobo ? 'Practicar con otros textos' : 'Intentarlo otra vez'}
            </button>
          </div>
        )
      })()}
      {pie}
    </section>
  )
}

const Cabecera = ({ t, i, n, fase }) => (
  <p className="flex justify-between gap-3 text-sm font-semibold text-hall-navy/70">
    <span>Texto {i + 1} de {n} · {t.nombre}</span><span>{fase}</span>
  </p>
)

function Pregunta({ q, k, valor, fijar, revisado, r, mensajes, marcar, paq }) {
  const boton = (activo, ok, malo) =>
    `text-left rounded border px-3 py-2 transition-colors ${ok ? 'border-emerald-600 bg-emerald-50' : malo ? 'border-red-600 bg-red-50' : activo ? 'border-hall-gold bg-hall-gold/20' : 'border-hall-navy/20 bg-white hover:border-hall-gold'}`
  return (
    <li>
      <div className={`${paq} font-semibold text-hall-dark`} dangerouslySetInnerHTML={{ __html: `${k + 1}. ${q.html}` }} />
      {(q.tipo === 'opciones' || q.tipo === 'multi') && (
        <div className={`mt-2 grid gap-2 ${q.forma === 'toca' || q.forma === 'ldn' ? 'sm:grid-cols-3' : ''}`}>
          {q.tipo === 'multi' && !revisado && <p className="text-xs text-hall-dark/60">Puedes elegir varias.</p>}
          {q.ops.map((o, j) => {
            const activo = q.tipo === 'multi' ? valor?.includes(j) : valor === j
            const esOk = q.tipo === 'multi' ? q.correctas.includes(j) : j === q.correcta
            return (
              <button key={j} type="button" disabled={revisado}
                onClick={() => fijar(q.tipo === 'multi' ? (activo ? valor.filter((x) => x !== j) : [...valor, j]) : j)}
                className={boton(activo, (revisado || marcar) && esOk, revisado && activo && !esOk)}>
                {q.forma === 'mc' && <b className="mr-1.5">{LETRAS[j]})</b>}<span dangerouslySetInnerHTML={{ __html: o }} />
              </button>
            )
          })}
        </div>
      )}
      {(q.tipo === 'numero' || q.tipo === 'texto') && (
        <input value={valor ?? ''} disabled={revisado} onChange={(e) => fijar(e.target.value)} inputMode={q.tipo === 'numero' ? 'numeric' : 'text'} autoComplete="off"
          aria-label="Respuesta" className={`mt-2 w-40 rounded border px-3 py-2 text-base ${revisado ? (r?.bien ? 'border-emerald-600 bg-emerald-50' : 'border-red-600 bg-red-50') : 'border-hall-navy/20 focus:outline-none focus:ring-2 focus:ring-hall-gold'}`} />
      )}
      {marcar && !revisado && <p className="text-sm mt-1">Respuesta: <b>{q.solucion}</b></p>}
      {revisado && r && (
        <p className={`mt-2 text-sm rounded px-3 py-2 ${r.bien ? 'bg-emerald-50 text-emerald-900' : 'bg-red-50 text-red-900'}`}>
          {r.bien ? <>✔ ¡Bien! </> : <>✘ {mensajes[r.error] || ''} Correcta: <b dangerouslySetInnerHTML={{ __html: q.solucion }} />. </>}
          <span className="text-hall-dark/80" dangerouslySetInnerHTML={{ __html: q.explica }} />
        </p>
      )}
    </li>
  )
}
