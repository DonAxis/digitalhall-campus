import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { sendEmailVerification, sendPasswordResetEmail, signOut } from 'firebase/auth'
import { auth } from '../firebase.js'
import { useSesion } from '../auth/Sesion.jsx'
import { mensajeDeError } from '../auth/errores.js'
import { Tarjeta, Aviso, ajustesDeCorreo } from '../auth/Formulario.jsx'
import { VitrinaEjemplo } from '../components/VitrinaEjemplo.jsx'

const BotonSecundario = (props) => (
  <button
    {...props}
    className="text-sm border border-hall-navy/30 text-hall-navy px-4 py-2 rounded hover:border-hall-gold hover:text-hall-gold transition-colors disabled:opacity-60"
  />
)

export default function MiCuenta() {
  const { usuario } = useSesion()
  const navigate = useNavigate()
  const nueva = useLocation().state?.nueva
  const [mensaje, setMensaje] = useState({ tipo: 'ok', texto: '' })

  const intentar = async (accion, textoOk) => {
    try {
      await accion()
      setMensaje({ tipo: 'ok', texto: textoOk })
    } catch (err) {
      setMensaje({ tipo: 'error', texto: mensajeDeError(err) })
    }
  }

  const salir = async () => {
    await signOut(auth)
    navigate('/', { replace: true })
  }

  return (
    <>
    <Tarjeta titulo="Mi cuenta" subtitulo={usuario.displayName ? `Hola, ${usuario.displayName}.` : 'Hola.'}>
      {nueva && <Aviso tipo="ok">¡Listo! Tu cuenta quedó creada. Te enviamos un correo para confirmar tu dirección.</Aviso>}
      <Aviso tipo={mensaje.tipo}>{mensaje.texto}</Aviso>

      <dl className="text-sm mb-6 space-y-2">
        <div>
          <dt className="font-semibold text-hall-navy">Correo</dt>
          <dd className="break-words [overflow-wrap:anywhere]">{usuario.email}</dd>
        </div>
        <div>
          <dt className="font-semibold text-hall-navy">Estado del correo</dt>
          <dd>{usuario.emailVerified ? '✓ Confirmado' : 'Sin confirmar: revisa tu bandeja y el correo no deseado.'}</dd>
        </div>
      </dl>

      <div className="flex flex-wrap gap-3 mb-8">
        {!usuario.emailVerified && (
          <BotonSecundario onClick={() => intentar(() => sendEmailVerification(usuario, ajustesDeCorreo()), 'Te reenviamos el correo de confirmación.')}>
            Reenviar confirmación
          </BotonSecundario>
        )}
        <BotonSecundario onClick={() => intentar(() => sendPasswordResetEmail(auth, usuario.email, ajustesDeCorreo()), 'Te enviamos un enlace para cambiar tu contraseña.')}>
          Cambiar contraseña
        </BotonSecundario>
      </div>

      <p className="text-sm text-hall-dark/70 mb-6">Tus cursos aparecerán aquí cuando abran las inscripciones.</p>

      <button onClick={salir} className="w-full bg-hall-navy text-white font-semibold py-3 rounded hover:bg-hall-dark transition-colors">
        Cerrar sesión
      </button>
    </Tarjeta>
    <VitrinaEjemplo />
    </>
  )
}
