(function () {
  var root = document.documentElement;
  var themeBtn = document.getElementById('themeBtn');
  function label() { themeBtn.textContent = root.dataset.theme === 'dark' ? 'Light mode' : 'Dark mode'; }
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
    var fallback = ' You can also email me at <a href="mailto:' + 'wisal.abdullah.m' + '@' + 'gmail.com">' + 'wisal.abdullah.m' + '@' + 'gmail.com</a>.';
    function say(cls, html) { status.className = 'form-status ' + cls; status.innerHTML = html; }
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (!form.checkValidity()) { say('err', 'Please fill in your name, a valid email and a message.'); form.reportValidity(); return; }
      if (form.action.indexOf('YOUR_FORM_ID') !== -1) { say('err', 'The form is not connected yet.' + fallback); return; }
      btn.disabled = true; btn.textContent = 'Sending…'; say('', '');
      fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { return { ok: r.ok, d: d }; }); })
        .then(function (res) {
          if (res.ok) { form.reset(); say('ok', 'Thanks, your message was sent. I will reply by email soon.'); }
          else {
            var msg = (res.d && res.d.errors && res.d.errors.length) ? res.d.errors.map(function (e) { return e.message; }).join(' ') : 'Something went wrong.';
            say('err', msg + fallback);
          }
        })
        .catch(function () { say('err', 'Could not reach the server. Check your connection and try again.' + fallback); })
        .then(function () { btn.disabled = false; btn.textContent = 'Send message'; });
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
