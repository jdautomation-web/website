(function () {
  "use strict";

  var CFG = window.DON_HOGAR || {};
  var $ = function (sel, root) {
    return (root || document).querySelector(sel);
  };

  var panel = $("#dh-panel");
  var launcher = $("#dh-launcher");
  var host = $("#dh-chat-host");
  var error = $("#dh-chat-error");
  var open = false;
  var loaded = false;

  function gateIfNeeded() {
    var access = window.JD_DEMO_ACCESS || { enabled: false };
    if (!access.enabled) return true;
    var gate = $("#dh-access-gate");
    var main = $("#contenido");
    if (main) main.hidden = true;
    if (launcher) launcher.hidden = true;
    if (panel) panel.hidden = true;
    if (gate) gate.hidden = false;
    return false;
  }

  function paintChips() {
    var box = $("#dh-chips");
    var intro = $("#dh-intro");
    if (intro && CFG.intro) intro.textContent = CFG.intro;
    if (!box) return;
    box.textContent = "";
    (CFG.tryPrompts || []).forEach(function (text) {
      var span = document.createElement("span");
      span.textContent = text;
      box.appendChild(span);
    });
  }

  function mount() {
    if (!host) return;
    var satia = window.JD_SATIA;
    var url = (CFG.chatEmbedUrl || "").trim();
    if (!satia || !satia.isAllowedUrl(url)) {
      if (error) error.classList.add("is-visible");
      return;
    }
    if (error) error.classList.remove("is-visible");
    host.textContent = "";
    var iframe = satia.makeIframe(url, "Chat con Camila · Don Hogar", CFG);
    iframe.setAttribute("loading", "eager");
    host.appendChild(iframe);
    loaded = true;
  }

  function openChat() {
    if (!panel || !launcher) return;
    open = true;
    panel.classList.remove("dh-closed");
    launcher.setAttribute("aria-expanded", "true");
    if (!loaded) mount();
    panel.focus();
  }

  function closeChat() {
    if (!panel || !launcher) return;
    open = false;
    panel.classList.add("dh-closed");
    launcher.setAttribute("aria-expanded", "false");
    launcher.focus();
  }

  function hours() {
    var label = $("#dh-open-label");
    if (!label) return;
    var parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Bogota",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    }).formatToParts(new Date());
    var get = function (t) {
      return (parts.find(function (p) { return p.type === t; }) || {}).value;
    };
    var dow = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[get("weekday")];
    var mins = (parseInt(get("hour"), 10) % 24) * 60 + parseInt(get("minute"), 10);
    var isOpen = dow === 0 ? mins >= 600 && mins < 840 : dow >= 1 && dow <= 6 && mins >= 540 && mins < 1140;
    label.textContent = isOpen ? "Tienda abierta ahora" : "Tienda cerrada ahora";
  }

  function boot() {
    if (!gateIfNeeded()) return;
    paintChips();
    hours();
    if (launcher) launcher.addEventListener("click", function () { open ? closeChat() : openChat(); });
    var closeBtn = $("#dh-panel-close");
    if (closeBtn) closeBtn.addEventListener("click", closeChat);
    var retry = $("#dh-retry");
    if (retry) retry.addEventListener("click", function () { loaded = false; mount(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && open) closeChat();
    });
    document.addEventListener("click", function (e) {
      if (e.target.closest("[data-open-chat]")) openChat();
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
