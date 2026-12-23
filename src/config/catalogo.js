// Catálogo provisional (etapa 0). En la etapa 2 se mueve a Firestore.
//
// Campus gobierna todo. Los cursos se agrupan en "líneas":
//   - rutas: programas completos de varios niveles, cada nivel con su certificado.
//   - cursos cortos: temas sencillos de una sola pieza (nombre de la línea por decidir).
import datos from './cursos.generado.json'

// Avance real: sale de cursos.generado.json (scripts/armar-catalogo.mjs), así no se queda atrás.
const GEN = Object.fromEntries(datos.cursos.map((c) => [c.id, c]))
const avance = (id) => {
  const c = GEN[id]
  return c ? { conVideo: c.lecciones.filter((l) => l.archivos.includes('video.mp4')).length, total: c.lecciones.length } : undefined
}
const nivel = (n, id, titulo) => ({ n, titulo, estado: GEN[id] ? 'proximamente' : 'planeado', avance: avance(id) })
const corto = (id, extra) => ({ id, lecciones: GEN[id]?.lecciones.length, avance: avance(id), estado: 'proximamente', ...extra })

export const LINEAS = [
  {
    id: 'rutas',
    titulo: 'Rutas de aprendizaje',
    descripcion: 'Programas completos por niveles. Cada nivel se compra por separado y tiene su propio certificado.',
    cursos: [
      {
        id: 'logica',
        titulo: 'Lógica para pensar mejor',
        publico: 'Para cualquiera que quiera razonar con más claridad: del razonamiento paso a paso hasta programar en Python.',
        niveles: [
          nivel(1, 'logica-1-razonamiento', 'Lógica y razonamiento'),
          nivel(2, 'logica-2-algoritmos', 'Algoritmos y resolución de problemas'),
          nivel(3, 'logica-3-pseudocodigo', 'Pseudocódigo y diagramas de flujo'),
          nivel(4, 'logica-4-python', 'Programación en Python y depuración'),
        ],
      },
      {
        id: 'matematicas',
        titulo: 'Matemáticas Fundamentales',
        publico: 'Para jóvenes y adultos que quieren dominar por fin las operaciones básicas, sin tono infantil. De 15 años en adelante.',
        niveles: [
          nivel(1, 'matematicas-1-calculo-mental', 'Cálculo mental y tablas'),
          nivel(2, 'matematicas-2-fracciones-decimales-porcentajes', 'Fracciones, decimales y porcentajes'),
          nivel(3, 'matematicas-3-proporciones-y-graficas', 'Proporciones, regla de tres y gráficas'),
          nivel(4, 'matematicas-4-algebra-basica', 'Álgebra básica'),
        ],
      },
      {
        id: 'comprension-lectora',
        titulo: 'Comprensión lectora',
        lema: 'Deja de copiar: lee, entiende y contesta.',
        publico: 'Para universitarios que lo toman al mismo tiempo que su carrera.',
        niveles: [
          nivel(1, 'comprension-lectora', 'Comprensión lectora'),
          nivel(2, 'comprension-lectora-2', 'Lectura académica'),
        ],
      },
      {
        id: 'dibujo',
        titulo: 'Dibujo',
        publico: 'Para aprender a dibujar con lápiz y papel, desde cero. Cada entrega se sube como foto y se revisa.',
        niveles: [
          nivel(1, 'dibujo-1-fundamentos', 'Fundamentos'),
          nivel(2, 'dibujo-2-paisaje', 'Paisaje'),
          nivel(3, 'dibujo-3-rostros', 'Rostros'),
        ],
      },
      {
        id: 'caligrafia',
        titulo: 'Caligrafía',
        publico: 'Para mejorar tu letra de diario y aprender letra gótica y lettering. De 15 años en adelante.',
        niveles: [
          nivel(1, 'caligrafia-1-cursiva', 'Letra cursiva'),
          nivel(2, 'caligrafia-2-gotica', 'Letra gótica'),
          nivel(3, 'caligrafia-3-lettering', 'Lettering con plumón de pincel'),
        ],
      },
    ],
  },
  {
    id: 'cursos',
    titulo: 'Cursos',
    descripcion: 'Cursos de una sola pieza para mejorar una habilidad concreta. Cada uno tiene su propio certificado.',
    cursos: [
      corto('gramatica-y-ortografia', {
        titulo: 'Escribe sin errores',
        lema: 'El corrector sugiere, tú decides.',
        publico: 'Gramática y ortografía para exámenes, trabajos escritos y correos del trabajo.',
      }),
      corto('tecnicas-de-estudio', {
        titulo: 'Primero tú, luego la IA',
        lema: 'Aprende a estudiar en tiempos de IA.',
        publico: 'Para estudiar de verdad y usar la IA para practicar, no para que piense por ti.',
      }),
      corto('hidroponia', {
        titulo: 'Huertos en tu ventana',
        lema: 'Cultiva en casa, sin tierra.',
        publico: 'Hidroponía para tu casa: pocos sistemas bien explicados, de la semilla a la cosecha.',
      }),
      corto('microverdes', {
        titulo: 'Microverdes en tu ventana',
        lema: 'De la semilla al plato en pocos días.',
        publico: 'Un curso corto para cultivar microverdes en casa.',
      }),
      corto('ponle-precio', {
        titulo: 'Ponle precio a lo que haces',
        lema: 'Calcula tus costos antes de poner precio.',
        publico: 'Para quien hace y vende sus propios productos o trabajos a la medida.',
      }),
    ],
  },
]

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
const [a, m, d] = datos.generado.split('-').map(Number)
export const FECHA_AVANCE = `${d} de ${MESES[m - 1]} de ${a}`

export const ESTADOS = {
  disponible: 'Disponible',
  proximamente: 'Próximamente',
  planeado: 'En preparación',
}
