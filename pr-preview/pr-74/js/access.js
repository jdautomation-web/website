/**
 * Acceso a demos.
 *
 * Hoy: abierto (enabled = false). No pidas ni valides códigos aquí.
 * Un chequeo solo en el navegador sería trivial de saltar en un sitio estático.
 *
 * Cuando exista un backend (ver README):
 * 1. Pon enabled en true.
 * 2. Completa sessionEndpoint con una función serverless / Edge Function.
 * 3. Ese endpoint valida el código de un solo uso, lo consume y devuelve
 *    una cookie o token de sesión de corta duración.
 * 4. Cada demo consulta este flag y muestra la espera. Nunca compara códigos.
 */
window.JD_DEMO_ACCESS = {
  enabled: false,
  sessionEndpoint: "",
  requestAccessHref: "../../index.html#cotizar"
};
