import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { sendPasswordResetEmail, signOut } from 'firebase/auth'
import { auth } from '../firebase.js'
import { useSesion, puedeVer } from '../auth/Sesion.jsx'
import { CURSOS, nombreCompleto } from '../config/cursos.js'
import { mensajeDeError } from '../auth/errores.js'
import { Tarjeta, Aviso, ajustesDeCorreo } from '../auth/Formulario.jsx'
import { Vitrina } from '../components/Vitrina.jsx'

const BotonSecundario = (props) => (
  <button
    {...props}
    className="text-sm border border-hall-navy/30 text-hall-navy px-4 py-2 rounded hover:border-hall-gold hover:text-hall-gold transition-colors disabled:opacity-60"
  />
)

export default function MiCuenta() {
  const { usuario, accesos, rol } = useSesion()
  const mios = CURSOS.filter((c) => accesos?.cursos?.[c.id])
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
      {nueva && <Aviso tipo="ok">¡Listo! Tu cuenta quedó creada.</Aviso>}
      <Aviso tipo={mensaje.tipo}>{mensaje.texto}</Aviso>

      <dl className="text-sm mb-6 space-y-2">
        <div>
          <dt className="font-semibold text-hall-navy">Correo</dt>
          <dd className="break-words [overflow-wrap:anywhere]">{usuario.email}</dd>
        </div>
      </dl>

      <div className="flex flex-wrap gap-3 mb-8">
        <BotonSecundario onClick={() => intentar(() => sendPasswordResetEmail(auth, usuario.email, ajustesDeCorreo()).catch(() => sendPasswordResetEmail(auth, usuario.email)), 'Te enviamos un enlace para cambiar tu contraseña. Si no lo ves, revisa la carpeta de spam o correo no deseado.')}>
          Cambiar contraseña
        </BotonSecundario>
      </div>

      <div className="mb-6">
        <h2 className="font-semibold text-hall-navy mb-2">Mis cursos</h2>
        {accesos?.suspendido ? (
          <p className="text-sm text-red-800">Tu cuenta está suspendida. Si crees que es un error, escríbenos.</p>
        ) : accesos?.todo ? (
          <p className="text-sm">Tu cuenta tiene abiertos <Link to="/cursos" className="font-semibold text-hall-navy underline">todos los cursos</Link>.</p>
        ) : mios.length ? (
          <ul className="space-y-1">
            {mios.filter((c) => puedeVer(accesos, c.id)).map((c) => (
              <li key={c.id}><Link to={`/cursos/${c.id}`} className="text-sm font-semibold text-hall-navy underline">{nombreCompleto(c)}</Link></li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-hall-dark/70">Aún no tienes cursos activos. <Link to="/cursos" className="underline text-hall-navy">Ver los cursos</Link>.</p>
        )}
        {rol === 'admin' && <p className="text-sm mt-3"><Link to="/admin" className="font-semibold text-hall-navy underline">Panel del manager</Link></p>}
      </div>

      <button onClick={salir} className="w-full bg-hall-navy text-white font-semibold py-3 rounded hover:bg-hall-dark transition-colors">
        Cerrar sesión
      </button>
    </Tarjeta>
    <Vitrina uid={usuario.uid} accesos={accesos} />
    </>
  )
}
