import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { sendPasswordResetEmail } from 'firebase/auth'
import { auth } from '../firebase.js'
import { mensajeDeError } from '../auth/errores.js'
import { Tarjeta, Campo, Boton, Aviso, ajustesDeCorreo } from '../auth/Formulario.jsx'

export default function Recuperar() {
  const [correo, setCorreo] = useState(useLocation().state?.correo ?? '')
  const [error, setError] = useState('')
  const [enviado, setEnviado] = useState(false)
  const [ocupado, setOcupado] = useState(false)

  const enviar = async (e) => {
    e.preventDefault()
    setError('')
    setOcupado(true)
    try {
      await sendPasswordResetEmail(auth, correo.trim(), ajustesDeCorreo()).catch((e) => (e?.code === 'auth/unauthorized-continue-uri' ? sendPasswordResetEmail(auth, correo.trim()) : Promise.reject(e)))
      setEnviado(true)
    } catch (err) {
      // Por seguridad no decimos si el correo tiene cuenta: solo avisamos de errores de forma.
      if (err.code === 'auth/user-not-found') setEnviado(true)
      else setError(mensajeDeError(err))
    }
    setOcupado(false)
  }

  return (
    <Tarjeta
      titulo="Recuperar contraseña"
      subtitulo="Te enviamos un correo con un enlace para crear una contraseña nueva."
    >
      {enviado ? (
        <>
          <Aviso tipo="ok">
            Si hay una cuenta con <strong className="break-words [overflow-wrap:anywhere]">{correo.trim()}</strong>, te llegará en unos minutos.
            Si no lo ves, <strong>revisa la carpeta de spam o correo no deseado</strong> y márcalo como «No es spam». El enlace vence en una hora.
          </Aviso>
          <Link to="/entrar" className="block text-center text-hall-navy underline hover:text-hall-gold">
            Volver a entrar
          </Link>
        </>
      ) : (
        <form onSubmit={enviar} noValidate>
          <Aviso>{error}</Aviso>
          <Campo etiqueta="Correo de tu cuenta" type="email" autoComplete="email" required value={correo} onChange={(e) => setCorreo(e.target.value)} />
          <Boton type="submit" ocupado={ocupado}>Enviar enlace</Boton>
          <p className="text-sm text-center mt-6">
            <Link to="/entrar" className="text-hall-navy underline hover:text-hall-gold">Volver a entrar</Link>
          </p>
        </form>
      )}
    </Tarjeta>
  )
}
