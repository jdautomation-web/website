(function () {
  "use strict";
  var bundle = window.JD_DEMOS || {};
  var demo = (bundle.demos && bundle.demos["casa-norte"]) || {};
  window.CASA_NORTE = {
    chatEmbedUrl: demo.chatEmbedUrl || "",
    agent: demo.agent || "Mateo",
    iframeSandbox: bundle.iframeSandbox,
    iframeAllow: bundle.iframeAllow,
    allowedOrigins: bundle.allowedOrigins
  };
})();
