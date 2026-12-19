/* ════════════════════════════════════════════════════════════════════
   E-PLUS Homepage Redesign 2026 — Motion layer
   عناصر وحركة جديدة فوق الصفحة الحالية دون المساس بمنطق التسجيلات.
   ════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ── شريط تقدّم القراءة ── */
  var bar = document.createElement('div');
  bar.className = 'hr-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);
  function onScrollBar() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, h.scrollTop / max) : 0) + ')';
  }
  window.addEventListener('scroll', onScrollBar, { passive: true });
  onScrollBar();

  /* ── Hero: أورورا + فقاعات ضوئية ── */
  var hero = document.querySelector('.ep-hero');
  if (hero) {
    var aurora = document.createElement('div');
    aurora.className = 'hr-aurora';
    aurora.setAttribute('aria-hidden', 'true');
    hero.appendChild(aurora);
    [[70, '6%', '18%', '0s'], [44, '88%', '26%', '1.2s'], [30, '72%', '74%', '2.1s'], [22, '14%', '80%', '0.6s']]
      .forEach(function (o) {
        var orb = document.createElement('div');
        orb.className = 'hr-orb';
        orb.setAttribute('aria-hidden', 'true');
        orb.style.width = orb.style.height = o[0] + 'px';
        orb.style.insetInlineStart = o[1];
        orb.style.top = o[2];
        orb.style.animationDelay = o[3];
        hero.appendChild(orb);
      });

    /* شريط متحرك بعد Hero */
    var words = ['الدعم المدرسي', 'ENGLISH', 'اللغات', 'FRANÇAIS', 'IELTS', 'ESPAÑOL', 'دروس VIP', 'ONLINE', 'التكوين المهني', 'WINTERPLUS'];
    var marquee = document.createElement('div');
    marquee.className = 'hr-marquee';
    marquee.setAttribute('aria-hidden', 'true');
    var half = words.map(function (w) { return '<span>' + w + ' <i>✦</i></span>'; }).join('');
    marquee.innerHTML = '<div class="hr-marquee-track">' + half + half + '</div>';
    hero.insertAdjacentElement('afterend', marquee);
  }

  /* ── Spotlight يتبع المؤشر على بطاقات البرامج ── */
  if (fine) {
    document.querySelectorAll('.ep-prog-card').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
        card.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
      });
    });

    /* ميلان ثلاثي الأبعاد لبطاقة Hero */
    var heroCard = document.querySelector('.ep-hero-card');
    if (heroCard && !reduced) {
      var raf = null;
      heroCard.addEventListener('pointermove', function (e) {
        var r = heroCard.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        if (raf) cancelAnimationFrame(raf);
        raf = requestAnimationFrame(function () {
          heroCard.style.transform =
            'perspective(1100px) rotateY(' + (px * -7).toFixed(2) + 'deg) rotateX(' + (py * 6).toFixed(2) + 'deg)';
        });
      });
      heroCard.addEventListener('pointerleave', function () {
        heroCard.style.transition = 'transform .7s cubic-bezier(.22,1,.36,1)';
        heroCard.style.transform = '';
        setTimeout(function () { heroCard.style.transition = ''; }, 720);
      });
    }
  }

  /* ── رابط التنقّل النشط حسب القسم ── */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.ep-nav-links a[href^="#"]'));
  if ('IntersectionObserver' in window && navLinks.length) {
    var byId = {};
    navLinks.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (a) { a.classList.remove('hr-active'); });
        var link = byId[en.target.id];
        if (link) link.classList.add('hr-active');
      });
    }, { rootMargin: '-38% 0px -55% 0px' });
    Object.keys(byId).forEach(function (id) {
      var sec = document.getElementById(id);
      if (sec) io.observe(sec);
    });
  }

  /* ── GSAP: دخول Hero + كشف الأقسام والبطاقات ── */
  function initGsap() {
    if (!window.gsap || reduced) return;
    if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

    var tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.ep-hero-tag', { y: 26, opacity: 0, duration: 0.7 })
      .from('.ep-hero-title', { y: 54, opacity: 0, duration: 0.95, ease: 'power4.out' }, '-=0.42')
      .from('.ep-hero-divider', { scaleX: 0, transformOrigin: 'right center', duration: 0.7 }, '-=0.55')
      .from('.ep-hero-sub', { y: 30, opacity: 0, duration: 0.8 }, '-=0.45')
      .from('.ep-hero-btns > *', { y: 28, opacity: 0, duration: 0.65, stagger: 0.09, ease: 'back.out(1.6)' }, '-=0.45')
      .from('.ep-hero-mini-actions > *', { y: 20, opacity: 0, duration: 0.55, stagger: 0.08 }, '-=0.4')
      .from('.ep-hero-card', { y: 60, opacity: 0, rotateY: -7, duration: 1.05, ease: 'power4.out' }, '-=0.85')
      .from('.ep-hero-list li', { x: -26, opacity: 0, duration: 0.55, stagger: 0.1 }, '-=0.55')
      .from('.ep-hero-stats-wrap', { y: 44, opacity: 0, duration: 0.85 }, '-=0.4');

    /* بارالاكس خفيف لخلفية Hero */
    if (window.ScrollTrigger) {
      gsap.to('.ep-hero-bg', {
        yPercent: 12, ease: 'none',
        scrollTrigger: { trigger: '.ep-hero', start: 'top top', end: 'bottom top', scrub: true }
      });
      gsap.to('.hr-aurora', {
        yPercent: -14, ease: 'none',
        scrollTrigger: { trigger: '.ep-hero', start: 'top top', end: 'bottom top', scrub: true }
      });

      /* كشف عناوين الأقسام */
      gsap.utils.toArray('.ep-section-head').forEach(function (head) {
        gsap.from(head.children, {
          y: 36, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: head, start: 'top 90%', once: true }
        });
      });

      /* كشف البطاقات بمجموعات */
      ['.ep-programs-grid', '.ep-paths-grid', '.ep-teachers-grid', '.ep-gallery-mosaic', '.ep-faq-grid', '.ep-contact-grid']
        .forEach(function (sel) {
          var grid = document.querySelector(sel);
          if (!grid || !grid.children.length) return;
          gsap.from(grid.children, {
            y: 56, scale: 0.975, duration: 0.85, stagger: 0.07, ease: 'power3.out',
            clearProps: 'scale',
            scrollTrigger: { trigger: grid, start: 'top 92%', once: true }
          });
        });

      /* عدّادات الإحصائيات (إن لم تكن تعمل أصلاً) */
      document.querySelectorAll('.ep-stat-num[data-target]').forEach(function (el) {
        var target = parseInt(el.getAttribute('data-target'), 10) || 0;
        ScrollTrigger.create({
          trigger: el, start: 'top 92%', once: true,
          onEnter: function () {
            if (el.dataset.hrCounted) return;
            el.dataset.hrCounted = '1';
            var obj = { v: 0 };
            gsap.to(obj, {
              v: target, duration: 1.6, ease: 'power2.out',
              onUpdate: function () { el.textContent = Math.round(obj.v) + (target >= 100 ? '+' : ''); }
            });
          }
        });
      });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initGsap);
  else initGsap();
})();

