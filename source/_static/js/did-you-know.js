/**
 * "Did you know?" floating tip card.
 *
 * To disable site-wide without deleting the code, set CONFIG.enabled to false.
 *
 * Local development:
 *   - Serve the built site via HTTP (e.g. `python -m http.server 8000` from _build/html/)
 *     because fetch() does not work over file:// protocol.
 *   - Simulate a different week:
 *       localStorage.setItem('kobodocs_dyk_debug', JSON.stringify({ weekOffset: 1 }))
 *   - Reset dismissal state:
 *       localStorage.removeItem('kobodocs_dyk_dismissed')
 *   - Reset full session state:
 *       sessionStorage.removeItem('kobodocs_dyk_session')
 */
(function () {
  'use strict';

  /* ─── Configuration ─────────────────────────────────────────────────────── */

  var CONFIG = {
    // Set to false to disable the feature without removing any code.
    enabled: true,
    // Reference Monday (UTC) for the weekly rotation index.
    // All weeks are counted from this date. Change to shift the rotation origin.
    referenceMonday: new Date('2024-01-01T00:00:00Z'),
    // Delay (ms) before the card appears on first page load in a session.
    displayDelayMs: 8000,
    storageKeyDismissed: 'kobodocs_dyk_dismissed',
    storageKeySession: 'kobodocs_dyk_session',
    storageKeyDebug: 'kobodocs_dyk_debug',
  };

  /* ─── Internationalisation strings ──────────────────────────────────────── */

  var STRINGS = {
    en: {
      heading: 'Did you know?',
      learnHow: 'Learn how',
      showAnother: 'Show another tip',
      dismiss: 'Dismiss tip',
    },
    es: {
      heading: '¿Sabías que…?',
      learnHow: 'Cómo hacerlo',
      showAnother: 'Mostrar otro consejo',
      dismiss: 'Cerrar',
    },
    fr: {
      heading: 'Le saviez-vous ?',
      learnHow: 'En savoir plus',
      showAnother: 'Voir une autre astuce',
      dismiss: 'Fermer',
    },
    ar: {
      heading: 'هل تعلم؟',
      learnHow: 'تعرف على الكيفية',
      showAnother: 'عرض نصيحة أخرى',
      dismiss: 'إغلاق',
    },
  };

  /* ─── Language helpers ───────────────────────────────────────────────────── */

  function getLangCode() {
    var full = document.documentElement.lang || 'en';
    return full.split('-')[0].toLowerCase();
  }

  function getStrings() {
    return STRINGS[getLangCode()] || STRINGS['en'];
  }

  /* ─── Week helpers ───────────────────────────────────────────────────────── */

  function getMostRecentMonday(date) {
    var d = new Date(date);
    var dayOfWeek = d.getUTCDay(); // 0=Sun, 1=Mon, …
    var daysSinceMonday = (dayOfWeek + 6) % 7;
    d.setUTCHours(0, 0, 0, 0);
    d.setUTCDate(d.getUTCDate() - daysSinceMonday);
    return d;
  }

  function getWeekId(date) {
    var monday = getMostRecentMonday(date || new Date());
    // ISO 8601 week: YYYY-Www
    var year = monday.getUTCFullYear();
    var jan4 = new Date(Date.UTC(year, 0, 4));
    var jan4Monday = getMostRecentMonday(jan4);
    var weekNum = Math.round((monday - jan4Monday) / (7 * 86400000)) + 1;
    // Handle week 53/0 edge case at year boundaries
    if (weekNum < 1) {
      return getWeekId(new Date(Date.UTC(year - 1, 11, 28)));
    }
    if (weekNum > 52) {
      var dec28 = new Date(Date.UTC(year + 1, 0, 4));
      var nextJan4Monday = getMostRecentMonday(dec28);
      if (monday >= nextJan4Monday) {
        return (year + 1) + '-W01';
      }
    }
    return year + '-W' + (weekNum < 10 ? '0' : '') + weekNum;
  }

  function getWeeklyTipIndex(tipsLength) {
    var now = getEffectiveDate();
    var currentMonday = getMostRecentMonday(now);
    var refMonday = getMostRecentMonday(CONFIG.referenceMonday);
    var weeksSinceRef = Math.round((currentMonday - refMonday) / (7 * 86400000));
    return ((weeksSinceRef % tipsLength) + tipsLength) % tipsLength;
  }

  // Allows week simulation via debug storage key.
  function getEffectiveDate() {
    var debug = safeGet(localStorage, CONFIG.storageKeyDebug);
    if (debug) {
      try {
        var d = JSON.parse(debug);
        if (typeof d.weekOffset === 'number') {
          var now = new Date();
          return new Date(now.getTime() + d.weekOffset * 7 * 86400000);
        }
      } catch (e) { /* ignore */ }
    }
    return new Date();
  }

  /* ─── Storage helpers ────────────────────────────────────────────────────── */

  function safeGet(storage, key) {
    try { return storage.getItem(key); } catch (e) { return null; }
  }

  function safeSet(storage, key, value) {
    try { storage.setItem(key, value); } catch (e) { /* ignore */ }
  }

  function isDismissedThisWeek() {
    var dismissed = safeGet(localStorage, CONFIG.storageKeyDismissed);
    return dismissed === getWeekId();
  }

  function setDismissed() {
    safeSet(localStorage, CONFIG.storageKeyDismissed, getWeekId());
  }

  /* ─── Session state ──────────────────────────────────────────────────────── */

  var _session = null;

  function getSession() {
    if (_session) return _session;
    var raw = safeGet(sessionStorage, CONFIG.storageKeySession);
    if (raw) {
      try { _session = JSON.parse(raw); } catch (e) { /* ignore */ }
    }
    if (!_session) {
      _session = {
        currentTipId: null,
        source: 'weekly',
        shownIds: [],
        impressionFiredIds: [],
        cardShownBefore: false,
      };
    }
    return _session;
  }

  function saveSession() {
    if (_session) {
      safeSet(sessionStorage, CONFIG.storageKeySession, JSON.stringify(_session));
    }
  }

  /* ─── Analytics ──────────────────────────────────────────────────────────── */

  function track(eventName, params) {
    if (typeof window.gtag === 'function') {
      try { window.gtag('event', eventName, params); } catch (e) { /* ignore */ }
    }
  }

  function getBaseParams(tip) {
    return {
      tip_id: tip.id,
      tip_category: tip.category,
      tip_source: getSession().source,
      language: getLangCode(),
      page_path: window.location.pathname,
      week_id: getWeekId(),
    };
  }

  /* ─── Tip filtering and selection ───────────────────────────────────────── */

  function isValidTip(tip, lang) {
    if (!tip || typeof tip !== 'object') return false;
    if (!tip.id || typeof tip.id !== 'string') return false;
    if (!tip.article || typeof tip.article !== 'string') return false;
    if (!tip.text || typeof tip.text !== 'object') return false;
    var text = tip.text[lang] || tip.text['en'];
    return typeof text === 'string' && text.length > 0;
  }

  function getTipText(tip, lang) {
    return (tip.text[lang] || tip.text['en']) || '';
  }

  function getEligibleTips(allTips, lang) {
    var pagename = (window.docs && window.docs.currentPagename) || '';
    return allTips.filter(function (tip) {
      if (!isValidTip(tip, lang)) return false;
      // Exclude the tip whose article matches the current page.
      var articleBase = tip.article.split('#')[0].replace(/\.html$/, '');
      return articleBase !== pagename;
    });
  }

  function pickWeeklyTip(allTips, eligibleTips) {
    // Weekly tip is based on position in the full ordered list.
    var index = getWeeklyTipIndex(allTips.length);
    var candidate = allTips[index];
    if (candidate && eligibleTips.some(function (t) { return t.id === candidate.id; })) {
      return candidate;
    }
    // Fallback: scan forward from the weekly index until we find an eligible tip.
    for (var i = 1; i < allTips.length; i++) {
      var fallback = allTips[(index + i) % allTips.length];
      if (eligibleTips.some(function (t) { return t.id === fallback.id; })) {
        return fallback;
      }
    }
    return eligibleTips[0] || null;
  }

  function pickRandomTip(eligibleTips, currentTipId) {
    var session = getSession();
    var candidates = eligibleTips.filter(function (t) { return t.id !== currentTipId; });
    if (candidates.length === 0) return null;

    // Remove already-seen tips from candidates.
    var unseen = candidates.filter(function (t) {
      return session.shownIds.indexOf(t.id) === -1;
    });

    if (unseen.length === 0) {
      // All seen – reset the pool (keep current tip excluded).
      session.shownIds = currentTipId ? [currentTipId] : [];
      unseen = candidates;
    }

    return unseen[Math.floor(Math.random() * unseen.length)];
  }

  /* ─── Card DOM ───────────────────────────────────────────────────────────── */

  var _cardEl = null;
  var _tipTextEl = null;
  var _learnLinkEl = null;
  var _shuffleBtn = null;
  var _currentTip = null;
  var _eligibleTips = [];

  function escapeText(str) {
    var d = document.createElement('div');
    d.appendChild(document.createTextNode(str));
    return d.innerHTML;
  }

  function buildCard(strings) {
    var card = document.createElement('div');
    card.id = 'dyk-card';
    card.className = 'dyk-card';
    card.setAttribute('role', 'complementary');
    card.setAttribute('aria-label', strings.heading);
    card.innerHTML =
      '<div class="dyk-card__header">' +
        '<span class="dyk-card__icon k-icon k-icon-sparkles" aria-hidden="true"></span>' +
        '<h2 class="dyk-card__title">' + escapeText(strings.heading) + '</h2>' +
        '<button class="dyk-card__close" type="button" aria-label="' + escapeText(strings.dismiss) + '">' +
          '<span class="k-icon k-icon-close" aria-hidden="true"></span>' +
        '</button>' +
      '</div>' +
      '<p class="dyk-card__text" id="dyk-tip-text" aria-live="polite" aria-atomic="true"></p>' +
      '<div class="dyk-card__actions">' +
        '<a class="dyk-card__learn-link" href="#" id="dyk-learn-link">' +
          escapeText(strings.learnHow) +
          ' <span class="k-icon k-icon-arrow-right" aria-hidden="true"></span>' +
        '</a>' +
        '<button class="dyk-card__shuffle" type="button" id="dyk-shuffle-btn">' +
          '<span class="k-icon k-icon-reload" aria-hidden="true"></span>' +
          ' ' + escapeText(strings.showAnother) +
        '</button>' +
      '</div>';
    return card;
  }

  function applyTip(tip, lang, source) {
    _tipTextEl.textContent = getTipText(tip, lang);
    _learnLinkEl.href = tip.article;
    _currentTip = tip;

    var session = getSession();
    session.currentTipId = tip.id;
    session.source = source;
    if (session.shownIds.indexOf(tip.id) === -1) {
      session.shownIds.push(tip.id);
    }
    saveSession();
  }

  function transitionToTip(tip, lang) {
    _cardEl.classList.add('dyk-card--fading');
    setTimeout(function () {
      applyTip(tip, lang, 'random');
      _cardEl.classList.remove('dyk-card--fading');
    }, 180);
  }

  function showCard() {
    _cardEl.classList.add('dyk-card--visible');
  }

  function dismissCard(tip, source) {
    _cardEl.classList.remove('dyk-card--visible');
    setDismissed();
    track('did_you_know_dismiss', {
      tip_id: tip.id,
      tip_category: tip.category,
      tip_source: source,
      language: getLangCode(),
      page_path: window.location.pathname,
      week_id: getWeekId(),
    });
  }

  /* ─── Initialisation ─────────────────────────────────────────────────────── */

  function init(allTips) {
    if (!CONFIG.enabled) { console.log('[DYK] disabled'); return; }
    if (!Array.isArray(allTips) || allTips.length === 0) { console.log('[DYK] no tips'); return; }
    if (isDismissedThisWeek()) { console.log('[DYK] dismissed this week'); return; }

    // Block if another modal dialog is open.
    if (document.querySelector('dialog[open], [aria-modal="true"]')) { console.log('[DYK] modal open'); return; }

    var lang = getLangCode();
    _eligibleTips = getEligibleTips(allTips, lang);
    if (_eligibleTips.length === 0) { console.log('[DYK] no eligible tips'); return; }
    console.log('[DYK] eligible tips:', _eligibleTips.length);

    var strings = getStrings();
    _cardEl = buildCard(strings);
    document.body.appendChild(_cardEl);
    _tipTextEl = document.getElementById('dyk-tip-text');
    _learnLinkEl = document.getElementById('dyk-learn-link');
    _shuffleBtn = document.getElementById('dyk-shuffle-btn');

    // Determine which tip to show.
    var session = getSession();
    var tip, source;

    if (session.currentTipId) {
      var resumed = _eligibleTips.find(function (t) {
        return t.id === session.currentTipId;
      });
      if (resumed) {
        tip = resumed;
        source = session.source || 'weekly';
      }
    }

    if (!tip) {
      tip = pickWeeklyTip(allTips, _eligibleTips);
      source = 'weekly';
    }

    if (!tip) return;
    applyTip(tip, lang, source);

    // Hide shuffle if only one eligible tip.
    if (_eligibleTips.length <= 1) {
      _shuffleBtn.style.display = 'none';
    }

    // ── Event: close button ────────────────────────────────────────────────
    _cardEl.querySelector('.dyk-card__close').addEventListener('click', function () {
      dismissCard(_currentTip, getSession().source);
    });

    // ── Event: Escape key ──────────────────────────────────────────────────
    _cardEl.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        dismissCard(_currentTip, getSession().source);
      }
    });

    // ── Event: "Learn how" link ────────────────────────────────────────────
    _learnLinkEl.addEventListener('click', function () {
      var t = _currentTip;
      var s = getSession().source;
      setDismissed();
      track('did_you_know_click', {
        tip_id: t.id,
        tip_category: t.category,
        tip_source: s,
        language: lang,
        page_path: window.location.pathname,
        destination_article: t.article,
        week_id: getWeekId(),
      });
      // Navigation proceeds normally; gtag uses sendBeacon so the event is reliable.
    });

    // ── Event: "Show another tip" button ───────────────────────────────────
    _shuffleBtn.addEventListener('click', function () {
      var previousTip = _currentTip;
      var newTip = pickRandomTip(_eligibleTips, previousTip.id);
      if (!newTip) return;

      track('did_you_know_shuffle', {
        previous_tip_id: previousTip.id,
        new_tip_id: newTip.id,
        language: lang,
        page_path: window.location.pathname,
        week_id: getWeekId(),
      });

      transitionToTip(newTip, lang);

      // Fire impression for the new random tip (deduplicated by tip ID in session).
      var newSession = getSession();
      if (newSession.impressionFiredIds.indexOf(newTip.id) === -1) {
        newSession.impressionFiredIds.push(newTip.id);
        saveSession();
        track('did_you_know_impression', {
          tip_id: newTip.id,
          tip_category: newTip.category,
          tip_source: 'random',
          language: lang,
          page_path: window.location.pathname,
          week_id: getWeekId(),
        });
      }

      _shuffleBtn.focus();
    });

    // ── Show the card ──────────────────────────────────────────────────────
    // Set delay to 1s when dyk_debug flag is in localStorage.
    var isDebug = safeGet(localStorage, 'kobodocs_dyk_debug') !== null;
    var delay = session.cardShownBefore ? 0 : (isDebug ? 1000 : CONFIG.displayDelayMs);
    console.log('[DYK] showing card in', delay, 'ms, tip:', tip.id);
    session.cardShownBefore = true;
    saveSession();

    setTimeout(function () {
      // Re-check dismissal in case another tab dismissed it during the delay.
      if (isDismissedThisWeek()) return;
      showCard();

      // Fire weekly impression once per session per tip.
      var s = getSession();
      if (s.impressionFiredIds.indexOf(tip.id) === -1) {
        s.impressionFiredIds.push(tip.id);
        saveSession();
        track('did_you_know_impression', {
          tip_id: tip.id,
          tip_category: tip.category,
          tip_source: source,
          language: lang,
          page_path: window.location.pathname,
          week_id: getWeekId(),
        });
      }
    }, delay);
  }

  /* ─── Bootstrap ──────────────────────────────────────────────────────────── */

  window.addEventListener('DOMContentLoaded', function () {
    if (!CONFIG.enabled) return;
    if (isDismissedThisWeek()) return;

    var rootUrl = (window.docs && window.docs.rootUrl != null)
      ? window.docs.rootUrl
      : '';
    var jsonUrl = rootUrl + '_static/data/did-you-know-tips.json';

    console.log('[DYK] fetching', jsonUrl);

    fetch(jsonUrl)
      .then(function (response) {
        if (!response.ok) throw new Error('HTTP ' + response.status);
        return response.json();
      })
      .then(function (tips) {
        console.log('[DYK] loaded', tips.length, 'tips, calling init()');
        init(tips);
      })
      .catch(function (err) {
        console.warn('[DYK] failed to load tips:', err);
      });
  });

})();
