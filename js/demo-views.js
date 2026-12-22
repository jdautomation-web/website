/**
 * «Lo que hizo el agente»: pestañas con las vistas de Satia de cada demo.
 * HTML: <div class="dv" data-demo="don-hogar"> con .dv-tab[data-view] y .dv-panel[data-view].
 * Si la vista tiene URL en js/demos.config.js (demos.<id>.views.<vista>), se embebe al abrir la
 * pestaña; si no, se queda la maqueta del panel.
 */
(function () {
  "use strict";
  function init(root) {
    var bundle = window.JD_DEMOS || {};
    var demo = (bundle.demos && bundle.demos[root.getAttribute("data-demo")]) || {};
    var urls = demo.views || {};
    var satia = window.JD_SATIA;
    var tabs = [].slice.call(root.querySelectorAll(".dv-tab"));
    var panels = [].slice.call(root.querySelectorAll(".dv-panel"));
    function mount(panel) {
      var id = panel.getAttribute("data-view"), url = String(urls[id] || "").trim();
      if (!url || panel.querySelector("iframe") || !satia || !satia.isAllowedUrl(url)) return;
      var iframe = satia.makeIframe(url, panel.getAttribute("aria-label") || id, bundle);
      panel.appendChild(iframe);
      var mock = panel.querySelector(".dv-mock"); if (mock) mock.hidden = true;
    }
    function show(id, focus) {
      tabs.forEach(function (t) {
        var on = t.getAttribute("data-view") === id;
        t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1;
        if (on && focus) t.focus();
      });
      panels.forEach(function (p) {
        var on = p.getAttribute("data-view") === id;
        p.hidden = !on; if (on) mount(p);
      });
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { show(t.getAttribute("data-view")); });
      t.addEventListener("keydown", function (e) {
        var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        show(tabs[(i + d + tabs.length) % tabs.length].getAttribute("data-view"), true);
      });
    });
    if (tabs.length) show(tabs[0].getAttribute("data-view"));
  }
  function boot() { [].forEach.call(document.querySelectorAll(".dv[data-demo]"), init); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
