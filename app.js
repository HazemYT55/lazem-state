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
  var state = load();
  var askStep = 0;
  var toastTimer = null;

  function blank() {
    return { accounts: {}, session: null, settings: { theme: 'dark', fs: 'm', lang: 'ar' } };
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
        if (p.settings.theme === 'light') s.settings.theme = 'light';
        if (p.settings.fs === 's' || p.settings.fs === 'l') s.settings.fs = p.settings.fs;
        if (p.settings.lang === 'en') s.settings.lang = 'en';
      }
      Object.keys(s.accounts).forEach(function (k) {
        var a = s.accounts[k];
        if (!a.installed) a.installed = [];
        if (!a.answers) a.answers = {};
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
  function applyPrefs() {
    var h = document.documentElement;
    h.setAttribute('data-theme', state.settings.theme);
    h.setAttribute('data-fs', state.settings.fs);
    h.setAttribute('lang', lang());
    h.setAttribute('dir', lang() === 'ar' ? 'rtl' : 'ltr');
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
      answers: {}, installed: [],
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
    for (var i = 0; i < APPS.length; i++) if (APPS[i].id === id && APPS[i].url) return APPS[i].url;
    return null;
  }

  function renderPhone(appId) {
    renderDock();
    var a = me();
    if (!a) { go('/auth'); return; }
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
    else if (appId === 'mail') appMail(body);
    else if (appId === 'news') appNews(body);
    else if (appId === 'tube') appTube(body);
    else if (appId === 'market') appMarket(body);
    else if (appId === 'domains') appDomains(body);
    else if (appId === 'publish') appPublish(body);
    else if (appId === 'search') appSearch(body, a);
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
          if (app.url) window.open(app.url, '_blank', 'noopener');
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
    var card = document.createElement('div');
    card.className = 'cardblock';

    card.appendChild(segRow(t('theme'), [
      { k: 'dark', label: t('themeDark'), on: state.settings.theme === 'dark', set: function () { state.settings.theme = 'dark'; save(); applyPrefs(); route(); } },
      { k: 'light', label: t('themeLight'), on: state.settings.theme === 'light', set: function () { state.settings.theme = 'light'; save(); applyPrefs(); route(); } }
    ]));

    card.appendChild(segRow(t('fontSize'), [
      { k: 's', label: t('fsS'), on: state.settings.fs === 's', set: function () { state.settings.fs = 's'; save(); applyPrefs(); route(); } },
      { k: 'm', label: t('fsM'), on: state.settings.fs === 'm', set: function () { state.settings.fs = 'm'; save(); applyPrefs(); route(); } },
      { k: 'l', label: t('fsL'), on: state.settings.fs === 'l', set: function () { state.settings.fs = 'l'; save(); applyPrefs(); route(); } }
    ]));

    card.appendChild(segRow(t('language'), [
      { k: 'ar', label: t('langAr'), on: lang() === 'ar', set: function () { state.settings.lang = 'ar'; save(); applyPrefs(); applyText(); route(); } },
      { k: 'en', label: t('langEn'), on: lang() === 'en', set: function () { state.settings.lang = 'en'; save(); applyPrefs(); applyText(); route(); } }
    ]));

    body.appendChild(card);

    var card2 = document.createElement('div');
    card2.className = 'cardblock';
    var h = document.createElement('h3');
    h.textContent = t('installedApps');
    card2.appendChild(h);

    if (!a.installed.length) {
      var e = document.createElement('p');
      e.className = 'empty';
      e.textContent = t('noInstalled');
      card2.appendChild(e);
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
      card2.appendChild(ul);
    }
    body.appendChild(card2);
  }

  function segRow(label, options) {
    var row = document.createElement('div');
    row.className = 'setrow';
    var sl = document.createElement('span');
    sl.className = 'sl';
    sl.textContent = label;
    var seg = document.createElement('span');
    seg.className = 'seg';
    options.forEach(function (o) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = o.on ? 'on' : '';
      b.textContent = o.label;
      b.addEventListener('click', o.set);
      seg.appendChild(b);
    });
    row.appendChild(sl);
    row.appendChild(seg);
    return row;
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
    var h = document.createElement('h3'); h.textContent = t('accountTitle');
    card.appendChild(h);

    var dl = document.createElement('dl');
    dl.className = 'facts';
    [
      [t('aName'), a.name],
      [t('aEmail'), a.email],
      [t('aSince'), fmtDate(a.createdAt)],
      [t('aConfirmed'), a.confirmedAt ? fmtDate(a.confirmedAt) : '—'],
      [t('aBalance'), fmt(a.balance) + (lang() === 'en' ? ' Lazem' : ' لازم')],
      [t('aId'), a.id]
    ].forEach(function (p) {
      var dt = document.createElement('dt'); dt.textContent = p[0];
      var dd = document.createElement('dd'); dd.textContent = p[1];
      dl.appendChild(dt); dl.appendChild(dd);
    });
    card.appendChild(dl);

    if (a.answers.why || a.answers.plan) {
      var ans = document.createElement('div');
      ans.className = 'answers';
      if (a.answers.why) ans.appendChild(qa(t('q1'), a.answers.why));
      if (a.answers.plan) ans.appendChild(qa(t('q2'), a.answers.plan));
      card.appendChild(ans);
    }
    body.appendChild(card);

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

  function qa(q, a) {
    var box = document.createElement('div');
    box.className = 'qa';
    var qq = document.createElement('div'); qq.className = 'q'; qq.textContent = q;
    var aa = document.createElement('div'); aa.className = 'a'; aa.textContent = a;
    box.appendChild(qq); box.appendChild(aa);
    return box;
  }

  // ---------- demo apps ----------
  function listCard(body, items) {
    var ul = document.createElement('ul');
    ul.className = 'list';
    items.forEach(function (it) {
      var li = document.createElement('li');
      var a1 = document.createElement('span'); a1.className = 't1'; a1.textContent = it[0];
      var a2 = document.createElement('span'); a2.className = 't2'; a2.textContent = it[1];
      li.appendChild(a1); li.appendChild(a2);
      if (it[2]) { var a3 = document.createElement('span'); a3.className = 't3'; a3.textContent = it[2]; li.appendChild(a3); }
      ul.appendChild(li);
    });
    body.appendChild(ul);
  }

  function demoTag(body) {
    var p = document.createElement('p');
    p.className = 'fine';
    p.style.marginBottom = '10px';
    p.textContent = lang() === 'en' ? 'Demo content. Nothing here is real.' : 'محتوى ديمو. مفيش حاجة هنا حقيقية.';
    body.appendChild(p);
  }

  function appMail(body) {
    demoTag(body);
    listCard(body, lang() === 'en'
      ? [['Lazem Team', 'Welcome to your inbox inside Lazem.', 'now'], ['Sara', 'Did you try the wallet yet?', '2h'], ['Build log', 'Version 0.1 of the state is live.', 'yesterday']]
      : [['فريق لازم', 'أهلاً بيك في بريدك جوه لازم.', 'الآن'], ['سارة', 'جربت المحفظة؟', 'قبل ساعتين'], ['سجل البناء', 'أول نسخة من الدولة بقت شغالة.', 'أمس']]);
  }

  function appNews(body) {
    demoTag(body);
    listCard(body, lang() === 'en'
      ? [['The state opens its doors', 'Accounts, a store and a wallet in one place.', 'Lazem Daily'], ['Why a phone inside a phone', 'Everything you need comes from the App Store.', 'Notes'], ['Lazem currency: what it is', 'Demo numbers only, no real money.', 'Explainer']]
      : [['الدولة بتفتح أبوابها', 'حساب، وأب ستور، ومحفظة في مكان واحد.', 'لازم ديلي'], ['ليه تليفون جوّه تليفون', 'كل حاجة محتاجها بتيجي من الأب ستور.', 'ملاحظات'], ['عملة لازم: إيه هي', 'أرقام ديمو بس، مفيش فلوس حقيقية.', 'شرح']]);
  }

  function appTube(body) {
    demoTag(body);
    var items = lang() === 'en'
      ? [['How Lazem State works', '4:12 · demo'], ['Installing your first app', '2:30 · demo'], ['Wallet tour', '1:45 · demo']]
      : [['إزاي دولة اللازم شغالة', '٤:١٢ · ديمو'], ['نزّل أول تطبيق', '٢:٣٠ · ديمو'], ['جولة في المحفظة', '١:٤٥ · ديمو']];
    items.forEach(function (it) {
      var card = document.createElement('div');
      card.className = 'tilecard';
      var th = document.createElement('span'); th.className = 'thumb'; th.innerHTML = ICONS.play;
      var tx = document.createElement('span'); tx.className = 'tx';
      var t1 = document.createElement('span'); t1.className = 't1'; t1.textContent = it[0];
      var t2 = document.createElement('span'); t2.className = 't2'; t2.textContent = it[1];
      tx.appendChild(t1); tx.appendChild(t2);
      card.appendChild(th); card.appendChild(tx);
      body.appendChild(card);
    });
  }

  function appMarket(body) {
    demoTag(body);
    listCard(body, lang() === 'en'
      ? [['A .here domain', 'Your own address inside the state.', '120 Lazem'], ['Site publishing', 'Upload a folder and get a link.', '80 Lazem'], ['Profile theme', 'A colour set for your phone.', '40 Lazem']]
      : [['دومين .here', 'عنوانك الخاص جوه الدولة.', '١٢٠ لازم'], ['نشر موقع', 'ارفع فولدر وخد لينك.', '٨٠ لازم'], ['ثيم للبروفايل', 'ألوان لتليفونك.', '٤٠ لازم']]);
    var note = document.createElement('p');
    note.className = 'fine';
    note.textContent = lang() === 'en' ? 'Buying is not built yet. Prices are demo numbers.' : 'الشراء لسه مش مبني. الأسعار أرقام ديمو.';
    body.appendChild(note);
  }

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
    btn.addEventListener('click', function () {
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
    });
    body.appendChild(card);
  }

  function appPublish(body) {
    var steps = lang() === 'en'
      ? ['Open your site folder', 'Pick the domain', 'Press publish', 'You get a link that opens anywhere']
      : ['افتح فولدر موقعك', 'اختار الدومين', 'اضغط نشر', 'هتاخد لينك يفتح من أي مكان'];
    var ul = document.createElement('ul');
    ul.className = 'plain';
    steps.forEach(function (s) {
      var li = document.createElement('li');
      li.textContent = s;
      ul.appendChild(li);
    });
    body.appendChild(ul);
    var p = document.createElement('p');
    p.className = 'fine';
    p.textContent = t('pubNote');
    body.appendChild(p);
  }

  function appSearch(body, a) {
    var card = document.createElement('div');
    card.className = 'cardblock';
    var inp = document.createElement('input');
    inp.type = 'search'; inp.id = 'srchQ'; inp.autocomplete = 'off'; inp.placeholder = t('searchPh');
    card.appendChild(inp);
    var hint = document.createElement('p');
    hint.className = 'fine';
    hint.textContent = t('searchHint');
    card.appendChild(hint);
    var out = document.createElement('ul');
    out.className = 'list';
    card.appendChild(out);
    body.appendChild(card);

    function run() {
      out.textContent = '';
      var q = (inp.value || '').trim().toLowerCase();
      var hits = APPS.filter(function (x) {
        return q && (nm(x.id).toLowerCase().indexOf(q) > -1 || x.id.indexOf(q) > -1);
      });
      if (q && !hits.length) {
        var li = document.createElement('li');
        li.className = 'empty';
        li.textContent = t('searchNone');
        out.appendChild(li);
        return;
      }
      hits.forEach(function (x) {
        var li = document.createElement('li');
        var t1 = document.createElement('span'); t1.className = 't1'; t1.textContent = nm(x.id);
        var t2 = document.createElement('span'); t2.className = 't2';
        t2.textContent = x.built ? (a.installed.indexOf(x.id) > -1 ? t('installed') : t('install')) : t('soon');
        li.appendChild(t1); li.appendChild(t2);
        li.style.cursor = 'pointer';
        li.addEventListener('click', function () {
          if (!x.built) return;
          if (a.installed.indexOf(x.id) > -1) go('/app/' + x.id);
          else go('/app/appstore');
        });
        out.appendChild(li);
      });
    }
    inp.addEventListener('input', run);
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
