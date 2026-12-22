/* Agente del cierre de la home.
   Con JD_AGENT.chatEmbedUrl embebe el agente real de Satia. Sin él, corre un agente guiado
   en el navegador que diagnostica y recomienda un plan. El guiado no envía nada. */
(function () {
  var CFG = window.JD_AGENT || {};
  var card = document.querySelector('.agent-card');
  if (!card) return;
  var log = document.getElementById('agent-log');
  var chips = document.getElementById('agent-chips');
  var form = document.getElementById('agent-form');
  var input = document.getElementById('agent-input');
  var resetBtn = card.querySelector('.agent-reset');
  var rm = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---- Tema del chat: sale de las variables de color del sitio (css/colors.css + home.css).
     Se lee en vivo, así que al cambiar la paleta el chat la toma solo, sin correr nada más. ---- */
  var px;
  function hex(css) {
    if (!px) { var c = document.createElement('canvas'); c.width = c.height = 1; px = c.getContext('2d', { willReadFrequently: true }); }
    px.clearRect(0, 0, 1, 1); px.fillStyle = '#000'; px.fillStyle = css; px.fillRect(0, 0, 1, 1);
    var d = px.getImageData(0, 0, 1, 1).data;
    return [d[0], d[1], d[2]].map(function (n) { return ('0' + n.toString(16)).slice(-2); }).join('');
  }
  function theme() {
    var cs = getComputedStyle(document.documentElement), v = function (n) { return hex(cs.getPropertyValue(n).trim()); };
    return {
      theme: document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark',
      bg: v('--bg'), surface: v('--sf'), text: v('--tx'), muted: v('--mu'), border: v('--ln'), accent: v('--btn'), accentText: v('--btn-tx')
    };
  }
  /* Antes se le pasaban a Satia colores por la URL (text, bg, accent…). No cambiaba el chat, pero al
     parecer sí tomaba "text" para el texto que se escribe: claro sobre su caja blanca, invisible.
     Se le pasa solo el enlace original. */
  function themedUrl(u) { return u; }

  /* ---- Agente real de Satia, si está configurado ---- */
  var url = (CFG.chatEmbedUrl || '').trim();
  var satia = window.JD_SATIA, demosCfg = window.JD_DEMOS || {};
  if (url && satia && satia.isAllowedUrl(url)) {
    /* La cabecera es la nuestra (marca, estado y reinicio). La de Satia, con su X, queda
       recortada arriba dentro de .agent-frame (ver --satia-head en home.css). */
    [log, chips, form].forEach(function (n) { if (n) n.remove(); });
    var iframe = satia.makeIframe(themedUrl(url), 'Chat con ' + (CFG.name || 'el agente de JD Agents'), demosCfg);
    iframe.setAttribute('loading', 'eager');
    var frame = document.createElement('div');
    frame.className = 'agent-frame';
    frame.appendChild(iframe);
    card.classList.add('is-live');
    card.appendChild(frame);
    /* Caja de texto de Satia: es blanca y escribe la letra casi blanca (~#ECF0EB). Las capas de
       home.css (::before/::after) la recolorean, pero tienen alto fijo: al escribir varias líneas la
       caja crece hacia arriba y lo nuevo queda blanco, con la letra invisible. Donde el navegador
       acepta filtros SVG en backdrop-filter (Chrome, Edge, Firefox), una capa encima la encuentra sola
       en cada cuadro, mida lo que mida: toma lo muy claro (caja y letra), borra lo delgado (texto de
       los mensajes, bordes de las sugerencias, barra de scroll), se queda con la zona grande y le
       rellena los huecos (texto de ayuda, botón de enviar). Ahí
       invierte y amplifica la diferencia entre letra y fondo (como brightness 12) y un anillo del
       mismo tono tapa el borde. En claro el chat ya viene invertido, así que busca lo muy oscuro. Safari no
       aplica estos filtros: ahí siguen las capas de alto fijo. */
    var ua = navigator.userAgent;
    var svgBox = window.CSS && CSS.supports && CSS.supports('backdrop-filter', 'url(#a)') &&
      !(/AppleWebKit/.test(ua) && !/Chrome\//.test(ua));
    if (svgBox && !document.getElementById('jd-satia-filters')) {
      function table(from, to) { var v = []; for (var k = 0; k < 64; k++) v.push(k >= from && k < to ? 1 : 0); return v.join(' '); }
      function boxFilter(id, lumTable, base, flood, tint) {
        var g = '-2.5512 -8.5824 -0.8664 0 ' + base + ' ';
        var soft = '-.4252 -1.4304 -.1444 0 ' + (base === 1 ? 1 : 2) + ' ';
        /* contraste frente a la caja: oscuro → 1 - gris (caja blanca); claro → gris (caja negra) */
        var l = base === 1 ? '.2126 .7152 .0722 0 0 ' : '-.2126 -.7152 -.0722 0 1 ';
        return '<filter id="' + id + '" color-interpolation-filters="sRGB" x="0" y="0" width="100%" height="100%">' +
          '<feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 .2126 .7152 .0722 0 0"/>' +
          '<feComponentTransfer result="bright"><feFuncA type="discrete" tableValues="' + lumTable + '"/></feComponentTransfer>' +
          /* 1. cierre horizontal: rellena, fila por fila, los huecos de la caja (texto gris de ayuda y
                botón de enviar). Cerca de los bordes de la capa se come unos px: se devuelven. */
          '<feMorphology operator="dilate" radius="22 0"/><feMorphology operator="erode" radius="22 0"/>' +
          '<feComposite in2="bright" operator="over"/>' +
          /* 2. solo filas que ocupan casi todo el ancho (la caja mide 260 px o más): descarta las
                sugerencias de Satia, también la que tiene el mouse encima y se pinta clara */
          '<feMorphology operator="erode" radius="120 0"/><feMorphology operator="dilate" radius="120 0"/>' +
          /* 3. y solo lo que mide 41 px o más de alto (la caja, 86 px o más): descarta las líneas de
                texto de los mensajes, que en el paso 1 quedan como franjas */
          '<feMorphology operator="erode" radius="0 20"/><feMorphology operator="dilate" radius="0 20"/>' +
          /* el borde de 2 px (antialias de la caja) va con el tono plano del anillo */
          '<feMorphology operator="erode" radius="2" result="box"/>' +
          '<feMorphology in="box" operator="dilate" radius="5" result="box2"/>' +
          /* Dos recoloreos: fuerte (x12) para la letra casi blanca de Satia y suave (x2) para lo que ya
             tiene contraste (texto gris de ayuda, botón de enviar). Con x12 esos se saturan: el texto
             de ayuda sale en negrilla y el círculo del botón en serrucho. Se elige por zona: donde hay
             algo con contraste a menos de 2 px, va el suave; así se conserva el antialias. */
          '<feColorMatrix in="SourceGraphic" type="matrix" values="' + g + g + g + '0 0 0 0 1"/>' +
          '<feComponentTransfer><feFuncR type="linear" slope="' + (1 - tint[0]) + '" intercept="' + tint[0] + '"/>' +
          '<feFuncG type="linear" slope="' + (1 - tint[1]) + '" intercept="' + tint[1] + '"/>' +
          '<feFuncB type="linear" slope="' + (1 - tint[2]) + '" intercept="' + tint[2] + '"/></feComponentTransfer>' +
          '<feOffset result="hard"/>' +
          '<feColorMatrix in="SourceGraphic" type="matrix" values="' + soft + soft + soft + '0 0 0 0 1"/>' +
          '<feComponentTransfer><feFuncR type="linear" slope="' + (1 - tint[0]) + '" intercept="' + tint[0] + '"/>' +
          '<feFuncG type="linear" slope="' + (1 - tint[1]) + '" intercept="' + tint[1] + '"/>' +
          '<feFuncB type="linear" slope="' + (1 - tint[2]) + '" intercept="' + tint[2] + '"/></feComponentTransfer>' +
          '<feOffset result="soft"/>' +
          /* contraste de cada píxel frente a la caja (0 = caja), su máximo a 2 px, y de ahí la mezcla:
             la letra de Satia queda por debajo de 0.09; el botón gris (sin texto) ya pasa de 0.14 */
          '<feColorMatrix in="SourceGraphic" type="matrix" values="' + l + l + l + '0 0 0 0 1"/>' +
          '<feMorphology operator="dilate" radius="2"/>' +
          '<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 20 0 0 0 -1.8" result="mix"/>' +
          '<feComposite in="soft" in2="mix" operator="in"/><feComposite in2="hard" operator="over"/>' +
          '<feComposite in2="box" operator="in" result="inbox"/>' +
          '<feFlood flood-color="' + flood + '"/><feComposite in2="box2" operator="in" result="ring"/>' +
          '<feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="ring"/><feMergeNode in="inbox"/></feMerge></filter>';
      }
      var svgWrap = document.createElement('div');
      svgWrap.innerHTML = '<svg id="jd-satia-filters" width="0" height="0" aria-hidden="true" focusable="false" style="position:absolute;width:0;height:0;overflow:hidden">' +
        /* Oscuro: lo más claro que ~0.8; blanco → carbón (#1B2A24), letra → clara, botón → claro */
        boxFilter('jd-satia-box-dark', table(52, 64), 12, '#1B2A24', [27 / 255, 42 / 255, 36 / 255]) +
        /* Claro (chat invertido): lo más oscuro que ~0.2; negro → blanco, letra y botón → tinta (#0E1613) */
        boxFilter('jd-satia-box-light', table(0, 13), 1, '#FFFFFF', [14 / 255, 22 / 255, 19 / 255]) + '</svg>';
      document.body.appendChild(svgWrap.firstChild);
    }
    if (svgBox) {
      var boxFix = document.createElement('div');
      boxFix.className = 'agent-boxfix';
      frame.appendChild(boxFix);
      card.classList.add('svg-box');
    }

    /* Saludo en medio del chat antes de escribir, como en los asistentes de IA. Es nuestro (va
       encima del iframe y no recibe toques) y se va en cuanto la persona entra al chat: al tocar
       el iframe, la página pierde el foco. No vuelve en esta visita (sessionStorage): Satia borra la
       conversación con el tiempo, así que en una visita nueva el saludo vuelve a salir. */
    var HELLO_KEY = 'jd-agent-hello-off';
    var hello = document.createElement('div');
    hello.className = 'agent-hello';
    hello.setAttribute('aria-hidden', 'true');
    var helloLogo = card.querySelector('.av-logo img');
    hello.innerHTML = (helloLogo ? '<span class="agent-hello-mark"><img src="' + helloLogo.getAttribute('src') + '" alt="" width="40" height="28"></span>' : '') +
      '<p class="agent-hello-title">Cuéntanos qué te frena en el día a día</p>' +
      '<p class="agent-hello-sub">Mensajes que se acumulan, citas que se cruzan, reportes a mano… escríbelo como se lo dirías a alguien de tu equipo.</p>';
    frame.appendChild(hello);
    function helloOff() {
      hello.classList.add('is-off');
      try { sessionStorage.setItem(HELLO_KEY, '1'); } catch (e) {}
    }
    try { localStorage.removeItem(HELLO_KEY); if (sessionStorage.getItem(HELLO_KEY) === '1') hello.classList.add('is-off'); } catch (e) {}
    window.addEventListener('blur', function () {
      setTimeout(function () { if (document.activeElement === iframe) helloOff(); }, 0);
    });
    /* Empezar de nuevo: el iframe de Satia guarda otro iframe srcdoc con el chat.
       Recargar solo la URL de fuera no basta: Satia recupera la conversación.
       Se pide el reinicio al iframe interno y, por si esa vista aún no escucha,
       se recarga el embed un momento después. '*' porque el srcdoc tiene origen opaco. */
    var resetLock = 0;
    function reloadChat() { iframe.src = themedUrl(url); }
    function unlockAfterLoad() {
      var token = resetLock;
      function done() {
        iframe.removeEventListener('load', done);
        if (resetLock === token) resetLock = 0;
      }
      iframe.addEventListener('load', done);
      setTimeout(done, 4000);
    }
    if (resetBtn) resetBtn.addEventListener('click', function () {
      if (resetLock) return;
      hello.classList.remove('is-off');
      try { sessionStorage.removeItem(HELLO_KEY); } catch (e) {}
      resetLock = 1;
      var sent = false;
      try {
        iframe.contentWindow.frames[0].postMessage({ type: 'jd:agent-reset' }, '*');
        sent = true;
      } catch (e) {}
      if (!sent) { unlockAfterLoad(); reloadChat(); return; }
      resetLock = setTimeout(function () { unlockAfterLoad(); reloadChat(); }, 700);
    });
    /* Si el visitante cambia de modo, se le avisa al chat sin recargarlo (para no borrar la conversación). */
    new MutationObserver(function () {
      var t = theme();
      try { iframe.contentWindow.postMessage({ type: 'satia:theme', theme: t.theme, colors: t }, 'https://satia.so'); } catch (e) {}
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return;
  }

  /* ---- Agente guiado ---- */
  var state, step, timers = [];
  function later(fn, ms) { timers.push(setTimeout(fn, rm.matches ? 0 : ms)); }
  function scroll() { log.scrollTop = log.scrollHeight; }
  function add(cls, text) { var p = document.createElement('p'); p.className = cls; p.textContent = text; log.appendChild(p); scroll(); return p; }
  function typingOn() { var t = document.createElement('p'); t.className = 'typing show'; t.setAttribute('aria-hidden', 'true'); for (var k = 0; k < 3; k++) t.appendChild(document.createElement('span')); log.appendChild(t); scroll(); return t; }
  function say(lines, then) {
    lines = [].concat(lines);
    var i = 0;
    (function next() {
      if (i >= lines.length) { if (then) then(); return; }
      var t = typingOn();
      later(function () {
        t.remove();
        var line = lines[i++];
        if (typeof line === 'function') line(); else add('msg', line);
        later(next, 350);
      }, 700 + Math.min(String(lines[i]).length * 12, 900));
    })();
  }
  function setChips(list) {
    chips.textContent = '';
    (list || []).forEach(function (c) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'chip-btn'; b.textContent = c;
      b.addEventListener('click', function () { answer(c); });
      chips.appendChild(b);
    });
  }
  function ask(placeholder, list) { input.placeholder = placeholder || 'Escribe tu respuesta'; setChips(list); input.disabled = false; }

  function planFor() {
    var plans = window.JD_PLANS || [], by = function (id) { return plans.filter(function (p) { return p.id === id; })[0]; };
    if (state.preset) return state.preset;
    if (state.size === 'Más de 50' || state.pain === 'Otra cosa') return null;
    if (state.size === '1 a 5' && /consultorio|clínica/i.test(state.biz) && /agenda|citas|mensajes/i.test(state.pain)) return by('entrada');
    return by({ '1 a 5': 'inicia', '5 a 20': 'crece', '20 a 50': 'escala' }[state.size] || 'inicia');
  }

  var flow = [
    { ask: function () { say(['¡Hola! Soy el agente de JD Agents.', 'En un par de minutos vemos qué se puede automatizar en tu negocio. ¿Cómo te llamas?'], function () { ask('Tu nombre'); }); },
      take: function (v) { state.name = v.split(' ')[0]; } },
    { ask: function () { say('Mucho gusto, ' + state.name + '. ¿Qué tipo de negocio tienes?', function () { ask('Ej.: un consultorio, una tienda…', ['Consultorio o clínica', 'Tienda o e-commerce', 'Inmobiliaria', 'Servicios profesionales']); }); },
      take: function (v) { state.biz = v; } },
    { ask: function () { say('¿Y qué es lo que más tiempo te quita hoy?', function () { ask('Cuéntamelo con tus palabras', ['Responder mensajes', 'Agendar citas', 'Hacer seguimiento a clientes', 'Cobrar y recordar pagos', 'Armar reportes', 'Otra cosa']); }); },
      take: function (v) { state.pain = v; } },
    { ask: function () { say(['Eso lo podemos dejar corriendo solo.', '¿Cuántas personas trabajan contigo?'], function () { ask('Elige una opción', ['1 a 5', '5 a 20', '20 a 50', 'Más de 50']); }); },
      take: function (v) { state.size = v; } },
    { ask: function () { say('¿Qué herramientas usan hoy? Por ejemplo WhatsApp Business, Excel, Shopify o un CRM.', function () { ask('Ej.: WhatsApp y Excel', ['Solo WhatsApp', 'WhatsApp y Excel', 'Tenemos un CRM']); }); },
      take: function (v) { state.tools = v; } },
    { ask: function () {
        var p = planFor();
        if (!p) {
          say(['Gracias, ' + state.name + '. Lo tuyo pide algo a la medida.', 'Lo mejor es una llamada de 30 minutos para entenderlo bien y luego te enviamos una cotización.', '¿A qué correo te escribimos para agendarla?'], function () { ask('tu@correo.com'); });
          return;
        }
        say(['Listo, ' + state.name + '. Con lo que me cuentas, este es el plan que encaja:', function () {
          var box = document.createElement('div'); box.className = 'plan-pick';
          var b = document.createElement('b'); b.textContent = 'Plan ' + p.name; box.appendChild(b);
          var s = document.createElement('span'); s.textContent = p.subtitle + ' · ' + p.who; box.appendChild(s);
          var ul = document.createElement('ul');
          p.includes.slice(0, 3).forEach(function (t) { var li = document.createElement('li'); li.textContent = t; ul.appendChild(li); });
          box.appendChild(ul); log.appendChild(box); scroll();
        }, 'El precio depende de lo que montemos, así que te lo damos con la propuesta. ¿A qué correo te la enviamos?'], function () { ask('tu@correo.com'); });
      },
      take: function (v) { state.email = v; },
      check: function (v) { return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v) ? '' : 'Ese correo no parece completo. ¿Me lo escribes de nuevo?'; } },
    { ask: function () {
        say(['Perfecto, ' + state.name + '. Ya tengo todo lo necesario para preparar tu propuesta.', function () { add('note', 'Vista previa: esta conversación todavía no se envía a nadie.'); }], function () { input.placeholder = 'Conversación terminada'; input.disabled = true; setChips(['Empezar de nuevo']); });
      } }
  ];

  function answer(v) {
    v = String(v || '').trim();
    if (!v) return;
    if (v === 'Empezar de nuevo') { start(); return; }
    var cur = flow[step];
    if (!cur || !cur.take) return;
    add('msg me', v);
    input.value = ''; setChips([]); input.disabled = true;
    var err = cur.check && cur.check(v);
    if (err) { say(err, function () { ask(input.placeholder); }); return; }
    cur.take(v);
    step++;
    if (flow[step]) later(function () { flow[step].ask(); }, 300);
  }

  var started = false;
  function start(preset) {
    started = true;
    timers.forEach(clearTimeout); timers = [];
    log.textContent = ''; setChips([]); input.value = ''; input.disabled = true;
    state = { preset: preset || null }; step = 0;
    flow[0].ask();
  }

  form.addEventListener('submit', function (e) { e.preventDefault(); if (!input.disabled) answer(input.value); });
  resetBtn.addEventListener('click', function () { start(); });
  document.addEventListener('jd:plan', function (e) { start(e.detail); });

  /* Arranca cuando la sección se ve, para que el saludo no pase sin que nadie lo lea */
  if ('IntersectionObserver' in window) {
    var o = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { if (!started) start(); o.disconnect(); } }, { threshold: 0.3 });
    o.observe(card);
  } else start();
})();
