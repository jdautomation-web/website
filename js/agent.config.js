/**
 * Agente de JD Agents en el cierre de la home.
 *
 * Mientras chatEmbedUrl esté vacío, la home muestra un agente guiado que corre en el
 * navegador: hace las preguntas de diagnóstico y recomienda un plan con js/plans.data.js.
 * No envía nada a ningún lado.
 *
 * Cuando exista el agente de ventas en Satia, pon aquí su vista compartida de solo chat:
 *   chatEmbedUrl: "https://satia.so/shared/view/<id>?embed=1&layout=fill&view=chat"
 * y la home lo embebe en su lugar (mismo sandbox y origen que las demos).
 *
 * No pongas tokens, correos ni datos de clientes aquí.
 */
window.JD_AGENT = {
  chatEmbedUrl: "",
  name: "Agente de JD Agents"
};
