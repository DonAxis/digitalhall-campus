import { Routes, Route } from 'react-router-dom'
import { Header } from './components/Header.jsx'
import { Footer } from './components/Footer.jsx'
import { SesionProvider, SoloConSesion } from './auth/Sesion.jsx'
import Inicio from './pages/Inicio.jsx'
import NoEncontrado from './pages/NoEncontrado.jsx'
import Avances from './pages/Avances.jsx'
import Entrar from './pages/Entrar.jsx'
import Registro from './pages/Registro.jsx'
import Recuperar from './pages/Recuperar.jsx'
import MiCuenta from './pages/MiCuenta.jsx'
import Privacidad from './pages/Privacidad.jsx'

export default function App() {
  return (
    <SesionProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/avances" element={<Avances />} />
            <Route path="/avances/:curso" element={<Avances />} />
            <Route path="/entrar" element={<Entrar />} />
            <Route path="/registro" element={<Registro />} />
            <Route path="/recuperar" element={<Recuperar />} />
            <Route path="/mi-cuenta" element={<SoloConSesion><MiCuenta /></SoloConSesion>} />
            <Route path="/privacidad" element={<Privacidad />} />
            <Route path="*" element={<NoEncontrado />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </SesionProvider>
  )
}
