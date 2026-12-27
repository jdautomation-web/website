/**
 * «Lo que hizo el agente»: panel en vivo de Satia de cada demo.
 * HTML: <div class="dv" data-demo="don-hogar"> con .dv-panel[data-view].
 * Si hay pestañas (.dv-tab), solo se muestran las que tienen URL en
 * js/demos.config.js (demos.<id>.views.<vista>). Sin pestañas, se embebe
 * views.panel (o la primera URL disponible) en el panel único.
 * Si no hay URL, se queda la maqueta del panel.
 */
(function () {
  "use strict";
  function urlOf(urls, id) {
    return String((urls && urls[id]) || "").trim();
  }
  function firstUrl(urls) {
    var keys = Object.keys(urls || {});
    for (var i = 0; i < keys.length; i++) {
      var u = urlOf(urls, keys[i]);
      if (u) return u;
    }
    return "";
  }
  function init(root) {
    var bundle = window.JD_DEMOS || {};
    var demo = (bundle.demos && bundle.demos[root.getAttribute("data-demo")]) || {};
    var urls = demo.views || {};
    var satia = window.JD_SATIA;
    var tabs = [].slice.call(root.querySelectorAll(".dv-tab"));
    var panels = [].slice.call(root.querySelectorAll(".dv-panel"));
    function resolveUrl(id) {
      return urlOf(urls, id) || (id === "panel" ? firstUrl(urls) : "");
    }
    function mount(panel) {
      var id = panel.getAttribute("data-view"), url = resolveUrl(id);
      if (!url || panel.querySelector("iframe") || !satia || !satia.isAllowedUrl(url)) return;
      var iframe = satia.makeIframe(url, panel.getAttribute("aria-label") || id, bundle);
      panel.appendChild(iframe);
      var mock = panel.querySelector(".dv-mock"); if (mock) mock.hidden = true;
      var tag = panel.querySelector(".dv-mock-tag"); if (tag) tag.hidden = true;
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
    tabs = tabs.filter(function (t) {
      var id = t.getAttribute("data-view");
      var ok = !!resolveUrl(id);
      if (!ok) {
        t.hidden = true;
        panels.forEach(function (p) {
          if (p.getAttribute("data-view") === id) p.hidden = true;
        });
      }
      return ok;
    });
    var tablist = root.querySelector(".dv-tabs");
    if (tablist && !tabs.length) tablist.hidden = true;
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
    else panels.forEach(function (p) { if (!p.hidden) mount(p); });
  }
  /* Hero fijo: queda pegado donde empieza (debajo del menú) o, si es más alto que la pantalla,
     donde su borde de abajo toca el borde de abajo de la pantalla, para que nunca se corte. */
  function stickHero() {
    var hero = document.querySelector(".stack-hero");
    if (!hero) return;
    var start = 0, header = document.querySelector(".site-header"), ribbon = document.querySelector(".jd-ribbon");
    /* Si el menú va encima del hero (data-over-hero), el hero queda fijo justo debajo de la cinta */
    if (header && header.hasAttribute("data-over-hero")) header = null;
    [ribbon, header].forEach(function (el) {
      if (!el) return;
      var pos = getComputedStyle(el).position;
      if (pos === "sticky" || pos === "fixed") start = Math.max(start, (parseFloat(getComputedStyle(el).top) || 0) + el.offsetHeight);
    });
    var top = Math.min(start, window.innerHeight - hero.offsetHeight);
    hero.style.setProperty("--stick-top", top + "px");
  }
  /* Botón flotante del chat: escondido mientras el hero ocupa la pantalla, para que no tape sus textos
     ni sus botones; aparece cuando «Lo que hizo…» llega a la mitad de la pantalla. Con el chat abierto
     siempre se ve (es el botón para cerrarlo). */
  function launcherAway() {
    var launcher = document.querySelector("#dh-launcher, #cn-launcher, #pc-launcher");
    var over = document.querySelector(".stack-over");
    if (!launcher || !over) return;
    var ticking = false;
    function update() {
      ticking = false;
      var open = launcher.getAttribute("aria-expanded") === "true";
      var away = !open && over.getBoundingClientRect().top > window.innerHeight * 0.55;
      launcher.classList.toggle("is-away", away);
    }
    function queue() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    new MutationObserver(queue).observe(launcher, { attributes: true, attributeFilter: ["aria-expanded"] });
    update();
  }
  /* Menú encima del hero (Casa Norte): transparente mientras está sobre el hero y «Lo que hizo…»;
     vuelve a ser sólido cuando la sección siguiente llega debajo del menú. Guarda su altura en --hh. */
  function headerOverHero() {
    var header = document.querySelector(".site-header[data-over-hero]");
    var under = document.querySelector(".stack-under");
    var over = document.querySelector(".stack-over");
    if (!header || !under) return;
    var ticking = false;
    function update() {
      ticking = false;
      document.documentElement.style.setProperty("--hh", header.offsetHeight + "px");
      var bottom = header.getBoundingClientRect().bottom;
      header.classList.toggle("is-over", under.getBoundingClientRect().top > bottom);
      /* Sobre «Lo que hizo…» toma el fondo de esa sección, para que su píldora no quede detrás del logo */
      header.classList.toggle("is-on-over", !!over && over.getBoundingClientRect().top < bottom);
    }
    function queue() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    update();
  }
  function boot() {
    [].forEach.call(document.querySelectorAll(".dv[data-demo]"), init);
    headerOverHero();
    launcherAway();
    stickHero();
    window.addEventListener("resize", stickHero);
    window.addEventListener("load", stickHero);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
