import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth'
import { auth } from '../firebase.js'
import { useSesion } from '../auth/Sesion.jsx'
import { mensajeDeError } from '../auth/errores.js'
import { Tarjeta, Campo, Boton, Aviso } from '../auth/Formulario.jsx'
import { CUENTAS } from '../config/cuentas.js'

// PENDIENTE (cuando exista la base de Firestore de Campus):
// guardar en el perfil aceptaPromos, avisoVersion, fecha de aceptación y,
// si es menor de 18, el nombre y el correo del tutor + correo de autorización.
// Ver "PARA-LA-PLATAFORMA" en administracion/aviso-de-privacidad.md.

export default function Registro() {
  const { usuario } = useSesion()
  const navigate = useNavigate()
  const [f, setF] = useState({ nombre: '', correo: '', correo2: '', contrasena: '', repetir: '', acepta: false, promos: false })
  const [error, setError] = useState('')
  const [ocupado, setOcupado] = useState(false)
  const cambiar = (campo) => (e) =>
    setF({ ...f, [campo]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

  if (!CUENTAS.registroAbierto) {
    return (
      <Tarjeta titulo="Crear cuenta" subtitulo="El registro de alumnos abre muy pronto.">
        <Link to="/" className="text-hall-navy underline hover:text-hall-gold">Volver al inicio</Link>
      </Tarjeta>
    )
  }
  if (usuario) return <Navigate to="/mi-cuenta" replace />

  const registrar = async (e) => {
    e.preventDefault()
    setError('')
    if (!f.nombre.trim()) return setError('Escribe tu nombre.')
    // No se manda correo de confirmación: escribirlo dos veces evita que un error de dedo
    // deje al alumno sin poder recuperar su contraseña. Puede confirmarlo en Mi cuenta.
    if (f.correo.trim().toLowerCase() !== f.correo2.trim().toLowerCase()) return setError('Los dos correos no son iguales.')
    if (f.contrasena.length < CUENTAS.largoMinimoContrasena)
      return setError(`La contraseña debe tener al menos ${CUENTAS.largoMinimoContrasena} caracteres.`)
    if (f.contrasena !== f.repetir) return setError('Las dos contraseñas no son iguales.')
    if (!f.acepta) return setError('Para crear la cuenta necesitas aceptar el Aviso de privacidad.')
    setOcupado(true)
    try {
      const { user } = await createUserWithEmailAndPassword(auth, f.correo.trim(), f.contrasena)
      await updateProfile(user, { displayName: f.nombre.trim() })
      navigate('/mi-cuenta', { replace: true, state: { nueva: true } })
    } catch (err) {
      setError(mensajeDeError(err))
      setOcupado(false)
    }
  }

  return (
    <Tarjeta titulo="Crear cuenta" subtitulo="Con esta cuenta también entras a la Biblioteca HALL.">
      {(import.meta.env.DEV || import.meta.env.MODE === 'pruebas') && (
        <Aviso tipo="ok">Página de prueba: las cuentas que crees aquí también sirven en el sitio real.</Aviso>
      )}
      <form onSubmit={registrar} noValidate>
        <Aviso>{error}</Aviso>
        <Campo etiqueta="Nombre completo (así saldrá en tu certificado)" autoComplete="name" required value={f.nombre} onChange={cambiar('nombre')} />
        <Campo etiqueta="Correo" type="email" autoComplete="email" required value={f.correo} onChange={cambiar('correo')} />
        <Campo etiqueta="Repite el correo" type="email" autoComplete="off" required value={f.correo2} onChange={cambiar('correo2')} />
        <Campo etiqueta={`Contraseña (mínimo ${CUENTAS.largoMinimoContrasena} caracteres)`} type="password" autoComplete="new-password" required value={f.contrasena} onChange={cambiar('contrasena')} />
        <Campo etiqueta="Repite la contraseña" type="password" autoComplete="new-password" required value={f.repetir} onChange={cambiar('repetir')} />
        <label className="flex gap-2 items-start text-sm mb-3">
          <input type="checkbox" className="mt-1" checked={f.acepta} onChange={cambiar('acepta')} />
          <span>
            He leído y acepto el{' '}
            <Link to="/privacidad" target="_blank" className="text-hall-navy underline hover:text-hall-gold">Aviso de privacidad</Link>.
          </span>
        </label>
        <label className="flex gap-2 items-start text-sm mb-6 text-hall-dark/80">
          <input type="checkbox" className="mt-1" checked={f.promos} onChange={cambiar('promos')} />
          <span>Quiero recibir promociones y avisos de cursos nuevos (opcional).</span>
        </label>
        <Boton type="submit" ocupado={ocupado}>Crear cuenta</Boton>
      </form>
      <p className="text-sm text-center text-hall-dark/70 mt-6">
        ¿Ya tienes cuenta? <Link to="/entrar" className="text-hall-navy underline hover:text-hall-gold">Entra</Link>
      </p>
    </Tarjeta>
  )
}
