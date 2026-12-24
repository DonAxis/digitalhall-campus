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

// Escribe sin errores: elige la forma, toca el error, ¿está bien escrita? y truco (una a la vez, con reloj).
function gramatica(mod) {
  const api = mod.crear()
  const linea = '<span style="display:inline-block;border-bottom:3px solid #c9a227;min-width:3.5em"></span>'
  return {
    flujo: 'reloj',
    aprueba: api.APRUEBA,
    intento(semilla) {
      return api.intento(semilla).map((e) => {
        const base = { tema: api.NOMBRE[e.t], explica: e.r, seg: api.TIEMPO[e.t], seccion: api.SECCION[e.s], original: e }
        if (e.t === 'B') {
          const hay = e.tk.some((x) => x.err)
          return {
            ...base, tipo: 'tocar', palabras: e.tk.map((x) => x.w), errores: e.tk.map((x) => x.err),
            html: `<p class="text-sm text-hall-dark/60">${e.c}</p><p class="preg">${e.ins || api.INS_B}</p>`,
            solucion: hay ? e.tk.filter((x) => x.err).map((x) => x.w).join(' ') : 'No hay error',
            revisa: (v) => (v === 'ninguno' ? !hay : Boolean(e.tk[v]?.err)),
          }
        }
        if (e.t === 'C') {
          const ops = [api.SI_C, api.NO_C], ok = e.ok ? 0 : 1
          return { ...base, tipo: 'opciones', vf: true, ops, correcta: ok, html: `<p class="preg">“${e.p}”</p>`, solucion: ops[ok], revisa: (i) => i === ok }
        }
        return {
          ...base, tipo: 'opciones', ops: e.ops, correcta: e.ok, solucion: e.ops[e.ok],
          html: `<p class="preg">${e.t === 'A' ? e.p.replace('___', linea) : e.p}</p>`, revisa: (i) => i === e.ok,
        }
      })
    },
    repaso(fallidas) {
      if (!fallidas.length) return ''
      const n = {}
      fallidas.forEach((q) => { const k = q.seccion || q.tema; n[k] = (n[k] || 0) + 1 })
      return `<p><b>Repasa en tu guía:</b> ${Object.entries(n).map(([k, c]) => `${k} (${c} ${c === 1 ? 'error' : 'errores'})`).join(', ')}. Abajo está la explicación de cada pregunta.</p>`
    },
  }
}

// Primero tú, luego la IA: opciones, verdadero o falso y ordenar pasos (una a la vez, con reloj).
function estudio(mod) {
  const api = mod.crear()
  return {
    flujo: 'reloj',
    aprueba: api.APRUEBA,
    intento(semilla) {
      return api.intento(semilla).map((e) => {
        const base = { tema: e.tipo, explica: e.e || '', seg: api.SEG, original: e }
        if (e.orden) {
          const fichas = [...e.html.matchAll(/<button class="op ficha">([\s\S]*?)<\/button>/g)].map((m) => m[1])
          return {
            ...base, tipo: 'orden', fichas, valor: e.orden, html: `<p class="preg">${e.p}</p>`, solucion: e.orden.join(' → '),
            revisa: (v) => Array.isArray(v) && v.join('|') === e.orden.join('|'),
          }
        }
        return { ...base, tipo: 'opciones', vf: e.ops.length === 2, ops: e.ops, correcta: e.ok, html: `<p class="preg">${e.p}</p>`, solucion: e.ops[e.ok], revisa: (i) => i === e.ok }
      })
    },
    repaso: repasoPorTema,
  }
}