/* ═══════════ V2: ترتيب مخالف + React Bits ports ═══════════ */
(function () {
  'use strict';
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* أرقام شبحية للأقسام */
  document.querySelectorAll('.ep-section-head').forEach(function (head, i) {
    head.setAttribute('data-hr-index', String(i + 1).padStart(2, '0'));
  });

  /* BlurText: تقسيم عنوان Hero لكلمات (يعاد بعد تغيير اللغة) */
  var title = document.querySelector('.ep-hero-title');
  function blurTitle() {
    if (!title || reduced || title.dataset.hrBlurred === title.textContent) return;
    var words = title.textContent.trim().split(/\s+/);
    title.innerHTML = words.map(function (w, i) {
      return '<span class="hr-blur-word" style="--w:' + i + '">' + w + '</span>';
    }).join(' ');
    title.dataset.hrBlurred = title.textContent;
  }
  blurTitle();
  if (title && 'MutationObserver' in window) {
    new MutationObserver(function () {
      if (title.dataset.hrBlurred !== title.textContent) blurTitle();
    }).observe(title, { childList: true, characterData: true, subtree: true });
  }

  /* StarBorder حول أزرار التسجيل الرئيسية */
  document.querySelectorAll('.ep-hero-btns .ep-btn-primary, #nav-register-btn').forEach(function (b) {
    b.classList.add('hr-star-border');
  });

  /* Magnet: الأزرار تنجذب للمؤشر */
  if (fine && !reduced) {
    document.querySelectorAll('.magnetic-btn, .ep-prog-btn').forEach(function (btn) {
      btn.addEventListener('pointermove', function (e) {
        var r = btn.getBoundingClientRect();
        var x = e.clientX - r.left - r.width / 2;
        var y = e.clientY - r.top - r.height / 2;
        btn.style.transform = 'translate(' + x * 0.22 + 'px,' + y * 0.3 + 'px)';
      });
      btn.addEventListener('pointerleave', function () {
        btn.style.transition = 'transform .55s cubic-bezier(.34,1.56,.64,1)';
        btn.style.transform = '';
        setTimeout(function () { btn.style.transition = ''; }, 560);
      });
    });
  }

  /* ClickSpark: شرارات ذهبية عند النقر */
  if (!reduced) {
    document.addEventListener('pointerdown', function (e) {
      for (var i = 0; i < 10; i++) {
        var s = document.createElement('div');
        s.className = 'hr-spark';
        s.style.left = e.clientX + 'px';
        s.style.top = e.clientY + 'px';
        document.body.appendChild(s);
        var ang = (Math.PI * 2 * i) / 10 + Math.random() * 0.4;
        var dist = 34 + Math.random() * 42;
        s.animate([
          { transform: 'translate(-50%,-50%) rotate(0deg) scale(1)', opacity: 1 },
          { transform: 'translate(' + (Math.cos(ang) * dist - 3) + 'px,' + (Math.sin(ang) * dist - 3) + 'px) rotate(160deg) scale(0.2)', opacity: 0 }
        ], { duration: 560 + Math.random() * 260, easing: 'cubic-bezier(.22,1,.36,1)' })
          .onfinish = (function (el) { return function () { el.remove(); }; })(s);
      }
    });
  }

  /* ScrollVelocity: الشريط يتسارع وينعكس مع سرعة التمرير */
  var track = document.querySelector('.hr-marquee-track');
  if (track && !reduced) {
    track.style.animation = 'none';
    var x = 0, vel = 0, lastY = window.scrollY, lastT = performance.now();
    window.addEventListener('scroll', function () {
      var now = performance.now();
      vel = (window.scrollY - lastY) / Math.max(1, now - lastT) * 16;
      lastY = window.scrollY; lastT = now;
    }, { passive: true });
    (function loop() {
      vel *= 0.92;
      x -= 0.55 + vel * 0.55;
      var half = track.scrollWidth / 2;
      if (half > 0) { if (x <= -half) x += half; if (x > 0) x -= half; }
      track.style.transform = 'translateX(' + x + 'px)';
      requestAnimationFrame(loop);
    })();
  }

  /* الأساتذة: تحويل الشبكة لشريط متحرك مكرر */
  var tGrid = document.querySelector('.ep-teachers-grid');
  if (tGrid && tGrid.children.length > 2 && !reduced) {
    var wrap = document.createElement('div');
    wrap.className = 'hr-teachers-marquee';
    tGrid.parentNode.insertBefore(wrap, tGrid);
    wrap.appendChild(tGrid);
    tGrid.className = 'hr-teachers-track';
    var originals = Array.prototype.slice.call(tGrid.children);
    originals.forEach(function (card) {
      var clone = card.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      tGrid.appendChild(clone);
    });
  }

  /* الإعلانات: AnimatedList */
  var annTrack = document.querySelector('.ann-track');
  if (annTrack) {
    annTrack.classList.add('hr-anim-list');
    Array.prototype.forEach.call(annTrack.children, function (card, i) {
      card.style.setProperty('--li', i);
    });
  }

  /* BorderGlow: إحداثيات المؤشر على بطاقات البرامج */
  if (fine) {
    document.querySelectorAll('.ep-prog-card').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty('--hr-glow-x', ((e.clientX - r.left) / r.width * 100) + '%');
        card.style.setProperty('--hr-glow-y', ((e.clientY - r.top) / r.height * 100) + '%');
      });
    });
  }
})();
