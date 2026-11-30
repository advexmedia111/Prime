/* =========================================================
   PRIME Recycling KSA: shared script
   Header and footer injection, CTA band, language switch,
   mobile drawer, tabs, forms, scroll reveal, hero video.

   Translation: English is written in the HTML, Arabic sits in
   data-ar (text) and data-ar-<attribute> (attributes).
   An element with data-ar must contain text only.
   ========================================================= */
(function () {
  'use strict';

  var root = document.documentElement;
  var STORE = 'prime-lang';
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var page = document.body.getAttribute('data-page');

  var CONTACT = {
    phone: '+966 547058579',
    tel: '+966547058579',
    wa: 'https://wa.me/966547058579',
    email: 'info@primerecycling.sa'
  };

  var PAGES = [
    ['home', 'index.html', 'Home', 'الرئيسية'],
    ['about', 'about.html', 'About PRIME', 'عن برايم'],
    ['collection', 'collection.html', 'Metal Collection & Bin Service', 'جمع المعادن وخدمة الحاويات'],
    ['materials', 'materials.html', 'Materials & Supply', 'المواد والتوريد'],
    ['facilities', 'facilities.html', 'Facilities & Responsibility', 'المرافق والمسؤولية'],
    ['contact', 'contact.html', 'Contact', 'اتصل بنا']
  ];

  /* ---------- helpers ---------- */
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function t(en, ar) { return 'data-ar="' + ar + '">' + en; }   /* use inside an open tag */

  var ICON = {
    wa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21l1.6-4.7A8.9 8.9 0 1 1 8 19.5z"/><path d="M8.8 8.2c.3-.6 1-.6 1.3-.1l.9 2c.1.3-.5.9-.7 1.2.8 1.6 2 2.7 3.6 3.4.3-.2.8-1 1.1-1l2 1c.3.2 0 1.5-1.3 2-1.5.6-4.5-.5-6.3-2.7-1.6-1.9-1.8-3.8-.6-5.8z"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>'
  };

  /* Logo: image first, text wordmark if the file is missing */
  function logo(kind) {
    var full = kind === 'full';
    var base = full ? 'logo-full' : 'logo';
    function img(cls, suffix) {
      var en = 'assets/img/' + base + suffix + '.svg';
      var ar = 'assets/img/' + base + '-ar' + suffix + '.svg';
      return '<img class="' + cls + '" src="' + en + '" data-ar-src="' + ar + '" alt="PRIME International Trading Company" data-ar-alt="برايم شركة تجارة دولية">';
    }
    var imgs = full ? img('logo-light', '-light')
      : kind === 'drawer' ? img('logo-dark', '')
      : img('logo-dark', '') + img('logo-light', '-light');
    return '<a class="brand" href="index.html">' + imgs + '</a>';
  }

  function navList(prefix) {
    return '<ul>' + PAGES.map(function (p) {
      return '<li><a href="' + p[1] + '"' + (p[0] === page ? ' aria-current="page"' : '') + ' ' + t(p[2], p[3]) + '</a></li>';
    }).join('') + '</ul>';
  }

  var REQUEST_BIN = '<a class="btn btn--gold" href="collection.html#form" ' + t('Request a Bin', 'اطلب حاوية') + '</a>';

  /* ---------- injection ---------- */
  function buildHeader() {
    $('#site-header').innerHTML =
      '<header class="site-header"><div class="header-in">' + logo('header') +
        '<nav class="nav" aria-label="Main menu" data-ar-aria-label="القائمة الرئيسية">' + navList() + '</nav>' +
        '<div class="header-tools">' +
          '<div class="lang" role="group" aria-label="Language / اللغة">' +
            '<button type="button" data-lang="en" lang="en">EN</button><span aria-hidden="true"></span>' +
            '<button type="button" data-lang="ar" lang="ar" aria-label="العربية">AR</button>' +
          '</div>' + REQUEST_BIN +
          '<button type="button" class="burger" aria-expanded="false" aria-controls="drawer" aria-label="Open menu" data-ar-aria-label="فتح القائمة">' + ICON.menu + '</button>' +
        '</div>' +
      '</div></header>' +
      '<div class="drawer" id="drawer" role="dialog" aria-modal="true" aria-label="Menu" data-ar-aria-label="القائمة">' +
        '<div class="drawer-shade"></div><div class="drawer-panel">' +
          '<div class="drawer-top">' + logo('drawer') +
            '<button type="button" class="burger drawer-close" aria-label="Close menu" data-ar-aria-label="إغلاق القائمة" style="display:grid">' + ICON.close + '</button></div>' +
          '<nav aria-label="Mobile menu" data-ar-aria-label="قائمة الجوال">' + navList() + '</nav>' + REQUEST_BIN +
        '</div></div>';
  }

  function buildCta() {
    $$('[data-cta]').forEach(function (el) {
      el.innerHTML =
        '<section class="cta-band" aria-labelledby="cta-title"><div class="pattern" aria-hidden="true"></div>' +
        '<div class="wrap cta-in reveal"><h2 id="cta-title" ' + t('Ready to turn scrap into value?', 'هل أنت مستعد لتحويل الخردة إلى قيمة؟') + '</h2>' +
        '<div class="btn-row">' +
          '<a class="btn btn--gold" href="contact.html?service=assessment#form" ' + t('Request an assessment', 'اطلب تقييمًا') + '</a>' +
          '<a class="btn btn--white" href="' + CONTACT.wa + '" target="_blank" rel="noopener">' + ICON.wa + '<span ' + t('WhatsApp', 'واتساب') + '</span></a>' +
        '</div></div></section>';
    });
  }

  function buildFooter() {
    $('#site-footer').innerHTML =
      '<footer class="site-footer"><div class="pattern" aria-hidden="true"></div><div class="wrap">' +
        '<div class="footer-grid">' +
          '<div>' + logo('full') + '<p class="tagline" ' + t('Value Beyond Use.', 'قيمة تتجاوز حدود الاستخدام') + '</p></div>' +
          '<nav aria-label="Footer" data-ar-aria-label="روابط التذييل"><p class="footer-title" ' + t('Pages', 'الصفحات') + '</p>' + navList() + '</nav>' +
          '<div><p class="footer-title" ' + t('Contact', 'اتصل بنا') + '</p>' +
            '<address ' + t('Office 207, Building 6751, 36D Street, Ash Shulah District, Dammam 34265, Saudi Arabia', 'مكتب 207، مبنى 6751، شارع 36D، حي الشعلة، الدمام 34265، المملكة العربية السعودية') + '</address>' +
            '<ul><li><a href="mailto:' + CONTACT.email + '"><span class="ltr">' + CONTACT.email + '</span></a></li>' +
            '<li><a href="tel:' + CONTACT.tel + '"><span class="ltr">' + CONTACT.phone + '</span></a></li>' +
            '<li><a href="' + CONTACT.wa + '" target="_blank" rel="noopener" ' + t('Message us on WhatsApp', 'راسلنا عبر واتساب') + '</a></li></ul>' +
          '</div>' +
        '</div>' +
        '<div class="footer-bottom"><p ' + t('A venture of PT Group', 'إحدى مشاريع مجموعة PT') + '</p>' +
          '<p ' + t('© ' + new Date().getFullYear() + ' PRIME International Trading Company. All rights reserved.', '© ' + new Date().getFullYear() + ' برايم شركة تجارة دولية. جميع الحقوق محفوظة.') + '</p></div>' +
      '</div></footer>' +
      '<a class="wa-float" href="' + CONTACT.wa + '" target="_blank" rel="noopener" aria-label="Chat on WhatsApp" data-ar-aria-label="تواصل عبر واتساب">' + ICON.wa + '</a>';
  }

  function logoFallback() {
    $$('.brand img').forEach(function (img) {
      img.addEventListener('error', function () {
        var a = img.parentNode;
        if (!a || $('.brand-text', a)) return;
        $$('img', a).forEach(function (i) { i.remove(); });
        a.insertAdjacentHTML('beforeend', '<span class="brand-text"><span>PRIME</span><small>INTERNATIONAL TRADING COMPANY</small></span>');
      });
    });
  }

  /* ---------- language ---------- */
  var lang = 'en';
  try { lang = localStorage.getItem(STORE) === 'ar' ? 'ar' : 'en'; } catch (e) {}
  var urlLang = new URLSearchParams(location.search).get('lang');
  if (urlLang === 'ar' || urlLang === 'en') lang = urlLang;

  var ATTRS = ['alt', 'placeholder', 'aria-label', 'content', 'src', 'title'];

  function applyLang(next) {
    lang = next;
    root.lang = next;
    root.dir = next === 'ar' ? 'rtl' : 'ltr';

    $$('[data-ar]').forEach(function (el) {
      if (!el.hasAttribute('data-en')) el.setAttribute('data-en', el.textContent);
      el.textContent = el.getAttribute('data-' + next);
    });
    ATTRS.forEach(function (name) {
      $$('[data-ar-' + name + ']').forEach(function (el) {
        if (!el.hasAttribute('data-en-' + name)) el.setAttribute('data-en-' + name, el.getAttribute(name) || '');
        var value = el.getAttribute('data-' + next + '-' + name);
        if (el.getAttribute(name) !== value) el.setAttribute(name, value);
      });
    });
    $$('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === next)); });
    $$('form[data-form]').forEach(refreshMessages);
    try { localStorage.setItem(STORE, next); } catch (e) {}
  }

  /* ---------- header and drawer ---------- */
  function initHeader() {
    var header = $('.site-header');
    function onScroll() {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
      document.body.classList.toggle('past-hero', window.scrollY > 240);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    $$('.lang button').forEach(function (b) {
      b.addEventListener('click', function () { applyLang(b.dataset.lang); });
    });

    var drawer = $('#drawer');
    var burger = $('.header-tools .burger');
    var behind = [header, $('main'), $('#site-footer'), $('.strip')].filter(Boolean);

    function setOpen(open) {
      drawer.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('no-scroll', open);
      behind.forEach(function (el) { el.inert = open; });
      if (open) setTimeout(function () { $('.drawer-close').focus(); }, 60);
    }
    burger.addEventListener('click', function () { setOpen(true); });
    $('.drawer-close').addEventListener('click', function () { setOpen(false); burger.focus(); });
    $('.drawer-shade').addEventListener('click', function () { setOpen(false); });
    $$('a', drawer).forEach(function (a) { a.addEventListener('click', function () { setOpen(false); }); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) { setOpen(false); burger.focus(); }
    });
    window.matchMedia('(min-width: 1240px)').addEventListener('change', function (m) { if (m.matches) setOpen(false); });
  }

  /* ---------- tabs ---------- */
  function initTabs() {
    var tabs = $$('[role="tab"]');
    if (!tabs.length) return;
    function select(tab, updateUrl) {
      tabs.forEach(function (other) {
        var on = other === tab;
        other.setAttribute('aria-selected', String(on));
        other.tabIndex = on ? 0 : -1;
        document.getElementById(other.getAttribute('aria-controls')).hidden = !on;
      });
      if (updateUrl) {
        try {
          var url = new URL(location.href);
          url.searchParams.set('tab', tab.dataset.tab);
          history.replaceState(null, '', url);
        } catch (e) {}
      }
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { select(tab, true); });
      tab.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
        e.preventDefault();
        var step = (e.key === 'ArrowRight') === (root.dir !== 'rtl') ? 1 : -1;
        var next = tabs[(i + step + tabs.length) % tabs.length];
        select(next, true);
        next.focus();
      });
    });
    var wanted = new URLSearchParams(location.search).get('tab');
    select(tabs.filter(function (x) { return x.dataset.tab === wanted; })[0] || tabs[0], false);
  }

  /* ---------- forms (front end only) ---------- */
  var MSG = {
    required: ['Please fill in this field.', 'يرجى تعبئة هذا الحقل.'],
    choose: ['Please choose an option.', 'يرجى اختيار أحد الخيارات.'],
    phone: ['Enter a valid phone number, for example +966 5X XXX XXXX.', 'أدخل رقم هاتف صحيحًا، مثال: ‎+966 5X XXX XXXX'],
    success: ['Thank you. This is a preview, so nothing has been sent yet. To reach PRIME now, use WhatsApp.', 'شكرًا لك. هذه نسخة معاينة، لذلك لم يتم إرسال أي بيانات بعد. للتواصل مع برايم الآن، استخدم واتساب.']
  };
  function say(key) { return MSG[key][lang === 'ar' ? 1 : 0]; }

  function check(field) {
    var value = field.value.trim();
    if (!field.required) return '';
    if (!value) return field.tagName === 'SELECT' ? 'choose' : 'required';
    if (field.type === 'tel') {
      /* accept Arabic-Indic digits too */
      var plain = value.replace(/[٠-٩]/g, function (d) { return d.charCodeAt(0) - 1632; });
      if (!/^\+?[\d\s()\-]+$/.test(plain) || plain.replace(/\D/g, '').length < 8 || plain.replace(/\D/g, '').length > 15) return 'phone';
    }
    return '';
  }

  function mark(field, key) {
    var slot = document.getElementById(field.id + '-error');
    if (!slot) return;
    field.setAttribute('aria-invalid', String(!!key));
    slot.dataset.key = key;
    slot.textContent = key ? say(key) : '';
  }

  function refreshMessages(form) {
    $$('.error', form).forEach(function (s) { if (s.dataset.key) s.textContent = say(s.dataset.key); });
    var ok = $('.success', form);
    if (ok && ok.textContent) ok.textContent = say('success');
  }

  function initForms() {
    $$('form[data-form]').forEach(function (form) {
      var fields = $$('input, select, textarea', form);
      var ok = $('.success', form);
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var firstBad = null;
        fields.forEach(function (f) {
          var key = check(f);
          mark(f, key);
          if (key && !firstBad) firstBad = f;
        });
        ok.textContent = '';
        if (firstBad) { firstBad.focus(); return; }
        form.reset();
        ok.textContent = say('success');
      });
      fields.forEach(function (f) {
        f.addEventListener('input', function () {
          ok.textContent = '';
          if (f.getAttribute('aria-invalid') === 'true') mark(f, check(f));
        });
      });
      form.addEventListener('reset', function () {
        setTimeout(syncChips, 0);
      });
    });
  }

  /* ---------- contact chips ---------- */
  function syncChips() {
    var select = $('#contact-service');
    if (!select) return;
    $$('.chip').forEach(function (c) { c.setAttribute('aria-pressed', String(c.dataset.service === select.value)); });
  }
  function initChips() {
    var select = $('#contact-service');
    if (!select) return;
    function choose(value) {
      /* defaultSelected keeps the choice after the form resets */
      $$('option', select).forEach(function (o) { o.defaultSelected = o.value === value; });
      select.value = value;
      mark(select, '');
      syncChips();
    }
    $$('.chip').forEach(function (c) { c.addEventListener('click', function () { choose(c.dataset.service); }); });
    select.addEventListener('change', syncChips);
    var wanted = new URLSearchParams(location.search).get('service');
    if (wanted && $('option[value="' + wanted.replace(/[^a-z]/g, '') + '"]', select)) choose(wanted);
    syncChips();
  }

  /* ---------- scroll reveal ---------- */
  function initReveal() {
    var items = $$('.reveal');
    if (reduceMotion || !('IntersectionObserver' in window)) return;
    root.classList.add('js');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting || en.boundingClientRect.top < 0) {
          en.target.classList.add('is-visible');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------- hero video: fall back quietly if it is missing ---------- */
  function initVideo() {
    var video = $('.hero video');
    if (!video) return;
    var source = $('source', video);
    function drop() { video.remove(); }
    if (reduceMotion) { video.removeAttribute('autoplay'); video.pause(); return; }
    video.addEventListener('playing', function () { video.classList.add('is-playing'); });
    source.addEventListener('error', drop);
    if (video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) { drop(); return; }
    video.muted = true;
    var p = video.play();
    if (p && p.catch) p.catch(function () {});
  }

  /* ---------- start ---------- */
  buildHeader();
  buildCta();
  buildFooter();
  logoFallback();
  initHeader();
  initTabs();
  initForms();
  applyLang(lang);
  initChips();
  initReveal();
  initVideo();
  root.classList.remove('i18n-pending');

  /* re-align deep links once fonts and layout have settled */
  if (location.hash.length > 1) {
    window.addEventListener('load', function () {
      var target = document.getElementById(location.hash.slice(1));
      if (target) target.scrollIntoView({ behavior: 'auto' });
    });
  }
})();
