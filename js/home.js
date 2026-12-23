/* Home de JD Agents: navbar flotante, modo claro/oscuro, menú, efectos de cursor,
   pestañas de soluciones, chat en vivo del hero, demos y planes.
   Los efectos de cursor escriben variables CSS una sola vez por cuadro y solo en su elemento. */
(function () {
  /* Textos: en las páginas en inglés, js/i18n.en.js define JD_T */
  var T = window.JD_T || function (s) { return s; };
  var root = document.documentElement;
  var rm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  function raf(fn) { var q = false, args; return function () { args = arguments; if (q) return; q = true; requestAnimationFrame(function () { q = false; fn.apply(null, args); }); }; }

  /* ---- Navbar: a ras arriba; al hacer scroll se separa y flota como píldora ---- */
  var nav = document.querySelector('.nav');
  var navIn = nav.querySelector('.nav-in');
  function measurePill() {
    var logo = nav.querySelector('.logo'), menu = nav.querySelector('.menu ul'), act = nav.querySelector('.nav-actions');
    var w = logo.offsetWidth + menu.scrollWidth + act.offsetWidth + 28 * 2 + 30;
    navIn.style.setProperty('--pill', Math.min(w, window.innerWidth - 32) + 'px');
  }
  /* Saltos largos dentro de la página (del inicio al chat hay unas 15 pantallas en celular): van directo.
     Los cortos siguen animados. */
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey) return;
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    var id = a && a.getAttribute('href').slice(1), to = id && document.getElementById(id);
    if (!to || Math.abs(to.getBoundingClientRect().top) < window.innerHeight * 3) return;
    e.preventDefault();
    history.pushState(null, '', '#' + id);
    to.scrollIntoView({ behavior: 'instant', block: 'start' });
    if (!to.hasAttribute('tabindex')) to.setAttribute('tabindex', '-1');
    to.focus({ preventScroll: true });
  });
  var onScroll = raf(function () { nav.classList.toggle('scrolled', window.scrollY > 20); });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', raf(measurePill));
  measurePill(); onScroll();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measurePill);

  /* ---- Modo claro / oscuro ---- */
  var themeBtn = document.querySelector('.theme-btn');
  var themeMeta = document.querySelector('meta[name="theme-color"]');
  function paintTheme() {
    var dark = root.getAttribute('data-theme') !== 'light';
    themeBtn.setAttribute('aria-pressed', String(dark));
    themeBtn.setAttribute('aria-label', T(dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'));
    if (themeMeta) {
      // La barra del navegador toma el fondo del modo activo (variable --bg de css/home.css)
      var probe = document.createElement('span'); probe.style.color = 'var(--bg)'; probe.hidden = true;
      document.body.appendChild(probe); themeMeta.setAttribute('content', getComputedStyle(probe).color); probe.remove();
    }
  }
  themeBtn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('jd-theme', next); } catch (e) {}
    paintTheme();
  });
  paintTheme();

  /* ---- Selector de idioma: conserva la sección en la que está la persona ---- */
  document.querySelectorAll('.lang a').forEach(function (a) {
    a.addEventListener('click', function () { if (location.hash) a.href = a.href.split('#')[0] + location.hash; });
  });

  /* ---- Menú en pantallas pequeñas ---- */
  var menuBtn = document.querySelector('.menu-btn');
  var menu = document.getElementById('menu');
  function setMenu(open) {
    menu.classList.toggle('open', open);
    nav.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', T(open ? 'Cerrar menú' : 'Abrir menú'));
  }
  menuBtn.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); menuBtn.focus(); } });

  /* ---- Seguir el cursor dentro de un elemento ---- */
  function track(el, fn) {
    var go = raf(fn);
    el.addEventListener('pointermove', function (e) { if (rm.matches || e.pointerType === 'touch') return; go(e.clientX, e.clientY); }, { passive: true });
  }

  /* Hero: parallax de piezas, inclinación de la ventana y halo */
  var hero = document.querySelector('.hero');
  if (hero) track(hero, function (x, y) {
    var b = hero.getBoundingClientRect(), fx = (x - b.left) / b.width, fy = (y - b.top) / b.height;
    hero.style.setProperty('--mx', (fx - 0.5).toFixed(3));
    hero.style.setProperty('--my', (fy - 0.5).toFixed(3));
    hero.style.setProperty('--cx', fx.toFixed(3));
    hero.style.setProperty('--cy', fy.toFixed(3));
  });
  if (hero) hero.addEventListener('pointerleave', function () { hero.style.setProperty('--mx', '0'); hero.style.setProperty('--my', '0'); });

  /* Titular: la palabra rota y la caja se ajusta al ancho de cada palabra */
  var rot = document.querySelector('.rot');
  if (rot) {
    var rin = rot.querySelector('.rot-in'), words = Array.prototype.slice.call(rin.children), wi = 0;
    var fit = function () { var cs = getComputedStyle(rot), pad = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight); rot.style.setProperty('--w', Math.ceil(words[wi].getBoundingClientRect().width + pad) + 'px'); };
    fit();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    window.addEventListener('resize', raf(fit));
    if (!rm.matches) setInterval(function () {
      if (document.hidden) return;
      wi++;
      rin.style.transform = 'translateY(' + (-1.2 * wi) + 'em)';
      fit();
      if (wi === words.length - 1) setTimeout(function () {
        rin.style.transition = 'none'; wi = 0; rin.style.transform = 'translateY(0)';
        void rin.offsetWidth; rin.style.transition = '';
      }, 650);
    }, 2400);
  }

  /* Borde vivo de las tarjetas */
  document.querySelectorAll('.glow-group').forEach(function (grp) {
    track(grp, function (x, y) {
      // primero todas las lecturas, después todas las escrituras (un solo cálculo de diseño)
      // un grupo que también es .glow (la barra del hero) se ilumina a sí mismo
      var cards = grp.matches('.glow') ? [grp] : grp.querySelectorAll('.glow'), boxes = [];
      for (var i = 0; i < cards.length; i++) boxes.push(cards[i].getBoundingClientRect());
      for (var j = 0; j < cards.length; j++) {
        cards[j].style.setProperty('--x', Math.round(x - boxes[j].left) + 'px');
        cards[j].style.setProperty('--y', Math.round(y - boxes[j].top) + 'px');
      }
    });
  });

  /* Borde vivo de los botones (un solo oyente para todos, también los que se crean después) */
  var moveBtn = raf(function (btn, x, y) {
    var b = btn.getBoundingClientRect();
    btn.style.setProperty('--bx', Math.round(x - b.left) + 'px');
    btn.style.setProperty('--by', Math.round(y - b.top) + 'px');
  });
  document.addEventListener('pointermove', function (e) {
    if (rm.matches || e.pointerType === 'touch') return;
    var btn = e.target.closest && e.target.closest('.btn');
    if (btn) moveBtn(btn, e.clientX, e.clientY);
  }, { passive: true });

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

  /* La sección de servicios queda fija mientras la de casos sube por encima */
  var svc = document.querySelector('.svc-sec');
  function stick() { if (svc) svc.style.setProperty('--stick', Math.min(0, window.innerHeight - svc.offsetHeight) + 'px'); }
  window.addEventListener('resize', raf(stick)); stick();

  /* ---- Pestañas de soluciones: cambian las tarjetas sin mover la página ---- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));
  function selectTab(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab, panel = document.getElementById(t.getAttribute('aria-controls'));
      t.classList.toggle('on', on);
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      panel.hidden = !on;
      panel.classList.toggle('on', on);
      if (on && !rm.matches) { panel.classList.remove('enter'); void panel.offsetWidth; panel.classList.add('enter'); }
    });
    if (focus) tab.focus();
    stick();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { selectTab(t); });
    t.addEventListener('keydown', function (e) {
      var k = e.key, n = null;
      if (k === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
      else if (k === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
      else if (k === 'Home') n = tabs[0];
      else if (k === 'End') n = tabs[tabs.length - 1];
      if (n) { e.preventDefault(); selectTab(n, true); }
    });
  });

  /* Tarjetas de vidrio: en pantallas táctiles, tocar muestra el texto completo */
  document.querySelectorAll('.gcard').forEach(function (c) {
    c.addEventListener('click', function () {
      if (finePointer.matches) return;
      var open = !c.classList.contains('open');
      document.querySelectorAll('.gcard.open').forEach(function (o) { o.classList.remove('open'); });
      c.classList.toggle('open', open);
    });
    c.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); c.classList.toggle('open'); }
      if (e.key === 'Escape') c.classList.remove('open');
    });
  });

  /* ---- Escribir texto como si alguien lo tecleara ---- */
  function typeInto(el, text, speed, done) {
    var i = 0, caret = document.createElement('span'), txt = document.createTextNode('');
    caret.className = 'caret';
    el.textContent = '';
    el.appendChild(txt); el.appendChild(caret);
    (function tick() {
      if (el._stop) return;
      i += 1 + Math.round(Math.random());
      txt.nodeValue = text.slice(0, i);
      if (i < text.length) el._t = setTimeout(tick, speed + Math.random() * speed);
      else { caret.remove(); if (done) done(); }
    })();
  }

  /* ---- Chat en vivo del hero, sincronizado con el flujo ---- */
  var demo = document.getElementById('live-demo');
  if (demo && !rm.matches) {
    demo.classList.add('js-live');
    var msgs = Array.prototype.slice.call(demo.querySelectorAll('.chat-log .msg'));
    var texts = msgs.map(function (m) { return m.textContent; });
    var typing = demo.querySelector('.typing');
    var steps = Array.prototype.slice.call(demo.querySelectorAll('.step'));
    var rail = demo.querySelector('.rail');
    var timers = [], running = false, visible = false;
    var later = function (fn, ms) { timers.push(setTimeout(fn, ms)); };
    var light = function (n) {
      steps.forEach(function (s, i) { s.classList.toggle('on', i < n); });
      var s = steps[n - 1];
      if (s) { s.classList.add('flash'); setTimeout(function () { s.classList.remove('flash'); }, 700); }
      rail.style.setProperty('--rail', n <= 1 ? '0' : ((n - 1) / (steps.length - 1)).toFixed(3));
    };
    var reset = function () {
      timers.forEach(clearTimeout); timers = [];
      msgs.forEach(function (m, i) { m._stop = true; clearTimeout(m._t); m.classList.remove('show'); m.textContent = texts[i]; });
      typing.classList.remove('show');
      light(0);
    };
    var agentSays = function (m, i, then) {
      typing.classList.add('show');
      later(function () {
        typing.classList.remove('show');
        m._stop = false; m.classList.add('show');
        typeInto(m, texts[i], 22, then);
      }, 1300);
    };
    var play = function () {
      reset(); running = true;
      later(function () { msgs[0].classList.add('show'); light(1); }, 500);
      later(function () {
        light(2);
        agentSays(msgs[1], 1, function () {
          later(function () { msgs[2].classList.add('show'); }, 1400);
          later(function () { light(3); }, 2100);
          later(function () {
            light(4);
            agentSays(msgs[3], 3, function () {
              later(function () { light(5); }, 500);
              later(function () { light(6); }, 1300);
              later(function () { if (visible && !document.hidden) play(); else running = false; }, 6500);
            });
          }, 2900);
        });
      }, 1500);
    };
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        visible = es[0].isIntersecting;
        if (visible && !running) play();
      }, { threshold: 0.25 }).observe(demo);
    } else play();
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { reset(); running = false; } else if (visible && !running) play();
    });
  } else if (demo) {
    demo.querySelectorAll('.step').forEach(function (s) { s.classList.add('on'); });
  }

  /* ---- Demos: el agente responde en vivo al pasar el cursor (o al verla en celular) ---- */
  document.querySelectorAll('.demo').forEach(function (card) {
    var reply = card.querySelector('.msg.reply');
    if (!reply) return;
    var text = reply.getAttribute('data-text');
    if (rm.matches) { reply.textContent = text; reply.classList.add('show'); return; }
    function run() {
      if (reply._busy || reply.classList.contains('show')) return;
      reply._busy = true; reply._stop = false; reply.classList.add('show');
      typeInto(reply, text, 24, function () { reply._busy = false; });
    }
    card.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'touch') run(); });
    card.addEventListener('focus', run);
    if (!finePointer.matches && 'IntersectionObserver' in window) {
      var o = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { run(); o.disconnect(); } }, { threshold: 0.6 });
      o.observe(card);
    }
  });

  /* ---- Planes: una sola fuente, js/plans.data.js ---- */
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; }
  function icon(id) {
    var ns = 'http://www.w3.org/2000/svg', s = document.createElementNS(ns, 'svg'), u = document.createElementNS(ns, 'use');
    s.setAttribute('class', 'ic'); s.setAttribute('aria-hidden', 'true'); u.setAttribute('href', '#' + id); s.appendChild(u); return s;
  }
  /* Las tarjetas ya vienen escritas en el HTML (tools/build-pages.py las genera desde js/plans.data.js,
     para que buscadores y asistentes de IA lean los planes sin ejecutar JavaScript). Aquí solo se
     conectan los botones; si una página no las trae, se dibujan como antes. */
  var grid = document.getElementById('plan-grid');
  /* Franja de lanzamiento (temporal, primeros pilotos), encima de las tarjetas */
  var launch = window.JD_PLAN_LAUNCH;
  if (grid && launch && !document.querySelector('.plan-launch')) {
    var bar = el('div', 'plan-launch');
    var tag = el('span', 'live'); tag.appendChild(el('span', 'pulse')); tag.appendChild(document.createTextNode(launch.tag)); bar.appendChild(tag);
    bar.appendChild(el('p', '', launch.text));
    var go = el('a', 'plan-launch-go', launch.cta); go.href = '#cotizar'; go.appendChild(icon('i-arrow')); bar.appendChild(go);
    grid.parentNode.insertBefore(bar, grid);
  }
  if (grid && window.JD_PLANS) {
    if (grid.hasAttribute('data-open')) grid.classList.add('is-open', 'no-fold');
    if (!grid.querySelector('.plan')) window.JD_PLANS.forEach(function (p) {
      var card = el('article', 'card plan lift glow' + (p.featured ? ' feat' : ''));
      if (p.featured) card.appendChild(el('span', 'badge', T('Recomendado')));
      card.appendChild(el('h3', '', p.name));
      card.appendChild(el('p', 'who', p.subtitle));
      card.appendChild(el('p', '', p.who));
      var usd = function (n) { return 'USD ' + String(n).replace(/\B(?=(\d{3})+$)/g, '.'); };
      var pr = el('div', 'plan-price'), big = el('b'), old = function (k) { var l = p.list; if (!l || l[k] === p.price[k]) return null; var s = el('s'); s.appendChild(el('span', 'sr', T('Antes '))); s.appendChild(document.createTextNode(usd(l[k]))); return s; };
      var put = function (box, k, pre) { box.appendChild(document.createTextNode(pre)); var o = old(k); if (o) { box.appendChild(o); box.appendChild(document.createTextNode(' ')); } box.appendChild(document.createTextNode(usd(p.price[k]))); };
      if (p.price && p.list) pr.appendChild(el('i', 'plan-tag', T('Precio de lanzamiento')));
      if (p.price) put(big, 'monthly', ''); else big.textContent = T('A la medida');
      if (p.price) big.appendChild(el('small', '', T('/mes')));
      pr.appendChild(big);
      var sub = el('span');
      if (p.price) { put(sub, 'setup', '+ '); sub.appendChild(document.createTextNode(T(' de implementación, una sola vez'))); } else sub.textContent = T('Se cotiza según tu operación');
      pr.appendChild(sub);
      card.appendChild(pr);
      if (p.specs && p.specs.length) {
        var dl = el('dl', 'plan-specs');
        p.specs.forEach(function (r) { var row = el('div'); row.appendChild(el('dt', '', r[0])); row.appendChild(el('dd', '', r[1])); dl.appendChild(row); });
        card.appendChild(dl);
      }
      /* Qué incluye y qué no: plegado en la home para que las tarjetas no se alarguen; abierto en
         la página de planes (data-open). Se abren y cierran todas juntas para comparar parejo. */
      var more = el('div', 'plan-more');
      var ul = el('ul');
      p.includes.forEach(function (t) { var li = el('li'); li.appendChild(icon('i-check')); li.appendChild(el('span', '', t)); ul.appendChild(li); });
      more.appendChild(ul);
      if (p.excludes && p.excludes.length) more.appendChild(el('p', 'ex', T('No incluye: ') + p.excludes.join(', ') + '.'));
      var inner = el('div', 'plan-more-in'); inner.appendChild(more);
      var wrapMore = el('div', 'plan-fold'); wrapMore.appendChild(inner);
      card.appendChild(wrapMore);
      var tog = el('button', 'plan-toggle', T('Ver qué incluye'));
      tog.type = 'button'; tog.setAttribute('aria-expanded', 'false'); tog.appendChild(icon('i-arrow'));
      card.appendChild(tog);
      var a = el('a', 'btn' + (p.featured ? ' btn-dark' : ' ghost'), p.price ? T('Quiero ') + p.name : T('Contactar con ventas'));
      a.href = p.price ? '#cotizar' : 'https://wa.me/573000924043?text=' + encodeURIComponent(T('Hola, quiero cotizar el plan Escala de JD Agents'));
      card.appendChild(a);
      grid.appendChild(card);
    });
    [].forEach.call(grid.querySelectorAll('.plan'), function (card, i) {
      var p = window.JD_PLANS[i];
      var tog = card.querySelector('.plan-toggle');
      if (tog) tog.addEventListener('click', function () {
        var open = !grid.classList.contains('is-open');
        grid.classList.toggle('is-open', open);
        grid.querySelectorAll('.plan-toggle').forEach(function (b) {
          b.setAttribute('aria-expanded', String(open)); b.firstChild.nodeValue = T(open ? 'Ver menos' : 'Ver qué incluye');
        });
      });
      var a = card.querySelector('a.btn');
      if (a && p && p.price) a.addEventListener('click', function () { document.dispatchEvent(new CustomEvent('jd:plan', { detail: p })); });
    });
  }
  var notes = document.getElementById('plan-notes');
  if (notes && window.JD_PLAN_NOTES && !notes.querySelector('li')) window.JD_PLAN_NOTES.forEach(function (t) { notes.appendChild(el('li', '', t)); });

  /* ---- 404: los números giran un poco hacia el cursor ---- */
  var nf = document.querySelector('.nf'), num = nf && nf.querySelector('.nf-num');
  if (num && window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
    nf.addEventListener('pointermove', function (e) {
      num.style.setProperty('--mx', (e.clientX / window.innerWidth * 2 - 1).toFixed(3));
      num.style.setProperty('--my', (e.clientY / window.innerHeight * 2 - 1).toFixed(3));
    });
    nf.addEventListener('pointerleave', function () { num.style.setProperty('--mx', 0); num.style.setProperty('--my', 0); });
  }
})();
