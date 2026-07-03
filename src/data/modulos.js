export const modulos = [
  {
    id: 1,
    titulo: 'Módulo 1 — Fundamentos de la Capacitación',
    objetivo: 'Identificar la importancia de la capacitación como herramienta para el desarrollo de competencias.',
    temas: [
      {
        titulo: '1. Concepto de Capacitación',
        contenido: 'Definición del proceso enseñanza-aprendizaje estructurado y organizado para lograr un cambio en la conducta laboral.',
      },
      {
        titulo: '2. Fundamentos de la Capacitación',
        contenido: 'Principios pedagógicos y metodológicos que sustentan el aprendizaje en el entorno de trabajo, buscando la pertinencia y aplicabilidad.',
      },
      {
        titulo: '3. Formación y Desarrollo del Talento Humano',
        contenido: 'El crecimiento profesional como eje central para la competitividad organizacional y la mejora del clima laboral.',
      },
      {
        titulo: '4. Perfil, Funciones y Características del Instructor',
        contenido: 'Competencias como dominio del tema, habilidades de comunicación, empatía, organización y capacidad para motivar y evaluar.',
      },
      {
        titulo: '5. Tipos de Capacitación',
        contenido: 'Exploración de las modalidades: presencial, virtual interactiva, híbrida, o asincrónica (e-learning).',
      },
    ],
    sintesis: 'La capacitación es fundamental para el desarrollo del capital humano. El instructor juega un rol clave facilitando este proceso.',
    actividad: {
      titulo: 'Actividad 1 — Identifica tu estilo como instructor',
      tipo: 'acuerdo',
      afirmaciones: [
        'Prefiero planear cada detalle antes de la sesión.',
        'Me siento cómodo improvisando si el grupo lo requiere.',
        'Considero que la participación del grupo es más importante que mi exposición.',
        'Utilizo muchos recursos visuales en mis cursos.',
      ],
    },
  },
  {
    id: 2,
    titulo: 'Módulo 2 — Planeación del Curso',
    objetivo: 'Diseñar planes de sesión alineados a objetivos de aprendizaje.',
    temas: [
      {
        titulo: '1. Detección de Necesidades de Capacitación (DNC)',
        contenido: 'Herramienta para identificar las brechas entre el desempeño actual y el deseado para proponer soluciones formativas.',
      },
      {
        titulo: '2. Objetivos y Organización de los Contenidos',
        contenido: 'Estructuración lógica de los temas partiendo de un Objetivo General y desglosando en Objetivos Particulares.',
      },
      {
        titulo: '3. Selección de Técnicas e Instrumentos de Evaluación',
        contenido: 'Cómo elegir las herramientas diagnósticas, formativas y sumativas adecuadas para medir el aprendizaje.',
      },
      {
        titulo: '4. Diseño de Recursos Digitales',
        contenido: 'Uso de medios visuales, presentaciones y plataformas digitales que complementen la didáctica.',
      },
      {
        titulo: '5. Plataformas para Capacitación Virtual',
        contenido: 'Conocimiento de herramientas como Zoom, Teams, Google Meet y LMS (Moodle, Canvas).',
      },
    ],
    sintesis: 'Una planeación adecuada garantiza el éxito del curso. Conocer las necesidades y establecer objetivos claros son los primeros pasos para diseñar sesiones efectivas.',
    actividad: {
      titulo: 'Actividad 2 — Completa el plan de sesión',
      tipo: 'plan',
      datosLectura: {
        tema: 'Comunicación Efectiva',
        objetivo: 'El participante aplicará técnicas de escucha activa.',
        tecnica: 'Exposición interactiva y Role-play',
        duracion: '2 horas',
        material: 'Manual del participante'
      },
      pregunta: '¿Qué recurso digital usarías para este tema?',
    },
  },
  {
    id: 3,
    titulo: 'Módulo 3 — Impartición del Curso Grupal',
    objetivo: 'Aplicar técnicas y recursos para impartir cursos de forma efectiva.',
    temas: [
      {
        titulo: '1. Técnicas Instruccionales',
        contenido: 'Estrategias para facilitar el aprendizaje: exposición dialogada, lluvia de ideas, estudio de caso, simulación, trabajo colaborativo.',
      },
      {
        titulo: '2. Motivación y Participación',
        contenido: 'Estrategias concretas para el involucramiento activo del grupo desde la fase de encuadre hasta el cierre.',
      },
      {
        titulo: '3. Manejo y Control de Grupos',
        contenido: 'Lectura del entorno, prevención de conflictos, atención a tipologías de participantes (el silencioso, el experto, el interruptor).',
      },
      {
        titulo: '4. Uso de Materiales y Recursos',
        contenido: 'Manejo correcto de herramientas didácticas, equipo audiovisual, mobiliario y recursos del aula (física o virtual).',
      },
    ],
    sintesis: 'Impartir un curso requiere una combinación armónica entre dominio del tema, habilidades comunicativas, aplicación de técnicas variadas y gestión efectiva de la dinámica grupal.',
    estrategias: [
      { nombre: 'Debate', descripcion: 'Discusión estructurada sobre un tema polémico.' },
      { nombre: 'Foro', descripcion: 'Presentación de diferentes perspectivas por expertos.' },
      { nombre: 'Mesa redonda', descripcion: 'Discusión entre expertos para el público.' },
      { nombre: 'Taller', descripcion: 'Elaboración práctica de un producto de aprendizaje.' },
      { nombre: 'Seminario', descripcion: 'Estudio reflexivo mediante investigación guiada.' }
    ],
    materiales: ['Presentaciones', 'Manuales', 'Hojas de trabajo', 'Listas de cotejo', 'Rúbricas', 'Equipo audiovisual'],
    actividad: {
      titulo: 'Actividad 3 — Escenario de aula',
      tipo: 'escenario',
      situacion: 'Durante tu curso sobre "Trabajo en Equipo", notas que dos participantes acaparan toda la conversación, mientras que el resto del grupo permanece callado y parece perder interés. Tienes que realizar una dinámica para aplicar los conceptos vistos.',
      opciones: [
        {
          texto: 'Realizar una exposición magistral para retomar el control.',
          feedback: 'Aunque retomarías el control, no fomenta la participación equitativa ni permite aplicar el concepto.'
        },
        {
          texto: 'Organizar subgrupos de 3 personas y asignarles un pequeño estudio de caso.',
          feedback: '¡Excelente elección! El trabajo en subgrupos diluye a los monopolizadores y obliga a participar a los más callados.'
        },
        {
          texto: 'Preguntar directamente a los callados por qué no participan.',
          feedback: 'Cuidado. Esto podría exhibirlos, incomodarlos y afectar el ambiente (clima) de aprendizaje del grupo.'
        }
      ]
    },
  },
  {
    id: 4,
    titulo: 'Módulo 4 — Evaluación del Aprendizaje',
    objetivo: 'Evaluar aprendizajes y brindar retroalimentación constructiva.',
    temas: [
      {
        titulo: '¿Qué es la evaluación del aprendizaje?',
        contenido: 'Es un proceso sistemático para recopilar información sobre el nivel de logro de los objetivos por parte de los participantes.',
      },
      {
        titulo: 'Instrumentos de Evaluación',
        contenido: 'Son herramientas específicas para medir el aprendizaje: Lista de cotejo (presencia/ausencia de conductas), Rúbrica (niveles de desempeño), Cuestionario/Examen final (conocimientos teóricos), Guía de observación (registro de habilidades en acción).',
      },
      {
        titulo: 'Evaluación de Reacción',
        contenido: 'Encuesta de satisfacción que busca medir cómo percibieron los participantes el curso, el instructor, los materiales y las instalaciones.',
      },
    ],
    sintesis: 'La evaluación es fundamental para medir el impacto de la capacitación. Debe estar alineada a los objetivos de la DNC inicial.',
    cronograma: [
      { mod: 'M1', horas: '5h' },
      { mod: 'M2', horas: '5h' },
      { mod: 'M3', horas: '6h' },
      { mod: 'M4', horas: '4h' }
    ],
    actividad: {
      titulo: 'Actividad 4 — Elige el instrumento correcto',
      tipo: 'instrumentos',
      situaciones: [
        {
          texto: 'Quieres evaluar paso a paso cómo un participante arma un motor.',
          opciones: ['Examen escrito', 'Guía de observación / Lista de cotejo', 'Ensayo libre', 'Encuesta de satisfacción'],
          correcta: 'Guía de observación / Lista de cotejo'
        },
        {
          texto: 'Necesitas saber cuánto recuerdan sobre los conceptos teóricos.',
          opciones: ['Encuesta de reacción', 'Rúbrica actitudinal', 'Cuestionario de opción múltiple', 'Debate grupal'],
          correcta: 'Cuestionario de opción múltiple'
        },
        {
          texto: 'Quieres conocer la calidad general de un ensayo final, contemplando ortografía, estructura y argumentos.',
          opciones: ['Lista de asistencia', 'Examen de falso/verdadero', 'Rúbrica', 'Examen oral'],
          correcta: 'Rúbrica'
        }
      ]
    },
  }
];