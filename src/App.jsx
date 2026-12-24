import { Routes, Route } from 'react-router-dom'
import { Header } from './components/Header.jsx'
import { IrArriba } from './components/IrArriba.jsx'
import { Footer } from './components/Footer.jsx'
import { SesionProvider, SoloConSesion, SoloAdmin } from './auth/Sesion.jsx'
import Inicio from './pages/Inicio.jsx'
import NoEncontrado from './pages/NoEncontrado.jsx'
import Avances from './pages/Avances.jsx'
import Entrar from './pages/Entrar.jsx'
import Registro from './pages/Registro.jsx'
import Recuperar from './pages/Recuperar.jsx'
import MiCuenta from './pages/MiCuenta.jsx'
import Privacidad from './pages/Privacidad.jsx'
import Cursos from './pages/Cursos.jsx'
import Curso from './pages/Curso.jsx'
import Leccion from './pages/Leccion.jsx'
import Admin from './pages/Admin.jsx'
import { VitrinaEjemplo } from './components/VitrinaEjemplo.jsx'
import { PruebaMotor } from './motor/PruebaMotor.jsx'

// Vista de la vitrina sin iniciar sesión: solo en la página de prueba y en local.
const verEjemplos = import.meta.env.DEV || import.meta.env.MODE === 'pruebas'

export default function App() {
  return (
    <SesionProvider>
      <IrArriba />
      <div className="min-h-[100dvh] flex flex-col">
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
            <Route path="/cursos" element={<Cursos />} />
            <Route path="/cursos/:id" element={<Curso />} />
            <Route path="/cursos/:id/:n" element={<SoloConSesion><Leccion /></SoloConSesion>} />
            <Route path="/admin" element={<SoloConSesion><SoloAdmin><Admin /></SoloAdmin></SoloConSesion>} />
            {import.meta.env.DEV && <Route path="/prueba-motor/:id/:n" element={<PruebaMotor />} />}
            {verEjemplos && <Route path="/ejemplo-vitrina" element={<div className="pt-14"><VitrinaEjemplo /></div>} />}
            <Route path="*" element={<NoEncontrado />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </SesionProvider>
  )
}
