// Traduce los paquetes importados (formatos "receta", "logica" y "precio") al
// formato único de pregunta del motor:
//
//   { tema, html, explica, solucion, tipo: 'numero' | 'opciones' | 'codigo' | 'tabla' | 'orden', original, seg (flujo con reloj),
//     campos: [{ etiqueta, prefijo, sufijo, pista, valor }], ops, correcta,  (valor: la respuesta, solo para el modo profe)
//     inicial, revisa(valor) → true/false o { ok, detalle }, probar(src) → html }
//
// y un generador: { flujo ('lote' o 'reloj'), aprueba, columnas, intro, preparar(), intento(semilla), repaso(fallidas, aciertos) }.
import { mulberry32 } from './azar.js'
import { esCorrecta, leerNumero } from './respuesta.js'

const conteo = (fallidas) => {
  const c = {}
  fallidas.forEach((p) => { c[p.tema] = (c[p.tema] || 0) + 1 })
  return Object.entries(c).map(([t, k]) => `${t} (${k} ${k === 1 ? 'error' : 'errores'})`).join(', ')
}
const repasoPorTema = (fallidas) => (fallidas.length ? `<b>Para repasar:</b> ${conteo(fallidas)}. En cada ejercicio marcado está la explicación paso a paso.` : '')

// Algunos prototipos traen su propio campo ("$ <input>") dentro del enunciado.
function sinCampo(html) {
  const fila = html.match(/<div class="fila">([\s\S]*?)<input[^>]*>([\s\S]*?)<\/div>/)
  return fila ? { html: html.replace(fila[0], ''), prefijo: fila[1].trim(), sufijo: fila[2].trim() } : { html, prefijo: '', sufijo: '' }
}

function receta(mod) {
  return {
    aprueba: mod.APRUEBA,
    columnas: 2,
    intento(semilla) {
      const { TIPOS, RECETA, correcta, fmt } = mod.crear(mulberry32(semilla))
      const vistos = new Set()
      return RECETA.map((g) => {
        let e
        let k = 0
        do { e = g(); k++ } while (vistos.has(e.html) && k < 20)
        vistos.add(e.html)
        const f = sinCampo(e.html)
        const prefijo = e.pre ?? f.prefijo
        const sufijo = (e.post ?? f.sufijo).trim()
        return {
          tema: TIPOS[e.tipo], html: f.html, explica: e.resp, tipo: 'numero', ancho: e.ancho, original: e,
          campos: [{ prefijo, sufijo, pista: e.pista, valor: e.r }],
          solucion: `${prefijo}${fmt ? fmt(e.r) : e.r}${sufijo ? ' ' + sufijo : ''}`,
          revisa: (v) => (correcta ? correcta(e, v[0] ?? '') : esCorrecta(v[0], e.r)),
        }
      })
    },
    repaso: repasoPorTema,
  }
}

// Cada script externo se carga una sola vez, aunque lo pidan dos lecciones a la vez.
const scripts = {}
function cargarScript(src) {
  scripts[src] ||= new Promise((ok, mal) => {
    const s = document.createElement('script')
    s.src = src
    s.onload = ok
    s.onerror = () => { delete scripts[src]; mal(new Error(`No cargó ${src}`)) }
    document.head.appendChild(s)
  })
  return scripts[src]
}

