(function () {
  'use strict';
  const T = window.JD_T || ((s) => s);
  const EN = document.documentElement.lang.startsWith('en');
  const LOCALE = EN ? 'en-US' : 'es-CO';

  const CONFIG = window.PIEL_CLARA_CONFIG || {};
  const DATA = window.PIEL_CLARA_DATA || {};
  const TZ = CONFIG.TIMEZONE || 'America/Bogota';

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  const esc = (v) =>
    String(v == null ? '' : v).replace(
      /[&<>"']/g,
      (m) =>
        ({
          '&': '&amp;',
          '<': '&lt;',
          '>': '&gt;',
          '"': '&quot;',
          "'": '&#39;',
        })[m]
    );

  const money = (n) =>
    new Intl.NumberFormat(LOCALE, {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(Number(n) || 0);

  const ICON_CLOCK =
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';

  // ---------- Apertura (hora Bogotá) ----------
  function bogotaNow() {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: TZ,
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(new Date());
    const get = (t) => (parts.find((p) => p.type === t) || {}).value;
    const dow = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[get('weekday')];
    return { dow, mins: (parseInt(get('hour'), 10) % 24) * 60 + parseInt(get('minute'), 10) };
  }

  function renderOpenState() {
    const { dow, mins } = bogotaNow();
    let open = false;
    let note = '';

    if (dow >= 1 && dow <= 5) {
      open = mins >= 480 && mins < 1080;
      if (open) {
        note =
          mins >= 780 && mins < 840
            ? T('En pausa de almuerzo hasta las 2:00 p. m.')
            : T('Atendemos hasta las 6:00 p. m.');
      } else if (mins < 480) {
        note = T('Abrimos hoy a las 8:00 a. m.');
      } else {
        note = dow === 5 ? T('Abrimos el sábado a las 8:00 a. m.') : T('Abrimos mañana a las 8:00 a. m.');
      }
    } else if (dow === 6) {
      open = mins >= 480 && mins < 780;
      note = open
        ? T('Atendemos hasta la 1:00 p. m.')
        : mins < 480
          ? T('Abrimos hoy a las 8:00 a. m.')
          : T('Abrimos el lunes a las 8:00 a. m.');
    } else {
      note = T('Abrimos el lunes a las 8:00 a. m.');
    }

    const label = $('#pc-open-label');
    const noteEl = $('#pc-open-note');
    const dot = $('#pc-open-dot');
    if (label) label.textContent = T(open ? 'Consultorio abierto ahora' : 'Consultorio cerrado ahora');
    if (noteEl) noteEl.textContent = note + T(' Puedes agendar con Laura a cualquier hora.');
    if (dot) {
      dot.classList.toggle('is-open', open);
      dot.classList.toggle('is-closed', !open);
    }

    $$('#pc-hours tr').forEach((tr) => {
      const days = (tr.dataset.dow || '').split(',').map(Number);
      const today = days.includes(dow);
      tr.classList.toggle('is-today', today);
      const th = tr.querySelector('th');
      if (!th) return;
      const base = th.dataset.label || th.textContent.replace(/\s*(hoy|today)\s*$/i, '').trim();
      th.dataset.label = base;
      th.innerHTML =
        esc(base) + (today ? ` <span class="today-badge">${T('hoy')}</span>` : '');
    });
  }

  function renderStatusHours() {
    const el = $('#pc-status-hours');
    if (!el || !DATA.clinic) return;
    const rows = DATA.clinic.hours || [];
    el.innerHTML = rows
      .map(
        (h) =>
          `<dt>${esc(h.shortLabel || h.label)}</dt><dd>${esc(h.text)}</dd>`
      )
      .join('');
  }

  function renderHoursTable() {
    const el = $('#pc-hours');
    if (!el || !DATA.clinic) return;
    el.innerHTML = (DATA.clinic.hours || [])
      .map((h) => {
        const dow = (h.days || []).join(',');
        const note = h.note
          ? `<span class="hours-sub">${esc(h.note)}</span>`
          : '';
        return `<tr data-dow="${esc(dow)}"><th scope="row">${esc(h.label)}</th><td>${esc(h.text)}${note}</td></tr>`;
      })
      .join('');
  }

  // ---------- Chat panel (iframe lazy) ----------
  let panelOpen = false;
  let chatLoaded = false;
  let lastFocus = null;
  let pendingSlotMessage = '';

  const panel = $('#pc-panel');
  const launcher = $('#pc-launcher');
  const chatHost = $('#pc-chat-host');
  const chatError = $('#pc-chat-error');
  const slotToast = $('#pc-slot-toast');
  const slotSummary = $('#pc-slot-summary');
  const slotCopyBtn = $('#pc-slot-copy');

  function mountChatIframe() {
    if (!chatHost) return;
    const url = (CONFIG.CHAT_EMBED_URL || '').trim();
    const satia = window.JD_SATIA;
    if (!satia || !satia.isAllowedUrl(url)) {
      chatError.classList.add('is-visible');
      return;
    }
    chatError.classList.remove('is-visible');
    chatHost.textContent = '';
    const iframe = satia.makeIframe(
      url,
      T('Chat con Laura, asistente de agenda de Piel Clara'),
      CONFIG
    );
    iframe.setAttribute('loading', 'eager');
    iframe.addEventListener('error', () => {
      chatError.classList.add('is-visible');
    });
    chatHost.appendChild(iframe);
    chatLoaded = true;
  }

  function ensureChat() {
    if (chatLoaded && chatHost.querySelector('iframe')) {
      chatError.classList.remove('is-visible');
      return;
    }
    mountChatIframe();
  }

  function hideSlotToast() {
    pendingSlotMessage = '';
    if (!slotToast) return;
    slotToast.classList.add('is-hidden');
    slotToast.hidden = true;
    if (slotSummary) slotSummary.textContent = '';
    if (slotCopyBtn) {
      slotCopyBtn.classList.remove('is-copied');
      slotCopyBtn.textContent = T('Copiar mensaje');
    }
  }

  function showSlotToast(slot) {
    if (!slotToast || !slotSummary) return;
    const lines = [];
    if (slot.fecha) lines.push(slot.fecha);
    if (slot.hora) lines.push(slot.hora);
    if (slot.especialista) lines.push(T(slot.especialista));
    if (slot.servicio) lines.push(T(slot.servicio));
    slotSummary.textContent = lines.length
      ? lines.join(' · ')
      : (!EN && slot.mensaje) || T('Horario seleccionado en disponibilidad.');
    pendingSlotMessage =
      (!EN && slot.mensaje) ||
      [
        T('Quiero agendar'),
        slot.servicio ? `${T('el servicio')} ${T(slot.servicio)}` : null,
        slot.especialista ? `${T('con')} ${T(slot.especialista)}` : null,
        slot.fecha || slot.hora
          ? `${T('para el')} ${[slot.fecha, slot.hora].filter(Boolean).join(T(' a las '))}`
          : null,
      ]
        .filter(Boolean)
        .join(' ') + '.';
    slotToast.classList.remove('is-hidden');
    slotToast.hidden = false;
    if (slotCopyBtn) {
      slotCopyBtn.classList.remove('is-copied');
      slotCopyBtn.textContent = T('Copiar mensaje');
    }
  }

  function openChat(opts) {
    if (!panel || !launcher) return;
    const keepToast = opts && opts.keepToast;
    if (!keepToast) hideSlotToast();
    lastFocus = document.activeElement;
    panelOpen = true;
    panel.classList.remove('pc-closed');
    launcher.setAttribute('aria-expanded', 'true');
    const label = $('#pc-launcher-label');
    if (label) label.textContent = T('Cerrar chat');
    // En celular el botón flotante sigue visible debajo de la ventana: es el que dice «Cerrar chat»
    if (window.matchMedia('(max-width: 639px)').matches) {
      document.body.style.overflow = 'hidden';
    }
    ensureChat();
    setTimeout(() => {
      try {
        panel.focus({ preventScroll: true });
      } catch (e) {
        /* ignore */
      }
    }, 60);
  }

  function closeChat() {
    if (!panel || !launcher) return;
    panelOpen = false;
    panel.classList.add('pc-closed');
    launcher.classList.remove('is-hidden');
    launcher.setAttribute('aria-expanded', 'false');
    const label = $('#pc-launcher-label');
    if (label) label.textContent = T('Agenda con Laura');
    document.body.style.overflow = '';
    hideSlotToast();
    if (lastFocus && lastFocus.focus) {
      try {
        lastFocus.focus({ preventScroll: true });
      } catch (e) {
        launcher.focus();
      }
    } else {
      launcher.focus();
    }
  }

  function toggleChat() {
    if (panelOpen) closeChat();
    else openChat();
  }

  async function copySlotMessage() {
    if (!pendingSlotMessage) return;
    try {
      await navigator.clipboard.writeText(pendingSlotMessage);
      if (slotCopyBtn) {
        slotCopyBtn.classList.add('is-copied');
        slotCopyBtn.textContent = T('Copiado');
        setTimeout(() => {
          if (!slotCopyBtn) return;
          slotCopyBtn.classList.remove('is-copied');
          slotCopyBtn.textContent = T('Copiar mensaje');
        }, 2000);
      }
    } catch (e) {
      if (slotCopyBtn) slotCopyBtn.textContent = T('No se pudo copiar');
    }
  }

  // ---------- Servicios ----------
  function renderServices() {
    const el = $('#pc-services');
    if (!el) return;
    const rows = (DATA.services || []).slice();
    if (!rows.length) {
      el.innerHTML =
        `<p class="muted-note">${T('Pregúntale a Laura por nuestros servicios.')}</p>`;
      return;
    }

    let sel = 0;

    function paint() {
      const s = rows[sel];
      const prep = s.prep || [];
      const durationHtml =
        s.durationMin != null
          ? `${esc(Math.round(Number(s.durationMin)))} <span>min</span>`
          : `<span class="duration-fallback">${T('Laura confirma')}</span>`;

      el.innerHTML = `
        <div class="service-tabs" role="tablist" aria-label="${T('Servicios')}" aria-orientation="vertical">
          ${rows
            .map(
              (r, i) => `
            <button type="button" role="tab" id="svc-tab-${i}" aria-selected="${i === sel}" aria-controls="svc-panel" data-i="${i}" tabindex="${i === sel ? 0 : -1}" class="service-tab">
              <span>${esc(r.name)}</span>
              <span class="service-tab-price">${esc(money(r.priceUsd))}</span>
            </button>`
            )
            .join('')}
        </div>
        <div id="svc-panel" role="tabpanel" aria-labelledby="svc-tab-${sel}" tabindex="0" class="service-panel">
          <h3>${esc(s.name)}</h3>
          ${s.description ? `<p class="service-desc">${esc(s.description)}</p>` : ''}
          <dl class="service-stats">
            <div>
              <dt>${ICON_CLOCK}${T('Duración')}</dt>
              <dd>${durationHtml}</dd>
            </div>
            <div>
              <dt>${T('Tarifa')}</dt>
              <dd>${esc(money(s.priceUsd))}</dd>
            </div>
          </dl>
          ${
            prep.length
              ? `<div class="prep-block"><h4>${T('Antes de tu cita')}</h4><ul class="prep-list">${prep
                  .map((p) => `<li><span>${esc(p)}</span></li>`)
                  .join(
                    ''
                  )}</ul><p class="prep-note">${T('Son indicaciones generales y no sustituyen las de un profesional.')}</p></div>`
              : ''
          }
          <p class="mt-cta">
            <button type="button" class="btn btn-primary" data-open-chat data-prompt="${esc(T('Quiero agendar: ') + s.name)}">${T('Agendar')} ${esc(EN ? s.name.charAt(0).toLowerCase() + s.name.slice(1) : s.name)}</button>
          </p>
        </div>`;

      $$('[role=tab]', el).forEach((t) => {
        t.addEventListener('click', () => {
          sel = +t.dataset.i;
          paint();
          const next = $('#svc-tab-' + sel);
          if (next) next.focus();
        });
        t.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            sel =
              (sel + (e.key === 'ArrowDown' ? 1 : -1) + rows.length) % rows.length;
            paint();
            const next = $('#svc-tab-' + sel);
            if (next) next.focus();
          }
        });
      });
    }

    paint();
  }

  // ---------- Especialistas ----------
  function initials(n) {
    return (
      String(n || '')
        .replace(/^dra?\.?\s+/i, '')
        .trim()
        .slice(0, 1)
        .toUpperCase() || 'P'
    );
  }

  function shortName(n) {
    return String(n || '').split(' ').slice(0, 2).join(' ');
  }

  function renderSpecialists() {
    const el = $('#pc-specialists');
    if (!el) return;
    const rows = (DATA.specialists || []).filter((r) => r.active !== false);
    if (!rows.length) {
      el.innerHTML =
        `<p class="muted-note">${T('Pregúntale a Laura por la disponibilidad de nuestras especialistas.')}</p>`;
      return;
    }

    el.innerHTML = rows
      .map(
        (r, i) => `
      <article class="specialist">
        ${r.avatar ? `<img class="specialist-avatar tone-${i % 4}" src="${esc(r.avatar)}" alt="" width="64" height="64" loading="lazy">` : `<div class="specialist-avatar tone-${i % 4}" aria-hidden="true">${esc(initials(r.name))}</div>`}
        <div>
          <h3>${esc(r.name)}</h3>
          <p class="specialist-spec">${esc(r.specialty || '')}</p>
          ${r.notes ? `<p class="specialist-notes">${esc(r.notes)}</p>` : ''}
        </div>
        <div class="specialist-action">
          <button type="button" class="btn btn-secondary" data-open-chat data-prompt="${esc(T('Quiero agendar con ') + r.name)}">${T('Agendar con')} ${esc(shortName(r.name))}</button>
        </div>
      </article>`
      )
      .join('');
  }

  // ---------- Cómo funciona ----------
  function renderSteps() {
    const el = $('#pc-steps');
    if (!el) return;
    const steps = DATA.howItWorks || [];
    el.innerHTML = steps
      .map(
        (s, i) => `
      <li class="rv" data-reveal>
        <span class="step-num">${i + 1}</span>
        <h3>${esc(s.title)}</h3>
        <p>${esc(s.text)}</p>
      </li>`
      )
      .join('');
  }

  // ---------- FAQ ----------
  function renderFaq() {
    const el = $('#pc-faq');
    if (!el) return;
    el.innerHTML = (DATA.faq || [])
      .map(
        ([q, a]) => `
      <details class="faq-item">
        <summary><span>${esc(q)}</span><span class="faq-plus" aria-hidden="true">+</span></summary>
        <p>${esc(a)}</p>
      </details>`
      )
      .join('');
  }

  // ---------- Disponibilidad pública (AGENDA_EMBED_URL) ----------
  const SATIA_ORIGINS = new Set(
    CONFIG.AGENDA_EMBED_ORIGINS || ['https://satia.so', 'https://www.satia.so']
  );

  function formatHoraFromMs(ms) {
    const n = Number(ms);
    if (!Number.isFinite(n)) return '';
    try {
      return new Intl.DateTimeFormat(LOCALE, {
        timeZone: TZ,
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      }).format(new Date(n));
    } catch (e) {
      return '';
    }
  }

  /**
   * Formatea el día elegido para el banner "Horario elegido".
   * Las cadenas solo-fecha (YYYY-MM-DD) son días civiles del calendario:
   * `new Date("YYYY-MM-DD")` es medianoche UTC y, al formatear en
   * America/Bogota (UTC-5), retrocede un día. Por eso esas cadenas se
   * interpretan por partes y se formatean en UTC (mediodía) para que el
   * weekday/día/mes coincidan con el slot sin depender del huso del visitante.
   */
  function formatFecha(value) {
    if (value == null || value === '') return '';
    if (typeof value === 'string' && !/^\d{4}-\d{2}-\d{2}/.test(value) && Number.isNaN(Date.parse(value))) {
      return value;
    }

    const dateOnly =
      typeof value === 'string' ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim()) : null;
    if (dateOnly) {
      const y = Number(dateOnly[1]);
      const m = Number(dateOnly[2]);
      const day = Number(dateOnly[3]);
      const d = new Date(Date.UTC(y, m - 1, day, 12, 0, 0));
      if (Number.isNaN(d.getTime())) return String(value);
      try {
        return new Intl.DateTimeFormat(LOCALE, {
          timeZone: 'UTC',
          weekday: 'long',
          day: 'numeric',
          month: 'long',
        }).format(d);
      } catch (e) {
        return String(value);
      }
    }

    const d = value instanceof Date ? value : new Date(value);
    if (Number.isNaN(d.getTime())) return String(value);
    try {
      return new Intl.DateTimeFormat(LOCALE, {
        timeZone: TZ,
        weekday: 'long',
        day: 'numeric',
        month: 'long',
      }).format(d);
    } catch (e) {
      return String(value);
    }
  }

  /**
   * Forma real del postMessage (inspeccionada en el embed Satia):
   * {
   *   source: 'SATIA_EMBED',
   *   token: '...',
   *   type: 'event',
   *   event: 'piel_clara_horario',
   *   data: {
   *     fecha,           // día elegido
   *     hora_ms,         // instante en ms (no "hora")
   *     especialista,
   *     servicio,
   *     duracion_min,
   *     mensaje          // texto listo para pegar en el chat
   *   }
   * }
   * Resize: { source:'SATIA_EMBED', type:'resize', height:number }
   */
  function normalizeHorarioPayload(raw) {
    if (!raw || typeof raw !== 'object') return null;

    let eventName = null;
    let data = null;

    if (raw.source === 'SATIA_EMBED' && raw.type === 'event') {
      eventName = raw.event;
      data = raw.data;
    } else if (raw.name === 'piel_clara_horario' || raw.event === 'piel_clara_horario' || raw.type === 'piel_clara_horario') {
      eventName = 'piel_clara_horario';
      data = raw.data && typeof raw.data === 'object' ? raw.data : raw.payload || raw;
    } else if (raw.payload && (raw.payload.event === 'piel_clara_horario' || raw.payload.name === 'piel_clara_horario')) {
      eventName = 'piel_clara_horario';
      data = raw.payload.data || raw.payload;
    }

    if (eventName !== 'piel_clara_horario' || !data || typeof data !== 'object') return null;

    const hora =
      data.hora ||
      data.hora_texto ||
      (data.hora_ms != null ? formatHoraFromMs(data.hora_ms) : '') ||
      '';

    return {
      fecha: formatFecha(data.fecha) || (data.fecha != null ? String(data.fecha) : ''),
      hora: String(hora || ''),
      especialista: data.especialista != null ? String(data.especialista) : '',
      servicio: data.servicio != null ? String(data.servicio) : '',
      duracion_min: data.duracion_min,
      mensaje: data.mensaje != null ? String(data.mensaje) : '',
      raw: data,
    };
  }

  function applyAgendaHeight(height) {
    const iframe = $('#pc-agenda-iframe');
    if (!iframe) return;
    const h = Math.round(Number(height));
    if (!Number.isFinite(h) || h < 200 || h > 2000) return;
    const min = window.matchMedia('(min-width: 768px)').matches ? 900 : 720;
    const next = Math.max(h, min);
    const prev = parseInt(iframe.style.height, 10) || 0;
    if (Math.abs(next - prev) < 16) return;
    const px = next + 'px';
    iframe.style.height = px;
    iframe.style.minHeight = px;
    const wrap = $('#pc-agenda');
    if (wrap) wrap.style.minHeight = px;
  }

  function onSatiaMessage(e) {
    if (!SATIA_ORIGINS.has(e.origin)) return;
    const data = e.data;
    if (!data || typeof data !== 'object') return;

    if (data.source === 'SATIA_EMBED' && data.type === 'resize' && data.height != null) {
      applyAgendaHeight(data.height);
      return;
    }

    const slot = normalizeHorarioPayload(data);
    if (!slot) return;
    showSlotToast(slot);
    openChat({ keepToast: true });
  }

  function renderAgenda() {
    const el = $('#pc-agenda');
    if (!el) return;
    const url = (CONFIG.AGENDA_EMBED_URL || '').trim();
    const satia = window.JD_SATIA;

    if (!satia || !satia.isAllowedUrl(url)) {
      el.innerHTML = `
        <div class="agenda-placeholder">
          <svg width="56" height="56" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <circle cx="16" cy="16" r="15" fill="#E4ECE8"/>
            <path d="M16 6c4.6 4.2 7 7.9 7 11.2A7 7 0 0 1 16 24a7 7 0 0 1-7-6.8C9 13.9 11.4 10.2 16 6Z" fill="#2F5D50"/>
          </svg>
          <h3>${T('Consulta la disponibilidad')}</h3>
          <p>${T('Escríbele a Laura y ella te muestra los horarios reales.')}</p>
          <p class="mt-block">
            <button type="button" class="btn btn-primary" data-open-chat>${T('Agenda con Laura')}</button>
          </p>
        </div>`;
      return;
    }

    el.textContent = '';
    const iframe = satia.makeIframe(url, T('Disponibilidad pública de Piel Clara'), CONFIG);
    iframe.id = 'pc-agenda-iframe';
    el.appendChild(iframe);
  }


  function gateIfNeeded() {
    const access = window.JD_DEMO_ACCESS || { enabled: false };
    if (!access.enabled) return true;
    const gate = $('#pc-access-gate');
    const main = $('#contenido');
    const launcher = $('#pc-launcher');
    const panel = $('#pc-panel');
    if (main) main.hidden = true;
    if (launcher) launcher.hidden = true;
    if (panel) panel.hidden = true;
    if (gate) gate.hidden = false;
    return false;
  }

  // ---------- Reveal ----------
  function setupReveal() {
    const els = $$('[data-reveal]');
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const vh = window.innerHeight;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.remove('rv-pre');
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    els.forEach((el, i) => {
      if (el.getBoundingClientRect().top < vh) return;
      el.classList.add('rv-pre');
      el.style.transitionDelay = (i % 4) * 70 + 'ms';
      io.observe(el);
    });
    setTimeout(() => els.forEach((el) => el.classList.remove('rv-pre')), 6000);
  }

  // ---------- Events ----------
  function bindEvents() {
    if (launcher) launcher.addEventListener('click', toggleChat);
    const closeBtn = $('#pc-panel-close');
    if (closeBtn) closeBtn.addEventListener('click', closeChat);
    const retry = $('#pc-retry');
    if (retry) {
      retry.addEventListener('click', () => {
        chatLoaded = false;
        ensureChat();
      });
    }
    if (slotCopyBtn) slotCopyBtn.addEventListener('click', copySlotMessage);

    window.addEventListener('message', onSatiaMessage);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && panelOpen) closeChat();
    });

    document.addEventListener('click', (e) => {
      const b = e.target.closest('[data-open-chat]');
      if (b) {
        openChat();
        return;
      }
      const a = e.target.closest('a[data-scroll]');
      if (a) {
        const id = (a.getAttribute('href') || '').slice(1);
        const t = document.getElementById(id);
        if (t) {
          e.preventDefault();
          t.scrollIntoView({
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
              ? 'auto'
              : 'smooth',
            block: 'start',
          });
        }
      }
    });
  }

  function boot() {
    if (!gateIfNeeded()) return;
    renderStatusHours();
    renderHoursTable();
    renderServices();
    renderSpecialists();
    renderSteps();
    renderFaq();
    renderAgenda();
    renderOpenState();
    setInterval(renderOpenState, 60000);
    bindEvents();
    setupReveal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
