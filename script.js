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
    ['cover', 'calendar'].forEach(function (s) { $(s).classList.toggle('active', s === id); });
    window.scrollTo(0, 0);
  }

  /* ---------- Portada ---------- */
  function renderCountdown() {
    var n = daysToChristmas(boliviaToday());
    $('countdown').textContent = n > 1 ? 'Faltan ' + n + ' días para Navidad' :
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
    $('barfill').style.width = (n / 24 * 100) + '%';
    $('progtext').textContent = n + ' de 24 abiertos';
    $('progress').setAttribute('aria-valuenow', n);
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
            slot.innerHTML = '<div class="d7-feedback ' + (right ? 'is-right' : 'is-soft') + '" role="status" aria-live="polite">' +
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
          if (nextBtn) nextBtn.disabled = false;
        };
      });

      var nextBtn = $('d7NextBtn');
      if (nextBtn) {
        nextBtn.onclick = function () {
          if (answers[currentIdx] === undefined || answers[currentIdx] === null) return;
          if (currentIdx < total - 1) {
            currentIdx += 1;
            renderQuestion(currentIdx);
            if ($('day')) $('day').scrollTop = 0;
          } else {
            renderResult();
          }
        };
      }
    }

    resetGameState();

    startBtn.onclick = function () {
      welcomeEl.classList.add('is-leaving');
      setTimeout(function () {
        welcomeEl.hidden = true;
        welcomeEl.classList.remove('is-leaving');
        resultEl.hidden = true;
        quizEl.hidden = false;
        renderQuestion(0);
        if ($('day')) $('day').scrollTop = 0;
      }, 240);
    };
  }

  /* ---------- Contenido de cada tipo ---------- */
  function body(d) {
    var h = '', t = d.tipo;
    if (t === 'foto') {
      h += d.imagen ? '<img src="' + esc(d.imagen) + '" alt="' + esc(d.alt || d.titulo) + '">' :
        '<div class="ph">Aquí irá una foto<br>(assets/images/)</div>';
      h += paras(d.texto);
    } else if (t === 'galeria') {
      var im = d.imagenes || [];
      h += im.length ? '<div class="gal">' + im.map(function (s) { return '<img src="' + esc(s) + '" alt="">'; }).join('') + '</div>' :
        '<div class="ph">Aquí irá una galería<br>(assets/images/)</div>';
      h += paras(d.texto);
    } else if (t === 'audio') {
      h += d.audio ? '<audio controls preload="none" src="' + esc(d.audio) + '"></audio>' :
        '<div class="ph">Aquí irá un audio<br>(assets/audio/)</div>';
      h += paras(d.texto);
    } else if (t === 'cancion' || t === 'video') {
      h += paras(d.texto);
      h += safeUrl(d.enlace) ? '<a class="btn" target="_blank" rel="noopener" href="' + safeUrl(d.enlace) + '">' + (t === 'video' ? '▶ Ver el vídeo' : '♪ Escuchar la canción') + '</a>' :
        '<div class="ph">Aquí irá un enlace</div>';
    } else if (t === 'poema') {
      h += '<div class="poem">' + String(d.texto || '').split('\n').map(function (l) { return l.trim() ? '<p>' + esc(l) + '</p>' : '<br>'; }).join('') + '</div>';
    } else if (t === 'recuerdo') {
      h += '<span class="tag">' + esc(d.fecha || 'Un recuerdo') + '</span>' + paras(d.texto);
    } else if (t === 'cupon') {
      h += '<div class="coupon"><span class="tag">Cupón válido por</span><strong>' + esc(d.cupon) + '</strong></div><br>' + paras(d.texto);
    } else if (t === 'juego') {
      h += paras(d.texto) + '<p><b>' + esc(d.pregunta) + '</b></p>' +
        (d.opciones || []).map(function (o, i) { return '<button class="opt" data-i="' + i + '">' + esc(o) + '</button>'; }).join('') +
        '<p class="res" id="res"></p>';
    } else if (t === 'especial') {
      h += '<p class="big">' + esc(d.destacado) + '</p>' + paras(d.texto);
    } else { h += paras(d.texto); }
    if (d.demo) h += '<p class="demo">Contenido de demostración: edítalo en content.js</p>';
    return h;
  }

  /* ---------- Apertura del día ---------- */
  function openDay(n) {
    var d = DAYS[n - 1], ov = $('day'), st = $('stage');
    ov.hidden = false; document.body.style.overflow = 'hidden';
    st.innerHTML = '<div class="envwrap"><div class="envelope" id="env"><div class="flap"></div>' +
      '<button class="seal" id="seal" aria-label="Abrir el sobre del día ' + n + '">' + SEALS[n % SEALS.length] + '</button></div>' +
      '<p class="hint">Día ' + n + ' · toca el sello para abrir</p>' +
      '<div class="nav"><button id="back0">← Volver al calendario</button></div></div>';
    $('back0').onclick = closeDay;
    $('seal').focus();
    $('seal').onclick = function () {
      $('env').classList.add('opening');
      setTimeout(function () { reveal(n, d); }, 1250);
    };
  }
  function reveal(n, d) {
    opened[n] = 1;
    try { localStorage.setItem('adv2026', JSON.stringify(opened)); } catch (e) {}
    var u = unlockedDay();
    var st = $('stage');
    var navHtml = '<div class="nav"><button id="prev"' + (n > 1 ? '' : ' disabled') + '>← Día anterior</button>' +
      '<button id="back">Calendario</button>' +
      '<button id="next"' + (n < u ? '' : ' disabled') + '>Día siguiente →</button></div>';

    if (d && d.tipo === 'scrapbook') {
      st.innerHTML = scrapbookMarkup(n, d) + navHtml;
      bindScrapbook(d);
    } else if (d && d.tipo === 'cuatro_regalos') {
      st.innerHTML = fourGiftsMarkup(n, d) + navHtml;
      bindFourGifts(d);
    } else if (d && d.tipo === 'antes_de_nosotros') {
      st.innerHTML = beforeUsMarkup(n, d) + navHtml;
      bindBeforeUs(d);
    } else if (d && d.tipo === 'first_time') {
      st.innerHTML = firstTimeMarkup(n, d) + navHtml;
    } else if (d && d.tipo === 'nuestro_universo') {
      st.innerHTML = ourUniverseMarkup(n, d) + navHtml;
      bindOurUniverse(d);
    } else {
      st.innerHTML = '<article class="card"><span class="tag">Día ' + n + ' · ' + SEALS[n % SEALS.length] + '</span><h3>' + esc(d.titulo) + '</h3>' + body(d) + '</article>' + navHtml;
    }

    $('back').onclick = closeDay;
    $('prev').onclick = function () { if (n > 1) openDay(n - 1); };
    $('next').onclick = function () { if (n < u) openDay(n + 1); };
    $('day').scrollTop = 0;
    var opts = st.querySelectorAll('.opt');
    Array.prototype.forEach.call(opts, function (o) {
      o.onclick = function () {
        var ok = +o.dataset.i === d.correcta;
        o.classList.add(ok ? 'ok' : 'no');
        $('res').textContent = ok ? (d.acierto || '¡Correcto!') : (d.fallo || 'Casi… ¡prueba otra vez!');
      };
    });
  }
  function closeDay() {
    var ov = $('day');
    if (ov.classList.contains('closing')) return;
    ov.classList.add('closing');
    setTimeout(function () {
      ov.hidden = true; ov.classList.remove('closing');
      document.body.style.overflow = ''; renderGrid();
    }, 450);
  }

  /* ---------- Nevada dinámica con profundidad ---------- */
  function snow() {
    var c = $('snow'), x = c.getContext('2d'), f = [], W = 0, H = 0, rafId = null;
    if (!c || !x || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var isMobile = innerWidth < 640;
    var count = isMobile ? 48 : 88;

    function makeFlake(randomY) {
      // depth entre 0 (lejano/pequeño/lento) y 1 (cercano/grande/más rápido)
      var depth = Math.pow(Math.random(), 1.35);
      return {
        x: Math.random() * (W + 120) - 60,
        y: randomY ? Math.random() * H : -10 - Math.random() * 40,
        r: 0.7 + depth * 2.5,
        vy: 0.35 + depth * 1.15,
        vx: -0.22 - depth * 0.42, // deriva diagonal sutil
        swayAmp: 6 + depth * 16,
        swaySpeed: 0.0008 + (1 - depth) * 0.0009,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.28 + depth * 0.64
      };
    }

    function size() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = innerWidth;
      H = innerHeight;
      c.width = Math.round(W * dpr);
      c.height = Math.round(H * dpr);
      x.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    size();
    addEventListener('resize', size);

    for (var i = 0; i < count; i++) f.push(makeFlake(true));

    function loop(t) {
      x.clearRect(0, 0, W, H);
      for (var i = 0; i < f.length; i++) {
        var p = f[i];
        p.y += p.vy;
        p.x += p.vx + Math.cos(t * p.swaySpeed + p.phase) * 0.25;
        var drawX = p.x + Math.sin(t * p.swaySpeed + p.phase) * p.swayAmp;

        if (p.y > H + 12) {
          f[i] = makeFlake(false);
          continue;
        }
        if (drawX < -24) p.x += W + 48;
        if (drawX > W + 24) p.x -= W + 48;

        x.beginPath();
        x.arc(drawX, p.y, p.r, 0, Math.PI * 2);
        x.fillStyle = 'rgba(244, 248, 252, ' + p.alpha.toFixed(3) + ')';
        x.fill();
      }
      rafId = requestAnimationFrame(loop);
    }

    document.addEventListener('visibilitychange', function () {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId) {
        rafId = requestAnimationFrame(loop);
      }
    });

    rafId = requestAnimationFrame(loop);
  }

  /* ---------- Música navideña tenue (generada, sin archivos) ---------- */
  var VOLUMEN = 0.25;   // 0 a 1. Más bajo = más tenue
  var ARCHIVO = '';     // Opcional: 'assets/audio/navidad.mp3' para usar tu propio audio
  var ac = null, master = null, timer = null, on = false, idx = 0, el = null;
  var NOTAS = { C: 261.63, D: 293.66, E: 329.63, F: 349.23, G: 392, A: 440, B: 493.88, S: 369.99, c: 523.25, d: 587.33, e: 659.25, f: 698.46 };
  // Melodías tradicionales de dominio público. Letra = nota, número = duración
  var CANCIONES = [
    { u: .36, n: 'G3 A1 G2 E6 G3 A1 G2 E6 d4 d2 B6 c4 c2 G6 A4 A2 c3 B1 A2 G3 A1 G2 E6 A4 A2 c3 B1 A2 G3 A1 G2 E6 d4 d2 f3 d1 B2 c6 e6 c2 G2 E2 G3 F1 D2 C6' },
    { u: .22, n: 'E2 E2 E4 E2 E2 E4 E2 G2 c3 d1 E8 F2 F2 F3 F1 F2 E2 E2 E1 E1 E2 D2 D2 E2 D4 G4 E2 E2 E4 E2 E2 E4 E2 G2 c3 d1 E8 F2 F2 F2 F2 F2 E2 E2 E1 E1 G2 G2 F2 D2 c8' },
    { u: .26, n: 'D2 G2 G1 A1 G1 S1 E2 E2 E2 A2 A1 B1 A1 G1 S2 D2 D2 B2 B1 c1 B1 A1 G2 E2 D1 D1 E2 A2 S2 G6' }
  ];
  function campana(f, t) {
    [1, 2].forEach(function (m) {
      var o = ac.createOscillator(), g = ac.createGain();
      o.type = 'sine'; o.frequency.value = f * m;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(m === 1 ? .2 : .05, t + .01);
      g.gain.exponentialRampToValueAtTime(.0001, t + 1.8);
      o.connect(g); g.connect(master); o.start(t); o.stop(t + 1.9);
    });
  }
  function tocar() {
    if (!ac) return;
    var s = CANCIONES[idx % CANCIONES.length], t0 = ac.currentTime + .3, total = 0;
    s.n.replace(/([A-Za-z])(\d+)/g, function (_, n, u) {
      if (NOTAS[n]) campana(NOTAS[n], t0 + total * s.u);
      total += +u; return '';
    });
    idx++;
    timer = setTimeout(tocar, (total * s.u + 5) * 1000);
  }
  function toggleMusic() {
    on = !on;
    $('music').setAttribute('aria-pressed', on);
    $('music').setAttribute('aria-label', on ? 'Desactivar música navideña' : 'Activar música navideña');
    if (ARCHIVO) {
      if (!el) { el = new Audio(ARCHIVO); el.loop = true; el.volume = VOLUMEN; }
      if (on) { el.play(); } else { el.pause(); }
      return;
    }
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!on) { clearTimeout(timer); if (ac) { ac.close(); ac = null; } return; }
    ac = new AC();
    master = ac.createGain(); master.gain.value = VOLUMEN;
    var d = ac.createDelay(), fb = ac.createGain();
    d.delayTime.value = .32; fb.gain.value = .28;
    master.connect(ac.destination); master.connect(d); d.connect(fb); fb.connect(d); d.connect(ac.destination);
    tocar();
  }

  /* ---------- Inicio ---------- */
  $('start').onclick = function () { renderGrid(); show('calendar'); };
  $('home').onclick = function () { show('cover'); };
  $('music').onclick = toggleMusic;
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$('day').hidden) closeDay(); });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) { renderCountdown(); renderGrid(); } });
  renderCountdown(); snow();
  window.__adv = { unlockedDay: unlockedDay, daysToChristmas: daysToChristmas, openDay: openDay, renderGrid: renderGrid };
/* ---------- Asegurar navegación en días distintos al 8 ---------- */
  (function () {
    var back = document.getElementById('back');
    if (back) {
      back.onclick = function () {
        if (typeof closeDay === 'function') {
          closeDay();
        } else {
          var ov = document.getElementById('day');
          if (ov) {
            ov.classList.add('closing');
            setTimeout(function () {
              ov.hidden = true;
              ov.classList.remove('closing');
            }, 450);
          }
        }
      };
    }
  })();
})();