// Retos de muestra de la portada ("Pruébalo ahora").
//
// Son preguntas escritas SOLO para la portada: nunca copiar aquí preguntas del
// banco de ejercicios de un curso (el repo es público).
// Regla de veracidad: cada respuesta y explicación debe ser correcta. Los
// textos de comprensión son ficción breve y se nota que lo son.
//
// Tipos:
//   numero   → el alumno escribe un número; `segundos` activa el reloj.
//   opciones → elige una; `correcta` es el índice.
//   lectura  → primero lee `texto`; al darle "Ya lo leí" el texto se oculta
//              y aparece la pregunta (igual que en el curso: "lee y contesta").
export const MUESTRAS = {
  matematicas: {
    curso: 'Matemáticas Fundamentales',
    instruccion: 'Resuélvelo mentalmente antes de que se acabe el tiempo.',
    preguntas: [
      { tipo: 'numero', segundos: 10, enunciado: '23 × 4', respuesta: 92, explicacion: '20 × 4 = 80 y 3 × 4 = 12. Juntos: 92.' },
      { tipo: 'numero', segundos: 10, enunciado: '15 × 6', respuesta: 90, explicacion: '10 × 6 = 60 y 5 × 6 = 30. Juntos: 90.' },
      { tipo: 'numero', segundos: 10, enunciado: '48 + 37', respuesta: 85, explicacion: '48 + 2 = 50, y te faltan 35: 50 + 35 = 85.' },
      { tipo: 'numero', segundos: 10, enunciado: '25 × 8', respuesta: 200, explicacion: '25 × 4 = 100, y el doble: 200.' },
    ],
  },
  logica: {
    curso: 'Lógica para pensar mejor',
    instruccion: 'Piensa paso a paso y elige.',
    preguntas: [
      { tipo: 'opciones', enunciado: '2, 4, 8, 16… ¿qué número sigue?', opciones: ['18', '24', '32'], correcta: 2, explicacion: 'Cada número es el doble del anterior: 16 × 2 = 32.' },
      {
        tipo: 'opciones',
        enunciado: 'Si llueve, Ana lleva paraguas. Hoy Ana no lleva paraguas. ¿Qué puedes asegurar?',
        opciones: ['Hoy llovió', 'Hoy no llovió', 'No se puede saber'],
        correcta: 1,
        explicacion: 'Si hubiera llovido, llevaría paraguas. Como no lo lleva, no llovió.',
      },
      { tipo: 'opciones', enunciado: '1, 4, 9, 16… ¿qué número sigue?', opciones: ['20', '25', '32'], correcta: 1, explicacion: 'Son 1 × 1, 2 × 2, 3 × 3, 4 × 4… El siguiente es 5 × 5 = 25.' },
    ],
  },
  'comprension-lectora': {
    curso: 'Comprensión lectora',
    instruccion: 'Lee con calma. Cuando contestes, el texto ya no estará.',
    preguntas: [
      {
        tipo: 'lectura',
        texto: 'Marta salió de casa media hora antes de lo normal, porque el autobús de las ocho siempre llega lleno. Aun así, llegó tarde: esa mañana cerraron la avenida por una obra.',
        enunciado: '¿Por qué llegó tarde Marta?',
        opciones: ['El autobús llegó lleno', 'Cerraron la avenida', 'Salió tarde de casa'],
        correcta: 1,
        explicacion: 'El texto dice "aun así, llegó tarde" y da la causa: cerraron la avenida. Lo del autobús lleno es por qué salió antes.',
      },
      {
        tipo: 'lectura',
        texto: 'El taller de dibujo empieza a las cuatro. Ese jueves, los alumnos de primer semestre entraron a las cinco, porque tenían examen.',
        enunciado: '¿A qué hora entraron los de primer semestre ese jueves?',
        opciones: ['A las cuatro', 'A las cinco', 'El texto no lo dice'],
        correcta: 1,
        explicacion: 'El taller empieza a las cuatro, pero ese jueves ellos entraron a las cinco.',
      },
    ],
  },
  'gramatica-y-ortografia': {
    curso: 'Escribe sin errores',
    instruccion: '¿Cuál está bien escrita?',
    preguntas: [
      { tipo: 'opciones', enunciado: 'Elige la correcta.', opciones: ['Haber si vienes mañana.', 'A ver si vienes mañana.'], correcta: 1, explicacion: '"A ver" viene de "ver". "Haber" es otro verbo: "va a haber examen".' },
      { tipo: 'opciones', enunciado: 'Elige la correcta.', opciones: ['Hubieron muchos problemas.', 'Hubo muchos problemas.'], correcta: 1, explicacion: 'Cuando "haber" indica que algo existe, no tiene plural: hubo, había, habrá.' },
      { tipo: 'opciones', enunciado: 'Elige la correcta.', opciones: ['Ya lo hize.', 'Ya lo hice.'], correcta: 1, explicacion: 'Viene de "hacer", con c: hice, hiciste, hicimos.' },
    ],
  },
  'tecnicas-de-estudio': {
    curso: 'Primero tú, luego la IA',
    instruccion: 'Elige lo que más te ayuda a aprender.',
    preguntas: [
      {
        tipo: 'opciones',
        enunciado: 'Acabas de estudiar un tema. ¿Qué te ayuda más a recordarlo?',
        opciones: ['Releerlo tres veces', 'Cerrar el libro y explicarlo sin ver', 'Subrayar casi todo'],
        correcta: 1,
        explicacion: 'Tratar de recordar sin mirar fija más lo aprendido que releer o subrayar.',
      },
      {
        tipo: 'opciones',
        enunciado: 'Tu examen es en dos semanas. ¿Qué funciona mejor?',
        opciones: ['Estudiar todo la noche anterior', 'Repasar un poco varios días'],
        correcta: 1,
        explicacion: 'Repartir el repaso en varios días se recuerda mejor que estudiar todo de golpe.',
      },
    ],
  },
}

// Orden de las pestañas en la portada.
export const ORDEN_MUESTRAS = ['matematicas', 'logica', 'comprension-lectora', 'gramatica-y-ortografia', 'tecnicas-de-estudio']

export const ETIQUETA_PESTANA = {
  matematicas: 'Matemáticas',
  logica: 'Lógica',
  'comprension-lectora': 'Comprensión',
  'gramatica-y-ortografia': 'Ortografía',
  'tecnicas-de-estudio': 'Estudio',
}
