// Aviso de privacidad. El texto está en src/config/aviso.md y los datos del
// responsable en src/config/responsable.js. Original con notas: administracion/aviso-de-privacidad.md.
import texto from '../config/aviso.md?raw'
import { RESPONSABLE, avisoCompleto } from '../config/responsable.js'

const DATOS = { NOMBRE: 'nombre', DOMICILIO: 'domicilio', CORREO: 'correo', FECHA: 'fecha' }

// Negritas y datos del responsable dentro de una línea.
function enLinea(linea, clave) {
  return linea.split(/(\*\*[^*]+\*\*|\{[A-Z]+\})/).map((t, i) => {
    const k = `${clave}-${i}`
    if (/^\{[A-Z]+\}$/.test(t)) {
      const v = RESPONSABLE[DATOS[t.slice(1, -1)]]
      return v ? <span key={k}>{v}</span> : <span key={k} className="bg-amber-100 text-amber-900 px-1 rounded">[dato pendiente]</span>
    }
    if (t.startsWith('**')) return <strong key={k} className="font-semibold text-hall-navy">{enLinea(t.slice(2, -2), k)}</strong>
    return t
  })
}

// Markdown sencillo: títulos (#, ##), listas (- y 1.) y párrafos.
function bloques(md) {
  const salida = []
  let lista = null
  md.split(/\r?\n/).forEach((l, i) => {
    const vineta = l.match(/^- (.*)/) || l.match(/^\d+\. (.*)/)
    if (vineta) {
      const tipo = l.startsWith('-') ? 'ul' : 'ol'
      if (!lista || lista.tipo !== tipo) salida.push((lista = { tipo, items: [] }))
      lista.items.push(vineta[1])
      return
    }
    lista = null
    if (l.startsWith('# ')) salida.push({ tipo: 'h1', t: l.slice(2) })
    else if (l.startsWith('## ')) salida.push({ tipo: 'h2', t: l.slice(3) })
    else if (l.trim()) salida.push({ tipo: 'p', t: l })
  })
  return salida.map((b, i) => {
    if (b.tipo === 'h1') return <h1 key={i} className="font-serif text-3xl sm:text-4xl font-bold text-hall-navy mb-6">{b.t}</h1>
    if (b.tipo === 'h2') return <h2 key={i} className="font-serif text-xl font-bold text-hall-navy mt-10 mb-3">{b.t}</h2>
    if (b.tipo === 'p') return <p key={i} className="mb-3 leading-relaxed">{enLinea(b.t, i)}</p>
    const Lista = b.tipo
    return (
      <Lista key={i} className={`mb-4 pl-6 space-y-1.5 leading-relaxed ${b.tipo === 'ul' ? 'list-disc' : 'list-decimal'}`}>
        {b.items.map((t, j) => <li key={j}>{enLinea(t, `${i}-${j}`)}</li>)}
      </Lista>
    )
  })
}

// En el sitio real no se muestra con huecos: hasta tener los datos sale el aviso provisional.
const verBorrador = import.meta.env.DEV || import.meta.env.MODE === 'pruebas'

export default function Privacidad() {
  if (!avisoCompleto() && !verBorrador) {
    return (
      <section className="max-w-3xl mx-auto px-4 py-16">
        <h1 className="font-serif text-3xl font-bold text-hall-navy mb-4">Aviso de privacidad</h1>
        <p className="text-hall-dark/70">Estamos terminando el aviso de privacidad. Se publicará aquí muy pronto.</p>
      </section>
    )
  }
  return <article className="max-w-3xl mx-auto px-4 py-12 sm:py-16 text-hall-dark/90">{bloques(texto)}</article>
}