function logica(mod) {
  const api = mod.crear()
  return {
    aprueba: mod.APRUEBA,
    columnas: 1,
    intro: api.INTRO,
    necesitaPython: Boolean(api.cargarPython),
    async preparar() {
      if (!api.cargarPython) return
      await cargarScript('https://cdn.jsdelivr.net/pyodide/v314.0.8/full/pyodide.js')
      await api.cargarPython()
    },
    intento(semilla) {
      return api.intento(semilla).map((e) => {
        const base = { tema: e.tipo, html: `<p class="preg">${e.preg}</p>${e.html || ''}`, explica: e.explica, original: e }
        if (e.codigo) {
          return {
            ...base, tipo: 'codigo', inicial: e.codigo.inicial, valor: e.codigo.solucion,
            solucion: `Una solución:${api.CODIGO(e.codigo.solucion)}`,
            revisa: (src) => api.revisaCodigo(e, src ?? ''),
            probar: (src) => {
              const p = e.codigo.pruebas[0]
              const r = api.py(src, p.entradas, p.extra)
              const con = p.entradas.length ? `los datos ${p.entradas.join(', ')}` : 'el ejemplo'
              return `<span class="nota-prueba">Con ${con} tu programa imprime:</span>` +
                (r.error ? `<div class="salida">${r.lineas.join('\n')}${r.lineas.length ? '\n' : ''}<span class="err">${api.errorEs(r)}</span></div>` : api.CAJA(r.lineas))
            },
          }
        }
        if (e.ops) {
          return {
            ...base, tipo: 'opciones', ops: e.ops, correcta: e.correcta,
            solucion: /<svg|<div/.test(String(e.ops[e.correcta])) ? 'la opción marcada en verde' : e.ops[e.correcta],
            revisa: (i) => i === e.correcta,
          }
        }
        if (e.tabla) {
          // Tabla de deducción (Lógica 1): en cada fila se marca ✓ en una sola columna.
          return {
            ...base, tipo: 'tabla', filas: e.tabla.length, solucion: String(e.solTxt || '').replace(/\.$/, ''), valor: e.tabla,
            revisa: (sel) => Array.isArray(sel) && e.tabla.every((c, i) => sel[i]?.length === 1 && sel[i][0] === c),
          }
        }
        const num = e.num ?? e.respuesta
        return {
          ...base, tipo: 'numero', campos: [{ valor: num }], solucion: String(num),
          revisa: (v) => { const x = leerNumero(v[0], { comaDecimal: true }); return x !== null && Math.abs(x - num) < 1e-9 },
        }
      })
    },
    repaso: (fallidas, aciertos) => (api.REPASO ? api.REPASO(fallidas.map((p) => p.original), aciertos) : repasoPorTema(fallidas)),
  }
}

function precio(mod) {
  const E = mod.motor
  return {
    aprueba: mod.APRUEBA,
    columnas: 2,
    intro: 'Puedes usar calculadora, pero estima antes cuánto debe dar. Escribe las cantidades con punto decimal (por ejemplo, 12.50); el signo $ es opcional.',
    intento(semilla) {
      return E.intentoLeccion(mod.leccion, semilla).map((e) => {
        const base = { tema: e.tema + (e.repaso ? ` · repaso de la lección ${e.lec}` : ''), html: `<p class="preg">${e.html}</p>`, explica: e.resp, original: e }
        if (e.ops) return { ...base, tipo: 'opciones', ops: e.ops, correcta: e.c, solucion: e.ops[e.c], revisa: (i) => E.califica(e, [i ?? -1]) }
        return {
          ...base, tipo: 'numero', ancho: e.campos.length > 1,
          campos: e.campos.map((c) => ({ etiqueta: c.l, prefijo: c.u === '$' ? '$' : '', sufijo: c.u !== '$' ? c.u : '', valor: c.r })),
          solucion: e.campos.map((c) => (c.l ? c.l + ': ' : '') + (c.u === '$' ? E.m(c.r) : `${c.r} ${c.u}`)).join(' · '),
          revisa: (v) => E.califica(e, e.campos.map((_, k) => v[k] ?? '')),
        }
      })
    },
    repaso(fallidas) {
      if (!fallidas.length) return ''
      const porLeccion = {}
      fallidas.forEach((p) => { (porLeccion[p.original.lec] ||= new Set()).add(p.original.tema) })
      return '<b>Para repasar:</b> ' + Object.keys(porLeccion).sort((a, b) => a - b)
        .map((k) => `lección ${k}, «${E.TITULOS[k]}» (${[...porLeccion[k]].join(', ')})`).join('; ') + '. En cada ejercicio marcado está la cuenta paso a paso.'
    },
  }
}

