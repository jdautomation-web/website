(function () {
  "use strict";
  var bundle = window.JD_DEMOS || {};
  var demo = (bundle.demos && bundle.demos["casa-norte"]) || {};
  window.CASA_NORTE = {
    chatEmbedUrl: demo.chatEmbedUrl || "",
    agent: demo.agent || "Mateo",
    tryPrompts: demo.tryPrompts || [],
    intro: demo.intro || "",
    iframeSandbox: bundle.iframeSandbox,
    iframeAllow: bundle.iframeAllow,
    allowedOrigins: bundle.allowedOrigins
  };
})();
