import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { cursoPorId, nombreCompleto } from '../config/cursos.js'
import { useSesion, puedeVer } from '../auth/Sesion.jsx'
import NoEncontrado from './NoEncontrado.jsx'
import { CursoNoActivo } from '../components/CursoNoActivo.jsx'
import { Ejercicios } from '../motor/Ejercicios.jsx'
import { armarExamen, tieneExamen } from '../motor/examen.js'
import { certificadoDe, emitir } from '../datos/certificados.js'
import { leerCalificaciones } from '../datos/calificaciones.js'
import { idEntrega, leerEntrega } from '../datos/entregas.js'
import { requisitoDe, textoRequisito } from '../config/requisitos.js'

// Examen final abierto: se presenta cuando se quiera (sin terminar las lecciones), solo con el curso pagado.
// Aprobarlo (90 %) emite el certificado Hall en ese momento, sin revisión del admin.
export default function Examen() {
  const { id } = useParams()
  const curso = cursoPorId(id)
  const { usuario, accesos, rol } = useSesion()
  const [certificado, setCertificado] = useState(undefined) // undefined: cargando · null: no tiene
  const [emitiendo, setEmitiendo] = useState('') // '' | emitiendo | error
  const [empezar, setEmpezar] = useState(false)
  const [cumple, setCumple] = useState(undefined) // requisito extra del curso: true/false (undefined: cargando)
  const [aprobado, setAprobado] = useState(null) // mejor intento aprobado guardado en la cuenta: { mejor, total }

  const abierto = curso && (puedeVer(accesos, curso.id) || rol === 'admin')
  useEffect(() => {
    if (!abierto || !usuario) return
    let vivo = true
    certificadoDe(usuario.uid, curso.id)
      .then((c) => vivo && setCertificado(c))
      .catch((err) => { console.warn(err); if (vivo) setCertificado(null) })
    const r = requisitoDe(curso.id)
    if (!r) setCumple(true)
    else leerEntrega(idEntrega(usuario.uid, curso.id, r.n))
      .then((e) => vivo && setCumple(e?.estado === 'aprobada'))
      .catch(() => vivo && setCumple(false))
    leerCalificaciones(usuario.uid)
      .then((n) => { const x = n[`${curso.id}_examen`]; if (vivo && x?.aprobado && x.mejor * 10 >= x.total * 9) setAprobado({ mejor: x.mejor, total: x.total }) })
      .catch(() => {})
    return () => { vivo = false }
  }, [abierto, usuario, curso?.id]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!curso || !tieneExamen(curso)) return <NoEncontrado />

  const requisito = requisitoDe(curso.id)
  const sacar = (calificacion, total) => {
    setEmitiendo('emitiendo')
    emitir({ usuario, curso: curso.id, titulo: nombreCompleto(curso), calificacion, total })
      .then((c) => { setCertificado(c); setEmitiendo('') })
      .catch((err) => { console.warn('No se pudo emitir el certificado', err); setEmitiendo('error') })
  }
  const alTerminar = ({ bien, total }) => {
    if (bien * 10 < total * 9) return
    setAprobado((a) => (a && a.mejor >= bien ? a : { mejor: bien, total }))
    if (!certificado && cumple) sacar(bien, total)
  }
  const falta = !certificado && aprobado && cumple === false
  const puedeSacar = !certificado && aprobado && cumple === true && !emitiendo && !empezar

  return (
    <section className="max-w-4xl mx-auto px-4 py-10 sm:py-14">
      <Link to={`/cursos/${curso.id}`} className="text-sm text-hall-navy/70 hover:text-hall-gold">← {curso.titulo}</Link>
      <p className="mt-6 text-sm uppercase tracking-widest text-hall-navy/60">Examen final</p>
      <h1 className="font-serif text-3xl sm:text-4xl font-bold text-hall-navy mt-1 mb-6">{curso.titulo}</h1>

      {!abierto ? (
        <CursoNoActivo curso={curso} />
      ) : (
        <>
          {certificado && <AvisoCertificado c={certificado} />}
          {emitiendo === 'emitiendo' && <p className="mb-6 bg-white border border-hall-navy/10 rounded-lg p-4 text-sm">Estamos preparando tu certificado…</p>}
          {falta && (
            <p className="mb-6 bg-amber-50 border border-amber-200 rounded-lg p-4 text-sm text-amber-900">
              Ya aprobaste el examen. Para tu certificado falta {textoRequisito(requisito, curso)}. Cuando la aprueben, vuelve aquí por tu certificado.
            </p>
          )}
          {puedeSacar && (
            <div className="mb-6 bg-hall-cream border border-hall-gold/50 rounded-lg p-5 flex flex-wrap items-center gap-4">
              <p className="flex-1 min-w-[14rem] font-semibold text-hall-navy">Ya cumples todo para tu certificado.</p>
              <button onClick={() => sacar(aprobado.mejor, aprobado.total)} className="bg-hall-navy text-white font-semibold rounded-lg px-5 py-2.5 hover:bg-hall-navy/90">Obtener mi certificado</button>
            </div>
          )}
          {emitiendo === 'error' && <p className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 text-sm text-red-800">Aprobaste, pero no se pudo guardar tu certificado. Revisa tu conexión y presenta el examen otra vez; si vuelve a pasar, escríbenos.</p>}

          {!empezar ? (
            <div className="bg-white border border-hall-navy/10 rounded-lg p-6 space-y-3">
              <p>Es un examen <b>abierto</b>: lo puedes presentar cuando quieras, aunque no hayas terminado las lecciones.</p>
              <p>Junta preguntas de todas las lecciones. <b>Apruebas con 90 % o más</b>.</p>
              <p>{certificado ? 'Ya tienes tu certificado; puedes volver a presentarlo para practicar.'
                : requisito ? `Para el certificado necesitas aprobar este examen y, además, ${textoRequisito(requisito, curso)}. El certificado lleva un folio que cualquiera puede verificar.`
                : 'Si apruebas, tu certificado Hall se emite en ese momento, con un folio que cualquiera puede verificar.'}</p>
              <p className="text-sm text-hall-dark/60">Si no lo pasas, puedes intentarlo otra vez. Al final te decimos qué lecciones repasar.</p>
              <button onClick={() => setEmpezar(true)} className="mt-2 bg-hall-navy text-white font-semibold rounded-lg px-6 py-3 hover:bg-hall-navy/90">Empezar el examen</button>
            </div>
          ) : (
            <Ejercicios
              cursoId={curso.id}
              n="examen"
              uid={usuario?.uid}
              esAdmin={rol === 'admin'}
              cargar={() => armarExamen(curso)}
              alTerminar={alTerminar}
            />
          )}
        </>
      )}
    </section>
  )
}

const AvisoCertificado = ({ c }) => (
  <div className="mb-6 bg-hall-cream border border-hall-gold/50 rounded-lg p-5 flex flex-wrap items-center gap-4">
    <div className="flex-1 min-w-[14rem]">
      <p className="font-semibold text-hall-navy">Tienes tu certificado Hall</p>
      <p className="text-sm text-hall-dark/70">Folio {c.folio} · {c.calificacion} de {c.total}</p>
    </div>
    <Link to={`/certificado/${c.folio}`} className="bg-hall-navy text-white font-semibold rounded-lg px-5 py-2.5 hover:bg-hall-navy/90">Ver mi certificado</Link>
  </div>
)