// Hidroponía y Microverdes: una pregunta a la vez, cada una con su tiempo (mc 45 s, vf 35, ordenar 60, número 90).
function huerto(mod) {
  const api = mod.crear()
  const { CONF } = api
  return {
    flujo: 'reloj',
    titulo: CONF.titulo,
    msjOk: CONF.msjOk,
    msjNo: CONF.msjNo,
    intento(semilla) {
      return api.intento(semilla).map((e) => {
        const base = { tema: e.nombre, html: `${e.dibujo || ''}<p class="preg">${e.p}</p>`, explica: e.e, seg: e.seg, leccion: e.leccion, original: e }
        if (e.tipo === 'mc') return { ...base, tipo: 'opciones', ops: e.vis, correcta: e.okVis, vf: Boolean(e.vf), solucion: e.vis[e.okVis], revisa: (i) => i === e.okVis }
        if (e.tipo === 'num') {
          const tol = e.tol != null ? e.tol : Math.max(0.01, Math.abs(e.ok) * 0.02)
          return {
            ...base, tipo: 'numero', campos: [{ sufijo: e.unidad || '', valor: e.ok }],
            solucion: api.fmt(e.ok) + (e.unidad ? ' ' + e.unidad : ''),
            revisa: (v) => { const x = api.leeNum(v?.[0] ?? ''); return Number.isFinite(x) && Math.abs(x - e.ok) <= tol },
          }
        }
        return { ...base, tipo: 'orden', fichas: e.fichas, valor: e.pasos, solucion: e.pasos.join(' → '), revisa: (arr) => Array.isArray(arr) && arr.length === e.pasos.length && arr.every((x, k) => x === e.pasos[k]) }
      })
    },
    repaso: repasoPorTema,
  }
}

// Lógica 1, lección 1: opciones, verdadero o falso, ordenar pasos y casilla de la cuadrícula.
function pasos(mod) {
  const api = mod.crear()
  const sinRespuesta = (t) => String(t).replace(/^[^<]*<b>.*?<\/b>\.\s*/, '')
  return {
    aprueba: mod.APRUEBA,
    columnas: 1,
    intento(semilla) {
      return api.intento(semilla).map((e) => {
        const base = { tema: e.tipo, original: e }
        if (e.orden) {
          const fichas = [...e.html.matchAll(/<button class="op ficha">([\s\S]*?)<\/button>/g)].map((m) => m[1])
          return {
            ...base, tipo: 'orden', fichas, valor: e.orden, explica: '',
            html: e.html.slice(0, e.html.indexOf('</p>') + 4),
            solucion: e.orden.join(' → '),
            revisa: (v) => Array.isArray(v) && v.join('|') === e.orden.join('|'),
          }
        }
        if (e.casilla) {
          return {
            ...base, tipo: 'numero', html: e.html.replace(/<input[^>]*>/, ''), explica: sinRespuesta(e.resp), solucion: e.casilla,
            campos: [{ etiqueta: 'Casilla final', texto: true, largo: 2, pista: 'Ej. B3', valor: e.casilla }],
            revisa: (v) => String(v?.[0] ?? '').trim().toUpperCase() === e.casilla,
          }
        }
        const ops = e.ops || ['Verdadero', 'Falso']
        return {
          ...base, tipo: 'opciones', ops, correcta: e.ok, solucion: ops[e.ok],
          html: e.html.replace(/<div class="vf">[\s\S]*$/, ''), explica: e.explica ?? sinRespuesta(e.resp),
          revisa: (i) => i === e.ok,
        }
      })
    },
    repaso: repasoPorTema,
  }
}

const ADAPTADORES = { receta, logica, precio, huerto, pasos }

export function adaptar(mod) {
  const a = ADAPTADORES[mod.formato]
  if (!a) throw new Error(`Formato de paquete desconocido: ${mod.formato}`)
  return a(mod)
}
