import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { verificar, fechaLarga } from '../datos/certificados.js'
import { cursoPorId } from '../config/cursos.js'

// Certificado Hall en carta horizontal (misma plantilla que cursos/*/certificado/certificado.html).
// Es público: quien tenga el folio lo ve. Para guardarlo en PDF: "Imprimir" → "Guardar como PDF".
const LEMA = {
  'logica-1-razonamiento': 'Pensar con lógica es aprender a resolver.',
  'logica-2-algoritmos': 'Un buen algoritmo siempre termina.',
  'logica-3-pseudocodigo': 'Lo que se piensa claro, se escribe claro.',
  'logica-4-python': 'Un error encontrado es un paso adelante.',
  'comprension-lectora': 'Primero lee, después contesta.',
  'comprension-lectora-2': 'Lee el original, no solo el resumen.',
  'gramatica-y-ortografia': 'El corrector sugiere, tú decides.',
  'caligrafia-1-cursiva': 'Despacio sale bonito; con práctica, sale rápido.',
  'caligrafia-2-gotica': 'Mismo ángulo, mismo ritmo.',
  'caligrafia-3-lettering': 'Baja grueso, sube fino.',
}

export default function Certificado() {
  const { folio } = useParams()
  const [c, setC] = useState(undefined)
  useEffect(() => {
    let vivo = true
    // Solo en desarrollo: /certificado/MUESTRA enseña el diseño con datos de ejemplo.
    if (import.meta.env.DEV && folio === 'MUESTRA') {
      setC({ folio: 'HALL-MUES-TRA2', nombre: 'Nombre de Ejemplo Con Apellidos Largos', curso: 'logica-1-razonamiento', titulo: 'Lógica para pensar mejor · Nivel 1: Lógica y razonamiento', calificacion: 19, total: 20, fecha: { seconds: Date.now() / 1000 } })
      return
    }
    verificar(folio).then((d) => vivo && setC(d)).catch(() => vivo && setC(null))
    return () => { vivo = false }
  }, [folio])

  if (c === undefined) return <p className="text-center py-24 text-hall-dark/60">Cargando…</p>
  if (!c) return (
    <section className="max-w-xl mx-auto px-4 py-16 text-center">
      <h1 className="font-serif text-3xl font-bold text-hall-navy">No encontramos ese certificado</h1>
      <p className="mt-3 text-hall-dark/70">Revisa el folio ({folio}) o búscalo en <Link to="/verificar" className="underline text-hall-navy">Verificar un certificado</Link>.</p>
    </section>
  )
  const curso = cursoPorId(c.curso)
  return (
    <section className="max-w-6xl mx-auto px-4 py-8 sm:py-12">
      <style>{CSS}</style>
      <div className="no-imprimir flex flex-wrap items-center gap-3 mb-5">
        <h1 className="font-serif text-2xl font-bold text-hall-navy mr-auto">Certificado Hall</h1>
        <button onClick={() => window.print()} className="bg-hall-navy text-white font-semibold rounded-lg px-5 py-2.5 hover:bg-hall-navy/90">Imprimir o guardar en PDF</button>
        <Link to={`/verificar/${c.folio}`} className="text-sm text-hall-navy underline">Comprobar folio</Link>
      </div>
      <Escalado>
        <Hoja c={c} ruta={curso ? `${curso.lecciones.filter((l) => l.n !== 'guia').length} lecciones` : ''} lema={LEMA[c.curso]} />
      </Escalado>
      <p className="no-imprimir mt-4 text-sm text-hall-dark/60">En el cuadro de impresión elige <b>Guardar como PDF</b>, tamaño carta y orientación horizontal.</p>
    </section>
  )
}

// La hoja mide 11 × 8.5 in (1056 × 816 px); en pantalla se escala al ancho disponible.
function Escalado({ children }) {
  const caja = useRef(null)
  const [k, setK] = useState(1)
  useLayoutEffect(() => {
    const medir = () => setK(Math.min(1, (caja.current?.clientWidth || 1056) / 1056))
    medir()
    const ro = new ResizeObserver(medir)
    ro.observe(caja.current)
    return () => ro.disconnect()
  }, [])
  return (
    <div ref={caja} className="caja-cert" style={{ height: 816 * k }}>
      <div className="escala-cert" style={{ transform: `scale(${k})` }}>{children}</div>
    </div>
  )
}

