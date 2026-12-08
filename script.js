/* Calendario de Adviento - lógica. Para editar sorpresas usa content.js */
(function () {
  'use strict';
  var YEAR = 2026, MONTH = 12, TZ = -4; // Bolivia UTC-4
  var SEALS = ['🐞', '🐾', '🦊', '🐢', '🐝', '✦', '🐞', '🐾'];
  var $ = function (id) { return document.getElementById(id); };
  var opened = {};
  try { opened = JSON.parse(localStorage.getItem('adv2026') || '{}'); } catch (e) {}

  function boliviaToday() {
    var d = new Date(Date.now() + TZ * 3600000);
    return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate() };
  }
  // Día más alto desbloqueado (0 = aún no empieza, 24 = todo abierto)
  function unlockedDay(t) {
    t = t || boliviaToday();
    var p = parseInt(new URLSearchParams(location.search).get('preview'), 10);
    if (p >= 0 && p <= 24) return p; // modo prueba para ti: index.html?preview=10
    if (t.y < YEAR || (t.y === YEAR && t.m < MONTH)) return 0;
    if (t.y > YEAR || t.m > MONTH) return 24;
    return Math.min(t.d, 24);
  }
  function daysToChristmas(t) {
    return Math.round((Date.UTC(YEAR, 11, 25) - Date.UTC(t.y, t.m - 1, t.d)) / 864e5);
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function paras(s) {
    return String(s || '').split(/\n\s*\n/).map(function (p) {
      return '<p>' + esc(p).replace(/\n/g, '<br>') + '</p>';
    }).join('');
  }
  function safeUrl(u) { return /^https?:\/\//i.test(u || '') ? esc(u) : ''; }
  function show(id) {
    ['cover', 'calendar'].forEach(function (s) {
      var el = $(s);
      if (el) el.classList.toggle('active', s === id);
    });
    window.scrollTo(0, 0);
  }

  /* ---------- Portada ---------- */
  function renderCountdown() {
    var cd = $('countdown');
    if (!cd) return;
    var n = daysToChristmas(boliviaToday());
    cd.textContent = n > 1 ? 'Faltan ' + n + ' días para Navidad' :
      n === 1 ? 'Mañana es Navidad ✦' : n === 0 ? '¡Feliz Navidad, mi Dalia! ✦' : 'Feliz Navidad ✦';
  }

  /* ---------- Calendario ---------- */
  function swing(btn, n) {
    if (btn.classList.contains('swing')) return;
    btn.classList.add('swing');
    setTimeout(function () { openDay(n); }, 1000);
  }
  function renderGrid() {
    var u = unlockedDay(), today = boliviaToday(), g = $('grid'), n = 0;
    if (!g) return;
    g.innerHTML = '';
    for (var i = 1; i <= 24; i++) {
      var b = document.createElement('button');
      var isOpen = !!opened[i], avail = i <= u;
      b.className = 'cell ' + (avail ? 'avail' : 'locked') + (isOpen ? ' open' : '') +
        (today.y === YEAR && today.m === MONTH && today.d === i ? ' today' : '');
      b.innerHTML = '<span class="behind">✉️</span><span class="door"><b>' + i + '</b><small>' +
        (!avail ? '🔒' : isOpen ? '💙' : SEALS[i % SEALS.length]) + '</small></span>';
      b.setAttribute('aria-label', 'Día ' + i + (avail ? (isOpen ? ', abierto' : ', disponible') : ', bloqueado'));
      if (avail) { b.onclick = swing.bind(null, b, i); }
      else { b.setAttribute('aria-disabled', 'true'); b.onclick = function () { this.animate([{ transform: 'translateX(-4px)' }, { transform: 'translateX(4px)' }, { transform: 'none' }], 250); }; }
      if (isOpen) n++;
      g.appendChild(b);
    }
    var fill = $('barfill'), ptext = $('progtext'), prog = $('progress');
    if (fill) fill.style.width = (n / 24 * 100) + '%';
    if (ptext) ptext.textContent = n + ' de 24 abiertos';
    if (prog) prog.setAttribute('aria-valuenow', n);
  }

  /* ---------- Scrapbook romántico (Día 2) ---------- */
  function scrapbookMarkup(n, d) {
    var corners = d.esquinas || [];
    var cornerPos = ['tl', 'tr', 'bl', 'br'];
    var photosHtml = cornerPos.map(function (pos, idx) {
      var src = corners[idx] || '';
      return '<figure class="sb-corner sb-' + pos + '" data-corner="' + (idx + 1) + '">' +
        '<span class="sb-tape" aria-hidden="true"></span>' +
        '<div class="sb-paper">' +
        (src ? '<img src="' + esc(src) + '" alt="Recuerdo ' + (idx + 1) + ' del día ' + n + '">' :
          '<div class="sb-ph">foto-esquina-' + (idx + 1) + '.jpg</div>') +
        '</div></figure>';
    }).join('');

    var mainSrc = d.principal || '';
    var mainHtml = '<figure class="sb-main">' +
      '<span class="sb-tape sb-tape-top" aria-hidden="true"></span>' +
      '<div class="sb-main-frame">' +
      (mainSrc ? '<img src="' + esc(mainSrc) + '" alt="' + esc(d.alt || d.titulo || 'Fotografía principal') + '">' :
        '<div class="sb-ph sb-ph-main">foto-principal.jpg</div>') +
      '<div class="sb-scrim" aria-hidden="true"></div>' +
      '<div class="sb-letter">' + paras(d.texto) + '</div>' +
      '</div></figure>';

    return '<section class="scrapbook-page" aria-label="Álbum del día ' + n + '">' +
      '<header class="sb-header">' +
      '<span class="tag">Día ' + n + ' · ' + SEALS[n % SEALS.length] + '</span>' +
      '<h3>' + esc(d.titulo || 'Nuestro pequeño rincón') + '</h3>' +
      (d.subtitulo ? '<p class="sb-sub">' + esc(d.subtitulo) + '</p>' : '') +
      '<button type="button" class="sb-open-btn" id="sbOpenBtn" aria-expanded="false">' +
      esc(d.botonAbrir || 'Abrir nuestros recuerdos') + '</button>' +
      '</header>' +
      '<div class="sb-spread" id="sbSpread" hidden>' +
      '<div class="sb-collage">' + photosHtml + mainHtml + '</div>' +
      (d.firma ? '<p class="sb-sign">' + esc(d.firma) + '</p>' : '') +
      '</div></section>';
  }

  function bindScrapbook(d) {
    var btn = $('sbOpenBtn'), spread = $('sbSpread');
    if (!btn || !spread) return;
    function revealSpread() {
      if (!spread.hidden) return;
      spread.hidden = false;
      btn.setAttribute('aria-expanded', 'true');
      btn.classList.add('is-opened');
      requestAnimationFrame(function () {
        spread.classList.add('is-visible');
      });
    }
    btn.onclick = revealSpread;
    if (d && d.autoAbrir) revealSpread();
  }

  /* ---------- Cuatro pequeños regalos (Día 4) ---------- */
  var DAY4_ICONS = ['💋', '🐞', '🍫', '🍟'];

  function spawnDay4Celebration(container) {
    if (!container) return;
    if (matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var old = container.querySelector('.d4-celebration');
    if (old) old.remove();

    var wrap = document.createElement('div');
    wrap.className = 'd4-celebration';
    wrap.setAttribute('aria-hidden', 'true');

    var pieces = 24;
    var colors = ['#F4F8FC', '#BFE7F5', '#8ECAE6', '#DCEEFF', '#E2F1FF'];
    for (var i = 0; i < pieces; i++) {
      var p = document.createElement('span');
      var isFlake = i % 2 === 0;
      p.className = 'd4-confetti-piece ' + (isFlake ? 'is-flake' : 'is-ribbon');
      p.style.left = (8 + Math.random() * 84) + '%';
      p.style.setProperty('--d4-dx', ((Math.random() - 0.5) * 140).toFixed(1) + 'px');
      p.style.setProperty('--d4-rot', (Math.random() * 540 - 270).toFixed(0) + 'deg');
      p.style.setProperty('--d4-delay', (Math.random() * 0.22).toFixed(2) + 's');
      p.style.setProperty('--d4-dur', (1.15 + Math.random() * 0.65).toFixed(2) + 's');
      p.style.background = isFlake ? 'transparent' : colors[i % colors.length];
      if (isFlake) {
        p.textContent = i % 4 === 0 ? '✦' : '❄';
      }
      wrap.appendChild(p);
    }

    container.appendChild(wrap);
    setTimeout(function () {
      if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
    }, 2050);
  }

  function fourGiftsMarkup(n, d) {
    var sobres = d.sobres || [];
    var cardsHtml = sobres.map(function (s, idx) {
      var num = esc(s.numero || String(idx + 1).padStart(2, '0'));
      var label = esc(s.etiqueta || s.titulo || ('Regalo ' + num));
      var icon = DAY4_ICONS[idx % DAY4_ICONS.length];
      return '<button type="button" class="d4-mini d4-mini-' + (idx + 1) + '" data-idx="' + idx + '" aria-label="Abrir sobre ' + num + ': ' + label + '">' +
        '<span class="d4-mini-glow" aria-hidden="true"></span>' +
        '<span class="d4-mini-top"><span class="d4-num">' + num + '</span><span class="d4-badge" data-d4-badge>Cerrado</span></span>' +
        '<span class="d4-mini-flap" aria-hidden="true"></span>' +
        '<span class="d4-mini-icon" aria-hidden="true">' + icon + '</span>' +
        '<span class="d4-mini-title">' + label + '</span>' +
        '<span class="d4-mini-hint" data-d4-hint>Toca para abrir</span>' +
        '</button>';
    }).join('');

    return '<section class="d4-wrap" id="d4Wrap" aria-label="Día ' + n + ': Cuatro pequeños regalos">' +
      '<div class="d4-intro-card" id="d4Intro">' +
      '<span class="tag">Día ' + n + ' · ' + SEALS[n % SEALS.length] + '</span>' +
      '<h3>' + esc(d.titulo || 'Cuatro pequeños regalos para ti') + '</h3>' +
      paras(d.intro || 'Preparé cuatro sorpresitas para ti. Abre cada sobre y descubre qué puedes canjear conmigo. No tienes que elegir uno solo... ¡los cuatro son tuyos!') +
      '<div class="d4-actions"><button type="button" class="btn d4-open-letter-btn" id="d4OpenLetter">' +
      esc(d.botonAbrir || 'Abrir mi carta') + '</button></div>' +
      '</div>' +
      '<div class="d4-vault" id="d4Vault" hidden>' +
      '<header class="d4-vault-header">' +
      '<span class="tag">Día ' + n + ' · ' + SEALS[n % SEALS.length] + '</span>' +
      '<h3>' + esc(d.titulo || 'Cuatro pequeños regalos para ti') + '</h3>' +
      '<p class="d4-vault-sub">Elige cualquiera de los cuatro sobres para descubrir tu vale.</p>' +
      '</header>' +
      '<div class="d4-grid" id="d4Grid">' + cardsHtml + '</div>' +
      '</div>' +
      '<div class="d4-voucher-stage" id="d4VoucherStage" hidden></div>' +
      '</section>';
  }

  function bindFourGifts(d) {
    var wrap = $('d4Wrap');
    var intro = $('d4Intro');
    var vault = $('d4Vault');
    var voucherStage = $('d4VoucherStage');
    var openLetterBtn = $('d4OpenLetter');
    if (!wrap || !intro || !vault || !voucherStage || !openLetterBtn) return;

    var sobres = d.sobres || [];
    var discovered = {};

    function refreshMiniStates() {
      var minis = vault.querySelectorAll('.d4-mini');
      Array.prototype.forEach.call(minis, function (btn) {
        var idx = +btn.getAttribute('data-idx');
        var isDisc = !!discovered[idx];
        btn.classList.toggle('is-opened', isDisc);
        var badge = btn.querySelector('[data-d4-badge]');
        var hint = btn.querySelector('[data-d4-hint]');
        if (badge) badge.textContent = isDisc ? 'Abierto ✦' : 'Cerrado';
        if (hint) hint.textContent = isDisc ? 'Ver vale de nuevo' : 'Toca para abrir';
      });
    }

    function backToVault() {
      voucherStage.hidden = true;
      voucherStage.classList.remove('is-open');
      voucherStage.innerHTML = '';
      vault.hidden = false;
      requestAnimationFrame(function () {
        vault.classList.add('is-visible');
      });
      refreshMiniStates();
      if ($('day')) $('day').scrollTop = 0;
    }

    function openVoucher(idx, btnEl) {
      var item = sobres[idx];
      if (!item) return;
      discovered[idx] = true;
      refreshMiniStates();

      if (btnEl) btnEl.classList.add('is-opening');

      setTimeout(function () {
        if (btnEl) btnEl.classList.remove('is-opening');
        vault.classList.remove('is-visible');
        vault.hidden = true;

        var num = esc(item.numero || String(idx + 1).padStart(2, '0'));
        var icon = DAY4_ICONS[idx % DAY4_ICONS.length];

        voucherStage.innerHTML =
          '<article class="d4-voucher d4-voucher-' + (idx + 1) + '" role="region" aria-label="' + esc(item.titulo || '') + '">' +
          '<div class="d4-voucher-top"><span class="d4-voucher-num">Sobre ' + num + '</span><span class="d4-voucher-icon" aria-hidden="true">' + icon + '</span></div>' +
          '<h4 class="d4-voucher-title">' + esc(item.titulo || '') + '</h4>' +
          '<p class="d4-voucher-desc">' + esc(item.descripcion || '') + '</p>' +
          (item.detalle ? '<p class="d4-voucher-detail">' + esc(item.detalle) + '</p>' : '') +
          '<div class="d4-voucher-actions">' +
          '<button type="button" class="btn d4-back-vault-btn" id="d4BackVault">← Volver a los 4 sobres</button>' +
          '</div>' +
          '</article>';

        voucherStage.hidden = false;
        requestAnimationFrame(function () {
          voucherStage.classList.add('is-open');
        });
        spawnDay4Celebration(voucherStage);

        var backBtn = $('d4BackVault');
        if (backBtn) backBtn.onclick = backToVault;
        if ($('day')) $('day').scrollTop = 0;
      }, 340);
    }

    openLetterBtn.onclick = function () {
      intro.classList.add('is-hiding');
      setTimeout(function () {
        intro.hidden = true;
        vault.hidden = false;
        requestAnimationFrame(function () {
          vault.classList.add('is-visible');
        });
        spawnDay4Celebration(vault);
        if ($('day')) $('day').scrollTop = 0;
      }, 280);
    };

    var minis = vault.querySelectorAll('.d4-mini');
    Array.prototype.forEach.call(minis, function (btn) {
      btn.onclick = function () {
        openVoucher(+btn.getAttribute('data-idx'), btn);
      };
    });
  }

  /* ---------- Antes de ser nosotros (Día 5) ---------- */
  function beforeUsMarkup(n, d) {
    var momentos = d.momentos || [];
    var fotoSrc = d.fotoPrincipal || 'assets/foto-principal.jpg';
    var altFoto = esc(d.altFoto || 'Fotografía de Tobas');

    var itemsHtml = momentos.map(function (m, idx) {
      var isTobas = !!m.destacarFoto;
      var photoBlock = isTobas
        ? '<figure class="d5-photo-frame">' +
          '<img src="' + esc(fotoSrc) + '" alt="' + altFoto + '" loading="lazy">' +
          '</figure>'
        : '';

      return '<li class="d5-step' + (isTobas ? ' is-tobas' : '') + '" data-d5-step="' + idx + '">' +
        '<div class="d5-node" aria-hidden="true"><span>' + (idx + 1) + '</span></div>' +
        '<article class="d5-entry">' +
        '<div class="d5-entry-meta">' +
        '<span class="d5-date">' + esc(m.fecha || ('Momento ' + (idx + 1))) + '</span>' +
        '<span class="d5-spark" aria-hidden="true">❄</span>' +
        '</div>' +
        '<h4 class="d5-entry-title">' + esc(m.titulo || '') + '</h4>' +
        '<p class="d5-entry-text">' + esc(m.texto || '') + '</p>' +
        photoBlock +
        '</article>' +
        '</li>';
    }).join('');

    return '<section class="d5-wrap" id="d5Wrap" aria-label="Día ' + n + ': ' + esc(d.titulo || 'Antes de ser nosotros') + '">' +
      '<header class="d5-header">' +
      '<span class="tag">Día ' + n + ' · ' + SEALS[n % SEALS.length] + '</span>' +
      '<h3>' + esc(d.titulo || 'Antes de ser nosotros') + '</h3>' +
      (d.intro ? '<p class="d5-intro">' + esc(d.intro) + '</p>' : '') +
      '<div class="d5-controls" role="group" aria-label="Navegación de recuerdos">' +
      '<button type="button" class="d5-mode-btn is-active" id="d5ModeSteps">Paso a paso</button>' +
      '<button type="button" class="d5-mode-btn" id="d5ModeAll">Ver todo</button>' +
      '</div>' +
      '</header>' +
      '<ol class="d5-timeline" id="d5Timeline">' + itemsHtml + '</ol>' +
      '<div class="d5-pager" id="d5Pager">' +
      '<button type="button" class="d5-pager-btn" id="d5PrevMoment">← Recuerdo anterior</button>' +
      '<span class="d5-counter" id="d5Counter">Recuerdo 1 de ' + momentos.length + '</span>' +
      '<button type="button" class="d5-pager-btn" id="d5NextMoment">Siguiente recuerdo →</button>' +
      '</div>' +
      '<footer class="d5-closing" id="d5Closing" hidden>' +
      '<div class="d5-hero-wrap">' +
      '<figure class="d5-hero-frame">' +
      '<img src="' + esc(fotoSrc) + '" alt="' + altFoto + '" loading="lazy">' +
      '</figure>' +
      '</div>' +
      (d.cierre ? '<p class="d5-closing-text">' + esc(d.cierre) + '</p>' : '') +
      (d.firma ? '<p class="d5-sign">' + esc(d.firma) + '</p>' : '') +
      '</footer>' +
      '</section>';
  }

  function bindBeforeUs(d) {
    var wrap = $('d5Wrap');
    var timeline = $('d5Timeline');
    var pager = $('d5Pager');
    var closing = $('d5Closing');
    var prevBtn = $('d5PrevMoment');
    var nextBtn = $('d5NextMoment');
    var counter = $('d5Counter');
    var btnSteps = $('d5ModeSteps');
    var btnAll = $('d5ModeAll');
    if (!wrap || !timeline || !closing) return;

    var steps = timeline.querySelectorAll('[data-d5-step]');
    var total = steps.length;
    if (!total) {
      closing.hidden = false;
      closing.classList.add('is-visible');
      if (pager) pager.hidden = true;
      return;
    }

    var current = 0;
    var showAll = false;

    function syncView() {
      if (showAll) {
        Array.prototype.forEach.call(steps, function (el) {
          el.hidden = false;
          el.classList.add('is-active', 'is-revealed');
        });
        if (pager) pager.hidden = true;
        closing.hidden = false;
        requestAnimationFrame(function () {
          closing.classList.add('is-visible');
        });
        if (btnSteps) btnSteps.classList.remove('is-active');
        if (btnAll) btnAll.classList.add('is-active');
        return;
      }

      if (btnSteps) btnSteps.classList.add('is-active');
      if (btnAll) btnAll.classList.remove('is-active');
      if (pager) pager.hidden = false;

      Array.prototype.forEach.call(steps, function (el, idx) {
        var visible = idx <= current;
        el.hidden = !visible;
        el.classList.toggle('is-active', idx === current);
        if (visible) {
          requestAnimationFrame(function () {
            el.classList.add('is-revealed');
          });
        }
      });

      if (counter) {
        counter.textContent = 'Recuerdo ' + (current + 1) + ' de ' + total;
      }
      if (prevBtn) {
        prevBtn.disabled = current === 0;
      }
      if (nextBtn) {
        nextBtn.textContent = current < total - 1 ? 'Siguiente recuerdo →' : 'Ver cierre →';
      }

      var atEnd = current >= total - 1;
      closing.hidden = !atEnd;
      if (atEnd) {
        requestAnimationFrame(function () {
          closing.classList.add('is-visible');
        });
      } else {
        closing.classList.remove('is-visible');
      }
    }

    if (prevBtn) {
      prevBtn.onclick = function () {
        if (current > 0) {
          current -= 1;
          syncView();
          if ($('day')) $('day').scrollTop = 0;
        }
      };
    }

    if (nextBtn) {
      nextBtn.onclick = function () {
        if (current < total - 1) {
          current += 1;
          syncView();
          var activeEl = steps[current];
          if (activeEl && activeEl.scrollIntoView) {
            activeEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        } else {
          showAll = true;
          syncView();
          closing.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      };
    }

    if (btnSteps) {
      btnSteps.onclick = function () {
        showAll = false;
        syncView();
      };
    }

    if (btnAll) {
      btnAll.onclick = function () {
        showAll = true;
        syncView();
      };
    }

    syncView();
  }

  /* ---------- The First Time (Día 6) ---------- */
  function firstTimeMarkup(n, d) {
    var bgUrl = safeUrl(d.imagenFondo || '') || (d.imagenFondo ? esc(d.imagenFondo) : '');
    var bgStyle = bgUrl
      ? ' style="background-image: linear-gradient(175deg, rgba(11, 29, 52, 0.82) 0%, rgba(8, 21, 38, 0.90) 60%, rgba(6, 16, 30, 0.95) 100%), url(\'' + bgUrl + '\'); background-size: cover; background-position: center;"'
      : '';

    var canciones = d.canciones || [];
    var songsHtml = canciones.map(function (c, idx) {
      var href = safeUrl(c.enlace || '') || '#';
      return '<article class="d6-song-card" data-d6-song="' + idx + '">' +
        '<div class="d6-song-meta">' +
        (c.etiqueta ? '<span class="d6-song-badge">' + esc(c.etiqueta) + '</span>' : '') +
        '</div>' +
        '<h5 class="d6-song-title">' + esc(c.titulo || '') + '</h5>' +
        (c.artista ? '<p class="d6-song-artist">' + esc(c.artista) + '</p>' : '') +
        '<a class="d6-play-btn" href="' + href + '" target="_blank" rel="noopener noreferrer">' +
        esc(c.botonEscuchar || ('Escuchar ' + (c.titulo || ''))) +
        '</a>' +
        '</article>';
    }).join('');

    return '<section class="d6-wrap" id="d6Wrap"' + bgStyle + ' aria-label="Día ' + n + ': ' + esc(d.titulo || 'The First Time') + '">' +
      '<div class="d6-content">' +
      '<span class="tag d6-tag">Día ' + n + ' · ' + SEALS[n % SEALS.length] + '</span>' +
      '<header class="d6-dedication d6-seq-1">' +
      '<h3 class="d6-title">' + esc(d.titulo || 'The First Time') + '</h3>' +
      (d.artista ? '<p class="d6-artist">' + esc(d.artista) + '</p>' : '') +
      '</header>' +
      (d.leyenda
        ? '<blockquote class="d6-quote d6-seq-2"><p>' + esc(d.leyenda) + '</p></blockquote>'
        : '') +
      '<section class="d6-songs-section d6-seq-3" aria-label="' + esc(d.seccionCanciones || 'Dos canciones para ti') + '">' +
      '<h4 class="d6-songs-heading">' + esc(d.seccionCanciones || 'Dos canciones para ti') + '</h4>' +
      '<div class="d6-songs-grid">' + songsHtml + '</div>' +
      '</section>' +
      '</div>' +
      '</section>';
  }

  /* ---------- Nuestro pequeño universo (Día 7) ---------- */
  function spawnDay7Burst(container, isCorrect) {
    if (!container) return;
    if (matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var old = container.querySelector('.d7-burst');
    if (old) old.remove();

    var burst = document.createElement('div');
    burst.className = 'd7-burst ' + (isCorrect ? 'is-sparkle' : 'is-gentle');
    burst.setAttribute('aria-hidden', 'true');

    var total = isCorrect ? 18 : 8;
    var glyphs = isCorrect ? ['✦', '❄', '✧', '❄'] : ['❄', '✦'];
    for (var i = 0; i < total; i++) {
      var el = document.createElement('span');
      el.className = 'd7-particle';
      el.textContent = glyphs[i % glyphs.length];
      el.style.left = (12 + Math.random() * 76) + '%';
      el.style.setProperty('--d7-dx', ((Math.random() - 0.5) * 90).toFixed(1) + 'px');
      el.style.setProperty('--d7-dy', (-26 - Math.random() * 54).toFixed(1) + 'px');
      el.style.setProperty('--d7-delay', (Math.random() * 0.16).toFixed(2) + 's');
      burst.appendChild(el);
    }

    container.appendChild(burst);
    setTimeout(function () {
      if (burst.parentNode) burst.parentNode.removeChild(burst);
    }, 1350);
  }

  function spawnDay7FinalCelebration(container) {
    if (!container) return;
    if (matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var old = container.querySelector('.d7-celebration');
    if (old) old.remove();

    var wrap = document.createElement('div');
    wrap.className = 'd7-celebration';
    wrap.setAttribute('aria-hidden', 'true');

    var pieces = 28;
    var colors = ['#F4F8FC', '#BFE7F5', '#8ECAE6', '#DCEEFF', '#A8DADC'];
    for (var i = 0; i < pieces; i++) {
      var p = document.createElement('span');
      var isGlyph = i % 2 === 0;
      p.className = 'd7-confetti ' + (isGlyph ? 'is-glyph' : 'is-strip');
      p.style.left = (6 + Math.random() * 88) + '%';
      p.style.setProperty('--d7-dx', ((Math.random() - 0.5) * 160).toFixed(1) + 'px');
      p.style.setProperty('--d7-rot', (Math.random() * 540 - 270).toFixed(0) + 'deg');
      p.style.setProperty('--d7-delay', (Math.random() * 0.3).toFixed(2) + 's');
      p.style.setProperty('--d7-dur', (1.3 + Math.random() * 0.75).toFixed(2) + 's');
      if (isGlyph) {
        p.textContent = i % 3 === 0 ? '✦' : '❄';
      } else {
        p.style.background = colors[i % colors.length];
      }
      wrap.appendChild(p);
    }

    container.appendChild(wrap);
    setTimeout(function () {
      if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
    }, 2300);
  }

  function ourUniverseMarkup(n, d) {
    var preguntas = d.preguntas || [];
    return '<section class="d7-wrap" id="d7Wrap" aria-label="Día ' + n + ': ' + esc(d.titulo || 'Nuestro pequeño universo') + '">' +
      '<div class="d7-stars" aria-hidden="true"></div>' +
      '<div class="d7-inner">' +
      '<div class="d7-welcome" id="d7Welcome">' +
      '<span class="tag d7-tag">Día ' + n + ' · ' + SEALS[n % SEALS.length] + '</span>' +
      '<h3 class="d7-title">' + esc(d.titulo || '¿Cuánto conoces nuestro pequeño universo?') + '</h3>' +
      (d.mensajeBienvenida
        ? '<p class="d7-welcome-msg">' + esc(d.mensajeBienvenida) + '</p>'
        : '') +
      '<div class="d7-welcome-meta"><span>' + preguntas.length + ' preguntas</span><span>·</span><span>Sin prisas, solo diversión</span></div>' +
      '<button type="button" class="btn d7-start-btn" id="d7StartBtn">' +
      esc(d.botonIniciar || 'Comenzar el juego') +
      '</button>' +
      '</div>' +
      '<div class="d7-quiz" id="d7Quiz" hidden>' +
      '<div class="d7-hud">' +
      '<span class="tag d7-tag">Día ' + n + ' · ' + SEALS[n % SEALS.length] + '</span>' +
      '<span class="d7-progress-label" id="d7ProgressLabel">1/' + preguntas.length + '</span>' +
      '</div>' +
      '<div class="d7-track" aria-hidden="true"><div class="d7-track-fill" id="d7TrackFill"></div></div>' +
      '<div class="d7-question-stage" id="d7QuestionStage"></div>' +
      '</div>' +
      '<div class="d7-result" id="d7Result" hidden></div>' +
      '</div>' +
      '</section>';
  }

  function bindOurUniverse(d) {
    var wrap = $('d7Wrap');
    var welcomeEl = $('d7Welcome');
    var quizEl = $('d7Quiz');
    var resultEl = $('d7Result');
    var startBtn = $('d7StartBtn');
    var progressLabel = $('d7ProgressLabel');
    var trackFill = $('d7TrackFill');
    var questionStage = $('d7QuestionStage');
    if (!wrap || !welcomeEl || !quizEl || !resultEl || !startBtn || !questionStage) return;

    var preguntas = d.preguntas || [];
    var total = preguntas.length;
    var currentIdx = 0;
    var score = 0;
    var answers = [];

    function resetGameState() {
      currentIdx = 0;
      score = 0;
      answers = new Array(total);
    }

    function updateProgress() {
      var shownNum = Math.min(currentIdx + 1, total);
      if (progressLabel) {
        progressLabel.textContent = shownNum + '/' + total;
      }
      if (trackFill && total > 0) {
        trackFill.style.width = ((shownNum / total) * 100) + '%';
      }
    }

    function renderResult() {
      quizEl.hidden = true;
      resultEl.hidden = false;
      resultEl.classList.remove('is-visible');

      var cierreTitulo = d.cierreTitulo || '¡Terminaste nuestro pequeño reto!';
      var cierreTexto = d.cierreTexto || '«No importa cuántas respuestas acertaste. Hay cosas de nuestra historia que no necesitan preguntas ni respuestas. Me basta con seguir escribiéndolas contigo».';
      var firma = d.firma || 'Tu Cat Noir.';
      var botonReiniciar = d.botonReiniciar || 'Volver a jugar';

      resultEl.innerHTML =
        '<span class="tag d7-tag">Día ' + 7 + ' · ' + SEALS[7 % SEALS.length] + '</span>' +
        '<h3 class="d7-result-title">' + esc(cierreTitulo) + '</h3>' +
        '<div class="d7-score-box" aria-label="Puntuación obtenida: ' + score + ' de ' + total + '">' +
        '<span class="d7-score-num">' + score + ' / ' + total + '</span>' +
        '<span class="d7-score-caption">respuestas acertadas</span>' +
        '</div>' +
        '<p class="d7-result-msg">' + esc(cierreTexto) + '</p>' +
        '<p class="d7-sign">' + esc(firma) + '</p>' +
        '<div class="d7-result-actions">' +
        '<button type="button" class="btn d7-restart-btn" id="d7RestartBtn">' + esc(botonReiniciar) + '</button>' +
        '</div>';

      requestAnimationFrame(function () {
        resultEl.classList.add('is-visible');
      });
      spawnDay7FinalCelebration(resultEl);

      var restartBtn = $('d7RestartBtn');
      if (restartBtn) {
        restartBtn.onclick = function () {
          resetGameState();
          resultEl.hidden = true;
          resultEl.classList.remove('is-visible');
          resultEl.innerHTML = '';
          quizEl.hidden = false;
          renderQuestion(0);
          if ($('day')) $('day').scrollTop = 0;
        };
      }

      if ($('day')) $('day').scrollTop = 0;
    }

    function renderQuestion(idx) {
      var q = preguntas[idx];
      if (!q) {
        renderResult();
        return;
      }

      updateProgress();
      var isAnswered = answers[idx] !== undefined && answers[idx] !== null;
      var selectedOpt = isAnswered ? answers[idx] : -1;
      var isCorrectPick = isAnswered && selectedOpt === q.correcta;
      var isLast = idx === total - 1;

      var optsHtml = (q.opciones || []).map(function (op, oIdx) {
        var letra = typeof op === 'object' && op.letra ? op.letra : String.fromCharCode(65 + oIdx);
        var texto = typeof op === 'object' ? op.texto : op;
        var cls = 'd7-opt';
        if (isAnswered) {
          if (oIdx === q.correcta) {
            cls += ' is-correct';
          } else if (oIdx === selectedOpt) {
            cls += ' is-wrong';
          } else {
            cls += ' is-dimmed';
          }
        }
        return '<button type="button" class="' + cls + '" data-d7-opt="' + oIdx + '"' +
          (isAnswered ? ' disabled aria-pressed="' + (oIdx === selectedOpt) + '"' : ' aria-pressed="false"') + '>' +
          '<span class="d7-opt-letter">' + esc(letra) + '</span>' +
          '<span class="d7-opt-text">' + esc(texto) + '</span>' +
          '</button>';
      }).join('');

      var feedbackHtml = '';
      if (isAnswered) {
        var fbText = isCorrectPick
          ? (d.aciertoTexto || '¡Correcto, mi Lady!')
          : (d.falloTexto || '¡Casi, mi Lady! Vamos con la siguiente');
        feedbackHtml = '<div class="d7-feedback ' + (isCorrectPick ? 'is-right' : 'is-soft') + '" role="status" aria-live="polite">' +
          '<span class="d7-feedback-icon" aria-hidden="true">' + (isCorrectPick ? '✦' : '❄') + '</span>' +
          '<p class="d7-feedback-text">' + esc(fbText) + '</p>' +
          '</div>';
      }

      questionStage.classList.remove('is-entering');
      questionStage.innerHTML =
        '<article class="d7-card">' +
        '<p class="d7-q-num">Pregunta ' + (idx + 1) + ' de ' + total + '</p>' +
        '<h4 class="d7-q-text">' + esc(q.pregunta || '') + '</h4>' +
        '<div class="d7-opts" role="group" aria-label="Opciones de respuesta">' + optsHtml + '</div>' +
        '<div class="d7-feedback-slot" id="d7FeedbackSlot">' + feedbackHtml + '</div>' +
        '<div class="d7-next-wrap">' +
        '<button type="button" class="btn d7-next-btn" id="d7NextBtn"' + (isAnswered ? '' : ' disabled') + '>' +
        (isLast ? 'Ver resultado final ✦' : 'Siguiente pregunta →') +
        '</button>' +
        '</div>' +
        '</article>';

      requestAnimationFrame(function () {
        questionStage.classList.add('is-entering');
      });

      var optButtons = questionStage.querySelectorAll('[data-d7-opt]');
      Array.prototype.forEach.call(optButtons, function (btn) {
        btn.onclick = function () {
          if (answers[idx] !== undefined && answers[idx] !== null) return;
          var chosen = +btn.getAttribute('data-d7-opt');
          answers[idx] = chosen;
          var right = chosen === q.correcta;
          if (right) score += 1;

          Array.prototype.forEach.call(optButtons, function (b, bIdx) {
            b.disabled = true;
            b.setAttribute('aria-pressed', String(bIdx === chosen));
            if (bIdx === q.correcta) {
              b.classList.add('is-correct');
            } else if (bIdx === chosen) {
              b.classList.add('is-wrong');
            } else {
              b.classList.add('is-dimmed');
            }
          });

          var slot = $('d7FeedbackSlot');
          if (slot) {
            var msg = right
              ? (d.aciertoTexto || '¡Correcto, mi Lady!')
              : (d.falloTexto || '¡Casi, mi Lady! Vamos con la siguiente');
            slot.innerHTML =
              '<div class="d7-feedback ' + (right ? 'is-right' : 'is-soft') + '" role="status" aria-live="polite">' +
              '<span class="d7-feedback-icon" aria-hidden="true">' + (right ? '✦' : '❄') + '</span>' +
              '<p class="d7-feedback-text">' + esc(msg) + '</p>' +
              '</div>';
          }

          var cardEl = questionStage.querySelector('.d7-card');
          if (cardEl) {
            cardEl.classList.remove('is-pulse-right', 'is-pulse-soft');
            void cardEl.offsetWidth;
            cardEl.classList.add(right ? 'is-pulse-right' : 'is-pulse-soft');
            spawnDay7Burst(cardEl, right);
          }

          var nextBtn = $('d7NextBtn');
          if (nextBtn) {
            nextBtn.disabled = false;
          }
        };
      });

      var nextBtn = $('d7NextBtn');
      if (nextBtn) {
        nextBtn.onclick = function () {
          if (answers[idx] === undefined || answers[idx] === null) return;
          if (idx < total - 1) {
            currentIdx = idx + 1;
            renderQuestion(currentIdx);
            if ($('day')) $('day').scrollTop = 0;
          } else {
            renderResult();
          }
        };
      }
    }

    startBtn.onclick = function () {
      resetGameState();
      welcomeEl.classList.add('is-leaving');
      setTimeout(function () {
        welcomeEl.hidden = true;
        quizEl.hidden = false;
        renderQuestion(0);
        if ($('day')) $('day').scrollTop = 0;
      }, 260);
    };
  }

  /* ---------- Un lugar donde puedes ser tú (Día 8) ---------- */
  function safeYouNavMarkup(n) {
    var maxAvail = unlockedDay();
    var hasPrev = n > 1;
    var hasNext = n < maxAvail;
    return '<nav class="d8-nav" aria-label="Navegación del día ' + n + '">' +
      '<button type="button" class="d8-nav-btn" id="d8PrevDay"' + (hasPrev ? '' : ' disabled') + '>← Día anterior</button>' +
      '<button type="button" class="d8-nav-btn d8-nav-cal" id="d8BackCal">← Calendario</button>' +
      '<button type="button" class="d8-nav-btn" id="d8NextDay"' + (hasNext ? '' : ' disabled') + '>Día siguiente →</button>' +
      '</nav>';
  }

  function bindSafeYouNav(n) {
    var prevBtn = $('d8PrevDay');
    var calBtn = $('d8BackCal');
    var nextBtn = $('d8NextDay');
    if (prevBtn) {
      prevBtn.onclick = function () {
        if (n > 1) openDay(n - 1);
      };
    }
    if (calBtn) {
      calBtn.onclick = function () {
        closeDay();
      };
    }
    if (nextBtn) {
      nextBtn.onclick = function () {
        if (n < unlockedDay()) openDay(n + 1);
      };
    }
  }

  function safeYouMarkup(n, d) {
    var title = d.title || d.titulo || 'Un lugar donde puedes ser tú';
    var envelopeLabel = d.envelopeLabel || d.inscripcion || 'Para mi Lady';
    var headline = d.headline || d.frasePrincipal || 'No tienes que estar bien para sentirte querida';
    var paragraphs = Array.isArray(d.body)
      ? d.body
      : (d.texto ? String(d.texto).split(/\n\s*\n/) : []);
    var signature = d.signature || d.firma || 'Tu Cat Noir. 🐈‍⬛';
    var hugButtonLabel = d.hugButtonLabel || d.botonAbrazo || 'Necesito un abrazo';
    var hugResponse = d.hugResponse || d.respuestaAbrazo ||
      'Solicitud recibida. Tu Cat Noir ha sido notificado. Abrazo aprobado, duración: hasta que tú quieras. ❤️';

    var bodyHtml = paragraphs.map(function (p, idx) {
      return '<p class="d8-p" style="--d8-i:' + idx + '">' + esc(p).replace(/\n/g, '<br>') + '</p>';
    }).join('');

    return '<section class="d8-wrap" id="d8Wrap" aria-label="Día ' + n + ': ' + esc(title) + '">' +
      '<div class="d8-stars" aria-hidden="true"></div>' +
      '<div class="d8-inner">' +
      '<div class="d8-env-wrap" id="d8EnvWrap">' +
      '<span class="tag d8-tag">Día ' + n + ' · ' + SEALS[n % SEALS.length] + '</span>' +
      '<button type="button" class="d8-envelope" id="d8OpenBtn" aria-label="Abrir carta: ' + esc(envelopeLabel) + '">' +
      '<span class="d8-env-stars" aria-hidden="true">✦ ✧ ✦</span>' +
      '<span class="d8-env-moon" aria-hidden="true">☾</span>' +
      '<span class="d8-env-flap" aria-hidden="true"></span>' +
      '<span class="d8-env-body">' +
      '<span class="d8-env-seal" aria-hidden="true">🐾</span>' +
      '<span class="d8-env-inscription">' + esc(envelopeLabel) + '</span>' +
      '<span class="d8-env-hint">Pulsa para abrir</span>' +
      '</span>' +
      '</button>' +
      safeYouNavMarkup(n) +
      '</div>' +
      '<article class="d8-letter-wrap" id="d8LetterWrap" hidden>' +
      '<div class="d8-paper">' +
      '<span class="d8-sparkles" aria-hidden="true">✦ ☾ ✧</span>' +
      '<span class="tag d8-tag">Día ' + n + ' · ' + SEALS[n % SEALS.length] + '</span>' +
      '<h3 class="d8-title">' + esc(title) + '</h3>' +
      '<blockquote class="d8-headline">' + esc(headline) + '</blockquote>' +
      '<div class="d8-body">' + bodyHtml + '</div>' +
      '<footer class="d8-signature">' + esc(signature).replace(/\n/g, '<br>') + '</footer>' +
      '</div>' +
      '<div class="d8-hug-area">' +
      '<button type="button" class="btn d8-hug-btn" id="d8HugBtn">' + esc(hugButtonLabel) + '</button>' +
      '<div class="d8-hug-reply" id="d8HugReply" role="status" aria-live="polite" hidden>' +
      '<p class="d8-hug-msg">' + esc(hugResponse) + '</p>' +
      '</div>' +
      '</div>' +
      safeYouNavMarkup(n) +
      '</article>' +
      '</div>' +
      '</section>';
  }

  function bindSafeYou(n) {
    var envWrap = $('d8EnvWrap');
    var openBtn = $('d8OpenBtn');
    var letterWrap = $('d8LetterWrap');
    var hugBtn = $('d8HugBtn');
    var hugReply = $('d8HugReply');
    if (!envWrap || !openBtn || !letterWrap) return;

    var reducedMotion = matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var openedEnvelope = false;

    openBtn.onclick = function () {
      if (openedEnvelope) return;
      openedEnvelope = true;
      openBtn.disabled = true;
      openBtn.classList.add('is-opening');

      function showLetter() {
        envWrap.hidden = true;
        letterWrap.hidden = false;
        requestAnimationFrame(function () {
          letterWrap.classList.add('is-visible');
        });
        if ($('day')) $('day').scrollTop = 0;
      }

      if (reducedMotion) {
        showLetter();
      } else {
        setTimeout(showLetter, 560);
      }
    };

    if (hugBtn && hugReply) {
      hugBtn.onclick = function () {
        hugReply.hidden = false;
        requestAnimationFrame(function () {
          hugReply.classList.add('is-visible');
        });
        hugBtn.classList.add('is-sent');
      };
    }

    var stage = $('stage');
    if (stage) {
      Array.prototype.forEach.call(stage.querySelectorAll('#d8PrevDay'), function (btn) {
        btn.onclick = function () { if (n > 1) openDay(n - 1); };
      });
      Array.prototype.forEach.call(stage.querySelectorAll('#d8BackCal'), function (btn) {
        btn.onclick = function () { closeDay(); };
      });
      Array.prototype.forEach.call(stage.querySelectorAll('#d8NextDay'), function (btn) {
        btn.onclick = function () { if (n < unlockedDay()) openDay(n + 1); };
      });
    }
    bindSafeYouNav(n);
  }

  /* ---------- Overlay del día ---------- */
  var current = null, opener = null;

  function cardHtml(n, d) {
    if (n === 2 || (d && d.tipo === 'scrapbook')) return scrapbookMarkup(n, d);
    if (d && d.tipo === 'cuatro-regalos') return fourGiftsMarkup(n, d);
    if (d && d.tipo === 'antes-de-nosotros') return beforeUsMarkup(n, d);
    if (d && d.tipo === 'the-first-time') return firstTimeMarkup(n, d);
    if (d && d.tipo === 'nuestro-universo') return ourUniverseMarkup(n, d);
    if (n === 8 || (d && (d.tipo === 'abrazo-lady' || d.type === 'abrazo-lady'))) return safeYouMarkup(n, d);

    var head = '<span class="tag">Día ' + n + ' · ' + SEALS[n % SEALS.length] + '</span><h3>' + esc(d.title) + '</h3>';
    var demo = d.demo ? '<p class="demo">Ejemplo: reemplaza este texto en content.js.</p>' : '';
    if (d.type === 'poem') {
      return '<div class="card poem">' + head +
        (d.body || []).map(function (l) { return '<p>' + esc(l) + '</p>'; }).join('') + demo + '</div>';
    }
    if (d.type === 'coupon') {
      return '<div class="card">' + head + '<div class="coupon"><strong>' + esc(d.couponTitle) +
        '</strong>' + paras(d.body) + '</div>' + demo + '</div>';
    }
    if (d.type === 'photo') {
      return '<div class="card">' + head +
        (d.img ? '<img src="' + esc(d.img) + '" alt="' + esc(d.alt || d.title) + '">' :
          '<div class="ph">' + esc(d.ph || 'Tu foto aquí') + '</div>') +
        paras(d.body) + demo + '</div>';
    }
    if (d.type === 'gallery') {
      var imgs = d.imgs || [];
      return '<div class="card">' + head +
        (imgs.length ? '<div class="gal">' + imgs.map(function (im) {
          return '<img src="' + esc(im.src) + '" alt="' + esc(im.alt || '') + '">';
        }).join('') + '</div>' : '<div class="ph">' + esc(d.ph || 'Tus fotos aquí') + '</div>') +
        paras(d.body) + demo + '</div>';
    }
    if (d.type === 'audio') {
      return '<div class="card">' + head +
        (d.src ? '<audio controls preload="metadata" src="' + esc(d.src) + '"></audio>' :
          '<div class="ph">' + esc(d.ph || 'Tu nota de voz aquí') + '</div>') +
        paras(d.body) + demo + '</div>';
    }
    if (d.type === 'video') {
      var u = safeUrl(d.url);
      return '<div class="card">' + head +
        (d.ph ? '<div class="ph">' + esc(d.ph) + '</div>' : '') +
        paras(d.body) +
        (u ? '<a class="btn" href="' + u + '" target="_blank" rel="noopener noreferrer">' +
          esc(d.label || 'Abrir enlace') + '</a>' : '') + demo + '</div>';
    }
    if (d.type === 'quiz') {
      return '<div class="card" id="quiz">' + head + paras(d.body) +
        (d.options || []).map(function (o, i) {
          return '<button type="button" class="opt" data-i="' + i + '">' + esc(o) + '</button>';
        }).join('') + '<p class="res" id="res"></p>' + demo + '</div>';
    }
    return '<div class="card">' + head + paras(d.body) + demo + '</div>';
  }

  function reveal(n, d) {
    var st = $('stage');
    if (!st) return;
    st.innerHTML = cardHtml(n, d);
    if (n === 2 || (d && d.tipo === 'scrapbook')) bindScrapbook(d);
    if (d && d.tipo === 'cuatro-regalos') bindFourGifts(d);
    if (d && d.tipo === 'antes-de-nosotros') bindBeforeUs(d);
    if (d && d.tipo === 'nuestro-universo') bindOurUniverse(d);
    if (n === 8 || (d && d.tipo === 'abrazo-lady')) bindSafeYou(n, d);
    var q = $('quiz');
    if (q) {
      q.querySelectorAll('.opt').forEach(function (b) {
        b.onclick = function () {
          var ok = +b.dataset.i === d.answer;
          b.classList.add(ok ? 'ok' : 'no');
          var r = $('res');
          if (r) r.textContent = ok ? (d.right || '¡Sí!') : (d.wrong || 'Casi...');
        };
      });
    }
    var nav = $('daynav'), prev = $('prev'), next = $('next');
    if (nav) nav.hidden = false;
    if (prev) prev.disabled = n <= 1;
    if (next) next.disabled = n >= unlockedDay();
  }

  function openDay(n) {
    current = n;
    var list = (typeof DAYS !== 'undefined' && Array.isArray(DAYS)) ? DAYS : [];
    var d = list[n - 1] || { title: 'Día ' + n, body: 'Próximamente...', demo: true };
    opened[n] = 1;
    try { localStorage.setItem('adv2026', JSON.stringify(opened)); } catch (e) {}
    renderGrid();
    var nav = $('daynav'), st = $('stage'), ov = $('day');
    if (nav) nav.hidden = true;
    if (st) {
      st.innerHTML = '<div class="envwrap"><div class="envelope" id="env"><div class="flap"></div>' +
        '<button type="button" class="seal" id="seal" aria-label="Abrir carta del día ' + n + '">' +
        SEALS[n % SEALS.length] + '</button></div><p class="hint">Toca el sello para abrir</p></div>';
    }
    if (!ov) return;
    ov.hidden = false;
    ov.classList.remove('closing');
    ov.scrollTop = 0;
    var done = false;
    function go() {
      if (done) return;
      done = true;
      var env = $('env');
      if (env) env.classList.add('opening');
      setTimeout(function () { reveal(n, d); }, 750);
    }
    var seal = $('seal');
    if (seal) seal.onclick = go;
    setTimeout(go, 1200);
  }

  function closeDay() {
    var ov = $('day');
    if (!ov || ov.hidden || ov.classList.contains('closing')) return;
    ov.classList.add('closing');
    setTimeout(function () {
      ov.hidden = true;
      ov.classList.remove('closing');
      var st = $('stage');
      if (st) st.innerHTML = '';
      if (opener && opener.focus) opener.focus();
    }, 450);
  }

  /* ---------- Nieve en canvas ---------- */
  function startSnow() {
    var c = $('snow');
    if (!c || !c.getContext) return;
    var x = c.getContext('2d'), w, h, flakes;
    if (matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    function size() { w = c.width = innerWidth; h = c.height = innerHeight; }
    size();
    addEventListener('resize', size);
    flakes = Array.from({ length: 65 }, function () {
      return { x: Math.random() * w, y: Math.random() * h, r: 1 + Math.random() * 2.5, s: 0.6 + Math.random() * 1.4, d: Math.random() * 6.28 };
    });
    (function step() {
      x.clearRect(0, 0, w, h);
      x.fillStyle = 'rgba(244, 248, 252, .82)';
      x.beginPath();
      flakes.forEach(function (f) {
        f.y += f.s; f.x += Math.sin(f.y * 0.01 + f.d) * 0.4;
        if (f.y > h) { f.y = -5; f.x = Math.random() * w; }
        x.moveTo(f.x, f.y); x.arc(f.x, f.y, f.r, 0, 6.283);
      });
      x.fill();
      requestAnimationFrame(step);
    })();
  }

  /* ---------- Música opcional ---------- */
  function startMusic() {
    var b = $('music');
    if (!b) return;
    var ctx, on = false, timer;
    var notes = [261.63, 329.63, 392, 523.25, 493.88, 392, 329.63, 293.66];
    var i = 0;
    function tone(f) {
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0.001, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.04, ctx.currentTime + 0.08);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.4);
      o.connect(g); g.connect(ctx.destination);
      o.start(); o.stop(ctx.currentTime + 1.45);
    }
    b.onclick = function () {
      if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === 'suspended') ctx.resume();
      on = !on;
      b.setAttribute('aria-pressed', on);
      b.textContent = on ? '♪ Música: on' : '♪ Música';
      clearInterval(timer);
      if (on) { tone(notes[i++ % notes.length]); timer = setInterval(function () { tone(notes[i++ % notes.length]); }, 1500); }
    };
  }

  /* ---------- Arranque ---------- */
  var startBtn = $('start');
  if (startBtn) startBtn.onclick = function () { show('calendar'); };
  var homeBtn = $('home');
  if (homeBtn) homeBtn.onclick = function () { show('cover'); };
  var closeBtn = $('close');
  if (closeBtn) closeBtn.onclick = closeDay;
  var prevBtn = $('prev');
  if (prevBtn) prevBtn.onclick = function () { if (current > 1) openDay(current - 1); };
  var nextBtn = $('next');
  if (nextBtn) nextBtn.onclick = function () { if (current < unlockedDay()) openDay(current + 1); };
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeDay(); });
  renderCountdown();
  renderGrid();
  startSnow();
  startMusic();
})();