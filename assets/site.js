(function () {
  var root = document.documentElement;
  var KO = (root.lang || '').indexOf('ko') === 0;
  var T = KO ? {
    dark: '다크 모드', light: '라이트 모드',
    fill: '이름, 올바른 이메일, 메시지를 모두 입력해 주세요.',
    notConnected: '문의 양식이 아직 연결되지 않았습니다.',
    sending: '보내는 중…', send: '메시지 보내기',
    sent: '메시지가 전송되었습니다. 곧 이메일로 답장드리겠습니다.',
    failed: '문제가 발생했습니다.',
    offline: '서버에 연결할 수 없습니다. 인터넷 연결을 확인하고 다시 시도해 주세요.',
    also: ' 이메일로도 연락하실 수 있습니다: '
  } : {
    dark: 'Dark mode', light: 'Light mode',
    fill: 'Please fill in your name, a valid email and a message.',
    notConnected: 'The form is not connected yet.',
    sending: 'Sending…', send: 'Send message',
    sent: 'Thanks, your message was sent. I will reply by email soon.',
    failed: 'Something went wrong.',
    offline: 'Could not reach the server. Check your connection and try again.',
    also: ' You can also email me at '
  };
  var themeBtn = document.getElementById('themeBtn');
  function label() { themeBtn.textContent = root.dataset.theme === 'dark' ? T.light : T.dark; }
  label();
  themeBtn.addEventListener('click', function () {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
    label();
  });

  var menuBtn = document.getElementById('menuBtn');
  menuBtn.addEventListener('click', function () {
    var open = document.body.classList.toggle('menu');
    menuBtn.setAttribute('aria-expanded', open);
  });
  document.querySelectorAll('.side nav a').forEach(function (a) {
    a.addEventListener('click', function () { document.body.classList.remove('menu'); menuBtn.setAttribute('aria-expanded', 'false'); });
  });

  var buttons = document.querySelectorAll('.filters button');
  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      buttons.forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      var f = b.dataset.f;
      document.querySelectorAll('.proj').forEach(function (p) { p.hidden = f !== 'all' && p.dataset.c !== f; });
    });
  });

  var form = document.getElementById('contactForm');
  if (form) {
    var status = form.querySelector('.form-status');
    var btn = form.querySelector('button[type="submit"]');
    var fallback = T.also + '<a href="mailto:' + 'wisal.abdullah.m' + '@' + 'gmail.com">' + 'wisal.abdullah.m' + '@' + 'gmail.com</a>.';
    function say(cls, html) { status.className = 'form-status ' + cls; status.innerHTML = html; }
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (!form.checkValidity()) { say('err', T.fill); form.reportValidity(); return; }
      if (form.action.indexOf('YOUR_FORM_ID') !== -1) { say('err', T.notConnected + fallback); return; }
      btn.disabled = true; btn.textContent = T.sending; say('', '');
      fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { return { ok: r.ok, d: d }; }); })
        .then(function (res) {
          if (res.ok) { form.reset(); say('ok', T.sent); }
          else {
            var msg = (res.d && res.d.errors && res.d.errors.length) ? res.d.errors.map(function (e) { return e.message; }).join(' ') : T.failed;
            say('err', msg + fallback);
          }
        })
        .catch(function () { say('err', T.offline + fallback); })
        .then(function () { btn.disabled = false; btn.textContent = T.send; });
    });
  }

  var links = {};
  document.querySelectorAll('.side nav a').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.rv').forEach(function (el) { el.classList.add('in'); });
    document.querySelectorAll('.pbar span[data-w]').forEach(function (b) { b.style.width = b.dataset.w; });
    return;
  }
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting && links[e.target.id]) {
        Object.values(links).forEach(function (a) { a.classList.remove('on'); });
        links[e.target.id].classList.add('on');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section[id]').forEach(function (s) { spy.observe(s); });

  var rv = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      e.target.querySelectorAll('.pbar span[data-w]').forEach(function (b) { b.style.width = b.dataset.w; });
      rv.unobserve(e.target);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.rv').forEach(function (el) { rv.observe(el); });
})();
