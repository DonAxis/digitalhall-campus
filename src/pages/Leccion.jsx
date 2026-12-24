import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { cursoPorId, etiquetaLeccion, rutaArchivo, tieneContenido } from '../config/cursos.js'
import { useSesion, puedeVer } from '../auth/Sesion.jsx'
import { useGratis, esGratis, urlProtegida } from '../datos/campus.js'
import NoEncontrado from './NoEncontrado.jsx'
import { CursoNoActivo } from '../components/CursoNoActivo.jsx'
import { Ejercicios, tieneEjercicios } from '../motor/Ejercicios.jsx'
import { Entrega, tieneEntrega } from '../components/Entrega.jsx'

// Lección: pide sesión (la ruta va envuelta en SoloConSesion) y acceso al curso,
// salvo que la lección esté gratis. La protección real está en storage.rules.
export default function Leccion() {
  const { id, n } = useParams()
  const curso = cursoPorId(id)
  const leccion = curso?.lecciones.find((l) => l.n === n)
  const { accesos, rol, usuario } = useSesion()
  const gratis = useGratis()
  if (!curso || !leccion) return <NoEncontrado />
  if (gratis === null) return <p className="text-center py-24 text-hall-dark/60">Cargando…</p>

  const abierta = puedeVer(accesos, curso.id) || esGratis(gratis, curso.id, n) || rol === 'admin'
  const i = curso.lecciones.indexOf(leccion)
  const anterior = curso.lecciones[i - 1]
  const siguiente = curso.lecciones[i + 1]

  return (
    <section className="max-w-4xl mx-auto px-4 py-10 sm:py-14">
      <Link to={`/cursos/${curso.id}`} className="text-sm text-hall-navy/70 hover:text-hall-gold">← {curso.titulo}</Link>
      <p className="mt-6 text-sm uppercase tracking-widest text-hall-navy/60">{etiquetaLeccion(n)}</p>
      <h1 className="font-serif text-3xl sm:text-4xl font-bold text-hall-navy mt-1 mb-6">{leccion.titulo}</h1>

      {!abierta ? (
        <CursoNoActivo curso={curso} />
      ) : !tieneContenido(leccion) ? (
        <p className="bg-white border border-hall-navy/10 rounded-lg p-5">Esta lección está en preparación.</p>
      ) : (
        <Contenido key={`${id}/${n}`} curso={curso} leccion={leccion} usuario={usuario} esAdmin={rol === 'admin'} />
      )}

      <nav className="flex justify-between gap-4 mt-10 text-sm">
        {anterior ? <Link to={`/cursos/${curso.id}/${anterior.n}`} className="text-hall-navy hover:text-hall-gold">← {anterior.titulo}</Link> : <span />}
        {siguiente && <Link to={`/cursos/${curso.id}/${siguiente.n}`} className="text-right text-hall-navy hover:text-hall-gold">{siguiente.titulo} →</Link>}
      </nav>
    </section>
  )
}

function Contenido({ curso, leccion, usuario, esAdmin }) {
  const uid = usuario?.uid
  const tiene = (a) => leccion.archivos.includes(a)
  const ruta = (a) => rutaArchivo(curso.id, leccion.n, a)
  return (
    <>
      {tiene('video.mp4') && <Video ruta={ruta('video.mp4')} portada={tiene('portada.jpg') ? ruta('portada.jpg') : null} />}

      <div className="grid sm:grid-cols-2 gap-3 mt-6">
        {tiene('guia-celular.pdf') && <Descarga ruta={ruta('guia-celular.pdf')} nombre={`${leccion.titulo} (celular).pdf`} texto="Guía para celular" />}
        {tiene('guia-carta.pdf') && <Descarga ruta={ruta('guia-carta.pdf')} nombre={`${leccion.titulo} (carta).pdf`} texto="Guía para imprimir (carta)" />}
        {tiene('hoja-practica.pdf') && <Descarga ruta={ruta('hoja-practica.pdf')} nombre={`${leccion.titulo} (hoja de práctica).pdf`} texto="Hoja de práctica" />}
      </div>

      {tiene('mini-clase.mp4') && (
        <div className="mt-10">
          <h2 className="font-serif text-2xl font-bold text-hall-navy mb-3">Mini clase</h2>
          <Video ruta={ruta('mini-clase.mp4')} />
        </div>
      )}

      {tieneEjercicios(curso.id, leccion.n, leccion.archivos) ? (
        <Plegable titulo="Ejercicios">
          <Ejercicios cursoId={curso.id} n={leccion.n} uid={uid} esAdmin={esAdmin} archivos={leccion.archivos} />
        </Plegable>
      ) : leccion.n !== 'guia' && (
        <p className="mt-10 bg-white border border-hall-navy/10 rounded-lg p-5 text-sm text-hall-dark/70">
          <span className="font-semibold text-hall-navy">Ejercicios en línea:</span> llegan en la siguiente etapa de Campus. Mientras, practica con la guía.
        </p>
      )}

      {tieneEjercicios(curso.id, leccion.n, leccion.archivos) && tieneEntrega(curso.id) && usuario && (
        <Plegable titulo="Entrega con foto" id="entrega-leccion">
          <Entrega curso={curso} leccion={leccion} usuario={usuario} />
        </Plegable>
      )}
    </>
  )
}

