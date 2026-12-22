/**
 * URLs de embeds Satia — único archivo para las tres demos.
 *
 * Cómo completar un chat (vistas anónimas de solo chat):
 *   chatEmbedUrl: "https://satia.so/shared/view/<id>?embed=1&layout=fill"
 *   (Laura lleva también &view=chat)
 *
 * Si una URL queda vacía, la página muestra un estado de carga elegante
 * (no un iframe roto).
 *
 * views: panel en vivo de Satia para la sección «Lo que hizo el agente» de cada demo.
 *   panel: URL principal (?embed=1&layout=fill). El iframe ya trae las pestañas
 *   internas de Satia (Calendario/Pedidos y Clientes) y se refresca solo.
 *   clientes: misma vista abierta en la pestaña Clientes (&panel=clientes).
 *   Mientras panel quede vacío, la demo muestra su maqueta con datos de demostración.
 *
 * No pongas tokens, emails ni datos de pacientes aquí.
 */
window.JD_DEMOS = {
  allowedOrigins: ["https://satia.so", "https://www.satia.so"],
  iframeSandbox: "allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox",
  iframeAllow: "clipboard-write",
  demos: {
    "piel-clara": {
      id: "piel-clara",
      name: "Piel Clara",
      agent: "Laura",
      agentRole: "Recepción y agenda",
      sector: "Consultorio dermatológico · Bogotá",
      tagline: "Agenda por chat, con horarios reales y confirmación por correo.",
      href: "../demos/piel-clara/",
      accent: "#2F5D50",
      intro:
        "Laura atiende como recepción: agenda, confirma por correo y explica la regla de las 12 horas. No diagnostica.",
      tryPrompts: [
        "¿Hay cita para valoración de primera vez esta semana?",
        "¿Cómo cancelo o cambio una cita con más de 12 horas?",
        "¿Cuánto dura una limpieza facial y qué debo llevar?"
      ],
      chatEmbedUrl:
        "https://satia.so/shared/view/a895d9c8ba5d41336af15e12?embed=1&layout=fill&view=chat",
      availabilityEmbedUrl:
        "https://satia.so/shared/view/738847ce360930da462f432c?embed=1",
      staffUrl: "https://satia.so/views/agenda-del-dia-piel-clara",
      staffLabel: "Acceso consultorio",
      postMessageEvent: "piel_clara_horario",
      views: {
        panel:
          "https://satia.so/shared/view/466cac2ebabdc363797a1616?embed=1&layout=fill",
        clientes:
          "https://satia.so/shared/view/466cac2ebabdc363797a1616?embed=1&layout=fill&panel=clientes"
      },
      features: [
        "Agenda una cita conversando con Laura",
        "Correo de confirmación automático",
        "Cancelación o cambio con 12 horas de anticipación",
        "Panel interno de agenda del día (login de Satia)",
        "Resumen diario al dueño"
      ]
    },
    "don-hogar": {
      id: "don-hogar",
      name: "Don Hogar",
      agent: "Camila",
      agentRole: "Mostrador y pedidos",
      sector: "Tienda de artículos para el hogar · Bogotá",
      tagline: "Catálogo, stock, envíos y pedidos por chat, con alerta de stock bajo.",
      href: "../demos/don-hogar/",
      accent: "#C45C26",
      intro:
        "Camila no saluda sola: usa los chips del chat o escribe una de estas preguntas. Atiende mostrador, bodega y ventas por chat.",
      tryPrompts: [
        "¿Tienen ollas de 24 cm en stock en la tienda de Bogotá?",
        "¿Hacen envío a Suba y cuánto tarda un pedido?",
        "Quiero pedir 2 sábanas queen y una toalla de baño"
      ],
      chatEmbedUrl:
        "https://satia.so/shared/view/588334915c801bd9b97bf800?embed=1&layout=fill",
      availabilityEmbedUrl: "",
      views: {
        panel:
          "https://satia.so/shared/view/2716040132d1608f3c926714?embed=1&layout=fill",
        clientes:
          "https://satia.so/shared/view/2716040132d1608f3c926714?embed=1&layout=fill&panel=clientes"
      },
      staffUrl: "",
      staffLabel: "",
      postMessageEvent: "",
      features: [
        "Camila resuelve catálogo, existencias y envíos",
        "Toma pedidos desde el chat",
        "Alerta de stock bajo al equipo",
        "Puente entre mostrador, bodega y ventas por chat",
        "Resumen diario al dueño"
      ]
    },
    "casa-norte": {
      id: "casa-norte",
      name: "Casa Norte",
      agent: "Mateo",
      agentRole: "Calificación y visitas",
      sector: "Inmobiliaria de venta y arriendo · Bogotá",
      tagline: "Califica clientes, muestra inmuebles y agenda visitas con asesores.",
      href: "../demos/casa-norte/",
      accent: "#A67C52",
      intro:
        "Mateo no saluda solo: usa los chips del chat o prueba una de estas preguntas. Califica, muestra inmuebles y agenda visitas.",
      tryPrompts: [
        "Busco arriendo de 2 habitaciones en Usaquén, presupuesto 3 millones",
        "¿Puedo visitar un apartamento el sábado en la mañana?",
        "¿Qué documentos piden para aplicar a un arriendo?"
      ],
      chatEmbedUrl:
        "https://satia.so/shared/view/88ace9a4db372d383ac3b0f3?embed=1&layout=fill",
      availabilityEmbedUrl: "",
      views: {
        panel:
          "https://satia.so/shared/view/5877c1810f41c57557e2364e?embed=1&layout=fill",
        clientes:
          "https://satia.so/shared/view/5877c1810f41c57557e2364e?embed=1&layout=fill&panel=clientes"
      },
      staffUrl: "",
      staffLabel: "",
      postMessageEvent: "",
      features: [
        "Mateo califica el interés del cliente",
        "Muestra inmuebles según lo que busca",
        "Agenda visitas con asesores",
        "Aviso al equipo de visitas nuevas o canceladas",
        "Resumen diario al dueño"
      ]
    }
  }
};
