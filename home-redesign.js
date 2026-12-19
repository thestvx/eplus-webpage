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

/* ═══════════ حركات React Bits فقط ═══════════ */
(function () {
  'use strict';
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* BlurText */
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

  /* StarBorder */
  document.querySelectorAll('.ep-hero-btns .ep-btn-primary, #nav-register-btn').forEach(function (b) {
    b.classList.add('hr-star-border');
  });

  /* Magnet */
  if (fine && !reduced) {
    document.querySelectorAll('.magnetic-btn, .ep-prog-btn').forEach(function (btn) {
      btn.addEventListener('pointermove', function (e) {
        var r = btn.getBoundingClientRect();
        btn.style.transform = 'translate(' + (e.clientX - r.left - r.width / 2) * 0.22 + 'px,' + (e.clientY - r.top - r.height / 2) * 0.3 + 'px)';
      });
      btn.addEventListener('pointerleave', function () {
        btn.style.transition = 'transform .55s cubic-bezier(.34,1.56,.64,1)';
        btn.style.transform = '';
        setTimeout(function () { btn.style.transition = ''; }, 560);
      });
    });
  }

  /* ClickSpark */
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

  /* ScrollVelocity للشريط المتحرك */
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

  /* BorderGlow إحداثيات */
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

/* ═══════════ فريق الأساتذة: CircularGallery بكل أساتذة المركز ═══════════
   البيانات من SubjectService (نفس مصدر تسجيلات الدعم وداشبورد الأدمن —
   قسم الاشتراكات الشهرية) فتبقى متزامنة تلقائياً. */
(function () {
  'use strict';
  var grid = document.querySelector('.ep-teachers-grid');
  if (!grid) return;
  if (!window.SUPPORT_STREAMS) { /* subjectService.js يُحمَّل بعدنا */
    document.addEventListener('DOMContentLoaded', function () {
      if (window.SUPPORT_STREAMS && document.querySelector('.ep-teachers-grid')) initTeachersGallery();
    });
    return;
  }
  initTeachersGallery();
  function initTeachersGallery() {
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* تجميع كل الأساتذة بدون تكرار مع موادهم ومستوياتهم */
  var map = new Map();
  function add(list, level) {
    (list || []).forEach(function (p) {
      if (!map.has(p.teacher)) map.set(p.teacher, { name: p.teacher, subjects: new Set(), levels: new Set() });
      var t = map.get(p.teacher);
      t.subjects.add(p.subject.replace(/\s*\(\s*دورة\s*\)/, '')
        .replace('العلوم الفيزيائية والتكنولوجيا', 'العلوم الفيزيائية')
        .replace(/^اجتماعيات$/, 'الاجتماعيات'));
      t.levels.add(level);
    });
  }
  Object.values(window.SUPPORT_STREAMS).forEach(function (l) { add(l, 'ثانوي'); });
  add(window.SUPPORT_MIDDLE_SCHOOL, 'متوسط');
  add(window.SUPPORT_MIDDLE_LOW, 'متوسط');
  Object.values(window.SUPPORT_PRIMARY || {}).forEach(function (l) { add(l, 'ابتدائي'); });
  Object.values(window.SUPPORT_SECONDARY || {}).forEach(function (streams) {
    Object.values(streams).forEach(function (l) { add(l, 'ثانوي'); });
  });
  var teachers = Array.from(map.values());
  if (!teachers.length) return;

  var ICONS = [
    [/رياضيات/, 'fa-square-root-variable'], [/فيزيائية/, 'fa-atom'],
    [/طبيعة|حياة/, 'fa-leaf'], [/فرنسية/, 'fa-language'],
    [/إنجليزية|انجليزية/, 'fa-globe'], [/عربية/, 'fa-book-open'],
    [/ألمانية/, 'fa-landmark'], [/إسبانية/, 'fa-sun'],
    [/فلسفة/, 'fa-brain'], [/إسلامية/, 'fa-moon'],
    [/اجتماعيات/, 'fa-earth-africa'], [/محاسبة|اقتصاد/, 'fa-calculator'],
    [/هندسة/, 'fa-gears'], [/لغات/, 'fa-comments']
  ];
  var TINTS = ['#c8a84b', '#0a8acb', '#14b8a6', '#a78bfa', '#f472b6', '#38bdf8', '#f59e0b', '#34d399'];
  function iconFor(subjects) {
    var s = Array.from(subjects).join(' ');
    for (var i = 0; i < ICONS.length; i++) if (ICONS[i][0].test(s)) return ICONS[i][1];
    return 'fa-chalkboard-user';
  }

  var host = document.createElement('div');
  host.className = 'hr-cg';
  host.innerHTML =
    '<div class="hr-cg-viewport">' + teachers.map(function (t, i) {
      var tint = TINTS[i % TINTS.length];
      return '<article class="hr-cg-card" style="--hr-tint:' + tint + '66;--hr-tint-solid:' + tint + '">' +
        '<div class="hr-cg-top">' +
          '<span class="hr-cg-level">' + Array.from(t.levels).join(' · ') + '</span>' +
          '<i class="fa-solid ' + iconFor(t.subjects) + ' hr-cg-icon" aria-hidden="true"></i>' +
          '<div class="hr-cg-avatar">' + t.name.trim()[0] + '</div>' +
        '</div>' +
        '<div class="hr-cg-body">' +
          '<h3 class="hr-cg-name">' + t.name + '</h3>' +
          '<div class="hr-cg-subjects">' + Array.from(t.subjects).map(function (s) {
            return '<span>' + s + '</span>';
          }).join('') + '</div>' +
          '<div class="hr-cg-brand">E-PLUS CENTER</div>' +
        '</div></article>';
    }).join('') + '</div>' +
    '<div class="hr-cg-controls">' +
      '<button type="button" class="hr-cg-btn hr-cg-prev" aria-label="السابق"><i class="fa-solid fa-chevron-right" aria-hidden="true"></i></button>' +
      '<div class="hr-cg-counter"><b>1</b> / ' + teachers.length + '</div>' +
      '<button type="button" class="hr-cg-btn hr-cg-next" aria-label="التالي"><i class="fa-solid fa-chevron-left" aria-hidden="true"></i></button>' +
    '</div>';
  grid.replaceWith(host);

  var cards = Array.from(host.querySelectorAll('.hr-cg-card'));
  var counter = host.querySelector('.hr-cg-counter b');
  var count = cards.length;
  var pos = 0, target = 0, velocity = 0, mode = 'auto';
  var dragging = false, lastX = 0, lastT = 0, hovering = false, visible = true, resumeAt = 0;
  var lastFrame = performance.now();

  function spacing() { return Math.min(262, Math.max(172, host.clientWidth * 0.34)); }
  function norm(o) {
    o = ((o % count) + count) % count;
    return o > count / 2 ? o - count : o;
  }
  function layout() {
    var sp = spacing();
    cards.forEach(function (card, i) {
      var o = norm(i - pos), ao = Math.abs(o);
      card.style.transform =
        'translate(-50%,-50%) translate(' + (o * sp).toFixed(1) + 'px,' + (Math.pow(ao, 1.65) * 17).toFixed(1) + 'px)' +
        ' rotateY(' + Math.max(-54, Math.min(54, -o * 17)).toFixed(2) + 'deg)' +
        ' rotateZ(' + (o * 2.4).toFixed(2) + 'deg)' +
        ' scale(' + (1 - Math.min(0.3, ao * 0.095)).toFixed(3) + ')';
      card.style.opacity = ao > 3.4 ? '0' : String(Math.max(0.25, 1 - ao * 0.22));
      card.style.zIndex = String(100 - Math.round(ao * 10));
      card.style.pointerEvents = ao > 3.4 ? 'none' : '';
      card.style.filter = 'brightness(' + (1 - Math.min(0.38, ao * 0.13)).toFixed(3) + ') saturate(' + (1 - Math.min(0.45, ao * 0.16)).toFixed(3) + ')';
      card.classList.toggle('hr-cg-active', ao < 0.5);
    });
    counter.textContent = String(((Math.round(pos) % count) + count) % count + 1);
  }
  function frame(now) {
    var dt = Math.min(50, now - lastFrame);
    lastFrame = now;
    var paused = reduced || dragging || hovering || !visible || document.hidden || now < resumeAt;
    if (mode === 'auto' && !paused) pos += dt / 2900;
    else if (mode === 'inertia') {
      pos += velocity * dt;
      velocity *= Math.pow(0.94, dt / 16.7);
      if (Math.abs(velocity) < 0.00035) { mode = 'snap'; target = Math.round(pos); }
    } else if (mode === 'snap') {
      pos += (target - pos) * Math.min(1, dt / 130);
      if (Math.abs(target - pos) < 0.002) { pos = target; mode = 'auto'; resumeAt = now + 1600; }
    }
    layout();
    requestAnimationFrame(frame);
  }
  layout();
  requestAnimationFrame(frame);

  var viewport = host.querySelector('.hr-cg-viewport');
  viewport.addEventListener('pointerdown', function (e) {
    if (e.button > 0) return;
    dragging = true; lastX = e.clientX; lastT = performance.now(); velocity = 0; mode = 'drag';
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp, { once: true });
  });
  function onMove(e) {
    if (!dragging) return;
    var dx = e.clientX - lastX, now = performance.now();
    var dPos = -dx / spacing();
    pos += dPos;
    velocity = dPos / Math.max(1, now - lastT);
    lastX = e.clientX; lastT = now;
    layout();
  }
  function onUp() {
    dragging = false;
    window.removeEventListener('pointermove', onMove);
    mode = Math.abs(velocity) > 0.0006 ? 'inertia' : 'snap';
    if (mode === 'snap') target = Math.round(pos);
  }
  viewport.addEventListener('wheel', function (e) {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();
    pos += e.deltaX / spacing() * 0.6;
    mode = 'snap'; target = Math.round(pos);
    resumeAt = performance.now() + 1600;
    layout();
  }, { passive: false });
  function step(d) { target = Math.round(pos) + d; mode = 'snap'; }
  host.querySelector('.hr-cg-prev').addEventListener('click', function () {
    step(document.documentElement.dir === 'rtl' ? 1 : -1);
  });
  host.querySelector('.hr-cg-next').addEventListener('click', function () {
    step(document.documentElement.dir === 'rtl' ? -1 : 1);
  });
  host.addEventListener('pointerenter', function () { hovering = true; });
  host.addEventListener('pointerleave', function () { hovering = false; resumeAt = performance.now() + 700; });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) { visible = entries[0].isIntersecting; }, { threshold: 0.12 })
      .observe(host);
  }
  window.addEventListener('resize', layout);
  }
})();
