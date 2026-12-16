// دولة اللازم — demo state app.
// Plain JavaScript, no libraries, no build step, no network calls.
// Everything lives in localStorage on this device. No real money, no real email.
(function () {
  'use strict';

  var KEY = 'lazem.state.v1';
  var START_BALANCE = 500;
  var MAX_ACCOUNTS = 5;
  var CUR = 'لازم';

  var ICONS = {
    wallet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18"/><circle cx="16.5" cy="14.5" r="1.2"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.4 2.4 14.6 0 17M12 3.5c-2.4 2.4-2.4 14.6 0 17"/></svg>',
    upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4"/><path d="m7 9 5-5 5 5"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10.5 9 5 3-5 3z"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1.2 11a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 4.5 4.5"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="8.5" r="3.6"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/></svg>',
    help: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M9.7 9.3a2.4 2.4 0 1 1 3.4 2.2c-.7.4-1.1 1-1.1 1.8"/><circle cx="12" cy="17" r=".9" fill="currentColor" stroke="none"/></svg>'
  };

  var SERVICES = [
    { id: 'wallet', name: 'المحفظة', desc: 'رصيدك وتحويلاتك', icon: 'wallet', go: 'wallet' },
    { id: 'mail', name: 'بريد لازم', desc: 'إيميل جوه الدولة', icon: 'mail' },
    { id: 'domains', name: 'دومينات .here', desc: 'احجز عنوان لموقعك', icon: 'globe' },
    { id: 'publish', name: 'نشر موقع', desc: 'ارفع فولدر ويطلع لينك', icon: 'upload' },
    { id: 'tube', name: 'لازم تيوب', desc: 'فيديو من غير إعلانات', icon: 'play' },
    { id: 'market', name: 'المتجر', desc: 'بيع واشتري بعملة لازم', icon: 'bag' },
    { id: 'search', name: 'بحث لازم', desc: 'دوّر في الدولة', icon: 'search' },
    { id: 'account', name: 'حسابك', desc: 'بياناتك وإجاباتك', icon: 'user', go: 'account' },
    { id: 'help', name: 'المساعدة', desc: 'إيه اللي شغال وليه', icon: 'help', go: 'help' }
  ];

  var QUESTIONS = [
    { key: 'why', q: 'ليه عملت حساب في دولة اللازم؟', ph: 'مثلاً: عايز أجرب المحفظة وأشوف الخدمات' },
    { key: 'plan', q: 'تمام. وناوي تعمل إيه هنا؟', ph: 'مثلاً: أنشر موقعي وأبعت لازم لأصحابي' }
  ];

  // ---------- state ----------
  var state = load();
  var askStep = 0;
  var toastTimer = null;

  function blank() {
    return { accounts: {}, session: null, pending: null };
  }

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return blank();
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || !parsed.accounts) return blank();
      return { accounts: parsed.accounts || {}, session: parsed.session || null, pending: null };
    } catch (e) {
      return blank();
    }
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify({ accounts: state.accounts, session: state.session }));
      return true;
    } catch (e) {
      toast('المتصفح مش قادر يحفظ. لو بتفتح الملف على طول، جرب تفتحه من لينك.');
      return false;
    }
  }

  function me() { return state.session ? state.accounts[state.session] || null : null; }

  // ---------- helpers ----------
  function $(id) { return document.getElementById(id); }

  function uid() {
    var b = new Uint8Array(8);
    crypto.getRandomValues(b);
    return Array.prototype.map.call(b, function (x) { return x.toString(16).padStart(2, '0'); }).join('');
  }

  function digits(n) {
    var b = new Uint8Array(n);
    crypto.getRandomValues(b);
    var out = '';
    for (var i = 0; i < n; i++) out += String(b[i] % 10);
    return out;
  }

  function fmt(n) { return Number(n).toLocaleString('en-US'); }

  function fmtDate(ts) {
    try {
      var d = new Date(ts);
      return d.toLocaleDateString('ar-EG-u-nu-latn', { day: 'numeric', month: 'short' }) + ' · ' +
        d.toLocaleTimeString('ar-EG-u-nu-latn', { hour: '2-digit', minute: '2-digit' });
    } catch (e) { return ''; }
  }

  async function hashPass(pass, salt) {
    var text = salt + ':' + pass;
    if (window.crypto && crypto.subtle && crypto.subtle.digest) {
      try {
        var buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
        return 'sha256:' + Array.prototype.map.call(new Uint8Array(buf), function (x) {
          return x.toString(16).padStart(2, '0');
        }).join('');
      } catch (e) { /* fall through */ }
    }
    // Demo fallback only, for browsers without crypto.subtle.
    var h = 5381;
    for (var i = 0; i < text.length; i++) h = ((h * 33) ^ text.charCodeAt(i)) >>> 0;
    return 'demo:' + h.toString(16);
  }

  function normEmail(v) { return String(v || '').trim().toLowerCase(); }

  function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); }

  function toast(msg) {
    var t = $('toast');
    t.textContent = msg;
    t.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 3200);
  }

  function showErr(id, msg) {
    var el = $(id);
    if (!msg) { el.hidden = true; el.textContent = ''; return; }
    el.textContent = msg;
    el.hidden = false;
  }

  function accountCount() { return Object.keys(state.accounts).length; }

  // ---------- routing ----------
  var VIEWS = ['auth', 'confirm', 'ask', 'hub', 'wallet', 'account', 'svc', 'help'];

  function route() {
    var h = (location.hash || '').replace(/^#\/?/, '');
    var parts = h.split('/');
    var view = parts[0] || '';
    if (VIEWS.indexOf(view) < 0) view = me() ? 'hub' : 'auth';

    if (!me() && view !== 'auth' && view !== 'confirm') view = 'auth';
    if (me() && view === 'auth') view = 'hub';

    VIEWS.forEach(function (v) { $('v-' + v).hidden = (v !== view); });

    if (view === 'auth') renderAuth();
    if (view === 'confirm') renderConfirm();
    if (view === 'ask') renderAsk();
    if (view === 'hub') renderHub();
    if (view === 'wallet') renderWallet();
    if (view === 'account') renderAccount();
    if (view === 'svc') renderService(parts[1] || '');
    if (view === 'help') { /* static */ }

    var a = me();
    $('balChip').hidden = !a;
    if (a) $('balChip').textContent = fmt(a.balance) + ' ' + CUR;
    $('hubBtn').hidden = !a || view === 'hub';
    window.scrollTo(0, 0);
  }

  function go(path) {
    if (('#' + path) === location.hash) route();
    else location.hash = path;
  }

  // ---------- auth ----------
  function renderAuth() {
    $('suSlots').textContent = 'على الجهاز ده: ' + accountCount() + ' من ' + MAX_ACCOUNTS + ' حسابات (حد النسخة التجريبية).';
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

    if (name.length < 2) return showErr('suErr', 'اكتب اسمك (حرفين على الأقل).');
    if (!validEmail(email)) return showErr('suErr', 'الإيميل شكله مش مظبوط.');
    if (pass.length < 6) return showErr('suErr', 'كلمة السر ٦ حروف على الأقل.');
    if (pass !== pass2) return showErr('suErr', 'كلمتين السر مش زي بعض.');
    if (state.accounts[email]) return showErr('suErr', 'الإيميل ده عليه حساب بالفعل. كل إيميل بياخد حساب واحد.');
    if (accountCount() >= MAX_ACCOUNTS) {
      return showErr('suErr', 'النسخة التجريبية بتسمح بـ ' + MAX_ACCOUNTS + ' حسابات على الجهاز. امسح حساب عشان تعمل واحد جديد.');
    }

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
    if (!acct) return showErr('liErr', 'مفيش حساب بالإيميل ده على الجهاز.');
    var h = await hashPass(pass, acct.salt);
    if (h !== acct.hash) return showErr('liErr', 'كلمة السر غلط.');
    state.session = email;
    save();
    $('liPass').value = '';
    toast('أهلاً بيك تاني يا ' + acct.name);
    go('/hub');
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
    var typed = $('cfInput').value.replace(/\D/g, '');
    if (typed !== p.code) return showErr('cfErr', 'الكود مش مظبوط. الكود اللي فوق هو اللي تكتبه.');

    state.accounts[p.email] = {
      id: uid(),
      name: p.name,
      email: p.email,
      salt: p.salt,
      hash: p.hash,
      createdAt: p.at,
      confirmedAt: Date.now(),
      balance: START_BALANCE,
      answers: {},
      ledger: [{
        id: uid(),
        ts: Date.now(),
        dir: 'in',
        amount: START_BALANCE,
        note: 'رصيد الترحيب',
        peer: { name: 'دولة اللازم', email: '' },
        balanceAfter: START_BALANCE
      }]
    };
    state.session = p.email;
    state.pending = null;
    save();
    askStep = 0;
    go('/ask');
  }

  // ---------- assistant questions ----------
  function renderAsk() {
    var a = me();
    if (!a) { go('/auth'); return; }
    askStep = 0;
    $('askChat').textContent = '';
    $('askInput').value = '';
    bubble('أهلاً يا ' + a.name + '، خلينا نتعرف الأول.', false);
    bubble(QUESTIONS[0].q, false);
    $('askLabel').textContent = 'إجابتك';
    $('askInput').placeholder = QUESTIONS[0].ph;
    $('askSkip').hidden = false;
    setTimeout(function () { $('askInput').focus(); }, 60);
  }

  function bubble(text, mine) {
    var el = document.createElement('p');
    el.className = 'bubble' + (mine ? ' me' : '');
    el.textContent = text;
    $('askChat').appendChild(el);
    el.scrollIntoView({ block: 'nearest' });
  }

  function askSend() {
    var a = me();
    if (!a) return;
    var text = $('askInput').value.trim();
    var q = QUESTIONS[askStep];
    if (!q) return;

    if (text) {
      bubble(text, true);
      a.answers[q.key] = text;
      save();
    }

    askStep += 1;
    $('askInput').value = '';

    if (askStep < QUESTIONS.length) {
      bubble(QUESTIONS[askStep].q, false);
      $('askInput').placeholder = QUESTIONS[askStep].ph;
      $('askInput').focus();
      return;
    }

    bubble('تمام. دخلتك جاهزة — دي محفظتك، وكل الخدمات من الرئيسية.', false);
    $('askPanel').hidden = true;
    toast('الحساب جاهز يا ' + a.name);
    setTimeout(function () { go('/hub'); }, 700);
  }

  function askSkip() {
    $('askPanel').hidden = true;
    go('/hub');
  }

  // ---------- hub ----------
  function renderHub() {
    var a = me();
    if (!a) { go('/auth'); return; }
    $('hubHello').textContent = 'أهلاً يا ' + a.name;
    $('hubSub').textContent = a.answers && a.answers.why
      ? 'عشان: ' + a.answers.why
      : 'كل حاجة في لازم من هنا.';
    $('hubBalance').textContent = fmt(a.balance) + ' ' + CUR;

    var grid = $('hubGrid');
    grid.textContent = '';
    SERVICES.forEach(function (s) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'card';
      b.setAttribute('data-svc', s.id);

      var ico = document.createElement('span');
      ico.className = 'ico';
      ico.innerHTML = ICONS[s.icon] || ICONS.help;

      var name = document.createElement('span');
      name.className = 'cname';
      name.textContent = s.name;

      var desc = document.createElement('span');
      desc.className = 'cdesc';
      desc.textContent = s.desc;

      b.appendChild(ico);
      b.appendChild(name);
      b.appendChild(desc);

      if (!s.go) {
        var badge = document.createElement('span');
        badge.className = 'badge';
        badge.textContent = 'قريباً';
        b.appendChild(badge);
      }
      grid.appendChild(b);
    });
  }

  // ---------- wallet ----------
  function renderWallet() {
    var a = me();
    if (!a) { go('/auth'); return; }
    $('walletBalance').textContent = fmt(a.balance);
    showErr('trErr', '');

    var list = $('ledgerList');
    list.textContent = '';
    var rows = a.ledger.slice().reverse();
    if (!rows.length) {
      var li = document.createElement('li');
      li.className = 'empty';
      li.textContent = 'مفيش حركات لسه.';
      list.appendChild(li);
      return;
    }
    rows.forEach(function (row) {
      var li = document.createElement('li');

      var who = document.createElement('div');
      who.className = 'who';
      var title = document.createElement('span');
      title.className = 'title';
      title.textContent = row.dir === 'in'
        ? (row.peer && row.peer.name ? 'من ' + row.peer.name : row.note)
        : (row.peer && row.peer.name ? 'إلى ' + row.peer.name : row.note);
      var sub = document.createElement('span');
      sub.className = 'sub';
      sub.textContent = fmtDate(row.ts) + (row.note ? ' · ' + row.note : '') + ' · الرصيد: ' + fmt(row.balanceAfter);
      who.appendChild(title);
      who.appendChild(sub);

      var amt = document.createElement('span');
      amt.className = 'amt ' + (row.dir === 'in' ? 'in' : 'out');
      amt.textContent = (row.dir === 'in' ? '+' : '−') + fmt(row.amount) + ' ' + CUR;

      li.appendChild(who);
      li.appendChild(amt);
      list.appendChild(li);
    });
  }

  function doTransfer(e) {
    e.preventDefault();
    showErr('trErr', '');
    var a = me();
    if (!a) return;

    var to = normEmail($('trTo').value);
    var amount = Number($('trAmount').value);
    var note = $('trNote').value.trim();

    if (!validEmail(to)) return showErr('trErr', 'اكتب إيميل اللي هتحوله صح.');
    if (to === a.email) return showErr('trErr', 'مش هتحول لنفسك.');
    var target = state.accounts[to];
    if (!target) return showErr('trErr', 'مفيش حساب بالإيميل ده على الجهاز. الحسابات هنا محلية في المتصفح.');
    if (!Number.isFinite(amount) || amount < 1 || Math.floor(amount) !== amount) {
      return showErr('trErr', 'المبلغ لازم يكون رقم صحيح أكبر من صفر.');
    }
    if (amount > a.balance) return showErr('trErr', 'الرصيد مش كفاية. عندك ' + fmt(a.balance) + ' ' + CUR + '.');

    var ts = Date.now();
    a.balance -= amount;
    a.ledger.push({
      id: uid(), ts: ts, dir: 'out', amount: amount,
      note: note || 'تحويل', peer: { name: target.name, email: target.email },
      balanceAfter: a.balance
    });
    target.balance += amount;
    target.ledger.push({
      id: uid(), ts: ts, dir: 'in', amount: amount,
      note: note || 'تحويل', peer: { name: a.name, email: a.email },
      balanceAfter: target.balance
    });

    if (!save()) return;
    $('trTo').value = '';
    $('trAmount').value = '';
    $('trNote').value = '';
    renderWallet();
    route();
    toast('حوّلت ' + fmt(amount) + ' ' + CUR + ' لـ ' + target.name);
  }

  function doTopup() {
    var a = me();
    if (!a) return;
    a.balance += 100;
    a.ledger.push({
      id: uid(), ts: Date.now(), dir: 'in', amount: 100,
      note: 'شحن تجريبي', peer: { name: 'دولة اللازم', email: '' },
      balanceAfter: a.balance
    });
    if (!save()) return;
    renderWallet();
    route();
    toast('اتشحن 100 ' + CUR + ' تجريبي');
  }

  // ---------- account ----------
  function renderAccount() {
    var a = me();
    if (!a) { go('/auth'); return; }

    var facts = $('accFacts');
    facts.textContent = '';
    [
      ['الاسم', a.name],
      ['الإيميل', a.email],
      ['معاك من', fmtDate(a.createdAt)],
      ['الإيميل اتأكد', a.confirmedAt ? fmtDate(a.confirmedAt) : 'لسه'],
      ['الرصيد', fmt(a.balance) + ' ' + CUR],
      ['رقم الحساب', a.id]
    ].forEach(function (pair) {
      var dt = document.createElement('dt');
      dt.textContent = pair[0];
      var dd = document.createElement('dd');
      dd.textContent = pair[1];
      facts.appendChild(dt);
      facts.appendChild(dd);
    });

    var box = $('accAnswers');
    box.textContent = '';
    QUESTIONS.forEach(function (q) {
      if (!a.answers || !a.answers[q.key]) return;
      var wrap = document.createElement('div');
      wrap.className = 'qa';
      var qq = document.createElement('div');
      qq.className = 'q';
      qq.textContent = q.q;
      var aa = document.createElement('div');
      aa.className = 'a';
      aa.textContent = a.answers[q.key];
      wrap.appendChild(qq);
      wrap.appendChild(aa);
      box.appendChild(wrap);
    });

    showErr('delErr', '');
    $('delWord').value = '';
  }

  function doLogout() {
    state.session = null;
    save();
    go('/auth');
    toast('خرجت من الحساب');
  }

  function doDelete() {
    var a = me();
    if (!a) return;
    if ($('delWord').value.trim() !== 'احذف') {
      return showErr('delErr', 'اكتب كلمة «احذف» بالظبط عشان نمسح.');
    }
    var email = a.email;
    delete state.accounts[email];

    // Nothing of the deleted account is left behind in other accounts' history.
    Object.keys(state.accounts).forEach(function (k) {
      var other = state.accounts[k];
      other.ledger.forEach(function (row) {
        if (row.peer && row.peer.email === email) {
          row.peer = { name: 'حساب محذوف', email: '' };
        }
      });
    });

    state.session = null;
    save();
    go('/auth');
    toast('الحساب اتمسح بكل بياناته');
  }

  // ---------- service ----------
  function renderService(id) {
    var s = null;
    for (var i = 0; i < SERVICES.length; i++) if (SERVICES[i].id === id) s = SERVICES[i];
    if (!s) { go('/hub'); return; }
    $('svcIcon').innerHTML = ICONS[s.icon] || ICONS.help;
    $('svcName').textContent = s.name;
    $('svcDesc').textContent = s.desc;
  }

  // ---------- events ----------
  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('[data-go]') : null;
    if (t) { go('/' + t.getAttribute('data-go')); return; }

    var svc = e.target.closest ? e.target.closest('[data-svc]') : null;
    if (svc) {
      var id = svc.getAttribute('data-svc');
      for (var i = 0; i < SERVICES.length; i++) {
        if (SERVICES[i].id === id) {
          if (SERVICES[i].go) go('/' + SERVICES[i].go);
          else go('/svc/' + id);
          return;
        }
      }
    }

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
  $('trForm').addEventListener('submit', doTransfer);
  $('topupBtn').addEventListener('click', doTopup);
  $('logoutBtn').addEventListener('click', doLogout);
  $('delBtn').addEventListener('click', doDelete);
  $('brandLink').addEventListener('click', function () { /* hash handles it */ });
  $('hubBtn').addEventListener('click', function () { go('/hub'); });

  window.addEventListener('hashchange', route);

  // ---------- start ----------
  if (!location.hash) location.hash = me() ? '#/hub' : '#/auth';
  route();
})();
