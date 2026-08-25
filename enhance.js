/* ══════════════════════════════════════════════════════════════════
   enhance.js — loaded on every page.
   Mobile nav · lazy video · conversion tracking · lead capture.
   ══════════════════════════════════════════════════════════════════ */

/* ── CONFIG ───────────────────────────────────────────────────────
   Get a free access key at https://web3forms.com (no signup cost,
   no backend needed) and paste it below. Until you do, leads still
   go to WhatsApp — but anyone who abandons WhatsApp is lost, which
   is the single most expensive bug on the old site.               */
const HD = {
  phone: "919301761199",
  formEndpoint: "https://api.web3forms.com/submit",
  formKey: "78d9ec39-de58-4bf4-beb8-a62c193d2c24",
  adsConversionLabel: ""   // e.g. "AW-1234567890/AbCdEfGhIj" — from Google Ads → Goals → Conversions
};

/* ── 1. CONVERSION TRACKING ───────────────────────────────────────
   Every lead action funnels through here, so when you switch the
   gtag block on in <head>, everything reports at once.           */
function trackLead(action, value) {
  if (typeof gtag === "function") {
    gtag('event', 'generate_lead', {
      event_category: 'lead', event_label: action,
      value: value || 0, currency: 'INR'
    });
    if (HD.adsConversionLabel) {
      gtag('event', 'conversion', {
        send_to: HD.adsConversionLabel, value: value || 0, currency: 'INR'
      });
    }
  }
  console.log('[lead]', action);
}

/* Auto-tag every phone and WhatsApp link on the page */
document.addEventListener('click', function (e) {
  const a = e.target.closest('a[href^="tel:"], a[href*="wa.me"]');
  if (!a) return;
  const where = a.closest('.hd-sticky') ? 'sticky'
              : a.closest('nav')        ? 'nav'
              : a.closest('.hero')      ? 'hero'
              : a.closest('.cta')       ? 'cta'
              : a.closest('footer, .footer') ? 'footer' : 'page';
  trackLead((a.href.startsWith('tel:') ? 'call_' : 'whatsapp_') + where);
});

/* ── 2. MOBILE NAV ────────────────────────────────────────────────
   Injected rather than hand-added to six files, so your markup
   stays as you wrote it.                                         */
(function () {
  const nav = document.querySelector('nav');
  const ul = nav && nav.querySelector('ul');
  if (!nav || !ul) return;

  const btn = document.createElement('button');
  btn.className = 'nav-toggle';
  btn.setAttribute('aria-label', 'Open menu');
  btn.setAttribute('aria-expanded', 'false');
  btn.innerHTML = '<span></span><span></span><span></span>';
  nav.appendChild(btn);

  btn.addEventListener('click', function () {
    const open = ul.classList.toggle('open');
    nav.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });

  /* The desktop "Get Free Quote" button is hidden on mobile, so put an
     equivalent at the foot of the menu — otherwise phones have no way
     to reach the quote form at all. */
  const cta = document.createElement('li');
  cta.className = 'nav-cta-item';
  const quoteBtn = document.getElementById('quoteBtn');
  cta.innerHTML = quoteBtn
    ? '<a href="#" class="nav-cta-link">Get Free Quote</a>'
    : '<a href="contact.html" class="nav-cta-link">Get Free Quote</a>';
  ul.appendChild(cta);
  if (quoteBtn) {
    cta.querySelector('a').addEventListener('click', function (e) {
      e.preventDefault();
      ul.classList.remove('open');
      nav.classList.remove('menu-open');
      btn.setAttribute('aria-expanded', 'false');
      quoteBtn.click();
    });
  }

  ul.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
      ul.classList.remove('open');
      nav.classList.remove('menu-open');
      btn.setAttribute('aria-expanded', 'false');
    }
  });
})();

/* ── 3. LAZY VIDEO ────────────────────────────────────────────────
   Videos now carry data-src and a poster. Nothing downloads until
   it scrolls into view, and it pauses when it scrolls away.      */
(function () {
  const vids = document.querySelectorAll('video[data-src]');
  if (!vids.length) return;

  if (!('IntersectionObserver' in window)) {
    vids.forEach(v => { v.src = v.dataset.src; });
    return;
  }
  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      const v = en.target;
      if (en.isIntersecting) {
        if (!v.src && v.dataset.src) v.src = v.dataset.src;
        v.play().catch(function () { });
      } else {
        v.pause();
      }
    });
  }, { rootMargin: '250px' });
  vids.forEach(v => io.observe(v));
})();

/* ── 4. LEAD CAPTURE ──────────────────────────────────────────────
   Saves the enquiry server-side FIRST, then opens WhatsApp.
   Works for both the homepage modal and the contact page form.  */
function hdSubmit(form, e) {
  e.preventDefault();

  const get = n => (form.querySelector('[name="' + n + '"]') || {}).value || '';
  const name = get('name').trim();
  const phone = get('phone').replace(/\D/g, '').slice(-10);

  if (!name) { alert('Please enter your name.'); return; }
  if (!/^[6-9]\d{9}$/.test(phone)) {
    alert('Please enter a valid 10-digit mobile number.'); return;
  }

  const data = {
    name: name, phone: phone,
    from: get('from'), to: get('to'),
    date: get('date'), service: get('service'),
    message: get('message'),
    page: location.pathname
  };

  const text =
    'New enquiry — HD Packers & Movers\n\n' +
    'Name: ' + data.name + '\n' +
    'Phone: ' + data.phone + '\n' +
    'Service: ' + (data.service || '-') + '\n' +
    'Moving From: ' + (data.from || '-') + '\n' +
    'Moving To: ' + (data.to || '-') + '\n' +
    (data.date ? 'Move Date: ' + data.date + '\n' : '') +
    (data.message ? 'Requirement: ' + data.message + '\n' : '') +
    '\nPlease share a quotation.';

  const btn = form.querySelector('button[type="submit"], button');
  const original = btn ? btn.textContent : '';
  if (btn) { btn.disabled = true; btn.textContent = 'Sending…'; }

  const done = function () {
    trackLead('form_submit');
    if (btn) { btn.disabled = false; btn.textContent = original; }
    const ok = form.parentElement.querySelector('.hd-ok');
    if (ok) ok.style.display = 'block';
    form.reset();
    window.open('https://wa.me/' + HD.phone + '?text=' + encodeURIComponent(text),
                '_blank', 'noopener');
  };

  if (HD.formKey && HD.formKey.indexOf('YOUR_') === -1) {
    fetch(HD.formEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.assign({
        access_key: HD.formKey,
        subject: 'New website enquiry — ' + data.name
      }, data))
    }).then(done).catch(function (err) {
      console.warn('Lead store failed, falling back to WhatsApp only', err);
      done();
    });
  } else {
    done();
  }
}

document.querySelectorAll('form[data-hd-form]').forEach(function (f) {
  f.addEventListener('submit', function (e) { hdSubmit(f, e); });
});
