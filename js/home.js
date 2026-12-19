/* Home de JD Agents: modo claro/oscuro, menú, efectos de cursor, planes y formularios.
   Los efectos de cursor escriben variables CSS una sola vez por cuadro y solo en su sección. */
(function () {
  var root = document.documentElement;
  var rm = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---- Modo claro / oscuro ---- */
  var themeBtn = document.querySelector('.theme-btn');
  var themeTxt = document.querySelector('.theme-txt');
  var themeMeta = document.querySelector('meta[name="theme-color"]');
  function paintTheme() {
    var dark = root.getAttribute('data-theme') !== 'light';
    themeTxt.textContent = dark ? 'Modo claro' : 'Modo oscuro';
    themeBtn.setAttribute('aria-label', dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
    if (themeMeta) themeMeta.setAttribute('content', dark ? '#0E1613' : '#F1F5F2');
  }
  themeBtn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('jd-theme', next); } catch (e) {}
    paintTheme();
  });
  paintTheme();

  /* ---- Menú en pantallas pequeñas ---- */
  var menuBtn = document.querySelector('.menu-btn');
  var menu = document.getElementById('menu');
  function closeMenu() { menu.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.setAttribute('aria-label', 'Abrir menú'); }
  menuBtn.addEventListener('click', function () {
    var open = !menu.classList.contains('open');
    menu.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  });
  menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeMenu); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('open')) { closeMenu(); menuBtn.focus(); } });

  /* ---- Ayudante: seguir el cursor dentro de un elemento, un cálculo por cuadro ---- */
  function track(el, fn) {
    var x = 0, y = 0, queued = false;
    el.addEventListener('pointermove', function (e) {
      if (rm.matches || e.pointerType === 'touch') return;
      x = e.clientX; y = e.clientY;
      if (queued) return;
      queued = true;
      requestAnimationFrame(function () { queued = false; fn(x, y); });
    }, { passive: true });
  }

  /* Hero: parallax de piezas, inclinación de la ventana y halo de luz */
  var hero = document.querySelector('.hero');
  if (hero) {
    track(hero, function (x, y) {
      var b = hero.getBoundingClientRect();
      var fx = (x - b.left) / b.width, fy = (y - b.top) / b.height;
      hero.style.setProperty('--mx', (fx - 0.5).toFixed(3));
      hero.style.setProperty('--my', (fy - 0.5).toFixed(3));
      hero.style.setProperty('--cx', fx.toFixed(3));
      hero.style.setProperty('--cy', fy.toFixed(3));
    });
    hero.addEventListener('pointerleave', function () { hero.style.setProperty('--mx', '0'); hero.style.setProperty('--my', '0'); });
  }

  /* Borde vivo de las tarjetas */
  document.querySelectorAll('.glow-group').forEach(function (grp) {
    track(grp, function (x, y) {
      grp.querySelectorAll('.glow').forEach(function (c) {
        var b = c.getBoundingClientRect();
        c.style.setProperty('--x', Math.round(x - b.left) + 'px');
        c.style.setProperty('--y', Math.round(y - b.top) + 'px');
      });
    });
  });

  /* Rejilla de puntos que se enciende alrededor del cursor */
  document.querySelectorAll('.sec-dots').forEach(function (sec) {
    var dots = sec.querySelector('.dots-bg');
    if (!dots) return;
    track(sec, function (x, y) {
      var b = dots.getBoundingClientRect();
      dots.style.setProperty('--px', Math.round(x - b.left) + 'px');
      dots.style.setProperty('--py', Math.round(y - b.top) + 'px');
    });
    sec.addEventListener('pointerleave', function () { dots.style.setProperty('--px', '-400px'); });
  });

  /* Entrada de secciones donde el navegador no tiene parallax nativo */
  var nativeScroll = window.CSS && CSS.supports && CSS.supports('animation-timeline: view()');
  if (!nativeScroll && !rm.matches && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll('.rv').forEach(function (el) { io.observe(el); });
  }

  /* ---- Planes: una sola fuente, js/plans.data.js ---- */
  var sizeSel = document.getElementById('q-tam');
  var sizeFor = { entrada: '1', inicia: '1', crece: '2', escala: '3' };
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; }
  function icon(id) {
    var ns = 'http://www.w3.org/2000/svg', s = document.createElementNS(ns, 'svg'), u = document.createElementNS(ns, 'use');
    s.setAttribute('class', 'ic'); s.setAttribute('aria-hidden', 'true'); u.setAttribute('href', '#' + id); s.appendChild(u); return s;
  }
  var grid = document.getElementById('plan-grid');
  if (grid && window.JD_PLANS) {
    window.JD_PLANS.forEach(function (p) {
      var card = el('article', 'card plan lift glow' + (p.featured ? ' feat' : ''));
      if (p.featured) card.appendChild(el('span', 'badge', 'Recomendado'));
      card.appendChild(el('h3', '', p.name));
      card.appendChild(el('p', 'who', p.subtitle));
      card.appendChild(el('p', '', p.who));
      var ul = el('ul');
      p.includes.forEach(function (t) { var li = el('li'); li.appendChild(icon('i-check')); li.appendChild(el('span', '', t)); ul.appendChild(li); });
      card.appendChild(ul);
      if (p.excludes && p.excludes.length) card.appendChild(el('p', 'ex', 'No incluye: ' + p.excludes.join(', ').toLowerCase() + '.'));
      var a = el('a', 'btn' + (p.featured ? ' btn-dark' : ' ghost'), 'Quiero ' + p.name);
      a.href = '#cotizar';
      a.addEventListener('click', function () { if (sizeSel) sizeSel.value = sizeFor[p.id] || '1'; });
      card.appendChild(a);
      grid.appendChild(card);
    });
  }
  var notes = document.getElementById('plan-notes');
  if (notes && window.JD_PLAN_NOTES) window.JD_PLAN_NOTES.forEach(function (t) { notes.appendChild(el('li', '', t)); });

  /* ---- Formularios (sin envío real todavía) ---- */
  var T = {
    needName: 'Escribe tu nombre y un correo válido para continuar.',
    needPick: 'Marca al menos una opción de lo que te interesa.',
    noSend: 'No pudimos enviar tu mensaje en este momento. Inténtalo de nuevo más tarde.',
    plans: ['Inicia', 'Crece', 'Escala']
  };
  function valid(n, c) {
    var a = document.getElementById(n), b = document.getElementById(c);
    var okA = !!a.value.trim(), okB = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(b.value.trim());
    a.setAttribute('aria-invalid', String(!okA));
    b.setAttribute('aria-invalid', String(!okB));
    return okA && okB;
  }
  document.getElementById('qform').addEventListener('submit', function (e) {
    e.preventDefault();
    var note = document.getElementById('qnote'), res = document.getElementById('qres');
    res.hidden = true;
    if (!valid('q-nombre', 'q-correo')) { note.textContent = T.needName; return; }
    var picked = Array.prototype.slice.call(document.querySelectorAll('.checks input:checked'));
    if (!picked.length) { note.textContent = T.needPick; return; }
    var size = +sizeSel.value;
    var custom = size === 4 || picked.some(function (i) { return i.value === 'custom'; });
    var add = picked.some(function (i) { return i.value === 'add'; });
    var t = document.getElementById('qres-t'), b = document.getElementById('qres-b');
    if (custom) {
      t.textContent = 'Agendemos una llamada de 30 minutos';
      b.textContent = 'Lo que necesitas es a la medida. En la llamada lo entendemos bien y luego te enviamos una cotización.';
    } else {
      var p = T.plans[size - 1];
      t.textContent = add ? 'Plan ' + p + ' + adicional' : 'Te recomendamos el plan ' + p;
      b.textContent = add ? 'Plan ' + p + ' más un adicional de marca o web. Te enviaremos la propuesta en menos de 24 horas.' : 'Lo que marcaste está incluido en este plan. Te enviaremos la propuesta con el precio en menos de 24 horas.';
    }
    res.hidden = false;
    note.textContent = T.noSend;
  });
  document.getElementById('cform').addEventListener('submit', function (e) {
    e.preventDefault();
    var note = document.getElementById('cnote');
    if (!valid('c-nombre', 'c-correo')) { note.textContent = T.needName; return; }
    note.textContent = T.noSend;
  });
})();