const Hoja = ({ c, ruta, lema }) => (
  <div className="cert">
    <svg className="fondo" viewBox="0 0 1100 850" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="cg1" x1="0" x2="1"><stop offset="0" stopColor="#13294b" stopOpacity="0.14" /><stop offset="1" stopColor="#13294b" stopOpacity="0.02" /></linearGradient>
        <linearGradient id="cg2" x1="0" x2="1"><stop offset="0" stopColor="#c9a227" stopOpacity="0.22" /><stop offset="1" stopColor="#c9a227" stopOpacity="0.03" /></linearGradient>
      </defs>
      <path d="M0,150 C250,60 520,40 760,120 C920,175 1020,170 1100,120 L1100,0 L0,0 Z" fill="url(#cg1)" />
      <path d="M0,215 C260,110 560,90 800,170 C950,220 1040,210 1100,180 L1100,140 C1030,185 930,190 780,140 C540,60 260,80 0,175 Z" fill="url(#cg2)" />
      <g fill="none" strokeLinecap="round">
        <path d="M40,120 C400,20 760,40 880,260 C960,410 900,620 760,850" stroke="#c9a227" strokeOpacity="0.35" strokeWidth="1.2" />
        <path d="M20,160 C380,60 790,70 910,290 C990,440 930,640 800,850" stroke="#13294b" strokeOpacity="0.18" strokeWidth="1" />
        <path d="M60,90 C430,0 800,30 940,240 C1030,390 990,620 870,850" stroke="#c9a227" strokeOpacity="0.25" strokeWidth="0.8" />
        <path d="M0,200 C360,110 820,110 960,320 C1040,450 1000,660 900,850" stroke="#13294b" strokeOpacity="0.12" strokeWidth="1.4" />
        <path d="M90,60 C470,-10 860,20 1000,230 C1080,360 1060,600 960,850" stroke="#c9a227" strokeOpacity="0.18" strokeWidth="2.2" />
      </g>
      <path d="M0,850 L0,760 C220,800 420,815 640,790 C800,772 940,800 1100,840 L1100,850 Z" fill="url(#cg1)" />
    </svg>
    <div className="marco" />
    <div className="contenido">
      <img className="logo" src="/certificado/logo.webp" alt="Logo Hall" />
      <div className="marca">DigitalHall Campus</div>
      <h2 className="titulo">Certificado <span>Hall</span></h2>
      <p className="otorga">DigitalHall Campus otorga el presente certificado a:</p>
      <div className="nombre">{c.nombre}</div>
      <p className="motivo">Por haber aprobado el examen final del curso:</p>
      <div className="curso">{c.titulo}</div>
      <p className="ruta">{ruta}</p>
      {lema && <p className="lema">“{lema}”</p>}
    </div>
    <div className="pie">
      <div className="dato"><div className="linea">{fechaLarga(c.fecha)}</div>Fecha</div>
      <div className="sello">
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <defs><path id="ccirc" d="M60,60 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0" /></defs>
          <text fontSize="8.4" letterSpacing="2.1" fill="#13294b" fontFamily="Segoe UI, Arial" fontWeight="600">
            <textPath href="#ccirc" startOffset="0">DIGITALHALL CAMPUS · CERTIFICADO HALL ·</textPath>
          </text>
        </svg>
        <img src="/certificado/logo.webp" alt="" />
      </div>
      <div className="dato"><div className="linea">{c.calificacion} de {c.total} aciertos</div>Calificación del examen final</div>
    </div>
    <div className="verificar">Folio: <b>{c.folio}</b> &nbsp;·&nbsp; Verifica este certificado en campus.digitalhall.com.mx/verificar</div>
  </div>
)

const CSS = `
.caja-cert { position: relative; width: 100%; max-width: 1056px; margin: 0 auto; box-shadow: 0 10px 30px rgba(19,41,75,.15); }
.escala-cert { width: 1056px; height: 816px; transform-origin: top left; }
.cert { position: relative; width: 1056px; height: 816px; overflow: hidden; background: #fbfaf6; color: #2b2f36;
  font-family: "Segoe UI", "Helvetica Neue", Arial, sans-serif; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.cert .fondo { position: absolute; inset: 0; width: 100%; height: 100%; }
.cert .marco { position: absolute; inset: 30px; border: 1.5px solid #c9a227; }
.cert .marco::after { content: ""; position: absolute; inset: 6px; border: .6px solid #e6cf7a; }
.cert .contenido { position: absolute; inset: 60px 96px 235px; display: flex; flex-direction: column; align-items: center; text-align: center; }
.cert .logo { width: 100px; height: auto; }
.cert .marca { margin-top: 6px; font-size: 13px; letter-spacing: .32em; text-transform: uppercase; color: #13294b; font-weight: 600; }
.cert .titulo { margin-top: 16px; font-family: Georgia, "Times New Roman", serif; font-size: 48px; color: #13294b; letter-spacing: .04em; line-height: 1.1; }
.cert .titulo span { color: #c9a227; }
.cert .otorga { margin-top: 16px; font-size: 18px; }
.cert .nombre { margin-top: 24px; max-width: 672px; font-family: Georgia, "Times New Roman", serif; font-size: 36px; font-weight: bold; color: #1f3d6b; line-height: 1.15; overflow-wrap: anywhere; }
.cert .motivo { margin-top: 24px; font-size: 18px; }
.cert .curso { margin-top: 8px; max-width: 730px; font-size: 21px; font-weight: 700; line-height: 1.25; }
.cert .ruta { margin-top: 6px; font-size: 15px; color: #8a8f98; }
.cert .lema { margin-top: auto; font-family: Georgia, serif; font-style: italic; font-size: 17px; color: #13294b; }
.cert .pie { position: absolute; left: 96px; right: 96px; bottom: 75px; display: flex; justify-content: space-between; align-items: flex-end; }
.cert .dato { width: 288px; text-align: center; font-size: 13px; color: #8a8f98; }
.cert .linea { font-size: 14px; color: #2b2f36; border-bottom: 1.2px solid #13294b; padding-bottom: 3px; margin-bottom: 5px; white-space: nowrap; }
.cert .sello { width: 120px; height: 120px; border-radius: 50%; border: 2px solid #c9a227; display: grid; place-items: center; position: relative; background: radial-gradient(circle, #fff 55%, #f6efd6 100%); }
.cert .sello::before { content: ""; position: absolute; inset: 5px; border-radius: 50%; border: .8px dashed #c9a227; }
.cert .sello img { width: 60px; }
.cert .sello svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.cert .verificar { position: absolute; bottom: 45px; left: 0; right: 0; text-align: center; font-size: 10.5px; color: #8a8f98; }
@media print {
  @page { size: 11in 8.5in; margin: 0; }
  body * { visibility: hidden; }
  .cert, .cert * { visibility: visible; }
  .caja-cert { position: fixed; inset: 0; box-shadow: none; max-width: none; height: auto !important; }
  .escala-cert { transform: none !important; }
  .cert { width: 11in; height: 8.5in; }
}
`
