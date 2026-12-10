(() => {
  const root = document.documentElement;
  root.classList.add('js');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const save = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const withTransition = fn => {
    if (!reduced && document.startViewTransition) document.startViewTransition(fn);
    else fn();
  };

  /* ---------- Language & Theme ---------- */
  const langToggle = $('#langToggle');
  const themeToggle = $('#themeToggle');
  const menuToggle = $('#menuToggle');
  const headerPill = $('.pill');
  const primaryNav = $('#primaryNav');

  const closeMenu = (returnFocus = false) => {
    headerPill.classList.remove('menu-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    if (returnFocus) menuToggle.focus();
  };

  const syncLabels = () => {
    const en = root.classList.contains('english');
    const light = root.classList.contains('light');
    const menuOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    langToggle.textContent = en ? 'العربية' : 'EN';
    langToggle.setAttribute('aria-label', en ? 'التبديل إلى العربية' : 'Switch to English');
    menuToggle.setAttribute('aria-label', en
      ? (menuOpen ? 'Close navigation menu' : 'Open navigation menu')
      : (menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'));
    themeToggle.setAttribute('aria-label', en
      ? (light ? 'Switch to dark mode' : 'Switch to light mode')
      : (light ? 'التبديل إلى الوضع الداكن' : 'التبديل إلى الوضع الفاتح'));
    $('#toTop').setAttribute('aria-label', en ? 'Back to top' : 'العودة للأعلى');
    const wa = $('#waLink');
    if (wa) {
      const msg = en ? 'Hello Abdelrahman, I saw your website and I would like to talk about a project.'
                     : 'مرحباً عبدالرحمن، شفت موقعك وعايز أتكلم معاك بخصوص مشروع.';
      wa.href = 'https://wa.me/201157944694?text=' + encodeURIComponent(msg);
    }
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.content = light ? '#eef4fc' : '#040814';
  };

  langToggle.addEventListener('click', () => {
    const en = !root.classList.contains('english');
    withTransition(() => {
      root.classList.toggle('english', en);
      root.lang = en ? 'en' : 'ar';
      root.dir = en ? 'ltr' : 'rtl';
      save('lang', en ? 'en' : 'ar');
      syncLabels();
      startRoles();
    });
  });

  menuToggle.addEventListener('click', () => {
    const menuOpen = menuToggle.getAttribute('aria-expanded') !== 'true';
    headerPill.classList.toggle('menu-open', menuOpen);
    menuToggle.setAttribute('aria-expanded', String(menuOpen));
    syncLabels();
  });

  primaryNav.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
      closeMenu(true);
    }
  });

  themeToggle.addEventListener('click', () => {
    withTransition(() => {
      const light = root.classList.toggle('light');
      save('theme', light ? 'light' : 'dark');
      syncLabels();
    });
  });

  /* ---------- Interactive Bento Spotlight Glow ---------- */
  if (!reduced) {
    $$('.bento-card').forEach(card => {
      card.addEventListener('pointermove', e => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
    });
  }

  /* ---------- Scroll Progress & Back to Top ---------- */
  const progress = $('#progress');
  const toTop = $('#toTop');
  const onScroll = () => {
    const h = root.scrollHeight - innerHeight;
    progress.style.width = (h > 0 ? Math.min(100, (scrollY / h) * 100) : 0) + '%';
    toTop.classList.toggle('show', scrollY > 500);
  };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }));

  /* ---------- Active Nav & Reveal on Scroll ---------- */
  const links = $$('.nav a');
  const sections = links.map(a => $(a.getAttribute('href'))).filter(Boolean);

  if ('IntersectionObserver' in window) {
    const navObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
      });
    }, { rootMargin: '-40% 0px -50% 0px' });
    sections.forEach(s => navObs.observe(s));

    const revObs = new IntersectionObserver((entries, o) => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        o.unobserve(e.target);
      });
    }, { threshold: 0.1 });

    $$('.reveal').forEach((el, i) => {
      el.style.transitionDelay = (i % 4) * 65 + 'ms';
      revObs.observe(el);
    });
  } else {
    $$('.reveal').forEach(el => el.classList.add('in'));
  }

  /* ---------- Rotating Titles ---------- */
  let rolesTimer;
  function startRoles() {
    clearInterval(rolesTimer);
    if (reduced) return;
    const box = $$('.title[data-roles]').find(t => t.offsetParent !== null);
    if (!box) return;
    const roles = box.dataset.roles.split('|');
    const span = $('.role', box);
    let i = Math.max(0, roles.indexOf(span.textContent));
    rolesTimer = setInterval(() => {
      span.classList.add('out');
      setTimeout(() => {
        i = (i + 1) % roles.length;
        span.textContent = roles[i];
        span.classList.remove('out');
      }, 320);
    }, 2800);
  }

  /* ---------- Copy Email ---------- */
  const copyBtn = $('#copyMail');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const en = root.classList.contains('english');
      const label = $(en ? '.lang-en' : '.lang-ar', copyBtn);
      const old = label.textContent;
      try {
        await navigator.clipboard.writeText(copyBtn.dataset.copy);
        label.textContent = en ? 'Copied!' : 'تم النسخ!';
      } catch (e) {
        label.textContent = en ? 'Failed' : 'تعذّر النسخ';
      }
      setTimeout(() => { label.textContent = old; }, 1800);
    });
  }

  document.querySelectorAll('.project-filter').forEach(filter => {
    filter.addEventListener('click', () => {
      document.querySelectorAll('.project-filter').forEach(button => {
        const active = button === filter;
        button.classList.toggle('active', active);
        button.setAttribute('aria-selected', active ? 'true' : 'false');
      });

      const category = filter.dataset.filter;
      document.querySelectorAll('.project-card').forEach(card => {
        const categories = card.dataset.category?.split(' ') || [];
        card.hidden = category !== 'all' && !categories.includes(category);
      });
    });
  });

  document.querySelectorAll('.project-more').forEach(button => {
    button.addEventListener('click', () => {
      const card = button.closest('.project-card');
      const details = $('.project-details', card);
      if (!details) return;

      const willOpen = details.hidden;
      details.hidden = !willOpen;
      button.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      $$('.lang-ar', button).forEach(label => {
        label.textContent = willOpen ? 'عرض أقل' : 'عرض المزيد';
      });
      $$('.lang-en', button).forEach(label => {
        label.textContent = willOpen ? 'Show Less' : 'Show More';
      });
    });
  });

  /* ---------- Animated Counters ---------- */
  const counters = $$('.stat-num[data-count]');
  const runCounter = el => {
    const target = +el.dataset.count;
    const prefix = el.dataset.prefix || '';
    if (reduced || !target) return;
    const dur = 1100;
    const t0 = performance.now();
    const tick = now => {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = prefix + Math.round(target * eased);
      if (p < 1) requestAnimationFrame(tick);
    };
    el.textContent = prefix + '0';
    requestAnimationFrame(tick);
  };
  if ('IntersectionObserver' in window && !reduced) {
    const cObs = new IntersectionObserver((entries, o) => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        runCounter(e.target);
        o.unobserve(e.target);
      });
    }, { threshold: 0.6 });
    counters.forEach(el => cObs.observe(el));
  }

  /* ---------- CV button: show only when the file exists ---------- */
  const cvBtn = $('#cvBtn');
  if (cvBtn && location.protocol.startsWith('http')) {
    fetch(cvBtn.getAttribute('href'), { method: 'HEAD' })
      .then(r => {
        const type = r.headers.get('content-type') || '';
        if (!r.ok || !/pdf|octet-stream/i.test(type)) cvBtn.hidden = true;
      })
      .catch(() => {});
  }

  if (location.protocol.startsWith('http')) {
    $$('.download-check').forEach(async link => {
      const status = document.getElementById(link.dataset.downloadStatus);
      if (!status) {
        console.error(`Missing download status message: ${link.href}`);
        return;
      }
      const pending = $('[data-download-pending]', status);
      const error = $('[data-download-error]', status);
      if (!pending || !error) {
        console.error(`Incomplete download status message: ${link.href}`);
        return;
      }
      try {
        const response = await fetch(link.href, { method: 'HEAD', cache: 'no-store' });
        if (response.ok) {
          link.hidden = false;
          status.hidden = true;
        } else if (response.status !== 404) {
          throw new Error(`Unexpected status ${response.status}`);
        }
      } catch (e) {
        console.error(`Unable to check download availability: ${link.href}`, e);
        pending.hidden = true;
        error.hidden = false;
      }
    });
  }

  /* ---------- Share ---------- */
  const shareBtn = $('#shareBtn');
  if (shareBtn) shareBtn.addEventListener('click', async () => {
    const en = root.classList.contains('english');
    const data = { title: document.title, url: location.origin + '/' };
    const label = $(en ? '.lang-en' : '.lang-ar', shareBtn);
    const old = label.textContent;
    try {
      if (navigator.share) await navigator.share(data);
      else { await navigator.clipboard.writeText(data.url); label.textContent = en ? 'Link copied!' : 'تم نسخ الرابط!'; setTimeout(() => { label.textContent = old; }, 1800); }
    } catch (e) {}
  });

  /* ---------- Downloads: tracking + SHA256 ---------- */
  // ضع هاش كل ملف هنا (PowerShell: Get-FileHash .\file -Algorithm SHA256). الفارغ لا يظهر.
  const SHA = { 'Quiz.apk': '', 'smart-download.apk': '', 'DevInstaller.exe': '' };
  $$('a[download]').forEach(a => {
    const file = (a.getAttribute('href') || '').split('/').pop();
    a.addEventListener('click', () => { try { window.va && window.va('event', { name: 'download', data: { file } }); } catch (e) {} });
    const hash = SHA[file];
    const tags = a.closest('.project-card')?.querySelector('.tags');
    if (!hash || !tags) return;
    const box = document.createElement('div');
    box.className = 'sha'; box.dir = 'ltr';
    box.innerHTML = '<span>SHA256</span>';
    const c = document.createElement('code');
    c.textContent = hash; c.title = 'Click to copy';
    c.addEventListener('click', () => navigator.clipboard?.writeText(hash).catch(() => {}));
    box.append(c); tags.after(box);
  });

  /* ---------- Contact form (Web3Forms, fallback to mailto) ---------- */
  const form = $('#contactForm');
  if (form) form.addEventListener('submit', async e => {
    e.preventDefault();
    const en = root.classList.contains('english');
    const st = $('#formStatus'); const btn = $('button[type=submit]', form);
    const say = (ar, enT, cls) => { st.textContent = en ? enT : ar; st.className = 'form-status ' + (cls || ''); };
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const fd = new FormData(form);
    if (fd.get('access_key') === 'YOUR_WEB3FORMS_ACCESS_KEY') {
      const body = encodeURIComponent(fd.get('message') + '\n\n' + fd.get('name') + ' <' + fd.get('email') + '>');
      location.href = 'mailto:abdo267895@gmail.com?subject=' + encodeURIComponent(fd.get('subject')) + '&body=' + body;
      return;
    }
    btn.disabled = true; say('جارٍ الإرسال...', 'Sending...');
    try {
      const r = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { Accept: 'application/json' }, body: fd });
      const j = await r.json();
      if (!j.success) throw 0;
      form.reset(); say('تم الإرسال، شكراً لك!', 'Sent, thank you!', 'ok');
    } catch (err) { say('تعذّر الإرسال، جرّب البريد مباشرة.', 'Failed to send, please use email.', 'err'); }
    btn.disabled = false;
  });

  /* ---------- Public visitor counter (shown inside the stats card) ---------- */
  (() => {
    const row = $('.stats-row');
    if (!row) return;
    const KEY = 'abdelrhman333e-web-visits';
    const BASE = 'https://countapi.mileshilliard.com/api/v1/';
    let counted = false;
    try { counted = localStorage.getItem('counted') === '1'; } catch (e) {}
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 6000);
    fetch(BASE + (counted ? 'get/' : 'hit/') + KEY, { signal: ctrl.signal })
      .then(r => r.json())
      .then(d => {
        const n = parseInt(d.value, 10);
        if (!Number.isFinite(n)) return;
        save('counted', '1');
        const box = document.createElement('div');
        box.className = 'stat-box stat-visits';
        box.innerHTML = '<span class="stat-num" dir="ltr">0</span><span class="stat-lbl"><span class="pulse-dot"></span><span class="lang-ar">زيارة للموقع</span><span class="lang-en">Site visits</span></span>';
        row.append(box);
        const num = $('.stat-num', box);
        if (reduced || n < 2) { num.textContent = n.toLocaleString('en-US'); return; }
        const t0 = performance.now();
        const tick = now => {
          const p = Math.min(1, (now - t0) / 1200);
          num.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))).toLocaleString('en-US');
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      })
      .catch(() => {})
      .finally(() => clearTimeout(timer));
  })();

  syncLabels();
  onScroll();
  startRoles();
})();