// Los ejercicios empiezan cerrados. Se cargan al abrirlos la primera vez (ahí empieza a
// contar el tiempo) y al cerrarlos solo se ocultan: lo contestado no se pierde.
function Plegable({ titulo, children, id = 'ejercicios-leccion' }) {
  const [abierto, setAbierto] = useState(false)
  const [cargado, setCargado] = useState(false)
  return (
    <div className="mt-10">
      <button
        type="button"
        aria-expanded={abierto}
        aria-controls={id}
        onClick={() => { setAbierto((v) => !v); setCargado(true) }}
        className="w-full flex items-center justify-between gap-4 text-left bg-white border border-hall-navy/15 rounded-lg px-5 py-4 hover:border-hall-gold"
      >
        <span className="font-serif text-2xl font-bold text-hall-navy">{titulo} <span className="font-sans text-base font-normal text-hall-dark/70">{abierto ? '(ocultar)' : '(clic aquí)'}</span></span>
        <svg aria-hidden="true" viewBox="0 0 24 24" className={`w-6 h-6 shrink-0 text-hall-navy transition-transform motion-reduce:transition-none ${abierto ? 'rotate-90' : ''}`} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 5l7 7-7 7" />
        </svg>
      </button>
      <div id={id} hidden={!abierto}>{cargado && children}</div>
    </div>
  )
}

// Explica por qué falló un archivo: sin permiso no es lo mismo que sin conexión.
const textoDeError = (err) =>
  err?.code === 'storage/unauthorized' ? 'Campus no reconoció tu acceso a este archivo. Recarga la página; si sigue igual, avísanos.'
  : err?.code === 'storage/object-not-found' ? 'Este archivo todavía no está disponible. Avísanos para revisarlo.'
  : 'No se pudo cargar. Revisa tu conexión y vuelve a abrir la página.'

// Carga un archivo protegido con la sesión y lo libera al salir de la página.
function useArchivo(ruta) {
  const [estado, setEstado] = useState({ url: null, error: '' })
  useEffect(() => {
    if (!ruta) return
    let url = null
    let vivo = true
    urlProtegida(ruta)
      .then((u) => { url = u; if (vivo) setEstado({ url: u, error: '' }); else URL.revokeObjectURL(u) })
      .catch((err) => { console.warn(ruta, err); if (vivo) setEstado({ url: null, error: textoDeError(err) }) })
    return () => { vivo = false; if (url) URL.revokeObjectURL(url) }
  }, [ruta])
  return estado
}

function Video({ ruta, portada }) {
  const video = useArchivo(ruta)
  const imagen = useArchivo(portada)
  return (
    <div className="aspect-video bg-hall-dark rounded-lg overflow-hidden grid place-items-center">
      {video.url ? (
        <video src={video.url} poster={imagen.url || undefined} controls playsInline className="w-full h-full" />
      ) : (
        <p className="text-gray-300 text-sm px-4 text-center">
          {video.error || 'Cargando el video…'}
        </p>
      )}
    </div>
  )
}

function Descarga({ ruta, nombre, texto }) {
  const [ocupado, setOcupado] = useState(false)
  const [error, setError] = useState('')
  const bajar = async () => {
    setOcupado(true)
    setError('')
    try {
      const url = await urlProtegida(ruta)
      const a = document.createElement('a')
      a.href = url
      a.download = nombre
      document.body.appendChild(a)
      a.click()
      a.remove()
      setTimeout(() => URL.revokeObjectURL(url), 60000)
    } catch (err) {
      console.warn(ruta, err)
      setError(textoDeError(err))
    }
    setOcupado(false)
  }
  return (
    <button
      onClick={bajar}
      disabled={ocupado}
      className="text-left bg-white border border-hall-navy/15 rounded-lg px-4 py-3 hover:border-hall-gold disabled:opacity-60"
    >
      <span className="block font-semibold text-hall-navy">{ocupado ? 'Descargando…' : texto}</span>
      <span className="block text-xs text-hall-dark/60">{error || 'PDF'}</span>
    </button>
  )
}
