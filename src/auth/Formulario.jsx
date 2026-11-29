// Piezas comunes de las pantallas de cuenta (entrar, registro, recuperar).
export const Tarjeta = ({ titulo, subtitulo, children }) => (
  <section className="max-w-md mx-auto px-4 py-14 sm:py-20">
    <div className="bg-white rounded-lg border border-hall-navy/10 shadow-sm p-6 sm:p-8">
      <h1 className="font-serif text-3xl font-bold text-hall-navy mb-2">{titulo}</h1>
      {subtitulo && <p className="text-hall-dark/70 mb-6">{subtitulo}</p>}
      {children}
    </div>
  </section>
)

export const Campo = ({ etiqueta, ...props }) => (
  <label className="block mb-4">
    <span className="block text-sm font-semibold text-hall-navy mb-1">{etiqueta}</span>
    <input
      {...props}
      className="w-full rounded border border-hall-navy/20 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-hall-gold"
    />
  </label>
)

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
