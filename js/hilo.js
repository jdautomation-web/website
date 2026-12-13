(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fineHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  function el(tag, className, text) {
    var n = document.createElement(tag);
    if (className) n.className = className;
    if (text) n.textContent = text;
    return n;
  }

  function renderPlans() {
    var host = document.getElementById("plans-ledger");
    var notesHost = document.getElementById("plan-notes");
    var plans = window.JD_PLANS || [];
    var notes = window.JD_PLAN_NOTES || [];
    if (!host) return;
    var quote = "../index.html#cotizar";

    plans.forEach(function (plan) {
      var row = el("article", "plan-row");
      var name = el("div");
      name.appendChild(el("h3", "", plan.name));
      if (plan.featured) name.appendChild(el("span", "pill", "Más usado"));
      if (plan.status === "unconfirmed") name.appendChild(el("span", "pill", "Por confirmar"));
      row.appendChild(name);

      var who = el("div");
      who.appendChild(el("p", "who", plan.subtitle));
      who.appendChild(el("p", "who", plan.who));
      row.appendChild(who);

      var ul = el("ul");
      (plan.includes || []).slice(0, 3).forEach(function (item) {
        ul.appendChild(el("li", "", item));
      });
      row.appendChild(ul);

      var cta = el("a", "btn ghost");
      cta.href = quote;
      cta.textContent = "Cotiza";
      row.appendChild(cta);
      host.appendChild(row);
    });

    if (notesHost) {
      notes.forEach(function (n) {
        notesHost.appendChild(el("span", "", n));
      });
    }
  }

  function reveals() {
    var nodes = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
    if (!nodes.length) return;
    if (reduce || !("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.remove("rv-pre");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    var vh = window.innerHeight;
    nodes.forEach(function (n, i) {
      if (n.getBoundingClientRect().top < vh * 0.92) return;
      n.classList.add("rv-pre");
      n.style.transitionDelay = (i % 5) * 70 + "ms";
      io.observe(n);
    });
  }

  function threadCursor() {
    if (!fineHover || reduce) return;
    document.body.classList.add("has-hilo-cursor");
    var dot = el("div", "hilo-cursor");
    dot.setAttribute("aria-hidden", "true");
    var canvas = document.createElement("canvas");
    canvas.className = "hilo-trail";
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);
    document.body.appendChild(dot);

    var ctx = canvas.getContext("2d");
    var pts = [];
    var x = window.innerWidth / 2;
    var y = window.innerHeight / 2;
    var color = "#c43c24";

    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    window.addEventListener(
      "pointermove",
      function (e) {
        x = e.clientX;
        y = e.clientY;
        var t = e.target.closest(".poster");
        if (t && t.classList.contains("pc")) color = "#2f5d50";
        else if (t && t.classList.contains("dh")) color = "#c45c26";
        else if (t && t.classList.contains("cn")) color = "#a67c52";
        else color = "#c43c24";
        dot.style.background = color;
      },
      { passive: true }
    );

    function tick() {
      pts.push({ x: x, y: y, c: color });
      if (pts.length > 28) pts.shift();
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      if (pts.length > 1) {
        ctx.lineWidth = 1.4;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        for (var i = 1; i < pts.length; i++) {
          ctx.strokeStyle = pts[i].c;
          ctx.globalAlpha = i / pts.length * 0.55;
          ctx.beginPath();
          ctx.moveTo(pts[i - 1].x, pts[i - 1].y);
          ctx.lineTo(pts[i].x, pts[i].y);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }
      dot.style.transform = "translate(" + x + "px," + y + "px)";
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) pts = [];
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderPlans();
    reveals();
    threadCursor();
  });
})();
