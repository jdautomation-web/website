/**
 * Datos editables de Piel Clara.
 * Precios y nombres tomados del diseño de referencia (desktop_full.png / view.html).
 * Las duraciones que no aparecían en la captura están marcadas con EDITAR.
 * No inventes tarifas nuevas aquí sin confirmación del consultorio.
 */
window.PIEL_CLARA_DATA = {
  clinic: {
    name: 'Piel Clara',
    tagline: 'Dermatología clínica y estética en Bogotá.',
    addressLines: [
      'Calle 100 #19-20, consultorio 502',
      'Torre norte, piso 5 · Bogotá, Colombia',
    ],
    addressShort: 'Calle 100 #19-20, consultorio 502, Bogotá',
    parkingNote: 'Entrada por la torre norte, piso 5. El edificio tiene parqueadero pago.',
    hours: [
      {
        days: [1, 2, 3, 4, 5],
        label: 'Lunes a viernes',
        shortLabel: 'Lun a vie',
        text: '8:00 a. m. – 6:00 p. m.',
        note: 'Sin citas de 1:00 a 2:00 p. m. (almuerzo)',
        openMin: 480,
        closeMin: 1080,
        lunchStart: 780,
        lunchEnd: 840,
      },
      {
        days: [6],
        label: 'Sábados',
        shortLabel: 'Sábados',
        text: '8:00 a. m. – 1:00 p. m.',
        openMin: 480,
        closeMin: 780,
      },
      {
        days: [0],
        label: 'Domingos',
        shortLabel: 'Domingos',
        text: 'Cerrado',
        closed: true,
      },
    ],
  },

  /**
   * Servicios — precios visibles en el diseño de referencia.
   * durationMin: null = aún no confirmado en la referencia; el sitio lo indica.
   * prep: indicaciones generales del material de Laura (no sustituyen consejo médico).
   */
  services: [
    {
      id: 'valoracion-primera-vez',
      name: 'Valoración de primera vez',
      description: 'Primera visita al consultorio.',
      durationMin: 45, // confirmado en el diseño de referencia
      priceUsd: 80,
      prep: [
        'Llega 10 minutos antes.',
        'Lleva una lista de los productos o medicamentos que usas en la piel, si los tienes.',
        'No necesitas ir en ayunas.',
      ],
    },
    {
      id: 'control-acne',
      name: 'Control de acné',
      description: 'Seguimiento de tratamiento para acné.',
      durationMin: null, // EDITAR: completar duración en minutos
      priceUsd: 50,
      prep: [
        'Llega 10 minutos antes.',
        'Lleva una lista de los productos o medicamentos que usas en la piel, si los tienes.',
        'No necesitas ir en ayunas.',
      ],
    },
    {
      id: 'limpieza-facial',
      name: 'Limpieza facial',
      description: 'Limpieza facial en el consultorio.',
      durationMin: null, // EDITAR: completar duración en minutos
      priceUsd: 70,
      prep: [
        'Asiste sin maquillaje, si te es posible.',
        'Evita exfoliantes nuevos el mismo día.',
      ],
    },
    {
      id: 'seguimiento-estetico',
      name: 'Seguimiento estético',
      description: 'Control de tratamientos estéticos.',
      durationMin: null, // EDITAR: completar duración en minutos
      priceUsd: 60,
      prep: [
        'Asiste sin maquillaje, si te es posible.',
        'Evita exfoliantes nuevos el mismo día.',
      ],
    },
    {
      id: 'evaluacion-manchas',
      name: 'Evaluación de manchas',
      description: 'Valoración de manchas y pigmentación.',
      durationMin: null, // EDITAR: completar duración en minutos
      priceUsd: 50,
      prep: [
        'Evita broncearte de forma intensiva en los días previos, si te es posible.',
      ],
    },
    {
      id: 'procedimiento-menor',
      name: 'Procedimiento menor',
      description: 'Procedimiento cutáneo menor en consultorio.',
      durationMin: null, // EDITAR: completar duración en minutos
      priceUsd: 120,
      prep: [
        'Llega 15 minutos antes.',
        'Si tomas anticoagulantes, tienes alergias conocidas o estás embarazada, dilo en recepción el día de la visita.',
      ],
    },
  ],

  specialists: [
    {
      id: 'morales',
      avatar: 'assets/av-morales.svg',
      name: 'Dra. Morales',
      specialty: 'Dermatología clínica',
      notes: '', // EDITAR: notas de horario si aplica
      active: true,
    },
    {
      id: 'rios',
      avatar: 'assets/av-rios.svg',
      name: 'Dra. Ríos',
      specialty: 'Dermatología estética',
      notes: '',
      active: true,
    },
    {
      id: 'vega',
      avatar: 'assets/av-vega.svg',
      name: 'Dra. Vega',
      specialty: 'Procedimientos cutáneos',
      notes: '',
      active: true,
    },
  ],

  faq: [
    [
      '¿Puedo agendar para otra persona?',
      'Sí. Indica el nombre de quien asistirá, un teléfono de contacto y, si es menor de edad, los datos de un responsable que lo acompañe.',
    ],
    [
      '¿Cuánto dura una cita?',
      'Depende del servicio: la duración aparece en cada uno de la lista de servicios y Laura la confirma antes de reservar.',
    ],
    [
      '¿Puedo elegir especialista?',
      'Sí, siempre que esa especialista tenga un hueco libre. Las notas de horario de cada una aparecen en la sección de especialistas.',
    ],
    [
      '¿Qué pasa si llego tarde?',
      'Avísanos lo antes posible. Si el retraso pone en riesgo el cupo de la siguiente persona, recepción puede reubicar tu cita.',
    ],
    [
      '¿Cómo cancelo o reprogramo?',
      'Escríbele a Laura con al menos 12 horas de anticipación y ella busca un nuevo horario disponible. Con menos tiempo, una persona del equipo revisa tu caso.',
    ],
    [
      '¿Atienden urgencias?',
      'No. Piel Clara es un consultorio de consulta ambulatoria. Ante dolor intenso, sangrado o una reacción alérgica, acude a un servicio de urgencias.',
    ],
    [
      '¿Aceptan seguros o reembolsos?',
      'Laura no puede confirmar coberturas de seguros. Si lo preguntas, pasa tu consulta a una persona del equipo.',
    ],
    [
      '¿Puedo agendar a mi hijo o hija?',
      'Sí. Laura te pedirá el nombre del paciente, su edad y los datos de un responsable que acompañe la visita.',
    ],
    [
      '¿Laura puede darme un diagnóstico?',
      'No. Laura agenda e informa horarios, precios, ubicación y políticas. Las preguntas clínicas las atiende el equipo médico durante la consulta.',
    ],
  ],

  howItWorks: [
    {
      title: 'Escríbele a Laura',
      text: 'Cuéntale qué servicio necesitas y para quién es la cita.',
    },
    {
      title: 'Elige un horario real',
      text: 'Laura consulta la agenda y te ofrece hasta dos opciones disponibles.',
    },
    {
      title: 'Comparte tus datos',
      text: 'Solo lo necesario: nombre, correo y fecha de nacimiento, en un solo mensaje.',
    },
    {
      title: 'Confirma tu cita',
      text: 'Laura te resume día, hora, especialista y precio, y la reserva cuando tú confirmes.',
    },
  ],
};
