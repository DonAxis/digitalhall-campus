import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../firebase.js'
import { useSesion } from '../auth/Sesion.jsx'
import { mensajeDeError } from '../auth/errores.js'
import { Tarjeta, Campo, Boton, Aviso } from '../auth/Formulario.jsx'
import { CUENTAS } from '../config/cuentas.js'

export default function Entrar() {
  const { usuario } = useSesion()
  const navigate = useNavigate()
  const volverA = useLocation().state?.volverA ?? '/mi-cuenta'
  const [correo, setCorreo] = useState('')
  const [contrasena, setContrasena] = useState('')
  const [error, setError] = useState('')
  const [ocupado, setOcupado] = useState(false)

  if (usuario) return <Navigate to={volverA} replace />

  const entrar = async (e) => {
    e.preventDefault()
    setError('')
    setOcupado(true)
    try {
      await signInWithEmailAndPassword(auth, correo.trim(), contrasena)
      navigate(volverA, { replace: true })
    } catch (err) {
      setError(mensajeDeError(err))
      setOcupado(false)
    }
  }

  return (
    <Tarjeta titulo="Entrar" subtitulo="Usa la misma cuenta de la Biblioteca HALL, si ya tienes una.">
      <form onSubmit={entrar} noValidate>
        <Aviso>{error}</Aviso>
        <Campo etiqueta="Correo" type="email" autoComplete="email" required value={correo} onChange={(e) => setCorreo(e.target.value)} />
        <Campo etiqueta="Contraseña" type="password" autoComplete="current-password" required value={contrasena} onChange={(e) => setContrasena(e.target.value)} />
        <p className="text-right text-sm -mt-2 mb-5">
          <Link to="/recuperar" state={{ correo }} className="text-hall-navy underline hover:text-hall-gold">
            ¿Olvidaste tu contraseña?
          </Link>
        </p>
        <Boton type="submit" ocupado={ocupado}>Entrar</Boton>
      </form>
      <p className="text-sm text-center text-hall-dark/70 mt-6">
        {CUENTAS.registroAbierto ? (
          <>¿No tienes cuenta? <Link to="/registro" className="text-hall-navy underline hover:text-hall-gold">Crea una</Link></>
        ) : (
          'El registro de alumnos abre muy pronto.'
        )}
      </p>
    </Tarjeta>
  )
}
