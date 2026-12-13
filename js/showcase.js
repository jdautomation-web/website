(function () {
  "use strict";

  function el(tag, className, text) {
    var n = document.createElement(tag);
    if (className) n.className = className;
    if (text) n.textContent = text;
    return n;
  }

  function renderPlans() {
    var host = document.getElementById("plans-grid");
    var notesHost = document.getElementById("plan-notes");
    var plans = window.JD_PLANS || [];
    var notes = window.JD_PLAN_NOTES || [];
    if (!host) return;

    var quote = "../index.html#cotizar";
    plans.forEach(function (plan, i) {
      var card = el("article", "plan-card" + (plan.featured ? " is-featured" : ""));
      card.setAttribute("data-tilt", "");
      card.setAttribute("data-reveal", "");
      card.style.setProperty("--d", i * 60 + "ms");

      var top = el("div", "plan-card-top");
      var name = el("h3", "", plan.name);
      top.appendChild(name);
      if (plan.featured) top.appendChild(el("span", "pill", "Más usado"));
      if (plan.status === "unconfirmed") {
        top.appendChild(el("span", "pill pill-quiet", "Alcance por confirmar"));
      }
      card.appendChild(top);
      card.appendChild(el("p", "plan-sub", plan.subtitle));
      card.appendChild(el("p", "who", plan.who));
      card.appendChild(el("p", "price-hint", "Implementación + mensualidad · cotización en llamada"));

      var dl = el("div", "plan-lists");
      var incTitle = el("p", "dt", "Incluye");
      var ul = el("ul", "ticks");
      (plan.includes || []).forEach(function (item) {
        ul.appendChild(el("li", "", item));
      });
      dl.appendChild(incTitle);
      dl.appendChild(ul);
      if (plan.excludes && plan.excludes.length) {
        dl.appendChild(el("p", "dt", "No incluye"));
        var ex = el("ul", "ticks ticks-mute");
        plan.excludes.forEach(function (item) {
          ex.appendChild(el("li", "", item));
        });
        dl.appendChild(ex);
      }
      card.appendChild(dl);

      var cta = el("a", "btn" + (plan.featured ? "" : " ghost"));
      cta.href = quote;
      cta.setAttribute("data-magnet", "");
      cta.textContent = "Agenda una llamada / Cotiza";
      card.appendChild(cta);
      host.appendChild(card);
    });

    if (notesHost) {
      notes.forEach(function (n) {
        notesHost.appendChild(el("span", "", n));
      });
    }
  }

  function renderDemos() {
    var host = document.getElementById("demos-grid");
    var cfg = window.JD_DEMOS;
    if (!host || !cfg) return;
    Object.keys(cfg.demos).forEach(function (key, i) {
      var d = cfg.demos[key];
      var a = el("a", "demo-card");
      a.href = d.href;
      a.setAttribute("data-tilt", "");
      a.setAttribute("data-reveal", "");
      a.style.setProperty("--d", i * 80 + "ms");
      a.style.setProperty("--accent-local", d.accent);

      var live = el("span", "live-dot");
      live.appendChild(el("i", "", ""));
      live.appendChild(document.createTextNode("Demo en vivo"));

      var kicker = el("p", "eyebrow", d.sector);
      var h = el("h3", "", d.name);
      var agent = el("p", "agent-line", "Agente " + d.agent + " · " + d.agentRole);
      var tag = el("p", "lede-sm", d.tagline);
      var go = el("span", "card-go", "Abrir demo");

      a.appendChild(live);
      a.appendChild(kicker);
      a.appendChild(h);
      a.appendChild(agent);
      a.appendChild(tag);
      a.appendChild(go);
      host.appendChild(a);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderPlans();
    renderDemos();
  });
})();
