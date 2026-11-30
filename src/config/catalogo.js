// Catálogo provisional (etapa 0). En la etapa 2 se mueve a Firestore.
//
// Campus gobierna todo. Los cursos se agrupan en "líneas":
//   - rutas: programas completos de varios niveles, cada nivel con su certificado.
//   - cursos cortos: temas sencillos de una sola pieza (nombre de la línea por decidir).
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
          { n: 1, titulo: 'Lógica y razonamiento', estado: 'proximamente', avance: { conVideo: 4, total: 6 } },
          { n: 2, titulo: 'Algoritmos y resolución de problemas', estado: 'planeado' },
          { n: 3, titulo: 'Pseudocódigo y diagramas de flujo', estado: 'planeado' },
          { n: 4, titulo: 'Programación en Python y depuración', estado: 'planeado' },
        ],
      },
      {
        id: 'matematicas',
        titulo: 'Matemáticas Fundamentales',
        publico: 'Para jóvenes y adultos que quieren dominar por fin las operaciones básicas, sin tono infantil. De 15 años en adelante.',
        niveles: [
          { n: 1, titulo: 'Cálculo mental y tablas', estado: 'proximamente', avance: { conVideo: 4, total: 6 } },
          { n: 2, titulo: 'Fracciones, decimales y porcentajes', estado: 'planeado' },
          { n: 3, titulo: 'Proporciones, regla de tres y gráficas', estado: 'planeado' },
          { n: 4, titulo: 'Álgebra básica', estado: 'planeado' },
        ],
      },
    ],
  },
  {
    id: 'cursos',
    titulo: 'Cursos',
    descripcion: 'Cursos de una sola pieza para mejorar una habilidad concreta. Cada uno tiene su propio certificado.',
    cursos: [
      {
        id: 'comprension-lectora',
        titulo: 'Comprensión lectora',
        lema: 'Deja de copiar: lee, entiende y contesta.',
        publico: 'Para universitarios que lo toman al mismo tiempo que su carrera.',
        lecciones: 6,
        avance: { conVideo: 2, total: 6 },
        estado: 'proximamente',
      },
      {
        id: 'gramatica-y-ortografia',
        titulo: 'Escribe sin errores',
        lema: 'El corrector sugiere, tú decides.',
        publico: 'Gramática y ortografía para exámenes, trabajos escritos y correos del trabajo.',
        lecciones: 7,
        avance: { conVideo: 4, total: 7 },
        estado: 'proximamente',
      },
      {
        id: 'tecnicas-de-estudio',
        titulo: 'Primero tú, luego la IA',
        lema: 'Técnicas de estudio en tiempos de IA.',
        publico: 'Para estudiar de verdad y usar la IA para practicar, no para que piense por ti.',
        lecciones: 7,
        avance: { conVideo: 5, total: 7 },
        estado: 'proximamente',
      },
    ],
  },
]

// Avance real de la producción (lecciones con video terminado). Sale de
// administracion/avances.json: al entregar una lección, actualizar aquí y la fecha.
export const FECHA_AVANCE = '30 de noviembre de 2026'

export const ESTADOS = {
  disponible: 'Disponible',
  proximamente: 'Próximamente',
  planeado: 'En preparación',
}
