(function () {
  "use strict";
  var bundle = window.JD_DEMOS || {};
  var demo = (bundle.demos && bundle.demos["don-hogar"]) || {};
  window.DON_HOGAR = {
    chatEmbedUrl: demo.chatEmbedUrl || "",
    agent: demo.agent || "Camila",
    iframeSandbox: bundle.iframeSandbox,
    iframeAllow: bundle.iframeAllow,
    allowedOrigins: bundle.allowedOrigins
  };
})();
