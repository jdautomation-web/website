/**
 * Planes públicos — edita alcance y CTAs aquí.
 * No publiques precios. Las cifras viven solo en Notion interno.
 *
 * Estados:
 *   approved     — alcance alineado con Oferta de arranque / Diana
 *   unconfirmed  — Crece y Escala: texto general hasta confirmar con Jorge
 */
window.JD_PLANS = [
  {
    id: "entrada",
    name: "Entrada",
    subtitle: "Recepción por WhatsApp",
    who: "Consultorios y clínicas de agenda en Colombia",
    status: "approved",
    featured: false,
    includes: [
      "Asistente en WhatsApp que responde preguntas frecuentes con la información del negocio",
      "Agenda citas en una tabla de Satia",
      "Pasa a una persona lo que no puede resolver",
      "Automatización de recordatorio de cita"
    ],
    excludes: [
      "Segundo canal",
      "CRM",
      "Integraciones con calendarios externos",
      "Facturación, contenido o web"
    ]
  },
  {
    id: "inicia",
    name: "Inicia",
    subtitle: "Primer agente + un flujo",
    who: "Emprendedores y equipos de 1 a 5 personas",
    status: "approved",
    featured: false,
    includes: [
      "Asistente con IA de preguntas frecuentes en un canal (WhatsApp o web)",
      "Un flujo de automatización (por ejemplo, aviso de un formulario a una hoja)",
      "Ajustes menores a tu sitio",
      "Piezas de contenido puntuales al mes",
      "Soporte por correo"
    ],
    excludes: []
  },
  {
    id: "crece",
    name: "Crece",
    subtitle: "Operación con más canales",
    who: "Pymes que ya tienen un canal atendido y quieren crecer",
    status: "unconfirmed",
    featured: true,
    includes: [
      "Agente que conoce el negocio, agenda y califica leads en más de un canal",
      "Varios flujos: seguimiento, recordatorios y registro de contactos",
      "Recordatorios de pago y avisos de facturas vencidas sobre el sistema que ya uses (sin emitir factura electrónica)",
      "Más contenido y cuidado mensual de la web",
      "Soporte más cercano y una reunión de seguimiento"
    ],
    excludes: []
  },
  {
    id: "escala",
    name: "Escala",
    subtitle: "A la medida del equipo",
    who: "Empresas que necesitan agentes conectados a sus sistemas",
    status: "unconfirmed",
    featured: false,
    includes: [
      "Agente multicanal con paso a una persona y conexión a herramientas internas",
      "Flujos a la medida y horas de desarrollo cada mes",
      "Cobros y reporte de cartera a partir de los datos del cliente (sin emitir facturas)",
      "Más contenido, web y un tablero de indicadores",
      "Soporte prioritario"
    ],
    excludes: []
  }
];

window.JD_PLAN_NOTES = [
  "Implementación al inicio y luego mensualidad. El detalle se da en la llamada.",
  "El plan anual tiene descuento. El porcentaje se confirma en la propuesta.",
  "Sin permanencia; 30 días de aviso. Costos de terceros (IA de Satia, mensajes de WhatsApp) a nombre del cliente.",
  "Crece y Escala: alcance general, pendiente de confirmar."
];
