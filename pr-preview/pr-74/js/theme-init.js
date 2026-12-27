/* Aplica el modo guardado antes de pintar, para que no parpadee. Por defecto: oscuro. */
(function () {
  var t = 'dark';
  try { t = localStorage.getItem('jd-theme') || 'dark'; } catch (e) {}
  if (t !== 'light' && t !== 'dark') t = 'dark';
  document.documentElement.setAttribute('data-theme', t);
})();
