/**
 * Planes públicos — edita alcance y CTAs aquí.
 * Este repositorio es público: aquí solo van los precios que se muestran en la web.
 *
 *   price     — precio vigente (lanzamiento) en dólares { setup: implementación, monthly: mensualidad }; null = se cotiza con ventas
 *   list      — precio de lista; se muestra tachado. Al terminar el lanzamiento: pásalo a price y borra list
 *
 * Cada plan:
 *   specs     — filas cortas de la tarjeta (agentes, canales, automatizaciones, integraciones, soporte)
 *   includes  — qué hace, en lenguaje del cliente (el agente guiado de la home usa los tres primeros)
 *   excludes  — qué no incluye; se muestra tal cual, en una línea
 *
 * Estados:
 *   approved     — alcance confirmado por Diana (Crece y Escala: 16 dic 2026; actualizado 22 dic 2026)
 */
window.JD_PLANS = [
  {
    id: "entrada",
    name: "Entrada",
    subtitle: "Recepción por WhatsApp",
    who: "Consultorios y clínicas de agenda en Colombia",
    price: { setup: 200, monthly: 59 },
    list: { setup: 250, monthly: 99 },
    status: "approved",
    featured: false,
    specs: [
      ["Agentes", "1 agente dedicado"],
      ["Canales", "WhatsApp"],
      ["Automatizaciones", "1: recordatorio o seguimiento"],
      ["Integraciones", "Tabla interna de Satia"],
      ["Soporte", "Básico"]
    ],
    includes: [
      "Agente en WhatsApp entrenado con la información de tu negocio",
      "Responde preguntas frecuentes y califica a quien pregunta",
      "Agenda citas o registra solicitudes",
      "Pasa a una persona lo que no puede resolver",
      "Recordatorio automático de la cita o seguimiento"
    ],
    excludes: [
      "segundo canal o segundo agente",
      "integraciones externas (calendario, CRM, tienda)",
      "reportes avanzados",
      "facturación, contenido ni web"
    ]
  },
  {
    id: "inicia",
    name: "Inicia",
    subtitle: "Hasta dos canales",
    who: "Emprendedores y equipos de 1 a 5 personas",
    price: { setup: 300, monthly: 89 },
    list: { setup: 300, monthly: 149 },
    status: "approved",
    featured: false,
    specs: [
      ["Agentes", "1 intermedio o hasta 2 simples"],
      ["Canales", "Hasta 2, por ejemplo WhatsApp y chat web"],
      ["Automatizaciones", "Hasta 2"],
      ["Integraciones", "1 externa: calendario, hojas o tu CRM"],
      ["Soporte", "Básico"]
    ],
    includes: [
      "Todo lo de Entrada, en hasta dos canales",
      "Atiende, califica, agenda o toma pedidos",
      "Por ejemplo: recordatorio de cita y aviso al equipo, o seguimiento a clientes que no respondieron"
    ],
    excludes: [
      "procesos internos de varios pasos",
      "más de una integración externa",
      "facturación electrónica, contenido ni web"
    ]
  },
  {
    id: "crece",
    name: "Crece",
    subtitle: "Operación con más canales",
    who: "Pymes que ya tienen un canal atendido y quieren crecer",
    price: { setup: 600, monthly: 199 },
    list: { setup: 900, monthly: 399 },
    status: "approved",
    featured: true,
    specs: [
      ["Agentes", "Hasta 2, uno especializado"],
      ["Canales", "Hasta 3: WhatsApp, Instagram, chat web o correo"],
      ["Automatizaciones", "Hasta 4"],
      ["Integraciones", "Hasta 2 externas: CRM, calendario, tienda o ERP"],
      ["Soporte", "Estándar"]
    ],
    includes: [
      "Todo lo de Inicia, en hasta tres canales",
      "Un segundo agente especializado, por ejemplo en ventas o en cartera",
      "Recordatorios de pago y avisos de facturas vencidas con los datos de tu sistema",
      "Reactivación de clientes y reparto de prospectos al equipo"
    ],
    excludes: [
      "emisión de factura electrónica DIAN",
      "desarrollos a la medida fuera de Satia",
      "contenido ni web"
    ]
  },
  {
    id: "escala",
    name: "Escala",
    subtitle: "A la medida del equipo",
    who: "Empresas que necesitan agentes conectados a sus sistemas",
    price: null,
    status: "approved",
    featured: false,
    specs: [
      ["Agentes", "3 o más, incluidos agentes de varios pasos"],
      ["Canales", "Todos los que use tu operación"],
      ["Automatizaciones", "A la medida de tu flujo"],
      ["Integraciones", "3 o más: CRM, ERP, pasarelas, bases de datos o APIs"],
      ["Soporte", "Premium"]
    ],
    includes: [
      "Procesos internos completos: ventas, cotizaciones, agenda, cobros y reporte de cartera",
      "Automatizaciones diseñadas según cómo trabaja tu negocio",
      "Alertas internas para que el equipo actúe a tiempo"
    ],
    excludes: [
      "emisión de factura electrónica DIAN",
      "licencias de terceros",
      "contenido ni web"
    ]
  }
];

/* Franja de lanzamiento: oferta temporal para los primeros pilotos. Sin cifras. Para quitarla, pon null. */
window.JD_PLAN_LAUNCH = {
  tag: "Lanzamiento",
  text: "Cupos especiales para los primeros pilotos: un agente en WhatsApp con condiciones de lanzamiento.",
  cta: "Pregunta por un cupo"
};

window.JD_PLAN_NOTES = [
  "Precios de lanzamiento en dólares (USD): implementación una sola vez y luego mensualidad. Tachado, el precio de lista.",
  "Descuento por pago anual.",
  "Sin permanencia; 30 días de aviso. Costos de terceros (IA de Satia, mensajes de WhatsApp) a nombre del cliente."
];