// Comprensión lectora: cada texto se lee con reloj, se oculta y luego vienen sus preguntas.
// Cada respuesta equivocada trae el mensaje de su error (MENSAJES + etiquetaDe del prototipo).
function lectura(mod) {
  const api = mod.crear()
  const etiqueta = (q, v) => { try { return api.etiquetaDe(q, v) } catch { return 'PRISA' } }
  const pregunta = (q) => {
    const base = { forma: q.forma, html: q.p, explica: q.e || '', original: q }
    if (q.forma === 'mc' || q.forma === 'toca' || q.forma === 'ldn') {
      const ops = q.forma === 'ldn' ? api.LDN : q.ops.map((o) => o[0])
      return {
        ...base, tipo: 'opciones', ops, correcta: q.ok, solucion: ops[q.ok],
        revisa: (v) => v === q.ok, error: (v) => (v === null || v < 0 ? 'PRISA' : etiqueta(q, v)),
      }
    }
    if (q.forma === 'multi') {
      const clave = [...q.ok].sort().join()
      return {
        ...base, tipo: 'multi', ops: q.ops, correctas: q.ok, solucion: q.ok.map((j) => q.ops[j]).join(' · '),
        revisa: (v) => Array.isArray(v) && [...v].sort().join() === clave, error: () => q.otro || 'PRISA',
      }
    }
    const limpia = (t) => { let v = String(t ?? '').trim(); if (q.mayus) v = v.toUpperCase(); if (q.sinMayus) v = v.toLowerCase(); return v }
    return {
      ...base, tipo: q.forma === 'num' ? 'numero' : 'texto', solucion: String(q.ok),
      revisa: (t) => (q.forma === 'num' ? parseInt(String(t ?? '').trim(), 10) === q.ok : limpia(t) === q.ok),
      error: (t) => {
        if (String(t ?? '').trim() === '') return 'PRISA'
        if (q.forma === 'num') { const v = parseInt(String(t).trim(), 10); return Number.isNaN(v) ? 'PRISA' : etiqueta(q, v) }
        return etiqueta(q, q.mayus || q.sinMayus ? limpia(t) : String(t).trim())
      },
    }
  }
  return {
    flujo: 'lectura',
    aprueba: api.CFG.aprueba,
    mensajes: api.MENSAJES,
    intento(semilla) {
      return api.intento(semilla).map((f) => ({
        nombre: f.nombre, lectura: f.lectura.startsWith('<') ? f.lectura : `<p>${f.lectura}</p>`, datos: f.datos || '',
        seg: Math.ceil(api.tiempoLectura(f)), preguntas: f.preg.map(pregunta),
      }))
    },
  }
}

// Dibujo (cuestionario de concepto) y Caligrafía (opciones, verdadero o falso, ordenar y "compara" con letras dibujadas).
// Una a la vez, con reloj. La entrega con foto va aparte.
function datos(mod) {
  const D = mod.DATOS
  const revolver = (rnd, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a }
  const opciones = (rnd, tema, html, ops, ok, explica, seg = 45, fijas = false) => {
    const orden = fijas ? ops.map((_, i) => i) : revolver(rnd, ops.map((_, i) => i))
    const vis = orden.map((i) => ops[i]), c = orden.indexOf(ok)
    return { tema, tipo: 'opciones', vf: ops.length === 2, html, ops: vis, correcta: c, solucion: vis[c], explica, seg, revisa: (v) => v === c }
  }
  const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;')
  return {
    flujo: 'reloj',
    aprueba: 9,
    intento(semilla) {
      const rnd = mulberry32(semilla)
      if (D.quiz) {
        return revolver(rnd, D.quiz).slice(0, 10).map((q) => opciones(rnd, 'Preguntas de concepto', `<p class="preg">${esc(q.p)}</p>`, q.o.map(esc), q.c, esc(q.e || '')))
      }
      const todas = D.preguntas
      const comp = revolver(rnd, todas.filter((q) => q.t === 'compara')).slice(0, 1)
      const lista = revolver(rnd, comp.concat(revolver(rnd, todas.filter((q) => !comp.includes(q)))).slice(0, Math.min(D.n || 10, todas.length)))
      return lista.map((q) => {
        const html = `<p class="preg">${esc(q.q)}</p>`
        if (q.t === 'vf') return opciones(rnd, 'Verdadero o falso', html, ['Verdadero', 'Falso'], q.ok ? 0 : 1, '', 30, true)
        if (q.t === 'om') return opciones(rnd, 'Elige la respuesta', html, q.ops.map(esc), q.ok, '')
        if (q.t === 'compara') {
          const dibuja = (m) => { try { return mod.muestra(m) } catch { return esc(m.texto) } }
          return opciones(rnd, 'Compara', html, [`<b>A</b>${dibuja(q.a)}`, `<b>B</b>${dibuja(q.b)}`], q.ok === 'A' ? 0 : 1, '', 60, true)
        }
        const fichas = revolver(rnd, q.pasos)
        return { tema: 'Ordena', tipo: 'orden', html, fichas, valor: q.pasos, solucion: q.pasos.join(' → '), explica: '', seg: 60,
          revisa: (v) => Array.isArray(v) && v.join('|') === q.pasos.join('|') }
      })
    },
    repaso: repasoPorTema,
  }
}

const ADAPTADORES = { receta, logica, precio, huerto, pasos, gramatica, estudio, lectura, datos }

export function adaptar(mod) {
  const a = ADAPTADORES[mod.formato]
  if (!a) throw new Error(`Formato de paquete desconocido: ${mod.formato}`)
  return a(mod)
}
