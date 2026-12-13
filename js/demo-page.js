(function () {
  "use strict";

  var ALLOWED = null;

  function $(sel, root) {
    return (root || document).querySelector(sel);
  }

  function text(node, value) {
    if (node) node.textContent = value;
  }

  function isAllowedUrl(url) {
    if (!url || typeof url !== "string") return false;
    try {
      var u = new URL(url, window.location.href);
      return u.protocol === "https:" && (u.hostname === "satia.so" || u.hostname === "www.satia.so");
    } catch (e) {
      return false;
    }
  }

  function originOk(origin) {
    return ALLOWED && ALLOWED.has(origin);
  }

  function placeholder(host, title, body) {
    host.textContent = "";
    var box = document.createElement("div");
    box.className = "embed-placeholder";
    var pulse = document.createElement("div");
    pulse.className = "embed-pulse";
    pulse.setAttribute("aria-hidden", "true");
    var h = document.createElement("h3");
    h.textContent = title;
    var p = document.createElement("p");
    p.textContent = body;
    box.appendChild(pulse);
    box.appendChild(h);
    box.appendChild(p);
    host.appendChild(box);
  }

  function makeIframe(url, title, cfg) {
    var iframe = document.createElement("iframe");
    iframe.src = url;
    iframe.title = title;
    iframe.setAttribute("sandbox", cfg.iframeSandbox);
    iframe.setAttribute("allow", cfg.iframeAllow);
    iframe.setAttribute("referrerpolicy", "no-referrer");
    iframe.setAttribute("loading", "lazy");
    return iframe;
  }

  function gateIfNeeded() {
    var access = window.JD_DEMO_ACCESS || { enabled: false };
    if (!access.enabled) return true;
    var panel = $("#access-gate");
    var stage = $("#demo-stage");
    if (stage) stage.hidden = true;
    if (panel) {
      panel.hidden = false;
    }
    return false;
  }

  function fillMeta(demo) {
    text($("#demo-kicker"), demo.sector);
    text($("#demo-title"), demo.name);
    text($("#demo-agent"), "Habla con " + demo.agent);
    text($("#demo-tagline"), demo.tagline);
    var list = $("#demo-features");
    if (list) {
      list.textContent = "";
      (demo.features || []).forEach(function (item) {
        var li = document.createElement("li");
        li.textContent = item;
        list.appendChild(li);
      });
    }
    document.title = demo.name + " · demo · JD Automation";

    var intro = $("#demo-intro");
    if (intro) {
      if (demo.intro) {
        intro.hidden = false;
        text($("#demo-intro-text"), demo.intro);
      } else {
        intro.hidden = true;
      }
    }
    var prompts = $("#demo-prompts");
    if (prompts) {
      prompts.textContent = "";
      (demo.tryPrompts || []).forEach(function (item) {
        var li = document.createElement("li");
        li.textContent = item;
        prompts.appendChild(li);
      });
      prompts.hidden = !(demo.tryPrompts && demo.tryPrompts.length);
    }
  }

  function mountChat(demo, cfg) {
    var host = $("#chat-host");
    if (!host) return;
    var url = (demo.chatEmbedUrl || "").trim();
    if (!isAllowedUrl(url)) {
      placeholder(
        host,
        "El chat se conecta en un momento",
        "Esta demo ya existe en Satia. Falta pegar la URL de embed de " +
          demo.agent +
          " en js/demos.config.js. Mientras tanto, el marco queda listo."
      );
      return;
    }
    host.textContent = "";
    var frame = makeIframe(url, "Chat con " + demo.agent + " · " + demo.name, cfg);
    frame.setAttribute("loading", "eager");
    host.appendChild(frame);
  }

  function mountAvailability(demo, cfg) {
    var wrap = $("#availability-wrap");
    var host = $("#availability-host");
    if (!wrap || !host) return;
    var url = (demo.availabilityEmbedUrl || "").trim();
    if (!url) {
      wrap.hidden = true;
      return;
    }
    wrap.hidden = false;
    if (!isAllowedUrl(url)) {
      placeholder(host, "Disponibilidad", "La URL de disponibilidad no es un embed de Satia.");
      return;
    }
    host.textContent = "";
    var frame = makeIframe(url, "Disponibilidad pública · " + demo.name, cfg);
    frame.id = "availability-frame";
    host.appendChild(frame);
  }

  function mountStaff(demo) {
    var wrap = $("#staff-wrap");
    var link = $("#staff-link");
    if (!wrap || !link) return;
    var url = (demo.staffUrl || "").trim();
    if (!isAllowedUrl(url)) {
      wrap.hidden = true;
      return;
    }
    wrap.hidden = false;
    link.href = url;
    link.rel = "noopener noreferrer";
    link.target = "_blank";
    text(link, demo.staffLabel || "Acceso interno");
  }

  function formatHoraFromMs(ms) {
    var n = Number(ms);
    if (!Number.isFinite(n)) return "";
    try {
      return new Intl.DateTimeFormat("es-CO", {
        timeZone: "America/Bogota",
        hour: "numeric",
        minute: "2-digit"
      }).format(new Date(n));
    } catch (e) {
      return "";
    }
  }

  function normalizeHorario(raw, eventName) {
    if (!raw || typeof raw !== "object") return null;
    var name = null;
    var data = null;
    if (raw.source === "SATIA_EMBED" && raw.type === "event") {
      name = raw.event;
      data = raw.data;
    } else if (raw.name === eventName || raw.event === eventName || raw.type === eventName) {
      name = eventName;
      data = raw.data && typeof raw.data === "object" ? raw.data : raw.payload || raw;
    } else if (raw.payload && (raw.payload.event === eventName || raw.payload.name === eventName)) {
      name = eventName;
      data = raw.payload.data || raw.payload;
    }
    if (name !== eventName || !data || typeof data !== "object") return null;
    var hora = data.hora || data.hora_texto || (data.hora_ms != null ? formatHoraFromMs(data.hora_ms) : "") || "";
    return {
      fecha: data.fecha != null ? String(data.fecha) : "",
      hora: String(hora || ""),
      especialista: data.especialista ? String(data.especialista) : "",
      servicio: data.servicio ? String(data.servicio) : "",
      mensaje: data.mensaje ? String(data.mensaje) : ""
    };
  }

  function showSlot(slot) {
    var toast = $("#slot-toast");
    var summary = $("#slot-summary");
    if (!toast || !summary) return;
    var parts = [];
    if (slot.fecha) parts.push(slot.fecha);
    if (slot.hora) parts.push(slot.hora);
    if (slot.especialista) parts.push(slot.especialista);
    if (slot.servicio) parts.push(slot.servicio);
    summary.textContent = parts.length ? parts.join(" · ") : slot.mensaje || "Horario seleccionado.";
    toast.hidden = false;
  }

  function listenMessages(demo, cfg) {
    var eventName = demo.postMessageEvent;
    window.addEventListener("message", function (event) {
      if (!originOk(event.origin)) return;
      var data = event.data;
      if (data && data.source === "SATIA_EMBED" && data.type === "resize" && data.height != null) {
        var frame = $("#availability-frame");
        var wrap = $("#availability-host");
        var h = Number(data.height);
        if (frame && Number.isFinite(h) && h > 200 && h < 2000) {
          var next = Math.max(720, Math.round(h));
          var prev = parseInt(frame.style.height, 10) || 0;
          if (Math.abs(next - prev) >= 16) {
            frame.style.height = next + "px";
            if (wrap) wrap.style.minHeight = next + "px";
          }
        }
        return;
      }
      if (!eventName) return;
      var slot = normalizeHorario(data, eventName);
      if (slot) showSlot(slot);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var cfg = window.JD_DEMOS;
    var id = document.documentElement.getAttribute("data-demo");
    if (!cfg || !id || !cfg.demos[id]) return;
    ALLOWED = new Set(cfg.allowedOrigins || ["https://satia.so", "https://www.satia.so"]);
    var demo = cfg.demos[id];
    fillMeta(demo);
    if (!gateIfNeeded()) return;
    mountChat(demo, cfg);
    mountAvailability(demo, cfg);
    mountStaff(demo);
    listenMessages(demo, cfg);
  });
})();
