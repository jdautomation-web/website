(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fineHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  function qs(sel, root) {
    return (root || document).querySelector(sel);
  }
  function qsa(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  /* Scroll reveal — sin saltos: el estado inicial ya reserva espacio */
  function reveals() {
    var nodes = qsa("[data-reveal]");
    if (!nodes.length) return;
    if (reduce || !("IntersectionObserver" in window)) {
      nodes.forEach(function (el) {
        el.classList.add("is-in");
      });
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    nodes.forEach(function (el) {
      io.observe(el);
    });
  }

  /* Spotlight que sigue al mouse (fondo, no el cursor nativo) */
  function spotlight() {
    if (!fineHover || reduce) return;
    var stage = qs("[data-spotlight]");
    if (!stage) return;
    var x = 50;
    var y = 30;
    var tx = x;
    var ty = y;
    var raf = 0;
    function tick() {
      x += (tx - x) * 0.12;
      y += (ty - y) * 0.12;
      stage.style.setProperty("--spot-x", x.toFixed(2) + "%");
      stage.style.setProperty("--spot-y", y.toFixed(2) + "%");
      raf = requestAnimationFrame(tick);
    }
    stage.addEventListener(
      "pointermove",
      function (e) {
        var r = stage.getBoundingClientRect();
        tx = ((e.clientX - r.left) / r.width) * 100;
        ty = ((e.clientY - r.top) / r.height) * 100;
      },
      { passive: true }
    );
    raf = requestAnimationFrame(tick);
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) cancelAnimationFrame(raf);
      else raf = requestAnimationFrame(tick);
    });
  }

  /* Tilt + magnetismo en tarjetas y botones */
  function interactive() {
    if (!fineHover || reduce) return;
    qsa("[data-tilt]").forEach(function (card) {
      var rect;
      card.addEventListener("pointerenter", function () {
        rect = card.getBoundingClientRect();
      });
      card.addEventListener(
        "pointermove",
        function (e) {
          if (!rect) rect = card.getBoundingClientRect();
          var px = (e.clientX - rect.left) / rect.width;
          var py = (e.clientY - rect.top) / rect.height;
          var rx = (0.5 - py) * 8;
          var ry = (px - 0.5) * 10;
          card.style.transform =
            "perspective(900px) rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg) translateZ(0)";
          card.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
          card.style.setProperty("--my", (py * 100).toFixed(1) + "%");
        },
        { passive: true }
      );
      card.addEventListener("pointerleave", function () {
        card.style.transform = "";
      });
    });

    qsa("[data-magnet]").forEach(function (btn) {
      var strength = 18;
      btn.addEventListener(
        "pointermove",
        function (e) {
          var r = btn.getBoundingClientRect();
          var dx = e.clientX - (r.left + r.width / 2);
          var dy = e.clientY - (r.top + r.height / 2);
          btn.style.transform =
            "translate(" + (dx / strength).toFixed(2) + "px," + (dy / strength).toFixed(2) + "px)";
        },
        { passive: true }
      );
      btn.addEventListener("pointerleave", function () {
        btn.style.transform = "";
      });
    });
  }

  /* Cursor sutil: un punto que sigue, el cursor del sistema se mantiene */
  function cursor() {
    if (!fineHover || reduce) return;
    var dot = document.createElement("div");
    dot.className = "cursor-dot";
    dot.setAttribute("aria-hidden", "true");
    document.body.appendChild(dot);
    document.body.classList.add("has-cursor-dot");
    var x = 0;
    var y = 0;
    var cx = 0;
    var cy = 0;
    window.addEventListener(
      "pointermove",
      function (e) {
        x = e.clientX;
        y = e.clientY;
      },
      { passive: true }
    );
    function loop() {
      cx += (x - cx) * 0.22;
      cy += (y - cy) * 0.22;
      dot.style.transform = "translate(" + (cx - 4) + "px," + (cy - 4) + "px)";
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }

  document.addEventListener("DOMContentLoaded", function () {
    reveals();
    spotlight();
    interactive();
    cursor();
  });
})();
