/**
 * Idioma de las vistas de Satia (chats, paneles y calendario de las demos).
 *
 * Cada vista de Satia carga este archivo con una sola línea, antes de su propio código:
 *   <script src="https://jdagents.online/js/satia-i18n.js"></script>
 * Las páginas de /en/ abren las mismas vistas con &lang=en. Sin ese parámetro, este archivo no cambia el idioma.
 *
 * En el chat pasa a inglés los botones, la caja de texto y los avisos. No toca los mensajes de la conversación:
 * el agente ya contesta en el idioma en que le escriben.
 * Si una vista muestra un texto nuevo, agrégalo a D. Si falta, se ve en español.
 */
(function () {
  "use strict";
  var satia = window.satia || {};
  var lang = "";
  try { lang = (satia.getParam && satia.getParam("lang")) || (satia.params && satia.params.lang) || new URLSearchParams(location.search).get("lang") || ""; } catch (e) {}
  if (lang !== "en") return;
  document.documentElement.lang = "en";

  var D = {
    /* Chats */
    "No pudimos conectar con el agente": "We couldn’t connect to the agent",
    "No pudimos conectar con Laura": "We couldn’t connect to Laura",
    "No pudimos conectar con Camila": "We couldn’t connect to Camila",
    "No pudimos conectar con Mateo": "We couldn’t connect to Mateo",
    "Revisa tu conexión e inténtalo de nuevo.": "Check your connection and try again.",
    "Reintentar conexión": "Retry connection",
    "Respondo tarde los mensajes": "I reply to messages late",
    "Se me cruzan las citas": "My appointments get double-booked",
    "Hago los reportes a mano": "I make reports by hand",
    "Agendar cita": "Book an appointment",
    "Ver servicios": "See services",
    "Horarios y ubicación": "Hours and location",
    "Ver catálogo": "See the catalog",
    "Hacer un pedido": "Place an order",
    "Estado de mi pedido": "My order status",
    "Ver inmuebles": "See properties",
    "Agendar una visita": "Book a viewing",
    "Zonas y precios": "Areas and prices",
    "Escribiendo…": "Typing…",
    "Laura está escribiendo…": "Laura is typing…",
    "Camila está escribiendo…": "Camila is typing…",
    "Mateo está escribiendo…": "Mateo is typing…",
    /* Paneles */
    "Piel Clara · Agenda del consultorio": "Piel Clara · Clinic calendar",
    "Don Hogar · Pedidos de la tienda": "Don Hogar · Store orders",
    "Casa Norte · Agenda de visitas": "Casa Norte · Viewings calendar",
    "En vivo": "Live", "Resumen": "Summary", "Pedidos": "Orders", "Clientes": "Customers", "Calendario": "Calendar",
    "Citas agendadas": "Booked appointments", "Visitas agendadas": "Booked viewings",
    "Nuevo": "New", "Todos": "All", "Todas las especialistas": "All specialists", "Hora de Bogotá": "Bogotá time",
    "Semana anterior": "Previous week", "Semana siguiente": "Next week",
    "No hay citas en esta semana.": "No appointments this week.",
    "No hay visitas en esta semana.": "No viewings this week.",
    "No hay pedidos en esta semana.": "No orders this week.",
    "Sin citas": "No appointments", "Sin visitas": "No viewings", "Sin pedidos": "No orders",
    "Tomados por el agente · más recientes primero": "Taken by the agent · most recent first",
    "Aún no hay pedidos.": "No orders yet.",
    "Cliente": "Customer", "Pedido": "Order", "Entrega": "Delivery", "Total": "Total", "Estado": "Status",
    "Clientes registrados": "Registered customers", "Registrados por el agente": "Registered by the agent",
    "Aún no hay clientes registrados.": "No registered customers yet.",
    "Teléfono": "Phone", "Correo": "Email", "Busca": "Looking for", "Etapa": "Stage", "Registro": "Registered",
    "Citas de la semana": "This week’s appointments", "Pedidos de la semana": "This week’s orders", "Visitas de la semana": "This week’s viewings",
    "Citas de hoy": "Today’s appointments", "Pedidos de hoy": "Today’s orders", "Visitas de hoy": "Today’s viewings",
    "Total visible": "Total shown", "Total acumulado": "Running total", "Ticket promedio": "Average order", "Por pedido": "Per order",
    "Citas por día": "Appointments per day", "Pedidos por día": "Orders per day", "Visitas por día": "Viewings per day",
    "Citas por día de la semana": "Appointments per weekday", "Pedidos por día de la semana": "Orders per weekday", "Visitas por día de la semana": "Viewings per weekday",
    "Por estado": "By status", "Esta semana": "This week", "Todos los visibles": "All shown", "Sin estado": "No status",
    "Sin citas para mostrar.": "No appointments to show.", "Sin pedidos para mostrar.": "No orders to show.", "Sin visitas para mostrar.": "No viewings to show.",
    "Servicios más pedidos": "Most requested services", "Productos más pedidos": "Best-selling products", "Inmuebles más visitados": "Most viewed properties",
    "Top 4": "Top 4", "Aún no hay datos.": "No data yet.",
    "Actividad reciente": "Recent activity", "Últimos movimientos": "Latest updates", "Sin movimientos todavía.": "No activity yet.",
    "Cliente registrado": "Customer registered", "cliente registrado": "customer registered", "Sin nombre": "No name",
    "Cargando información…": "Loading…",
    "Lun": "Mon", "Mar": "Tue", "Mié": "Wed", "Jue": "Thu", "Vie": "Fri", "Sáb": "Sat", "Dom": "Sun",
    "hace un momento": "just now", "ayer": "yesterday", "hoy": "today",
    /* Estados */
    "Solicitada": "Requested", "Confirmada": "Confirmed", "Recordada": "Reminder sent", "Atendida": "Completed", "Cancelada": "Canceled",
    "Inasistencia": "No-show", "No asistió": "No-show", "Realizada": "Completed", "Borrador": "Draft", "Por pagar": "Payment pending",
    "Confirmado": "Confirmed", "Enviado": "Shipped", "Entregado": "Delivered", "Cancelado": "Canceled",
    "Calificado": "Qualified", "Visita agendada": "Viewing booked", "Propuesta": "Proposal", "Ganado": "Won", "Perdido": "Lost",
    /* Datos de muestra */
    "Envío local": "Local delivery", "Recoge en tienda": "Store pickup",
    "Cortina de baño antihumedad": "Moisture-resistant shower curtain", "Dispensador de jabón de cerámica": "Ceramic soap dispenser",
    "Escurridor de platos de acero": "Steel dish rack", "Juego de ollas de 5 piezas": "5-piece pot set",
    "Set de 3 canastas de mimbre": "Set of 3 wicker baskets", "Espejo redondo de 60 cm": "60 cm round mirror",
    "Trapero con balde giratorio": "Spin mop and bucket", "Organizador blanco de 3 niveles": "White 3-tier organizer",
    "Organizador gris de 3 niveles": "Gray 3-tier organizer", "Caja de almacenamiento de 40 L": "40 L storage box",
    "Arriendo": "Rental", "Compra": "Purchase", "Venta": "Sale",
    "Valoración de primera vez": "First-visit consultation", "Control de acné": "Acne check-up", "Limpieza facial": "Facial cleansing",
    "Seguimiento estético": "Cosmetic follow-up", "Evaluación de manchas": "Dark spot assessment", "Procedimiento menor": "Minor procedure",
    "Dra. Morales": "Dr. Morales", "Dra. Ríos": "Dr. Ríos", "Dra. Vega": "Dr. Vega",
    "Dermatología clínica": "Clinical dermatology", "Dermatología estética": "Cosmetic dermatology", "Procedimientos cutáneos": "Skin procedures",
    /* Calendario de Piel Clara */
    "Horarios disponibles": "Available times", "Próximos 14 días · hora de Bogotá": "Next 14 days · Bogotá time",
    "Actualizar": "Refresh", "Actualizar horarios": "Refresh times", "Servicio": "Service", "Especialista": "Specialist",
    "Cualquier servicio (30 min)": "Any service (30 min)", "Cualquiera": "Any", "Elige un día": "Choose a day",
    "Mañana": "Morning", "Tarde": "Afternoon", "No quedan horarios este día.": "No times left on this day.",
    "Horario seleccionado": "Selected time", "Agendar este horario": "Book this time", "Copiar mensaje para Laura": "Copy message for Laura",
    "Mensaje para Laura": "Message for Laura", "Especialistas libres en este horario": "Specialists available at this time",
    "Se abre el chat con Laura en una pestaña nueva. Dile este horario y ella confirma el cupo antes de reservar.": "The chat with Laura opens in a new tab. Tell her this time and she confirms the slot before booking.",
    "Se abre el chat con Laura en esta misma página. Envíale este horario y ella confirma el cupo antes de reservar.": "The chat with Laura opens on this same page. Send her this time and she confirms the slot before booking.",
    "No hay horarios libres en los próximos 14 días con estos filtros": "No open times in the next 14 days with these filters",
    "Prueba con otro servicio o especialista, o escríbele a Laura para buscar otra opción.": "Try another service or specialist, or message Laura to find another option.",
    "Escribirle a Laura": "Message Laura", "No pudimos cargar los horarios": "We couldn’t load the times", "Reintentar": "Retry",
    "Tu navegador no dejó copiar automáticamente. Copia este mensaje (Ctrl+C / Cmd+C) y pégalo en el chat:": "Your browser didn’t allow automatic copying. Copy this message (Ctrl+C / Cmd+C) and paste it into the chat:",
    "Hola Laura, quiero agendar una cita.": "Hi Laura, I’d like to book an appointment.", "una cita": "an appointment"
  };
  var UN = { cita: "appointment", citas: "appointments", pedido: "order", pedidos: "orders", visita: "viewing", visitas: "viewings" };
  function t(s) { return Object.prototype.hasOwnProperty.call(D, s) ? D[s] : s; }
  function days(n) { return n + (n === "1" ? " day ago" : " days ago"); }

  /* Textos con partes que cambian. Se usa la primera regla que coincide. */
  var P = [
    [/^Panel gestionado en tiempo real por (.+) · Actualización automática cada (\d+) s$/, function (m) { return "Dashboard run in real time by " + m[1] + " · Updates automatically every " + m[2] + " s"; }],
    [/^Actualizado (.+)$/, function (m) { return "Updated " + m[1]; }],
    [/^Semana actual · (.+) · hora de Bogotá$/, function (m) { return "This week · " + m[1] + " · Bogotá time"; }],
    [/^(\d+) (pedidos?) sin cancelados$/, function (m) { return m[1] + " " + UN[m[2]] + ", excluding canceled"; }],
    [/^(\d+) (citas?|pedidos?|visitas?)$/, function (m) { return m[1] + " " + UN[m[2]]; }],
    [/^(\d+) esta semana$/, function (m) { return m[1] + " this week"; }],
    [/^(\d+) und\.$/, function (m) { return m[1] + (m[1] === "1" ? " unit" : " units"); }],
    [/^(\d+) registros nuevos$/, function (m) { return m[1] + " new records"; }],
    [/^hace (\d+) (min|h)$/, function (m) { return m[1] + " " + m[2] + " ago"; }],
    [/^hace (\d+) días$/, function (m) { return days(m[1]); }],
    [/^en (\d+) (min|h)$/, function (m) { return "in " + m[1] + " " + m[2]; }],
    [/^(\d+) hor\.$/, function (m) { return m[1] + (m[1] === "1" ? " slot" : " slots"); }],
    [/^(\d+) especialistas$/, function (m) { return m[1] + " specialists"; }],
    [/^(.+), sin horarios$/, function (m) { return m[1] + ", no open times"; }],
    [/^(.+), (\d+) horarios$/, function (m) { return m[1] + ", " + m[2] + " open times"; }],
    [/^(Apartamento|Casa) de (\d+) habitaci(?:ones|ón) en ([^·]+)$/, function (m) { return m[2] + "-bedroom " + (m[1] === "Casa" ? "house" : "apartment") + " in " + m[3]; }],
    [/^(Apartaestudio|Oficina) en ([^·]+)$/, function (m) { return (m[1] === "Oficina" ? "Office" : "Studio") + " in " + m[2]; }],
    [/^(\d+)\s*[×x]\s*(.+)$/, function (m) { return m[0].split(/,\s*(?=\d+\s*[×x]\s)/).map(function (p) { var q = p.match(/^(\d+)\s*[×x]\s*(.+)$/); return q ? q[1] + " × " + tr(q[2].trim()) : p; }).join(", "); }],
    [/^Los horarios se calculan con la agenda/, function () { return "Times are calculated from each specialist’s calendar and can change at any moment. This page doesn’t show personal data. Demo clinic in north Bogotá."; }],
    [/^¡Copiado! «(.+)»$/, function (m) { return "Copied! “" + tr(m[1]) + "”"; }],
    [/^Hola Laura, quiero agendar (.+) con (.+) el (.+) a las (.+)\.$/, function (m) { return "Hi Laura, I’d like to book " + (m[1] === "una cita" ? "an appointment" : t(m[1])) + " with " + t(m[2]) + " on " + m[3] + " at " + m[4] + "."; }]
  ];
  function tr(s) {
    var k = s.replace(/\s+/g, " ").trim();
    if (!k) return s;
    var out = t(k);
    if (out === k) for (var i = 0; i < P.length; i++) { var m = k.match(P[i][0]); if (m) { out = P[i][1](m); break; } }
    /* «Limpieza facial · Dra. Vega»: se traduce parte por parte */
    if (out === k && k.indexOf(" · ") > 0) out = k.split(" · ").map(function (p) { return p === k ? p : tr(p); }).join(" · ");
    return out === k ? s : s.match(/^\s*/)[0] + out + s.match(/\s*$/)[0];
  }

  /* Fechas, horas y números en formato de inglés. Las fechas con mes de dos dígitos son claves internas de los paneles: no se tocan. */
  var DTF = Intl.DateTimeFormat, NF = Intl.NumberFormat, es = /^es\b/;
  function wrap(Base, keep) {
    var W = function (loc, o) { return new Base(es.test(String(loc)) && !(keep && o && o.month === "2-digit") ? "en-US" : loc, o); };
    W.prototype = Base.prototype; W.supportedLocalesOf = Base.supportedLocalesOf; return W;
  }
  Intl.DateTimeFormat = wrap(DTF, true);
  Intl.NumberFormat = wrap(NF);
  var tls = Number.prototype.toLocaleString;
  Number.prototype.toLocaleString = function (loc, o) { return tls.call(this, es.test(String(loc)) ? "en-US" : loc, o); };

  /* Chat: idioma de la interfaz, botones de inicio y «está escribiendo» */
  function patchChat() {
    var c = window.satia && window.satia.chat;
    if (!c || !c.mount || c.mount.jdEn) return !!(c && c.mount);
    var mount = c.mount;
    c.mount = function (host, o) {
      o = Object.assign({}, o, { locale: "en", starterPrompts: (o.starterPrompts || []).map(tr), labels: Object.assign({}, o.labels) });
      Object.keys(o.labels).forEach(function (k) { if (typeof o.labels[k] === "string") o.labels[k] = tr(o.labels[k]); });
      return mount.call(this, host, o);
    };
    c.mount.jdEn = true;
    return true;
  }
  if (!patchChat()) { var n = 0, iv = setInterval(function () { if (patchChat() || ++n > 200) clearInterval(iv); }, 25); }

  /* Lo que se copia para pegar en el chat también va en inglés */
  try {
    var cb = navigator.clipboard, write = cb && cb.writeText;
    if (write) cb.writeText = function (s) { return write.call(cb, tr(String(s))); };
  } catch (e) {}
  var exec = document.execCommand;
  document.execCommand = function (cmd) {
    var a = document.activeElement;
    if (cmd === "copy" && a && a.tagName === "TEXTAREA") { a.value = tr(a.value); a.select(); }
    return exec.apply(document, arguments);
  };

  /* Traduce lo que se pinta, antes de que se vea. El chat (#ch-host) queda fuera. */
  var ATTR = ["aria-label", "title", "alt", "placeholder"];
  function skip(el) { return !el || /^(SCRIPT|STYLE|TEXTAREA)$/.test(el.tagName) || (el.closest && el.closest("#ch-host")); }
  function text(n) { if (skip(n.parentElement)) return; var v = tr(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; }
  function attrs(el) {
    if (skip(el)) return;
    ATTR.forEach(function (a) { var v = el.getAttribute(a), w = v && tr(v); if (v && w !== v) el.setAttribute(a, w); });
    if (el.tagName === "INPUT" && el.readOnly) { var x = tr(el.value); if (x !== el.value) el.value = x; }
  }
  function walk(n) {
    if (n.nodeType === 3) return text(n);
    if (n.nodeType !== 1 || skip(n)) return;
    attrs(n);
    for (var c = n.firstChild; c; c = c.nextSibling) walk(c);
  }
  new MutationObserver(function (list) {
    list.forEach(function (m) {
      if (m.type === "characterData") text(m.target);
      else if (m.type === "attributes") attrs(m.target);
      else [].forEach.call(m.addedNodes, walk);
    });
  }).observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR });
  walk(document.documentElement);
})();
