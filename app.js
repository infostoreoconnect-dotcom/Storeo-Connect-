(() => {
  'use strict';

  const TEMPLATES = {
    festival: {
      tag: '{{first_name}}',
      text: 'Happy celebrations, Aarav! Enjoy flat 20% off at Sharma Electronics today.',
    },
    welcome: {
      tag: '{{shop_name}}',
      text: 'Welcome to Sharma Electronics, Aarav! Thanks for visiting us — see you soon.',
    },
    reminder: {
      tag: '{{first_name}}',
      text: 'Hi Aarav, quick reminder from Sharma Electronics: your weekend offer ends tonight.',
    },
  };

  // Scroll reveal observer
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -30px 0px' }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // Interactive template chips in phone preview
  const chips = document.querySelectorAll('.var-chip[data-template]');
  const previewText = document.getElementById('mock-preview-text');
  const previewTag = document.querySelector('.preview-tag');

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const key = chip.getAttribute('data-template');
      const tpl = TEMPLATES[key];
      if (!tpl || !previewText) return;

      chips.forEach((c) => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      previewText.textContent = tpl.text;
      if (previewTag) previewTag.textContent = tpl.tag;
    });
  });

  // Interactive 1-click bulk SMS simulation inside phone mockup
  const sendBtn = document.getElementById('mock-send-btn');
  const sendLabel = document.getElementById('mock-send-label');
  const progressWrap = document.getElementById('mock-progress-wrap');
  const progressFill = document.getElementById('mock-progress-fill');
  const progressLabel = document.getElementById('mock-progress-label');
  const quotaEl = document.getElementById('mock-quota');
  const floatStatusText = document.getElementById('float-status-text');
  const statusPills = document.querySelectorAll('#mock-recipients [data-status]');

  let isSimulating = false;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  if (sendBtn) {
    sendBtn.addEventListener('click', async () => {
      if (isSimulating) return;
      isSimulating = true;
      sendBtn.disabled = true;

      statusPills.forEach((p) => {
        p.className = 'status-pill';
        p.textContent = 'Queued';
      });

      progressWrap.hidden = false;
      progressFill.style.width = '0%';
      progressLabel.textContent = `Sending 0 of ${statusPills.length}...`;
      sendLabel.textContent = 'Sending in background...';
      if (floatStatusText) floatStatusText.textContent = `Sending 0 / ${statusPills.length}...`;

      let quota = Number(quotaEl?.textContent || 96);

      for (let i = 0; i < statusPills.length; i++) {
        const pill = statusPills[i];
        pill.className = 'status-pill is-sending';
        pill.textContent = 'Sending';
        await wait(340);

        pill.className = 'status-pill is-sent';
        pill.textContent = 'Sent ✓';

        const done = i + 1;
        progressFill.style.width = `${(done / statusPills.length) * 100}%`;
        progressLabel.textContent = `Sent ${done} of ${statusPills.length}`;
        if (floatStatusText) floatStatusText.textContent = `Sent ${done} / ${statusPills.length}`;

        if (quotaEl && quota > 0) {
          quota -= 1;
          quotaEl.textContent = String(quota);
        }
        await wait(150);
      }

      sendLabel.textContent = 'All 4 Sent — Try Again';
      if (floatStatusText) floatStatusText.textContent = '4 / 4 Sent ✓';
      sendBtn.disabled = false;
      isSimulating = false;
    });
  }

  // Mobile sticky bottom dock visibility after hero CTA
  const heroCta = document.getElementById('hero-cta');
  const mobileDock = document.getElementById('mobile-dock');
  if (heroCta && mobileDock && 'IntersectionObserver' in window) {
    const dockObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const pastHero = !entry.isIntersecting && entry.boundingClientRect.top < 0;
          mobileDock.classList.toggle('is-visible', pastHero);
          mobileDock.setAttribute('aria-hidden', String(!pastHero));
        });
      },
      { threshold: 0 }
    );
    dockObserver.observe(heroCta);
  }

  // Mobile header menu toggle
  const navToggle = document.getElementById('nav-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  if (navToggle && mobileDrawer) {
    navToggle.addEventListener('click', () => {
      const nextHidden = !mobileDrawer.hidden;
      mobileDrawer.hidden = nextHidden;
      navToggle.setAttribute('aria-expanded', String(!nextHidden));
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.hidden = true;
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Download feedback toast
  const toast = document.getElementById('download-toast');
  let toastTimer = null;
  document.querySelectorAll('.download-trigger').forEach((link) => {
    link.addEventListener('click', () => {
      if (!toast) return;
      toast.hidden = false;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toast.hidden = true;
      }, 4500);
    });
  });
})();
