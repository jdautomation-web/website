(function () {
  var root = document.documentElement;
  var lang = 'es';
  var T = {
    es: {
      needName: 'Escribe tu nombre y un correo válido para continuar.',
      needPick: 'Marca al menos una opción de lo que te interesa.',
      noKey: 'No pudimos enviar tu mensaje en este momento. Inténtalo de nuevo más tarde.',
      planT: 'Te recomendamos el plan ', planB: 'Lo que marcaste está incluido en este plan. Te enviaremos la propuesta con el precio en menos de 24 horas.',
      addT: 'Plan ', addB: ' más un adicional de marca o web. Te enviaremos la propuesta en menos de 24 horas.',
      callT: 'Agendemos una llamada de 30 minutos', callB: 'Lo que necesitas es a la medida. En la llamada lo entendemos bien y luego te enviamos una cotización.',
      callBtn: 'Elegir horario',
      plans: ['Inicia', 'Crece', 'Escala'],
      title: 'JD Agents · Agentes de IA, automatización, web y diseño',
      desc: 'Asistentes con IA, automatizaciones, contenido y web en un solo plan mensual para empresas y emprendimientos de Latinoamérica.',
      flow: 'Ejemplo de un flujo automatizado'
    },
    en: {
      needName: 'Enter your name and a valid email to continue.',
      needPick: 'Pick at least one thing you are interested in.',
      noKey: 'We couldn\'t send your message right now. Please try again later.',
      planT: 'We recommend the ', planB: 'Everything you picked is included in this plan. We will send you a proposal with pricing within 24 hours.',
      addT: '', addB: ' plan plus a brand or website add-on. We will send you a proposal within 24 hours.',
      callT: "Let's book a 30-minute call", callB: 'What you need is custom. On the call we will understand it properly, then send you a quote.',
      callBtn: 'Pick a time',
      plans: ['Start', 'Grow', 'Scale'],
      title: 'JD Agents · AI agents, automation, web and design',
      desc: 'AI assistants, automations, content and web in one monthly plan for companies and founders in Latin America.',
      flow: 'Example of an automated flow'
    }
  };
  function setLang(l, save) {
    lang = l;
    root.classList.toggle('en', l === 'en');
    root.lang = l;
    document.getElementById('btn-es').setAttribute('aria-pressed', l === 'es');
    document.getElementById('btn-en').setAttribute('aria-pressed', l === 'en');
    document.querySelectorAll('option[data-' + l + ']').forEach(function (o) { o.textContent = o.dataset[l]; });
    document.querySelectorAll('[data-ph-' + l + ']').forEach(function (el) { el.placeholder = el.getAttribute('data-ph-' + l); });
    document.title = T[l].title;
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', T[l].desc);
    document.getElementById('flow').setAttribute('aria-label', T[l].flow);
    document.getElementById('qres').hidden = true;
    document.getElementById('qnote').textContent = '';
    document.getElementById('cnote').textContent = '';
    if (save) { try { localStorage.setItem('lang', l); } catch (e) {} }
  }
  document.getElementById('btn-es').addEventListener('click', function () { setLang('es', true); });
  document.getElementById('btn-en').addEventListener('click', function () { setLang('en', true); });
  var stored = null;
  try { stored = localStorage.getItem('lang'); } catch (e) {}
  var pref = stored || ((navigator.language || 'es').slice(0, 2) === 'en' ? 'en' : 'es');
  if (pref === 'en') setLang('en', false);

  var sizeSel = document.getElementById('q-tam');
  document.querySelectorAll('[data-plan]').forEach(function (a) {
    a.addEventListener('click', function () {
      sizeSel.value = { entrada: '1', inicia: '1', crece: '2', escala: '3' }[a.dataset.plan];
    });
  });

  function valid(n, c) {
    var a = document.getElementById(n), b = document.getElementById(c);
    var okA = !!a.value.trim(), okB = b.value.indexOf('@') > 0;
    a.setAttribute('aria-invalid', !okA);
    b.setAttribute('aria-invalid', !okB);
    return okA && okB;
  }

  document.getElementById('qform').addEventListener('submit', function (e) {
    e.preventDefault();
    var t = T[lang], note = document.getElementById('qnote'), res = document.getElementById('qres');
    res.hidden = true;
    if (!valid('q-nombre', 'q-correo')) { note.textContent = t.needName; return; }
    var picked = Array.prototype.slice.call(document.querySelectorAll('.checks input:checked'));
    if (!picked.length) { note.textContent = t.needPick; return; }
    var size = +sizeSel.value;
    var custom = size === 4 || picked.some(function (i) { return i.value === 'custom'; });
    var add = picked.some(function (i) { return i.value === 'add'; });
    var html;
    if (custom) {
      html = '<h3>' + t.callT + '</h3><p>' + t.callB + '</p><a class="btn" href="#cotizar">' + t.callBtn + '</a>';
    } else {
      var p = t.plans[size - 1];
      html = add
        ? '<h3>' + t.addT + p + (lang === 'en' ? ' + add-on' : ' + adicional') + '</h3><p>' + (lang === 'en' ? 'The ' + p : 'Plan ' + p) + t.addB + '</p>'
        : '<h3>' + t.planT + p + (lang === 'en' ? ' plan' : '') + '</h3><p>' + t.planB + '</p>';
    }
    res.innerHTML = html;
    res.hidden = false;
    note.textContent = t.noKey;
  });

  document.getElementById('cform').addEventListener('submit', function (e) {
    e.preventDefault();
    var t = T[lang], note = document.getElementById('cnote');
    if (!valid('c-nombre', 'c-correo')) { note.textContent = t.needName; return; }
    note.textContent = t.noKey;
  });
})();
