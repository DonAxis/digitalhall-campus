// Piezas comunes de las pantallas de cuenta (entrar, registro, recuperar).
import { useState } from 'react'
export const Tarjeta = ({ titulo, subtitulo, children }) => (
  <section className="max-w-md mx-auto px-4 py-14 sm:py-20">
    <div className="bg-white rounded-lg border border-hall-navy/10 shadow-sm p-6 sm:p-8">
      <h1 className="font-serif text-3xl font-bold text-hall-navy mb-2">{titulo}</h1>
      {subtitulo && <p className="text-hall-dark/70 mb-6 break-words [overflow-wrap:anywhere]">{subtitulo}</p>}
      {children}
    </div>
  </section>
)

const claseInput =
  'w-full rounded border border-hall-navy/20 bg-white px-3 py-2.5 text-base focus:outline-none focus-visible:outline-none focus:ring-2 focus:ring-hall-gold focus:border-hall-gold'

// text-base (16 px) a propósito: con menos, el iPhone hace zoom al tocar el campo.
export const Campo = ({ etiqueta, ...props }) => {
  const [ver, setVer] = useState(false)
  const esContrasena = props.type === 'password'
  return (
    <label className="block mb-4">
      <span className="block text-sm font-semibold text-hall-navy mb-1">{etiqueta}</span>
      {esContrasena ? (
        <span className="relative block">
          <input {...props} type={ver ? 'text' : 'password'} className={`${claseInput} pr-20`} />
          <button
            type="button"
            onClick={() => setVer(!ver)}
            aria-pressed={ver}
            className="absolute inset-y-1 right-1 px-3 text-sm text-hall-navy/70 rounded hover:text-hall-navy hover:bg-hall-cream"
          >
            {ver ? 'Ocultar' : 'Mostrar'}
          </button>
        </span>
      ) : (
        <input {...props} className={claseInput} />
      )}
    </label>
  )
}

export const Boton = ({ children, ocupado, ...props }) => (
  <button
    {...props}
    disabled={ocupado || props.disabled}
    className="w-full bg-hall-navy text-white font-semibold py-3 rounded hover:bg-hall-dark transition-colors disabled:opacity-60"
  >
    {ocupado ? 'Un momento…' : children}
  </button>
)

export const Aviso = ({ tipo = 'error', children }) =>
  children ? (
    <p
      role={tipo === 'error' ? 'alert' : 'status'}
      className={`text-sm rounded px-3 py-2 mb-4 ${
        tipo === 'error' ? 'bg-red-50 text-red-800' : 'bg-green-50 text-green-800'
      }`}
    >
      {children}
    </p>
  ) : null

// Adónde regresan los enlaces de los correos (verificar y cambiar contraseña).
// El dominio debe estar en Firebase Auth → Configuración → Dominios autorizados.
export const ajustesDeCorreo = () => ({ url: `${window.location.origin}/entrar` })
