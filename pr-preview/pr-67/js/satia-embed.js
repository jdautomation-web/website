/**
 * Iframes de Satia compartidos por las tres demos.
 * URLs solo de satia.so / www.satia.so. Sandbox y allow salen de js/demos.config.js.
 */
(function (w) {
  "use strict";

  function isAllowedUrl(url) {
    if (!url || typeof url !== "string") return false;
    try {
      var u = new URL(url, w.location.href);
      return u.protocol === "https:" && (u.hostname === "satia.so" || u.hostname === "www.satia.so");
    } catch (e) {
      return false;
    }
  }

  function makeIframe(url, title, cfg) {
    var iframe = document.createElement("iframe");
    iframe.src = url;
    iframe.title = title;
    iframe.setAttribute(
      "sandbox",
      (cfg && cfg.iframeSandbox) ||
        "allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
    );
    iframe.setAttribute("allow", (cfg && cfg.iframeAllow) || "clipboard-write");
    iframe.setAttribute("referrerpolicy", "no-referrer");
    iframe.setAttribute("loading", "lazy");
    return iframe;
  }

  function originOk(origin, cfg) {
    var allowed = (cfg && cfg.allowedOrigins) || ["https://satia.so", "https://www.satia.so"];
    return allowed.indexOf(origin) !== -1;
  }

  w.JD_SATIA = {
    isAllowedUrl: isAllowedUrl,
    makeIframe: makeIframe,
    originOk: originOk
  };
})(window);
