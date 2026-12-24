// Catálogo de cursos que se venden y sus lecciones.
// Sale del taller de cursos con `node scripts/armar-catalogo.mjs` (no editar el .json a mano).
// El id de cada curso es el mismo de los botones de los PDF (/cursos/<id>/<NN>)
// y el mismo que se da en el panel de accesos.
import datos from './cursos.generado.json'

export const CURSOS = datos.cursos

export const cursoPorId = (id) => CURSOS.find((c) => c.id === id)

export const nombreCompleto = (c) => (c.rutaTitulo ? `${c.rutaTitulo} · Nivel ${c.nivel}: ${c.titulo}` : c.titulo)

// Para avisos: sin el título del nivel.
export const nombreCorto = (c) => (c.rutaTitulo ? `${c.rutaTitulo} Nivel ${c.nivel}` : c.titulo)

export const etiquetaLeccion = (n) => (n === 'guia' ? 'Anexo' : `Lección ${Number(n)}`)

// Lección con contenido listo para ver (al menos el video o una guía).
export const tieneContenido = (l) => l.archivos.length > 0

// Los cursos en borrador (producidos, sin aprobar) solo se listan a administradores
// y probadores, y en la página de prueba.
export const verBorradores = import.meta.env.DEV || import.meta.env.MODE === 'pruebas'

// Ruta del archivo en Storage (protegida por storage.rules con los accesos).
export const rutaArchivo = (cursoId, n, archivo) => `campus/cursos/${cursoId}/${n}/${archivo}`
