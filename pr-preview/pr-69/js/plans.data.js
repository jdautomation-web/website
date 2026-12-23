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
    price: { setup: 99, monthly: 39 },
    list: { setup: 250, monthly: 99 },
    status: "approved",
    featured: false,
    specs: [
      ["Agentes", "1 agente dedicado"],
      ["Canales", "WhatsApp"],
      ["Automatizaciones", "3 listas: recordatorio, seguimiento y aviso al equipo"],
      ["Agenda y clientes", "Panel en vivo incluido, hasta 3 especialistas"],
      ["Soporte", "Básico"]
    ],
    includes: [
      "Atiende tu WhatsApp a toda hora con la información de tu negocio",
      "Agenda, cambia y cancela citas según los cupos libres",
      "Confirma cada cita por correo y la recuerda antes",
      "Hace seguimiento a quien preguntó y no agendó",
      "Avisa a tu equipo cuando entra, cambia o se cancela una cita",
      "Panel en vivo con tu agenda y tu lista de clientes",
      "Resumen del día en tu correo",
      "Pasa a una persona lo que no puede resolver",
      "Hasta 2 cambios al mes en precios, horarios o respuestas"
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
      ["Automatizaciones", "Las de Entrada y 2 a tu medida"],
      ["Integraciones", "1 externa: calendario, hojas o tu CRM"],
      ["Soporte", "Básico"]
    ],
    includes: [
      "Todo lo de Entrada, en hasta dos canales",
      "Atiende, califica, agenda o toma pedidos",
      "Se conecta con una herramienta que ya usas",
      "Dos automatizaciones a tu medida, por ejemplo reactivar clientes o avisar a bodega"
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
      ["Automatizaciones", "Las de Entrada y 4 a tu medida"],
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
      "desarrollos de software a la medida",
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

/* Franja de lanzamiento: fecha final de los precios de lanzamiento (until: AAAA-MM-DD). Para quitarla, pon null. */
window.JD_PLAN_LAUNCH = {
  tag: "Lanzamiento",
  until: "2027-03-31",
  text: "Precios de lanzamiento hasta el 31 de marzo de 2027. Después aplica el precio de lista.",
  cta: "Hablar con el agente"
};

window.JD_PLAN_NOTES = [
  "Precios en dólares (USD): implementación una sola vez y luego mensualidad. Tachado, el precio de lista.",
  "Descuento por pago anual.",
  "Sin permanencia; 30 días de aviso. Costos de terceros (uso de IA, mensajes de WhatsApp) a nombre del cliente."
];
