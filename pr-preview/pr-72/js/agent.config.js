/**
 * Agente de JD Agents en el cierre de la home.
 *
 * Mientras chatEmbedUrl esté vacío, la home muestra un agente guiado que corre en el
 * navegador: hace las preguntas de diagnóstico y recomienda un plan con js/plans.data.js.
 * No envía nada a ningún lado.
 *
 * Con la vista compartida de solo chat, la home embebe el agente real de Satia
 * (mismo sandbox y origen que las demos).
 *
 * Usa www.satia.so: sin www, Satia redirige y el chat arranca más tarde.
 *
 * No pongas tokens, correos ni datos de clientes aquí.
 */
window.JD_AGENT = {
  chatEmbedUrl: "https://www.satia.so/shared/view/e9aab59a9df45bc2fb0a638f?embed=1&layout=fill",
  name: "Agente de JD Agents"
};
/* Vista del agente en inglés para /en/. Vacía = usa la misma de arriba. */
window.JD_AGENT.chatEmbedUrlEn = "";
if (document.documentElement.lang === "en" && window.JD_AGENT.chatEmbedUrlEn) window.JD_AGENT.chatEmbedUrl = window.JD_AGENT.chatEmbedUrlEn;
