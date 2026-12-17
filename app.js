// دولة اللازم — a phone inside a phone. Plain JS, no libraries, no build step.
// Everything lives in localStorage on this device. No real money, no real email.
(function () {
  'use strict';

  var KEY = 'lazem.state.v1';
  var START_BALANCE = 500;
  var MAX_ACCOUNTS = 5;
  var APPS = window.LAZEM_APPS;
  var NAMES = window.LAZEM_NAMES;
  var BUILTINS = ['account', 'settings', 'appstore'];
  var SUBS = { lazemai: 'aiSub', blox: 'bloxSub', mail: 'mailSub', news: 'newsSub', tube: 'tubeSub', market: 'marketSub', wallet: 'walletSub', domains: 'domainsSub', publish: 'publishSub', search: 'searchSub' };

  var ICONS = {
    wallet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18"/><circle cx="16.5" cy="14.5" r="1.2"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/></svg>',
    news: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h13a2 2 0 0 1 2 2v12H6a2 2 0 0 1-2-2z"/><path d="M19 9h1.5A1.5 1.5 0 0 1 22 10.5V17a2 2 0 0 1-2 2"/><path d="M7 9h7M7 12h7M7 15h4"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.4 2.4 14.6 0 17M12 3.5c-2.4 2.4-2.4 14.6 0 17"/></svg>',
    upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4"/><path d="m7 9 5-5 5 5"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10.5 9 5 3-5 3z"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1.2 11a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 4.5 4.5"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="8.5" r="3.6"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/></svg>',
    cog: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1A1.6 1.6 0 0 0 9 19.4a1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1A1.6 1.6 0 0 0 4.6 9a1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3H9a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V9a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/></svg>',
    store: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h16l-1 10a2 2 0 0 1-2 1.8H7A2 2 0 0 1 5 19z"/><path d="M8.5 9V7a3.5 3.5 0 0 1 7 0v2"/><path d="M12 13v4M10 15h4"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m8 8-4 4 4 4M16 8l4 4-4 4"/></svg>',
    game: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="7" width="19" height="10" rx="4"/><path d="M7 12h3M8.5 10.5v3M16 11.5h.01M18 13.5h.01"/></svg>',
    music: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="7" cy="17" r="2.6"/><circle cx="17.5" cy="15" r="2.6"/><path d="M9.6 17V8l10.5-2v9"/></svg>',
    map: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m9 4 6 2 5-2v14l-5 2-6-2-5 2V6z"/><path d="M9 4v14M15 6v14"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M18 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/></svg>',
    blocks: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/></svg>',
    help: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M9.7 9.3a2.4 2.4 0 1 1 3.4 2.2c-.7.4-1.1 1-1.1 1.8"/><circle cx="12" cy="17" r=".9" fill="currentColor" stroke="none"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>'
  };

  // ---------- state ----------
  var SET_DEFAULTS = { theme: 'dark', accent: 'blue', font: 'default', fs: 'm', lh: 'normal', fw: 'regular', lang: 'ar', notif: true, sound: false, motion: 'on', wall: 'a' };
  var state = load();
  var askStep = 0;
  var toastTimer = null;


  function blank() {
    var st = {};
    Object.keys(SET_DEFAULTS).forEach(function (k) { st[k] = SET_DEFAULTS[k]; });
    return { accounts: {}, session: null, settings: st };
  }

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return blank();
      var p = JSON.parse(raw);
      if (!p || typeof p !== 'object' || !p.accounts) return blank();
      var s = blank();
      s.accounts = p.accounts;
      s.session = p.session || null;
      if (p.settings) {
        Object.keys(SET_DEFAULTS).forEach(function (k) {
          if (typeof p.settings[k] !== 'undefined') s.settings[k] = p.settings[k];
        });
      }
      Object.keys(s.accounts).forEach(function (k) {
        var a = s.accounts[k];
        if (!a.installed) a.installed = [];
        if (!a.answers) a.answers = {};
        if (!a.data) a.data = {};
        if (!a.data.mail) a.data.mail = { sent: [], read: [] };
        if (!a.data.news) a.data.news = { read: [] };
        if (!a.data.market) a.data.market = { owned: [] };
        if (!a.data.sites) a.data.sites = [];
        if (!a.data.ai) a.data.ai = { level: 1 };
        if (!a.avatar) a.avatar = '';
        if (!a.ledger) a.ledger = [];
      });
      return s;
    } catch (e) {
      return blank();
    }
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
      return true;
    } catch (e) {
      toast('الحفظ مش شغال في المتصفح ده.');
      return false;
    }
  }

  function me() { return state.session ? state.accounts[state.session] || null : null; }
  function lang() { return state.settings.lang; }
  function t(k, vars) {
    var s = (window.LAZEM_I18N[lang()] && window.LAZEM_I18N[lang()][k]) || window.LAZEM_I18N.ar[k] || k;
    if (vars) Object.keys(vars).forEach(function (v) { s = s.split('{' + v + '}').join(vars[v]); });
    return s;
  }
  function nm(id) { return (NAMES[lang()] && NAMES[lang()][id]) || id; }
  function $(id) { return document.getElementById(id); }

  function uid() {
    var b = new Uint8Array(8);
    crypto.getRandomValues(b);
    return Array.prototype.map.call(b, function (x) { return x.toString(16).padStart(2, '0'); }).join('');
  }
  function digits(n) {
    var b = new Uint8Array(n), out = '';
    crypto.getRandomValues(b);
    for (var i = 0; i < n; i++) out += String(b[i] % 10);
    return out;
  }
  function fmt(n) { return Number(n).toLocaleString('en-US'); }
  function fmtDate(ts) {
    try {
      var d = new Date(ts);
      return d.toLocaleDateString(lang() === 'en' ? 'en-GB' : 'ar-EG-u-nu-latn', { day: 'numeric', month: 'short' }) + ' · ' +
        d.toLocaleTimeString(lang() === 'en' ? 'en-GB' : 'ar-EG-u-nu-latn', { hour: '2-digit', minute: '2-digit' });
    } catch (e) { return ''; }
  }

  async function hashPass(pass, salt) {
    var text = salt + ':' + pass;
    if (window.crypto && crypto.subtle && crypto.subtle.digest) {
      try {
        var buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
        return 'sha256:' + Array.prototype.map.call(new Uint8Array(buf), function (x) { return x.toString(16).padStart(2, '0'); }).join('');
      } catch (e) {}
    }
    var h = 5381;
    for (var i = 0; i < text.length; i++) h = ((h * 33) ^ text.charCodeAt(i)) >>> 0;
    return 'demo:' + h.toString(16);
  }

  function normEmail(v) { return String(v || '').trim().toLowerCase(); }
  function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); }

  function toast(msg) {
    if (!state.settings.notif) return;
    var el = $('toast');
    el.textContent = msg;
    el.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 3000);
  }
  function showErr(id, msg) {
    var el = $(id);
    if (!msg) { el.hidden = true; el.textContent = ''; return; }
    el.textContent = msg;
    el.hidden = false;
  }
  function accountCount() { return Object.keys(state.accounts).length; }

  // ---------- theme, font, language ----------
  var ACCENTS = {
    blue: { dark: '#8ab4f8', light: '#1f6feb' },
    green: { dark: '#6ee7a8', light: '#128a56' },
    purple: { dark: '#b39dff', light: '#6b46e0' },
    orange: { dark: '#ffb27a', light: '#c9601a' },
    pink: { dark: '#ff9ed2', light: '#c62f8f' },
    teal: { dark: '#6fe3e3', light: '#0d8484' }
  };

  function hexSoft(hex) {
    var r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
    return 'rgba(' + r + ', ' + g + ', ' + b + ', 0.15)';
  }

  function applyPrefs() {
    var h = document.documentElement;
    var st = state.settings;
    h.setAttribute('data-theme', st.theme);
    h.setAttribute('data-fs', st.fs);
    h.setAttribute('data-font', st.font);
    h.setAttribute('data-lh', st.lh);
    h.setAttribute('data-fw', st.fw);
    h.setAttribute('data-motion', st.motion);
    h.setAttribute('data-wall', st.wall);
    h.setAttribute('lang', lang());
    h.setAttribute('dir', lang() === 'ar' ? 'rtl' : 'ltr');

    var pair = ACCENTS[st.accent] || ACCENTS.blue;
    var col = st.theme === 'light' ? pair.light : pair.dark;
    h.style.setProperty('--accent', col);
    h.style.setProperty('--accent-soft', hexSoft(col));
  }

  function beep() {
    if (!state.settings.sound) return;
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!window.__actx) window.__actx = new Ctx();
      var ctx = window.__actx;
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine';
      o.frequency.value = 660;
      g.gain.value = 0.05;
      o.connect(g); g.connect(ctx.destination);
      o.start();
      o.stop(ctx.currentTime + 0.09);
    } catch (e) {}
  }

  function applyText() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n]'), function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-ph]'), function (el) {
      el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph')));
    });
  }

  function fillHelp() {
    var w = $('helpList'), l = $('helpLimits');
    if (!w || !l) return;
    w.innerHTML = '';
    l.innerHTML = '';
    t('helpWorking').split('|').forEach(function (line) {
      var li = document.createElement('li');
      li.innerHTML = line;
      w.appendChild(li);
    });
    t('helpLimits').split('|').forEach(function (line) {
      var li = document.createElement('li');
      li.textContent = line;
      l.appendChild(li);
    });
  }

  // ---------- routing ----------
  var VIEWS = ['auth', 'confirm', 'ask', 'phone', 'help'];

  function route() {
    var h = (location.hash || '').replace(/^#\/?/, '');
    var parts = h.split('/');
    var view = parts[0] || '';
    var arg = parts[1] || '';

    if (VIEWS.indexOf(view) < 0) view = me() ? 'phone' : 'auth';
    if (!me() && view !== 'auth' && view !== 'confirm') view = 'auth';
    if (me() && view === 'auth') view = 'phone';

    VIEWS.forEach(function (v) { $('v-' + v).hidden = (v !== view); });
    document.body.classList.toggle('appmode', view === 'phone');

    if (view === 'auth') renderAuth();
    if (view === 'confirm') renderConfirm();
    if (view === 'ask') renderAsk();
    if (view === 'phone') renderPhone(arg);
    if (view === 'help') fillHelp();

    var a = me();
    $('balChip').hidden = !a;
    if (a) $('balChip').textContent = fmt(a.balance) + (lang() === 'en' ? ' Lazem' : ' لازم');
    window.scrollTo(0, 0);
  }

  function go(path) {
    if (('#' + path) === location.hash) route();
    else location.hash = path;
  }

  // ---------- auth ----------
  function renderAuth() {
    $('suSlots').textContent = t('slots', { n: accountCount(), m: MAX_ACCOUNTS });
    showErr('suErr', '');
    showErr('liErr', '');
  }

  function switchTab(which) {
    var isSignup = which === 'signup';
    $('signupForm').hidden = !isSignup;
    $('loginForm').hidden = isSignup;
    Array.prototype.forEach.call(document.querySelectorAll('.tab'), function (b) {
      var on = b.getAttribute('data-tab') === which;
      b.classList.toggle('on', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
  }

  async function doSignup(e) {
    e.preventDefault();
    showErr('suErr', '');
    var name = $('suName').value.trim();
    var email = normEmail($('suEmail').value);
    var pass = $('suPass').value;
    var pass2 = $('suPass2').value;

    if (name.length < 2) return showErr('suErr', t('errName'));
    if (!validEmail(email)) return showErr('suErr', t('errEmail'));
    if (pass.length < 6) return showErr('suErr', t('errPass'));
    if (pass !== pass2) return showErr('suErr', t('errMatch'));
    if (state.accounts[email]) return showErr('suErr', t('errDup'));
    if (accountCount() >= MAX_ACCOUNTS) return showErr('suErr', t('errCap', { n: MAX_ACCOUNTS }));

    var salt = uid();
    var passHash = await hashPass(pass, salt);
    state.pending = { name: name, email: email, salt: salt, hash: passHash, code: digits(6), at: Date.now() };
    save();
    go('/confirm');
  }

  async function doLogin(e) {
    e.preventDefault();
    showErr('liErr', '');
    var email = normEmail($('liEmail').value);
    var pass = $('liPass').value;
    var acct = state.accounts[email];
    if (!acct) return showErr('liErr', t('errNoAcc'));
    var h = await hashPass(pass, acct.salt);
    if (h !== acct.hash) return showErr('liErr', t('errWrongPass'));
    state.session = email;
    save();
    $('liPass').value = '';
    toast(t('tWelcome', { n: acct.name }));
    go('/phone');
  }

  // ---------- confirm ----------
  function renderConfirm() {
    var p = state.pending;
    if (!p) { go('/auth'); return; }
    $('cfEmail').textContent = p.email;
    $('cfCode').textContent = p.code;
    $('cfInput').value = '';
    showErr('cfErr', '');
    setTimeout(function () { $('cfInput').focus(); }, 60);
  }

  function doConfirm() {
    var p = state.pending;
    if (!p) { go('/auth'); return; }
    if ($('cfInput').value.replace(/\D/g, '') !== p.code) return showErr('cfErr', t('errCode'));

    state.accounts[p.email] = {
      id: uid(), name: p.name, email: p.email, salt: p.salt, hash: p.hash,
      createdAt: p.at, confirmedAt: Date.now(), balance: START_BALANCE,
      answers: {}, installed: [], avatar: '',
      data: { mail: { sent: [], read: [] }, news: { read: [] }, market: { owned: [] }, sites: [], ai: { level: 1 } },
      ledger: [{ id: uid(), ts: Date.now(), dir: 'in', amount: START_BALANCE, note: 'welcome', peer: { name: '', email: '' }, balanceAfter: START_BALANCE }]
    };
    state.session = p.email;
    state.pending = null;
    save();
    askStep = 0;
    go('/ask');
  }

  // ---------- the two questions ----------
  function renderAsk() {
    var a = me();
    if (!a) { go('/auth'); return; }
    askStep = 0;
    $('askChat').textContent = '';
    $('askInput').value = '';
    bubble(t('helloAsk', { n: a.name }), false);
    bubble(t('q1'), false);
    $('askInput').placeholder = t('q1ph');
    $('askSkip').hidden = false;
    setTimeout(function () { $('askInput').focus(); }, 60);
  }

  function bubble(text, mine) {
    var el = document.createElement('p');
    el.className = 'bubble' + (mine ? ' me' : '');
    el.textContent = text;
    $('askChat').appendChild(el);
  }

  function askSend() {
    var a = me();
    if (!a) return;
    var text = $('askInput').value.trim();
    var key = askStep === 0 ? 'why' : 'plan';
    if (askStep > 1) return;

    if (text) { bubble(text, true); a.answers[key] = text; save(); }
    askStep += 1;
    $('askInput').value = '';

    if (askStep === 1) {
      bubble(t('q2'), false);
      $('askInput').placeholder = t('q2ph');
      $('askInput').focus();
      return;
    }
    bubble(t('doneAsk'), false);
    $('askPanel').hidden = true;
    toast(t('tReady', { n: a.name }));
    setTimeout(function () { go('/phone'); }, 700);
  }

  function askSkip() {
    $('askPanel').hidden = true;
    go('/phone');
  }

  // ---------- the phone ----------
  function iconTile(id) {
    var el = document.createElement('span');
    el.className = 'tile';
    el.innerHTML = ICONS[(appIcon(id))] || ICONS.help || '';
    return el;
  }
  function appIcon(id) {
    if (id === 'account') return 'user';
    if (id === 'settings') return 'cog';
    if (id === 'appstore') return 'store';
    for (var i = 0; i < APPS.length; i++) if (APPS[i].id === id) return APPS[i].icon;
    return 'help';
  }
  function appButton(id, withLabel) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'appicon';
    b.setAttribute('data-open', id);
    b.appendChild(iconTile(id));
    if (withLabel !== false) {
      var s = document.createElement('span');
      s.className = 'label';
      s.textContent = nm(id);
      b.appendChild(s);
    }
    return b;
  }

  function renderDock() {
    var dock = $('dock');
    dock.textContent = '';
    BUILTINS.forEach(function (id) { dock.appendChild(appButton(id)); });
  }

  function linkFor(id) {
    for (var i = 0; i < APPS.length; i++) {
      if (APPS[i].id === id && APPS[i].url && !APPS[i].shell) return APPS[i].url;
    }
    return null;
  }

  function renderPhone(appId) {
    renderDock();
    var a = me();
    if (!a) { go('/auth'); return; }
    updateTopbar(a);
    var screen = $('screen');
    screen.textContent = '';

    if (!appId) { renderHome(screen, a); return; }
    if (linkFor(appId)) { go('/phone'); return; }

    var known = BUILTINS.indexOf(appId) > -1 || APPS.some(function (x) { return x.id === appId; });
    if (!known) { go('/phone'); return; }
    if (APPS.some(function (x) { return x.id === appId; }) && a.installed.indexOf(appId) < 0) { go('/phone'); return; }

    var head = document.createElement('div');
    head.className = 'apphead';
    var back = document.createElement('button');
    back.type = 'button';
    back.setAttribute('aria-label', t('toHome'));
    back.innerHTML = ICONS.back;
    back.addEventListener('click', function () { go('/phone'); });
    var h2 = document.createElement('h2');
    h2.textContent = nm(appId);
    head.appendChild(back);
    head.appendChild(h2);
    screen.appendChild(head);

    var body = document.createElement('div');
    body.className = 'appbody';
    screen.appendChild(body);

    if (appId === 'appstore') appStore(body, a);
    else if (appId === 'settings') appSettings(body, a);
    else if (appId === 'account') appAccount(body, a);
    else if (appId === 'wallet') appWallet(body, a);
    else if (appId === 'mail') appMail(body, a);
    else if (appId === 'news') appNews(body, a);
    else if (appId === 'tube') appTube(body, a);
    else if (appId === 'market') appMarket(body, a);
    else if (appId === 'domains') appDomains(body);
    else if (appId === 'publish') appPublish(body, a);
    else if (appId === 'search') appSearch(body, a);
    else if (appId === 'lazemai') appAI(body, a);
    else if (appId === 'blox') appBlox(body, a);
  }

  function updateTopbar(a) {
    var img = $('avatarImg'), init = $('avatarInitial');
    if (a.avatar) { img.src = a.avatar; img.hidden = false; init.hidden = true; }
    else { img.hidden = true; img.removeAttribute('src'); init.hidden = false; init.textContent = (a.name || '?').trim().charAt(0); }
    $('topBal').textContent = fmt(a.balance) + (lang() === 'en' ? ' Lazem' : ' لازم');
  }

  // pick a column count that fills a wide screen without stranding one icon
  function fitGrid(grid, count) {
    grid.style.gridTemplateColumns = '';
    if (window.innerWidth < 1000 || !count) return;
    var w = grid.clientWidth || (window.innerWidth - 88);
    var max = Math.max(4, Math.min(8, Math.floor(w / 128)));
    var cols = max, c, r, best = 0;
    for (c = max; c >= 4; c--) { if (count % c === 0) { best = c; break; } }
    if (!best) {
      for (c = max; c >= 4; c--) { r = count % c; if (r >= 3 || (count < c && count >= 3)) { best = c; break; } }
    }
    if (best) cols = best;
    grid.style.gridTemplateColumns = 'repeat(' + cols + ', minmax(0, 1fr))';
  }

  function renderHome(screen, a) {
    var top = document.createElement('div');
    top.className = 'storehead';
    var h = document.createElement('h2');
    h.textContent = t('homeHi', { n: a.name });
    var p = document.createElement('p');
    p.textContent = t('homeSub');
    top.appendChild(h);
    top.appendChild(p);
    screen.appendChild(top);

    if (!a.installed.length) {
      var box = document.createElement('div');
      box.className = 'homeempty';
      var b1 = document.createElement('b');
      b1.textContent = t('homeEmptyT');
      var d1 = document.createElement('div');
      d1.textContent = t('homeEmptyB');
      var open = document.createElement('button');
      open.type = 'button';
      open.className = 'pill';
      open.style.marginTop = '12px';
      open.textContent = t('openStore');
      open.addEventListener('click', function () { go('/app/appstore'); });
      box.appendChild(b1);
      box.appendChild(d1);
      box.appendChild(open);
      screen.appendChild(box);
      return;
    }

    var grid = document.createElement('div');
    grid.className = 'homegrid';
    a.installed.forEach(function (id) { grid.appendChild(appButton(id)); });
    screen.appendChild(grid);
    fitGrid(grid, a.installed.length);
  }

  // ---------- app store ----------
  function appStore(body, a) {
    var head = document.createElement('div');
    head.className = 'storehead';
    var p = document.createElement('p');
    p.textContent = t('storeSub');
    head.appendChild(p);
    body.appendChild(head);

    APPS.forEach(function (app) {
      var row = document.createElement('div');
      row.className = 'storerow';

      var tile = document.createElement('span');
      tile.className = 'tile';
      tile.innerHTML = ICONS[app.icon] || ICONS.help;

      var meta = document.createElement('span');
      meta.className = 'meta';
      var nmEl = document.createElement('span');
      nmEl.className = 'nm';
      nmEl.textContent = nm(app.id);
      var dsEl = document.createElement('span');
      dsEl.className = 'ds';
      dsEl.textContent = app.built ? t(SUBS[app.id]) : t('soonNote');
      meta.appendChild(nmEl);
      meta.appendChild(dsEl);

      var act = document.createElement('span');
      act.className = 'act';

      if (!app.built) {
        var soon = document.createElement('button');
        soon.type = 'button';
        soon.className = 'pill done';
        soon.disabled = true;
        soon.textContent = t('soon');
        act.appendChild(soon);
      } else if (a.installed.indexOf(app.id) > -1) {
        var done = document.createElement('button');
        done.type = 'button';
        done.className = 'pill done';
        done.textContent = t('installed');
        done.addEventListener('click', function () {
          if (app.url && !app.shell) window.open(app.url, '_blank', 'noopener');
          else go('/app/' + app.id);
        });
        var rm = document.createElement('button');
        rm.type = 'button';
        rm.className = 'pill ghost';
        rm.textContent = t('remove');
        rm.addEventListener('click', function () { uninstall(app.id); });
        act.appendChild(done);
        act.appendChild(rm);
      } else {
        var inst = document.createElement('button');
        inst.type = 'button';
        inst.className = 'pill';
        inst.textContent = t('install');
        inst.addEventListener('click', function () { install(app.id); });
        act.appendChild(inst);
      }

      row.appendChild(tile);
      row.appendChild(meta);
      row.appendChild(act);
      body.appendChild(row);
    });
  }

  function install(id) {
    var a = me();
    if (!a || a.installed.indexOf(id) > -1) return;
    a.installed.push(id);
    if (!save()) return;
    toast(t('tInstalled', { n: nm(id) }));
    route();
  }

  function uninstall(id) {
    var a = me();
    if (!a) return;
    var i = a.installed.indexOf(id);
    if (i < 0) return;
    a.installed.splice(i, 1);
    if (!save()) return;
    toast(t('tRemoved', { n: nm(id) }));
    if (location.hash === '#/app/' + id) go('/phone');
    else route();
  }

  // ---------- settings ----------
  function appSettings(body, a) {
    var look = group(t('setLook'));
    look.appendChild(row2(t('theme'), chips([
      ['dark', t('themeDark'), state.settings.theme === 'dark', function () { setPref('theme', 'dark'); }],
      ['light', t('themeLight'), state.settings.theme === 'light', function () { setPref('theme', 'light'); }]
    ])));
    look.appendChild(row2(t('wallpaper'), chips([
      ['a', t('wallA'), state.settings.wall === 'a', function () { setPref('wall', 'a'); }],
      ['b', t('wallB'), state.settings.wall === 'b', function () { setPref('wall', 'b'); }],
      ['c', t('wallC'), state.settings.wall === 'c', function () { setPref('wall', 'c'); }]
    ])));
    look.appendChild(row2(t('accent'), swatches()));
    body.appendChild(look);

    var text = group(t('setText'));
    text.appendChild(row2(t('font'), chips([
      ['default', t('fontDefault'), state.settings.font === 'default', function () { setPref('font', 'default'); }],
      ['segoe', t('fontSegoe'), state.settings.font === 'segoe', function () { setPref('font', 'segoe'); }],
      ['tahoma', t('fontTahoma'), state.settings.font === 'tahoma', function () { setPref('font', 'tahoma'); }],
      ['arial', t('fontArial'), state.settings.font === 'arial', function () { setPref('font', 'arial'); }],
      ['serif', t('fontSerif'), state.settings.font === 'serif', function () { setPref('font', 'serif'); }],
      ['mono', t('fontMono'), state.settings.font === 'mono', function () { setPref('font', 'mono'); }]
    ])));
    text.appendChild(row2(t('textSize'), chips([
      ['xs', t('sizeXS'), state.settings.fs === 'xs', function () { setPref('fs', 'xs'); }],
      ['s', t('sizeS'), state.settings.fs === 's', function () { setPref('fs', 's'); }],
      ['m', t('sizeM'), state.settings.fs === 'm', function () { setPref('fs', 'm'); }],
      ['l', t('sizeL'), state.settings.fs === 'l', function () { setPref('fs', 'l'); }],
      ['xl', t('sizeXL'), state.settings.fs === 'xl', function () { setPref('fs', 'xl'); }]
    ])));
    text.appendChild(row2(t('lineHeight'), chips([
      ['tight', t('lhTight'), state.settings.lh === 'tight', function () { setPref('lh', 'tight'); }],
      ['normal', t('lhNormal'), state.settings.lh === 'normal', function () { setPref('lh', 'normal'); }],
      ['loose', t('lhLoose'), state.settings.lh === 'loose', function () { setPref('lh', 'loose'); }]
    ])));
    text.appendChild(row2(t('weight'), chips([
      ['regular', t('fwRegular'), state.settings.fw === 'regular', function () { setPref('fw', 'regular'); }],
      ['medium', t('fwMedium'), state.settings.fw === 'medium', function () { setPref('fw', 'medium'); }],
      ['bold', t('fwBold'), state.settings.fw === 'bold', function () { setPref('fw', 'bold'); }]
    ])));
    body.appendChild(text);

    var langG = group(t('setLang'));
    langG.appendChild(row2(t('language'), chips([
      ['ar', t('langAr'), lang() === 'ar', function () { setPref('lang', 'ar'); applyText(); }],
      ['en', t('langEn'), lang() === 'en', function () { setPref('lang', 'en'); applyText(); }]
    ])));
    body.appendChild(langG);

    var sys = group(t('setApp'));
    sys.appendChild(switchRow(t('notifications'), t('notifHint'), state.settings.notif, function () {
      state.settings.notif = !state.settings.notif; save(); route();
    }));
    sys.appendChild(switchRow(t('sounds'), t('soundsHint'), state.settings.sound, function () {
      state.settings.sound = !state.settings.sound; save(); if (state.settings.sound) beep(); route();
    }));
    sys.appendChild(switchRow(t('motion'), t('motionHint'), state.settings.motion === 'off', function () {
      state.settings.motion = state.settings.motion === 'off' ? 'on' : 'off'; save(); applyPrefs(); route();
    }));
    body.appendChild(sys);

    var apps = group(t('installedApps'));
    if (!a.installed.length) {
      var e = document.createElement('p');
      e.className = 'empty';
      e.textContent = t('noInstalled');
      apps.appendChild(e);
    } else {
      var ul = document.createElement('ul');
      ul.className = 'setlist';
      a.installed.forEach(function (id) {
        var li = document.createElement('li');
        var left = document.createElement('span');
        left.className = 'nm';
        var mini = document.createElement('span');
        mini.className = 'mini';
        mini.innerHTML = ICONS[appIcon(id)] || ICONS.help;
        var label = document.createElement('span');
        label.textContent = nm(id);
        left.appendChild(mini);
        left.appendChild(label);
        var rm = document.createElement('button');
        rm.type = 'button';
        rm.className = 'pill ghost';
        rm.textContent = t('remove');
        rm.addEventListener('click', function () { uninstall(id); });
        li.appendChild(left);
        li.appendChild(rm);
        ul.appendChild(li);
      });
      apps.appendChild(ul);
    }
    body.appendChild(apps);
  }

  function group(title) {
    var g = document.createElement('div');
    g.className = 'setgroup';
    var h = document.createElement('h3');
    h.textContent = title;
    g.appendChild(h);
    return g;
  }

  function row2(label, control) {
    var r = document.createElement('div');
    r.className = 'setrow2';
    var l = document.createElement('span');
    l.className = 'sl';
    l.textContent = label;
    r.appendChild(l);
    r.appendChild(control);
    return r;
  }

  function chips(opts) {
    var wrap = document.createElement('span');
    wrap.className = 'chips';
    opts.forEach(function (o) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip' + (o[2] ? ' on' : '');
      b.textContent = o[1];
      b.addEventListener('click', o[3]);
      wrap.appendChild(b);
    });
    return wrap;
  }

  function swatches() {
    var wrap = document.createElement('span');
    wrap.className = 'chips';
    var list = [['blue', '#1f6feb'], ['green', '#1f9d63'], ['purple', '#7c5cff'], ['orange', '#e2761b'], ['pink', '#d6409f'], ['teal', '#0f9b9b']];
    list.forEach(function (c) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'swatch' + (state.settings.accent === c[0] ? ' on' : '');
      b.style.background = c[1];
      b.setAttribute('aria-label', c[0]);
      b.addEventListener('click', function () { setPref('accent', c[0]); });
      wrap.appendChild(b);
    });
    return wrap;
  }

  function switchRow(label, hint, on, fn) {
    var r = document.createElement('div');
    r.className = 'setrow2';
    var l = document.createElement('span');
    l.className = 'sl';
    l.textContent = label;
    if (hint) {
      var h = document.createElement('span');
      h.className = 'hint';
      h.textContent = hint;
      l.appendChild(h);
    }
    var sw = document.createElement('button');
    sw.type = 'button';
    sw.className = 'switch' + (on ? ' on' : '');
    sw.setAttribute('role', 'switch');
    sw.setAttribute('aria-checked', on ? 'true' : 'false');
    sw.addEventListener('click', fn);
    r.appendChild(l);
    r.appendChild(sw);
    return r;
  }

  function setPref(key, value) {
    state.settings[key] = value;
    save();
    applyPrefs();
    route();
  }

  // ---------- wallet ----------
  function appWallet(body, a) {
    var box = document.createElement('div');
    box.className = 'balancebox';
    var l = document.createElement('span'); l.className = 'blabel'; l.textContent = t('balance');
    var amt = document.createElement('span'); amt.className = 'bamount'; amt.textContent = fmt(a.balance);
    var cur = document.createElement('span'); cur.className = 'bcur'; cur.textContent = lang() === 'en' ? 'Lazem' : 'لازم';
    var dm = document.createElement('span'); dm.className = 'bdemo'; dm.textContent = lang() === 'en' ? 'Demo numbers · no real money' : 'أرقام ديمو · مفيش فلوس حقيقية';
    box.appendChild(l); box.appendChild(amt); box.appendChild(cur); box.appendChild(dm);
    body.appendChild(box);

    var form = document.createElement('form');
    form.className = 'cardblock';
    var h = document.createElement('h3'); h.textContent = t('transfer');
    form.appendChild(h);

    form.appendChild(field('trTo', t('toEmail'), 'email', 'friend@example.com', true));
    form.appendChild(field('trAmount', t('amount'), 'number', '100', false));
    form.appendChild(field('trNote', t('note'), 'text', t('notePh'), false));

    var err = document.createElement('p');
    err.className = 'err'; err.id = 'trErr'; err.hidden = true;
    form.appendChild(err);

    var send = document.createElement('button');
    send.type = 'submit'; send.className = 'primary'; send.textContent = t('send');
    form.appendChild(send);

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      doTransfer(a, err);
    });
    body.appendChild(form);

    var topup = document.createElement('button');
    topup.type = 'button';
    topup.className = 'pill ghost';
    topup.style.width = '100%';
    topup.style.marginBottom = '8px';
    topup.textContent = t('topup');
    topup.addEventListener('click', function () {
      a.balance += 100;
      a.ledger.push({ id: uid(), ts: Date.now(), dir: 'in', amount: 100, note: 'topup', peer: { name: '', email: '' }, balanceAfter: a.balance });
      if (!save()) return;
      toast(t('tTopup'));
      route();
    });
    body.appendChild(topup);

    var fine = document.createElement('p');
    fine.className = 'fine';
    fine.textContent = t('walletFine');
    body.appendChild(fine);

    var moves = document.createElement('div');
    moves.className = 'cardblock';
    var h2 = document.createElement('h3'); h2.textContent = t('moves');
    moves.appendChild(h2);

    var ul = document.createElement('ul');
    ul.className = 'ledger';
    var rows = a.ledger.slice().reverse();
    if (!rows.length) {
      var li = document.createElement('li');
      li.className = 'empty';
      li.textContent = t('noMoves');
      ul.appendChild(li);
    }
    rows.forEach(function (row) {
      var li = document.createElement('li');
      var who = document.createElement('div');
      who.className = 'who';
      var title = document.createElement('span');
      title.className = 'title';
      var peerName = row.peer && row.peer.name;
      if (row.note === 'welcome') title.textContent = t('welcomeNote');
      else if (row.note === 'topup') title.textContent = t('topupNote');
      else if (row.dir === 'in') title.textContent = t('from', { n: peerName || t('transferNote') });
      else title.textContent = t('to', { n: peerName || t('transferNote') });
      var sub = document.createElement('span');
      sub.className = 'sub';
      sub.textContent = fmtDate(row.ts) + ' · ' + fmt(row.balanceAfter) + (lang() === 'en' ? ' Lazem' : ' لازم');
      who.appendChild(title); who.appendChild(sub);
      var am = document.createElement('span');
      am.className = 'amt ' + (row.dir === 'in' ? 'in' : 'out');
      am.textContent = (row.dir === 'in' ? '+' : '−') + fmt(row.amount);
      li.appendChild(who); li.appendChild(am);
      ul.appendChild(li);
    });
    moves.appendChild(ul);
    body.appendChild(moves);
  }

  function field(id, label, type, ph, ltr) {
    var wrap = document.createElement('label');
    wrap.className = 'field';
    var s = document.createElement('span');
    s.textContent = label;
    var inp = document.createElement('input');
    inp.id = id;
    inp.type = type;
    if (type === 'number') { inp.min = '1'; inp.step = '1'; inp.inputMode = 'numeric'; }
    if (ltr) inp.dir = 'ltr';
    inp.placeholder = ph;
    inp.autocomplete = 'off';
    wrap.appendChild(s); wrap.appendChild(inp);
    return wrap;
  }

  function doTransfer(a, errEl) {
    errEl.hidden = true;
    var to = normEmail($('trTo').value);
    var amount = Number($('trAmount').value);
    var note = $('trNote').value.trim();
    var target = state.accounts[to];

    if (!validEmail(to)) return fail(errEl, t('errTo'));
    if (to === a.email) return fail(errEl, t('errSelf'));
    if (!target) return fail(errEl, t('errNoTarget'));
    if (!Number.isFinite(amount) || amount < 1 || Math.floor(amount) !== amount) return fail(errEl, t('errAmount'));
    if (amount > a.balance) return fail(errEl, t('errBalance', { n: fmt(a.balance) }));

    var ts = Date.now();
    a.balance -= amount;
    a.ledger.push({ id: uid(), ts: ts, dir: 'out', amount: amount, note: 'transfer', peer: { name: target.name, email: target.email }, balanceAfter: a.balance });
    target.balance += amount;
    target.ledger.push({ id: uid(), ts: ts, dir: 'in', amount: amount, note: 'transfer', peer: { name: a.name, email: a.email }, balanceAfter: target.balance });
    if (!save()) return;
    toast(t('tTransferred', { a: fmt(amount), n: target.name }));
    route();
  }

  function fail(el, msg) { el.textContent = msg; el.hidden = false; }

  // ---------- account ----------
  function appAccount(body, a) {
    var card = document.createElement('div');
    card.className = 'cardblock';

    var big = document.createElement('div');
    big.className = 'avatarbig';
    if (a.avatar) {
      var im = document.createElement('img');
      im.src = a.avatar;
      im.alt = '';
      big.appendChild(im);
    } else {
      big.textContent = (a.name || '?').trim().charAt(0);
    }
    card.appendChild(big);

    var pick = document.createElement('label');
    pick.className = 'filebtn';
    pick.style.display = 'block';
    pick.style.margin = '0 auto 14px';
    pick.style.width = 'fit-content';
    pick.textContent = t('changePhoto');
    var file = document.createElement('input');
    file.type = 'file';
    file.accept = 'image/*';
    file.addEventListener('change', function () {
      var f = file.files && file.files[0];
      if (!f) return;
      shrink(f, function (dataUrl) {
        if (!dataUrl) return;
        a.avatar = dataUrl;
        if (!save()) return;
        toast(t('tPhoto'));
        updateTopbar(a);
        route();
      });
    });
    pick.appendChild(file);
    card.appendChild(pick);

    var nameField = document.createElement('label');
    nameField.className = 'field';
    var ns = document.createElement('span');
    ns.textContent = t('displayName');
    var ni = document.createElement('input');
    ni.type = 'text';
    ni.id = 'accName';
    ni.value = a.name;
    ni.maxLength = 40;
    ni.autocomplete = 'off';
    nameField.appendChild(ns);
    nameField.appendChild(ni);
    card.appendChild(nameField);

    var saveBtn = document.createElement('button');
    saveBtn.type = 'button';
    saveBtn.className = 'primary';
    saveBtn.textContent = t('saveName');
    saveBtn.addEventListener('click', function () {
      var v = ($('accName').value || '').trim();
      if (v.length < 2) return;
      a.name = v;
      if (!save()) return;
      toast(t('nameSaved'));
      updateTopbar(a);
      route();
    });
    card.appendChild(saveBtn);
    body.appendChild(card);

    var facts = document.createElement('div');
    facts.className = 'cardblock';
    var dl = document.createElement('dl');
    dl.className = 'facts';
    [
      [t('aEmail'), a.email],
      [t('aSince'), fmtDate(a.createdAt)],
      [t('aConfirmed'), a.confirmedAt ? fmtDate(a.confirmedAt) : '—'],
      [t('aBalance'), fmt(a.balance) + (lang() === 'en' ? ' Lazem' : ' لازم')],
      [t('aId'), a.id]
    ].forEach(function (p2) {
      var dt = document.createElement('dt'); dt.textContent = p2[0];
      var dd = document.createElement('dd'); dd.textContent = p2[1];
      dl.appendChild(dt); dl.appendChild(dd);
    });
    facts.appendChild(dl);

    if (a.answers.why || a.answers.plan) {
      var ans = document.createElement('div');
      ans.className = 'answers';
      if (a.answers.why) ans.appendChild(qa(t('q1'), a.answers.why));
      if (a.answers.plan) ans.appendChild(qa(t('q2'), a.answers.plan));
      facts.appendChild(ans);
    }
    body.appendChild(facts);

    var out = document.createElement('button');
    out.type = 'button';
    out.className = 'pill ghost';
    out.style.width = '100%';
    out.style.marginBottom = '14px';
    out.textContent = t('logout');
    out.addEventListener('click', function () {
      state.session = null;
      save();
      toast(t('tLoggedOut'));
      go('/auth');
    });
    body.appendChild(out);

    var del = document.createElement('div');
    del.className = 'cardblock';
    var h2 = document.createElement('h3'); h2.textContent = t('delTitle');
    var w = document.createElement('p'); w.className = 'warn'; w.textContent = t('delWarn');
    var l2 = document.createElement('label'); l2.className = 'field';
    var s2 = document.createElement('span'); s2.textContent = t('delWord');
    var i2 = document.createElement('input'); i2.id = 'delWord'; i2.type = 'text'; i2.autocomplete = 'off'; i2.placeholder = t('delWordPh');
    l2.appendChild(s2); l2.appendChild(i2);
    var err2 = document.createElement('p'); err2.className = 'err'; err2.id = 'delErr'; err2.hidden = true;
    var btn = document.createElement('button'); btn.type = 'button'; btn.className = 'danger'; btn.textContent = t('delBtn');
    btn.addEventListener('click', function () {
      var word = lang() === 'en' ? 'delete' : 'احذف';
      if ($('delWord').value.trim() !== word) { err2.textContent = t('errDelWord'); err2.hidden = false; return; }
      var email = a.email;
      delete state.accounts[email];
      Object.keys(state.accounts).forEach(function (k) {
        state.accounts[k].ledger.forEach(function (row) {
          if (row.peer && row.peer.email === email) row.peer = { name: t('deletedAcc'), email: '' };
        });
      });
      state.session = null;
      save();
      toast(t('tDeleted'));
      go('/auth');
    });
    del.appendChild(h2); del.appendChild(w); del.appendChild(l2); del.appendChild(err2); del.appendChild(btn);
    body.appendChild(del);
  }

  function shrink(file, done) {
    var reader = new FileReader();
    reader.onload = function () {
      var img = new Image();
      img.onload = function () {
        try {
          var size = 160;
          var c = document.createElement('canvas');
          c.width = size; c.height = size;
          var ctx = c.getContext('2d');
          var s2 = Math.min(img.width, img.height);
          ctx.drawImage(img, (img.width - s2) / 2, (img.height - s2) / 2, s2, s2, 0, 0, size, size);
          done(c.toDataURL('image/jpeg', 0.82));
        } catch (e) { done(null); }
      };
      img.onerror = function () { done(null); };
      img.src = reader.result;
    };
    reader.onerror = function () { done(null); };
    reader.readAsDataURL(file);
  }

  function qa(q, a) {
    var box = document.createElement('div');
    box.className = 'qa';
    var qq = document.createElement('div'); qq.className = 'q'; qq.textContent = q;
    var aa = document.createElement('div'); aa.className = 'a'; aa.textContent = a;
    box.appendChild(qq); box.appendChild(aa);
    return box;
  }

  // ---------- mail ----------
  function inboxData() {
    return lang() === 'en'
      ? [
        { id: 'm1', from: 'Lazem Team', subj: 'Welcome to your inbox', when: 'now', body: 'This inbox lives inside Lazem State. Nothing here leaves your device, and no real email is sent or received. It is a demo with fixed messages so you can see how mail feels inside the state.' },
        { id: 'm2', from: 'Sara', subj: 'Did you try the wallet?', when: '2h', body: 'I sent myself 50 Lazem from the wallet to test it. Try the transfer screen, it shows the balance change straight away.' },
        { id: 'm3', from: 'App Store', subj: 'New app: LazemTube', when: 'yesterday', body: 'LazemTube is now in the store. Install it from the App Store and it appears on your home screen. Removing it later only removes the icon.' },
        { id: 'm4', from: 'Build log', subj: 'Version 0.2 is live', when: '2d', body: 'Settings now covers theme, accent colour, fonts, text size, spacing, language, notifications, sounds and motion.' }
      ]
      : [
        { id: 'm1', from: 'فريق لازم', subj: 'أهلاً بيك في بريدك', when: 'الآن', body: 'البريد ده جوه دولة اللازم. مفيش رسالة بتطلع من جهازك، ومفيش إيميل حقيقي بيتبعت أو بيوصل. ده ديمو برسايل ثابتة عشان تشوف شكل البريد جوه الدولة.' },
        { id: 'm2', from: 'سارة', subj: 'جربت المحفظة؟', when: 'قبل ساعتين', body: 'حوّلت لنفسي ٥٠ لازم عشان أجرب. جرّب شاشة التحويل، الرصيد بيتغير على طول.' },
        { id: 'm3', from: 'الأب ستور', subj: 'تطبيق جديد: لازِم تيوب', when: 'أمس', body: 'لازِم تيوب بقى في الأب ستور. ثبته وهتلاقي أيقونته على شاشتك، ولو شلته بيتشال الأيقونة بس.' },
        { id: 'm4', from: 'سجل البناء', subj: 'النسخة ٠.٢ بقت شغالة', when: 'قبل يومين', body: 'الإعدادات بقت فيها الشكل، لون التمييز، الخطوط، حجم الخط، التباعد، اللغة، الإشعارات، الأصوات، وتقليل الحركة.' }
      ];
  }

  function appMail(body, a) {
    var tab = a.data.mail.tab || 'inbox';

    var tabs = document.createElement('div');
    tabs.className = 'tabs2';
    [['inbox', t('inbox')], ['sent', t('sent')], ['compose', t('compose')]].forEach(function (pair) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = tab === pair[0] ? 'on' : '';
      b.textContent = pair[1];
      b.addEventListener('click', function () { a.data.mail.tab = pair[0]; route(); });
      tabs.appendChild(b);
    });
    body.appendChild(tabs);

    if (tab === 'compose') return composeMail(body, a);

    var list = document.createElement('div');
    if (tab === 'inbox') {
      inboxData().forEach(function (m) {
        var row = document.createElement('button');
        row.type = 'button';
        row.className = 'mailrow' + (a.data.mail.read.indexOf(m.id) > -1 ? ' read' : '');
        var dot = document.createElement('span'); dot.className = 'dot';
        var mm = document.createElement('span'); mm.className = 'mm';
        var f = document.createElement('span'); f.className = 'from'; f.textContent = m.from;
        var sj = document.createElement('span'); sj.className = 'subj'; sj.textContent = m.subj;
        mm.appendChild(f); mm.appendChild(sj);
        var w = document.createElement('span'); w.className = 'when'; w.textContent = m.when;
        row.appendChild(dot); row.appendChild(mm); row.appendChild(w);
        row.addEventListener('click', function () {
          if (a.data.mail.read.indexOf(m.id) < 0) a.data.mail.read.push(m.id);
          save();
          openMail(body, a, m);
        });
        list.appendChild(row);
      });
    } else {
      if (!a.data.mail.sent.length) {
        var e = document.createElement('p');
        e.className = 'empty';
        e.textContent = t('sentEmpty');
        list.appendChild(e);
      }
      a.data.mail.sent.slice().reverse().forEach(function (m) {
        var row = document.createElement('button');
        row.type = 'button';
        row.className = 'mailrow read';
        var mm = document.createElement('span'); mm.className = 'mm';
        var f = document.createElement('span'); f.className = 'from'; f.textContent = t('toLabel') + ': ' + m.to;
        var sj = document.createElement('span'); sj.className = 'subj'; sj.textContent = m.subj || '—';
        mm.appendChild(f); mm.appendChild(sj);
        var w = document.createElement('span'); w.className = 'when'; w.textContent = m.when;
        row.appendChild(mm); row.appendChild(w);
        row.addEventListener('click', function () { openMail(body, a, m); });
        list.appendChild(row);
      });
    }
    body.appendChild(list);
  }

  function openMail(body, a, m) {
    body.textContent = '';
    var back = document.createElement('button');
    back.type = 'button';
    back.className = 'back';
    back.textContent = '→ ' + t('inbox');
    back.addEventListener('click', function () { route(); });
    body.appendChild(back);
    var box = document.createElement('div');
    box.className = 'msgbody';
    var h = document.createElement('h3'); h.textContent = m.subj || '—';
    var meta = document.createElement('div'); meta.className = 'meta';
    meta.textContent = (m.from || t('toLabel') + ': ' + m.to) + ' · ' + (m.when || '');
    var p = document.createElement('p'); p.textContent = m.body || '';
    box.appendChild(h); box.appendChild(meta); box.appendChild(p);
    body.appendChild(box);
  }

  function composeMail(body, a) {
    var form = document.createElement('form');
    form.className = 'cardblock';
    form.appendChild(field('mcTo', t('toLabel'), 'email', 'friend@example.com', true));
    form.appendChild(field('mcSubj', t('subjLabel'), 'text', '', false));
    var l = document.createElement('label');
    l.className = 'field';
    var sp = document.createElement('span'); sp.textContent = t('bodyLabel');
    var ta = document.createElement('textarea'); ta.id = 'mcBody'; ta.rows = 4;
    l.appendChild(sp); l.appendChild(ta);
    form.appendChild(l);
    var send = document.createElement('button');
    send.type = 'submit'; send.className = 'primary'; send.textContent = t('sendBtn');
    form.appendChild(send);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var to = ($('mcTo').value || '').trim();
      var subj = ($('mcSubj').value || '').trim();
      var text = ($('mcBody').value || '').trim();
      if (!to || !text) return;
      a.data.mail.sent.push({ to: to, subj: subj, body: text, when: fmtDate(Date.now()) });
      a.data.mail.tab = 'sent';
      save();
      toast(t('tSent'));
      beep();
      route();
    });
    body.appendChild(form);
    var note = document.createElement('p');
    note.className = 'fine';
    note.textContent = lang() === 'en' ? 'Demo only: the message is saved in your sent list, nothing is emailed.' : 'ديمو: الرسالة بتتحفظ في المرسل، مفيش إيميل بيتبعت.';
    body.appendChild(note);
  }

  // ---------- news: announcements about the state itself ----------
  // Add a new entry at the TOP of each list (newest first). Dates are plain text.
  function newsData() {
    return lang() === 'en'
      ? [
        { id: 'a7', date: '17 Dec 2026', title: 'One balance across every app', tag: 'Economy', body: 'The market, the wallet, the upgrade screen in Lazem AI and Lazem-blox now read and write the same Lazem balance. Buy something in the market and the number in the top bar drops everywhere at once. It is still demo points: nothing converts to real money and there is no cash-out.' },
        { id: 'a6', date: '17 Dec 2026', title: 'Settings became a real app', tag: 'Settings', body: 'Theme, wallpaper, accent colour, font, text size, line spacing, weight, language, notifications, sounds and reduce motion. Every choice is saved on the device and applied the moment you tap it, so it is still there after a reload.' },
        { id: 'a5', date: '17 Dec 2026', title: 'The apps actually work now', tag: 'Apps', body: 'Mail opens messages and saves what you write to Sent. LazemTube opens a video page. The market takes Lazem off your balance and remembers what you own. Domains checks if a name is taken. Publish gives you a demo link. Search looks through all of it.' },
        { id: 'a4', date: '17 Dec 2026', title: 'The screen went full size', tag: 'Shell', body: 'The phone frame around the screen is gone. Lazem now fills the window, on a phone and on a desktop, and the dock stays where you expect it.' },
        { id: 'a3', date: '17 Dec 2026', title: 'Your account has your face on it', tag: 'Account', body: 'Pick a photo from your device and it shows up on the account screen and in the top bar. You can change your display name, and deleting the account asks you to type the word first.' },
        { id: 'a2', date: '17 Dec 2026', title: 'The App Store is open', tag: 'Store', body: 'Thirteen entries: your two picks, Lazem AI and Lazem-blox, open the real live sites. The rest install as apps inside the state. Anything not built yet says coming soon and cannot be pressed.' },
        { id: 'a1', date: '16 Dec 2026', title: 'The state opens its doors', tag: 'First post', body: 'One account, one home screen, one store. Everything you install comes from the App Store, and the store itself is never removed. A phone inside a phone, not a list of tabs.' }
      ]
      : [
        { id: 'a7', date: '١٧ ديسمبر ٢٠٢٦', title: 'رصيد واحد لكل التطبيقات', tag: 'الاقتصاد', body: 'السوق والمحفظة وشاشة «طوّر» في لازِم AI و Lazem-blox بقوا بيقروا ويكتبوا نفس رصيد لازم. تشتري حاجة من السوق، الرقم اللي فوق ينزل في كل التطبيقات على طول. ولسه نقط ديمو: مفيش تحويل لفلوس حقيقية ومفيش سحب.' },
        { id: 'a6', date: '١٧ ديسمبر ٢٠٢٦', title: 'الإعدادات بقت تطبيق حقيقي', tag: 'الإعدادات', body: 'الشكل، الخلفية، لون التمييز، الخط، حجم الخط، تباعد السطور، سُمك الخط، اللغة، الإشعارات، الأصوات، وتقليل الحركة. كل اختيار بيتحفظ على الجهاز وبيتطبق في نفس اللحظة، وبيعيش بعد ما تعمل ريفريش.' },
        { id: 'a5', date: '١٧ ديسمبر ٢٠٢٦', title: 'التطبيقات بقت شغالة بجد', tag: 'التطبيقات', body: 'البريد بيفتح الرسايل وبينزّل اللي بتكتبه في المرسل. لازِم تيوب بيفتح صفحة الفيديو. السوق بياخد من رصيدك ويفتكر اللي اشتريته. دومينات بيقولك الاسم محجوز ولا فاضي. نشر موقع بيديك لينك ديمو. البحث بيدوّر في كل ده.' },
        { id: 'a4', date: '١٧ ديسمبر ٢٠٢٦', title: 'الشاشة بقت كاملة', tag: 'الشل', body: 'شيلنا إطار الموبايل اللي كان حوالين الشاشة. لازم بقى بيملا الشباك، على الموبايل وعلى الديسكتوب، والدوك ثابت في مكانه.' },
        { id: 'a3', date: '١٧ ديسمبر ٢٠٢٦', title: 'حسابك بصورتك', tag: 'الحساب', body: 'تختار صورة من جهازك، وبتظهر في شاشة الحساب وفي الشريط اللي فوق. وتقدر تغيّر الاسم اللي بيظهر، وحذف الحساب بيطلب منك تكتب الكلمة الأول.' },
        { id: 'a2', date: '١٧ ديسمبر ٢٠٢٦', title: 'الأب ستور اتفتح', tag: 'الأب ستور', body: 'تلاتاشر تطبيق: اختياراتك، لازِم AI و Lazem-blox، بيفتحوا المواقع الحقيقية الشغالة. الباقي بيتثبت كتطبيقات جوّه الدولة. وأي حاجة لسه مش متعملة بتقول «قريبًا» ومش بتتضغط.' },
        { id: 'a1', date: '١٦ ديسمبر ٢٠٢٦', title: 'الدولة بتفتح أبوابها', tag: 'أول بوست', body: 'حساب واحد، شاشة رئيسية واحدة، وأب ستور واحد. كل حاجة بتنزّلها بتيجي من الأب ستور، والأب ستور نفسه مش بيتشال. تليفون جوّه تليفون، مش لستة تابات.' }
      ];
  }

  function appNews(body, a) {
    var ul = document.createElement('ul');
    ul.className = 'list';
    newsData().forEach(function (n) {
      var li = document.createElement('li');
      li.style.cursor = 'pointer';
      var t1 = document.createElement('span'); t1.className = 't1'; t1.textContent = n.title;
      var t2 = document.createElement('span'); t2.className = 't2'; t2.textContent = n.date + ' · ' + n.tag;
      li.appendChild(t1); li.appendChild(t2);
      li.addEventListener('click', function () {
        body.textContent = '';
        var back = document.createElement('button');
        back.type = 'button'; back.className = 'back'; back.textContent = '→ ' + t('news');
        back.addEventListener('click', function () { route(); });
        body.appendChild(back);
        var box = document.createElement('div');
        box.className = 'msgbody';
        var h = document.createElement('h3'); h.textContent = n.title;
        var meta = document.createElement('div'); meta.className = 'meta'; meta.textContent = n.date + ' · ' + n.tag;
        var p = document.createElement('p'); p.textContent = n.body;
        box.appendChild(h); box.appendChild(meta); box.appendChild(p);
        body.appendChild(box);
        if (a.data.news.read.indexOf(n.id) < 0) { a.data.news.read.push(n.id); save(); }
      });
      ul.appendChild(li);
    });
    body.appendChild(ul);
  }

  // ---------- tube ----------
  function tubeData() {
    return lang() === 'en'
      ? [
        { id: 'v1', title: 'How Lazem State works', len: '4:12', body: 'A walkthrough of the home screen, the store and the three apps that never leave the dock.' },
        { id: 'v2', title: 'Installing your first app', len: '2:30', body: 'Open the store, press install, watch the icon appear. Remove it and the account keeps everything.' },
        { id: 'v3', title: 'Wallet tour', len: '1:45', body: 'Balance, transfers between accounts on this device, and the history list.' },
        { id: 'v4', title: 'Making your own theme', len: '3:05', body: 'Accent colour, font and text size together, and how the choice is saved.' }
      ]
      : [
        { id: 'v1', title: 'إزاي دولة اللازم شغالة', len: '٤:١٢', body: 'جولة في الشاشة الرئيسية، والأب ستور، والتلاتة اللي مش بيتشالوا من الدوك.' },
        { id: 'v2', title: 'نزّل أول تطبيق', len: '٢:٣٠', body: 'افتح الأب ستور، اضغط تثبيت، وشوف الأيقونة بتظهر. شيله وحسابك بيفضل زي ما هو.' },
        { id: 'v3', title: 'جولة في المحفظة', len: '١:٤٥', body: 'الرصيد، التحويل بين الحسابات على الجهاز، وسجل الحركات.' },
        { id: 'v4', title: 'اعمل ثيمك', len: '٣:٠٥', body: 'لون التمييز والخط وحجم الخط مع بعض، وإزاي الاختيار بيتحفظ.' }
      ];
  }

  function appTube(body, a) {
    var grid = document.createElement('div');
    grid.style.display = 'grid';
    grid.style.gap = '10px';
    grid.style.gridTemplateColumns = 'repeat(auto-fill, minmax(220px, 1fr))';
    tubeData().forEach(function (v) {
      var card = document.createElement('button');
      card.type = 'button';
      card.className = 'tilecard';
      card.style.textAlign = 'start';
      card.style.cursor = 'pointer';
      var th = document.createElement('span'); th.className = 'thumb'; th.innerHTML = ICONS.play;
      var tx = document.createElement('span'); tx.className = 'tx';
      var t1 = document.createElement('span'); t1.className = 't1'; t1.textContent = v.title;
      var t2 = document.createElement('span'); t2.className = 't2'; t2.textContent = v.len + ' · ' + t('demo');
      tx.appendChild(t1); tx.appendChild(t2);
      card.appendChild(th); card.appendChild(tx);
      card.addEventListener('click', function () {
        body.textContent = '';
        var back = document.createElement('button');
        back.type = 'button'; back.className = 'back'; back.textContent = '→ ' + t('tube');
        back.addEventListener('click', function () { route(); });
        body.appendChild(back);
        var player = document.createElement('div');
        player.className = 'cardblock';
        player.style.textAlign = 'center';
        player.innerHTML = '<div style="display:grid;place-items:center;height:150px;border-radius:14px;background:var(--icon-bg);color:var(--accent);margin-bottom:12px">' + ICONS.play + '</div>';
        var h = document.createElement('h3'); h.textContent = v.title;
        var meta = document.createElement('div'); meta.className = 'meta'; meta.textContent = v.len + ' · ' + t('demo');
        var p = document.createElement('p'); p.textContent = v.body;
        player.appendChild(h); player.appendChild(meta); player.appendChild(p);
        body.appendChild(player);
      });
      grid.appendChild(card);
    });
    body.appendChild(grid);
  }

  // ---------- market ----------
  function marketData() {
    return lang() === 'en'
      ? [
        { id: 'p1', name: 'A .here domain', desc: 'Your own address inside the state', price: 120, icon: 'globe' },
        { id: 'p2', name: 'Site publishing', desc: 'Upload a folder and get a link', price: 80, icon: 'upload' },
        { id: 'p3', name: 'Profile theme', desc: 'A colour set for your avatar', price: 40, icon: 'user' },
        { id: 'p4', name: 'LazemTube boost', desc: 'Pin one video on your profile', price: 60, icon: 'play' },
        { id: 'p5', name: 'Extra storage', desc: 'More room for your demo sites', price: 150, icon: 'bag' },
        { id: 'p6', name: 'Custom badge', desc: 'A small badge next to your name', price: 30, icon: 'spark' }
      ]
      : [
        { id: 'p1', name: 'دومين .here', desc: 'عنوانك الخاص جوه الدولة', price: 120, icon: 'globe' },
        { id: 'p2', name: 'نشر موقع', desc: 'ارفع فولدر وخد لينك', price: 80, icon: 'upload' },
        { id: 'p3', name: 'ثيم للبروفايل', desc: 'ألوان لصورتك واسمك', price: 40, icon: 'user' },
        { id: 'p4', name: 'ترويج على لازِم تيوب', desc: 'فيديو واحد يثبت على بروفايلك', price: 60, icon: 'play' },
        { id: 'p5', name: 'مساحة زيادة', desc: 'مكان أكتر لمواقعك التجريبية', price: 150, icon: 'bag' },
        { id: 'p6', name: 'شارة خاصة', desc: 'شارة صغيرة جنب اسمك', price: 30, icon: 'spark' }
      ];
  }

  function appMarket(body, a) {
    var head = document.createElement('div');
    head.className = 'cardblock';
    var h = document.createElement('h3');
    h.textContent = t('balance') + ': ' + fmt(a.balance) + (lang() === 'en' ? ' Lazem' : ' لازم');
    head.appendChild(h);
    var note = document.createElement('p');
    note.className = 'fine';
    note.textContent = lang() === 'en'
      ? 'Demo points. Nothing here converts to real money or can be cashed out.'
      : 'نقط ديمو. مفيش حاجة هنا بتتحول لفلوس حقيقية ومفيش سحب.';
    head.appendChild(note);
    body.appendChild(head);

    var list = document.createElement('div');
    list.className = 'cardblock';
    marketData().forEach(function (it) {
      var row = document.createElement('div');
      row.className = 'item';
      var tile = document.createElement('span');
      tile.className = 'tile';
      tile.innerHTML = ICONS[it.icon] || ICONS.bag;
      var meta = document.createElement('span');
      meta.className = 'meta';
      var nm2 = document.createElement('span'); nm2.className = 'nm'; nm2.textContent = it.name;
      var pr = document.createElement('span'); pr.className = 'price'; pr.textContent = fmt(it.price) + (lang() === 'en' ? ' Lazem' : ' لازم');
      var ds = document.createElement('span'); ds.className = 'ds'; ds.textContent = it.desc;
      meta.appendChild(nm2); meta.appendChild(ds); meta.appendChild(pr);

      var act = document.createElement('span');
      act.className = 'act';
      if (a.data.market.owned.indexOf(it.id) > -1) {
        var own = document.createElement('button');
        own.type = 'button'; own.className = 'pill done'; own.disabled = true; own.textContent = t('owned');
        act.appendChild(own);
      } else {
        var buy = document.createElement('button');
        buy.type = 'button'; buy.className = 'pill'; buy.textContent = t('buy');
        buy.addEventListener('click', function () { buyItem(a, it); });
        act.appendChild(buy);
      }
      row.appendChild(tile); row.appendChild(meta); row.appendChild(act);
      list.appendChild(row);
    });
    body.appendChild(list);

    if (a.data.market.owned.length) {
      var mine = document.createElement('div');
      mine.className = 'cardblock';
      var h3 = document.createElement('h3');
      h3.textContent = t('itemsOwned');
      mine.appendChild(h3);
      var ul = document.createElement('ul');
      ul.className = 'setlist';
      a.data.market.owned.forEach(function (id) {
        var it = marketData().filter(function (x) { return x.id === id; })[0];
        if (!it) return;
        var li = document.createElement('li');
        var s1 = document.createElement('span'); s1.textContent = it.name;
        var s2 = document.createElement('span'); s2.className = 'hint'; s2.textContent = fmt(it.price);
        li.appendChild(s1); li.appendChild(s2);
        ul.appendChild(li);
      });
      mine.appendChild(ul);
      body.appendChild(mine);
    }
  }

  function buyItem(a, it) {
    if (a.balance < it.price) { toast(t('notEnough')); return; }
    a.balance -= it.price;
    a.data.market.owned.push(it.id);
    a.ledger.push({ id: uid(), ts: Date.now(), dir: 'out', amount: it.price, note: 'buy:' + it.name, peer: { name: '', email: '' }, balanceAfter: a.balance });
    if (!save()) return;
    toast(t('tBought', { n: it.name }));
    beep();
    route();
  }

  // ---------- domains ----------
  function appDomains(body) {
    var card = document.createElement('div');
    card.className = 'cardblock';
    var inp = document.createElement('input');
    inp.type = 'text'; inp.id = 'domQ'; inp.dir = 'ltr'; inp.autocomplete = 'off'; inp.placeholder = t('domainPh');
    card.appendChild(inp);
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'primary'; btn.style.marginTop = '8px'; btn.textContent = t('domainBtn');
    card.appendChild(btn);
    var out = document.createElement('ul');
    out.className = 'list';
    card.appendChild(out);

    function check() {
      out.textContent = '';
      var name = (inp.value || '').trim().toLowerCase().replace(/[^a-z0-9-]/g, '');
      if (!name) return;
      ['.here', '.lazem', '.dev'].forEach(function (ext, i) {
        var li = document.createElement('li');
        var t1 = document.createElement('span'); t1.className = 't1'; t1.textContent = name + ext; t1.dir = 'ltr';
        var t2 = document.createElement('span'); t2.className = 't2';
        var taken = (name.length + i) % 3 === 0;
        t2.textContent = taken ? t('domainTaken') : t('domainFree');
        li.appendChild(t1); li.appendChild(t2);
        out.appendChild(li);
      });
      var n = document.createElement('p');
      n.className = 'fine';
      n.textContent = t('domainDemo');
      out.appendChild(n);
    }
    btn.addEventListener('click', check);
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') check(); });
    body.appendChild(card);
  }

  // ---------- publish ----------
  function appPublish(body, a) {
    var card = document.createElement('div');
    card.className = 'cardblock';
    var l = document.createElement('label');
    l.className = 'field';
    var sp = document.createElement('span'); sp.textContent = t('siteLabel');
    var inp = document.createElement('input');
    inp.type = 'text'; inp.id = 'pubName'; inp.dir = 'ltr'; inp.autocomplete = 'off'; inp.placeholder = 'mysite';
    l.appendChild(sp); l.appendChild(inp);
    card.appendChild(l);

    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'primary'; btn.textContent = t('publishBtn');
    card.appendChild(btn);

    var hint = document.createElement('p');
    hint.className = 'fine';
    hint.textContent = t('publishHint');
    card.appendChild(hint);

    var result = document.createElement('div');
    card.appendChild(result);

    btn.addEventListener('click', function () {
      var name = (inp.value || '').trim().toLowerCase().replace(/[^a-z0-9-]/g, '');
      if (!name) return;
      var link = name + '.here';
      a.data.sites.push({ name: name, link: link, at: Date.now() });
      save();
      result.textContent = '';
      var p = document.createElement('p');
      p.className = 'fine';
      p.textContent = t('publishedTo');
      var box = document.createElement('div');
      box.className = 'linkbox';
      box.textContent = 'https://' + link + '/';
      result.appendChild(p);
      result.appendChild(box);
      toast(t('tPublished'));
      beep();
    });

    if (a.data.sites.length) {
      var list = document.createElement('ul');
      list.className = 'setlist';
      a.data.sites.slice().reverse().forEach(function (s2) {
        var li = document.createElement('li');
        var n1 = document.createElement('span'); n1.textContent = s2.link; n1.dir = 'ltr';
        var n2 = document.createElement('span'); n2.className = 'hint'; n2.textContent = fmtDate(s2.at);
        li.appendChild(n1); li.appendChild(n2);
        list.appendChild(li);
      });
      card.appendChild(list);
    }
    body.appendChild(card);
  }

  // ---------- search ----------
  function appSearch(body, a) {
    var card = document.createElement('div');
    card.className = 'cardblock';
    var inp = document.createElement('input');
    inp.type = 'search'; inp.id = 'srchQ'; inp.autocomplete = 'off'; inp.placeholder = t('searchPh');
    card.appendChild(inp);
    var hint = document.createElement('p');
    hint.className = 'fine';
    hint.textContent = t('searchAll');
    card.appendChild(hint);
    var out = document.createElement('ul');
    out.className = 'list';
    card.appendChild(out);
    body.appendChild(card);

    function run() {
      out.textContent = '';
      var q = (inp.value || '').trim().toLowerCase();
      if (!q) return;
      var hits = [];
      APPS.forEach(function (x) {
        if (nm(x.id).toLowerCase().indexOf(q) > -1) hits.push({ kind: 'app', id: x.id, title: nm(x.id), sub: x.built ? t('install') : t('soon') });
      });
      inboxData().forEach(function (m) {
        if ((m.subj + ' ' + m.from + ' ' + m.body).toLowerCase().indexOf(q) > -1) hits.push({ kind: 'mail', id: m.id, title: m.subj, sub: m.from });
      });
      newsData().forEach(function (n) {
        if ((n.title + ' ' + n.body).toLowerCase().indexOf(q) > -1) hits.push({ kind: 'news', id: n.id, title: n.title, sub: n.date + ' · ' + n.tag });
      });
      tubeData().forEach(function (v) {
        if ((v.title + ' ' + v.body).toLowerCase().indexOf(q) > -1) hits.push({ kind: 'tube', id: v.id, title: v.title, sub: v.len });
      });
      marketData().forEach(function (it) {
        if ((it.name + ' ' + it.desc).toLowerCase().indexOf(q) > -1) hits.push({ kind: 'market', id: it.id, title: it.name, sub: fmt(it.price) });
      });

      if (!hits.length) {
        var e = document.createElement('li');
        e.className = 'empty';
        e.textContent = t('searchNone');
        out.appendChild(e);
        return;
      }
      hits.forEach(function (h) {
        var li = document.createElement('li');
        li.style.cursor = 'pointer';
        var t1 = document.createElement('span'); t1.className = 't1'; t1.textContent = h.title;
        var t2 = document.createElement('span'); t2.className = 't2'; t2.textContent = h.sub;
        li.appendChild(t1); li.appendChild(t2);
        li.addEventListener('click', function () {
          if (h.kind === 'app') {
            if (a.installed.indexOf(h.id) > -1) go('/app/' + h.id);
            else go('/app/appstore');
          } else if (h.kind === 'mail') go('/app/mail');
          else if (h.kind === 'news') go('/app/news');
          else if (h.kind === 'tube') go('/app/tube');
          else go('/app/market');
        });
        out.appendChild(li);
      });
    }
    inp.addEventListener('input', run);
  }

  // ---------- لازِم AI (shell entry, shared balance) ----------
  function balanceCard(a, label) {
    var card = document.createElement('div');
    card.className = 'cardblock';
    var l = document.createElement('span');
    l.className = 'blabel';
    l.textContent = label;
    var amt = document.createElement('div');
    amt.className = 'bamount';
    amt.textContent = fmt(a.balance);
    var cur = document.createElement('span');
    cur.className = 'bcur';
    cur.textContent = lang() === 'en' ? ' Lazem' : ' لازم';
    var note = document.createElement('p');
    note.className = 'fine';
    note.textContent = t('sharedNote');
    card.appendChild(l);
    var row = document.createElement('div');
    row.style.display = 'flex';
    row.style.alignItems = 'baseline';
    row.style.gap = '6px';
    row.appendChild(amt);
    row.appendChild(cur);
    card.appendChild(row);
    card.appendChild(note);
    return card;
  }

  function appAI(body, a) {
    body.appendChild(balanceCard(a, t('aiBal')));

    var card = document.createElement('div');
    card.className = 'cardblock';
    var h = document.createElement('h3');
    h.textContent = t('aiLevel') + ': ' + a.data.ai.level + ' / 5';
    card.appendChild(h);

    var bar = document.createElement('div');
    bar.style.height = '8px';
    bar.style.borderRadius = '999px';
    bar.style.background = 'var(--card-hi)';
    bar.style.overflow = 'hidden';
    bar.style.marginBottom = '12px';
    var fill = document.createElement('div');
    fill.style.height = '100%';
    fill.style.width = (a.data.ai.level / 5 * 100) + '%';
    fill.style.background = 'var(--accent)';
    bar.appendChild(fill);
    card.appendChild(bar);

    if (a.data.ai.level >= 5) {
      var maxed = document.createElement('p');
      maxed.className = 'fine';
      maxed.textContent = t('aiMax');
      card.appendChild(maxed);
    } else {
      var cost = a.data.ai.level * 50;
      var up = document.createElement('button');
      up.type = 'button';
      up.className = 'primary';
      up.textContent = t('aiUpgrade') + ' · ' + fmt(cost) + (lang() === 'en' ? ' Lazem' : ' لازم');
      up.addEventListener('click', function () {
        if (a.balance < cost) { toast(t('notEnough')); return; }
        a.balance -= cost;
        a.data.ai.level += 1;
        a.ledger.push({ id: uid(), ts: Date.now(), dir: 'out', amount: cost, note: 'ai-upgrade', peer: { name: '', email: '' }, balanceAfter: a.balance });
        if (!save()) return;
        toast(t('tUpgraded', { n: a.data.ai.level }));
        beep();
        route();
      });
      card.appendChild(up);
      var note = document.createElement('p');
      note.className = 'fine';
      note.textContent = t('aiNote');
      card.appendChild(note);
    }
    body.appendChild(card);

    var open = document.createElement('button');
    open.type = 'button';
    open.className = 'pill';
    open.style.width = '100%';
    open.textContent = t('aiOpen');
    open.addEventListener('click', function () {
      var url = null;
      APPS.forEach(function (x) { if (x.id === 'lazemai') url = x.url; });
      if (url) window.open(url, '_blank', 'noopener');
    });
    body.appendChild(open);
  }

  // ---------- Lazem-blox (shell entry, shared balance) ----------
  function appBlox(body, a) {
    body.appendChild(balanceCard(a, t('bloxBal')));
    var card = document.createElement('div');
    card.className = 'cardblock';
    var note = document.createElement('p');
    note.className = 'fine';
    note.textContent = t('bloxNote');
    card.appendChild(note);
    var open = document.createElement('button');
    open.type = 'button';
    open.className = 'pill';
    open.style.width = '100%';
    open.textContent = t('bloxOpen');
    open.addEventListener('click', function () {
      var url = null;
      APPS.forEach(function (x) { if (x.id === 'blox') url = x.url; });
      if (url) window.open(url, '_blank', 'noopener');
    });
    card.appendChild(open);
    body.appendChild(card);
  }

  // ---------- events ----------
  document.addEventListener('click', function (e) {
    var open = e.target.closest ? e.target.closest('[data-open]') : null;
    if (open) {
      var oid = open.getAttribute('data-open');
      var link = linkFor(oid);
      if (link) { window.open(link, '_blank', 'noopener'); return; }
      go('/app/' + oid);
      return;
    }

    var goEl = e.target.closest ? e.target.closest('[data-go]') : null;
    if (goEl) { go('/' + goEl.getAttribute('data-go')); return; }

    var tab = e.target.closest ? e.target.closest('.tab') : null;
    if (tab) switchTab(tab.getAttribute('data-tab'));
  });

  $('signupForm').addEventListener('submit', doSignup);
  $('loginForm').addEventListener('submit', doLogin);
  $('cfBtn').addEventListener('click', doConfirm);
  $('cfBack').addEventListener('click', function () { state.pending = null; save(); go('/auth'); });
  $('cfInput').addEventListener('keydown', function (e) { if (e.key === 'Enter') doConfirm(); });
  $('avatarBtn').addEventListener('click', function () { go('/app/account'); });
  $('topBal').addEventListener('click', function () {
    var a = me();
    if (a && a.installed.indexOf('wallet') > -1) go('/app/wallet');
    else go('/app/appstore');
  });
  $('askSend').addEventListener('click', askSend);
  $('askSkip').addEventListener('click', askSkip);
  window.addEventListener('hashchange', route);

  // clock in the status bar
  function tick() {
    var el = $('sbTime');
    if (!el) return;
    var d = new Date();
    el.textContent = d.toLocaleTimeString(lang() === 'en' ? 'en-GB' : 'ar-EG-u-nu-latn', { hour: '2-digit', minute: '2-digit' });
  }
  setInterval(tick, 20000);

  // ---------- start ----------
  applyPrefs();
  applyText();
  fillHelp();
  tick();
  if (!location.hash) location.hash = me() ? '#/phone' : '#/auth';
  route();
})();
