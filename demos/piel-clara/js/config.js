/**
 * Config de Piel Clara. Las URLs de chat, agenda y consultorio salen de js/demos.config.js.
 */
(function () {
  "use strict";
  var bundle = window.JD_DEMOS || {};
  var demo = (bundle.demos && bundle.demos["piel-clara"]) || {};
  window.PIEL_CLARA_CONFIG = {
    CHAT_EMBED_URL: demo.chatEmbedUrl || "",
    AGENDA_EMBED_URL: demo.availabilityEmbedUrl || "",
    AGENDA_EMBED_ORIGINS: bundle.allowedOrigins || ["https://satia.so", "https://www.satia.so"],
    CONSULTORIO_URL: demo.staffUrl || "",
    MAP_LINK_URL:
      "https://www.google.com/maps/search/?api=1&query=Calle+100+%2319-20+Bogot%C3%A1+Colombia",
    TIMEZONE: "America/Bogota",
    iframeSandbox: bundle.iframeSandbox,
    iframeAllow: bundle.iframeAllow
  };
})();
