/* Florens Film & Productions — site script (no dependencies)
 * ------------------------------------------------------------------
 * HOW TO REPLACE THE PLACEHOLDER FOOTAGE: see README.md.
 * Entries with `local` use Joel's own files in assets/ (see the helpers below).
 * Entries with only an `id` are still temporary Mixkit placeholders.
 */

const BOOKING_EMAIL = 'skambou0418@gmail.com';

const mix = (id, q) => `https://assets.mixkit.co/videos/${id}/${id}-${q}.mp4`;
const mixPoster = (id) => `https://assets.mixkit.co/videos/${id}/${id}-thumb-720-0.jpg`;

/* Joel's own films: assets/img/work/<local>.webp (poster), assets/video/films/<local>-preview.mp4
   (silent hover loop), <local>-720.mp4 and, when hd: true, <local>-1080.mp4. All files are silent (no audio track). */
const posterOf  = (p) => p.local ? `assets/img/work/${p.local}.webp` : mixPoster(p.id);
const previewOf = (p) => p.local ? `assets/video/films/${p.local}-preview.mp4` : mix(p.id, '360');
const filmOf    = (p, small) => {
  const q = small || (p.local && !p.hd) ? '720' : '1080';
  return p.local ? `assets/video/films/${p.local}-${q}.mp4` : mix(p.id, q);
};

/* Hero: Joel's intro reel, silent and looping. 540p for phones / slow data, 720p otherwise. */
const HERO_VIDEO = {
  small: 'assets/video/intro-reel-540.mp4',
  large: 'assets/video/intro-reel-720.mp4',
  poster: 'assets/img/intro-poster.webp',
};

/* Portfolio. ratio = the film's real aspect ratio. size/offset = grid rhythm on desktop. */
const PROJECTS = [
  { id: 40627, title: 'Garden Vows',            client: 'Private client',    year: 2026, type: 'weddings',  ratio: '16:9',   size: 'xl',
    desc: 'An outdoor ceremony filmed from preparation to first dance, cut into a four-minute highlight film and a full ceremony edit.' },
  { local: 'autumn-walk', hd: true, title: 'Autumn Walk', client: 'Personal brand', year: 2026, type: 'lifestyle', ratio: '16:9', size: 'sm',
    desc: 'Two friends and their dog on a tree-lined street, shot handheld in soft autumn light.' },
  { id: 42648, title: 'All-Hands Keynote',      client: 'Corporate client',  year: 2025, type: 'corporate', ratio: '16:9',   size: 'md',
    desc: 'Keynote coverage and short explainer segments for an internal company meeting, with captions for every clip.' },
  { local: 'sayse-denim', hd: true, title: 'Dreams Don’t Migrate', client: 'SAYSÈ', year: 2026, type: 'lifestyle', ratio: '9:16', size: 'sm', offset: true,
    desc: 'A denim campaign film for SAYSÈ, shot in fresh snow in the mountains, cut vertical for social.' },
  { id: 4451,  title: 'Downtown After Dark',    client: 'Lifestyle brand',   year: 2025, type: 'lifestyle', ratio: '4:5',    size: 'sm',
    desc: 'A night walk through the city for a streetwear drop, shot handheld in available light.' },
  { id: 40591, title: 'The First Look',         client: 'Private client',    year: 2025, type: 'weddings',  ratio: '4:5',    size: 'sm',
    desc: 'A bride’s first look and portraits, cut as a 60-second social teaser before the full film.' },
  { local: 'vendetta', title: 'Vendetta', client: 'Valentino Beauty partner', year: 2026, type: 'lifestyle', ratio: '9:16', size: 'sm',
    desc: 'A vertical spot for Valentino Beauty’s Vendetta fragrance, shot around the city in an editorial street style.' },
  { local: 'still-water', title: 'Still Water', client: 'Drone film', year: 2026, type: 'cinematic', ratio: '16:9', size: 'xl',
    desc: 'A slow drone pass over a lake ringed with autumn trees.' },
  { local: 'founder-interviews', hd: true, title: 'Founder Interview', client: 'Corporate client', year: 2026, type: 'corporate', ratio: '16:9', size: 'sm', offset: true,
    desc: 'A sit-down interview at the founder’s desk, framed and lit for a clean, natural look.' },
  { local: 'first-snow', hd: true, title: 'First Snow', client: 'Drone film', year: 2026, type: 'cinematic', ratio: '16:9', size: 'md',
    desc: 'A drone shot over a snow-covered path as two people walk through fresh snow.' },
  { id: 4809,  title: 'Strategy Day',           client: 'Corporate client',  year: 2024, type: 'corporate', ratio: '16:9',   size: 'lg',
    desc: 'Overhead and handheld coverage of a team planning day, edited into a culture film for recruiting.' },
];

const TYPE_LABEL = { cinematic: 'Cinematic', corporate: 'Corporate', events: 'Event', lifestyle: 'Lifestyle', weddings: 'Wedding' };

/* ---------- environment ---------- */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
const conn = navigator.connection || {};
const saveData = !!conn.saveData || /(^|-)2g$/.test(conn.effectiveType || '');
const isSmall = () => window.innerWidth < 768;
const canAutoplay = () => !reduceMotion.matches && !saveData;

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* One audible / active video at a time */
const media = {
  pauseAllExcept(keep) {
    $$('video').forEach(v => { if (v !== keep && !v.paused) v.pause(); });
  }
};

/* ---------- header ---------- */
(() => {
  const header = $('[data-header]');
  const onScroll = () => header.classList.toggle('is-solid', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  $$('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
})();

/* ---------- mobile menu (focus, Esc, scroll lock) ---------- */
(() => {
  const menu = $('[data-menu]');
  const openBtn = $('[data-menu-open]');
  const closeBtn = $('[data-menu-close]');
  const open = () => {
    menu.hidden = false;
    document.body.classList.add('is-locked');
    openBtn.setAttribute('aria-expanded', 'true');
    closeBtn.focus();
  };
  const close = (restore = true) => {
    menu.hidden = true;
    document.body.classList.remove('is-locked');
    openBtn.setAttribute('aria-expanded', 'false');
    if (restore) openBtn.focus();
  };
  openBtn.addEventListener('click', open);
  closeBtn.addEventListener('click', () => close());
  menu.addEventListener('click', e => { if (e.target.closest('a')) close(false); });
  menu.addEventListener('keydown', e => {
    if (e.key === 'Escape') { close(); return; }
    if (e.key !== 'Tab') return;
    const f = $$('a, button', menu);
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  window.addEventListener('resize', () => { if (!menu.hidden && window.innerWidth >= 960) close(false); });
})();

/* ---------- hero reel ---------- */
const hero = (() => {
  const video = $('[data-hero-a]');
  const toggle = $('[data-hero-toggle]');
  const toggleLabel = $('[data-hero-toggle-label]');
  const section = $('.hero');
  let userPaused = !canAutoplay(), inView = true, started = false;

  const small = () => window.matchMedia('(max-width: 767px)').matches
    || navigator.connection?.saveData
    || /(^|-)2g|3g/.test(navigator.connection?.effectiveType || '');
  const setLabel = () => {
    const paused = userPaused || video.paused;
    toggle.setAttribute('aria-pressed', String(paused));
    toggleLabel.textContent = paused ? 'Play reel' : 'Pause reel';
  };
  // Only a real autoplay block counts as paused; an AbortError from overlapping play() calls doesn't.
  const tryPlay = () => video.play().catch((e) => {
    if (e.name === 'NotAllowedError') userPaused = true;
    setLabel();
  });

  const start = () => {
    if (started) return;
    started = true;
    video.poster = HERO_VIDEO.poster;
    video.src = small() ? HERO_VIDEO.small : HERO_VIDEO.large;
    video.load();
    tryPlay().then(setLabel);
  };

  video.addEventListener('play', setLabel);
  video.addEventListener('pause', setLabel);

  toggle.addEventListener('click', () => {
    if (!started) { userPaused = false; start(); setLabel(); return; }
    userPaused = !userPaused;
    if (userPaused) video.pause(); else { media.pauseAllExcept(video); tryPlay(); }
    setLabel();
  });

  // Pause off-screen to save battery
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    if (!started) return;
    if (!inView) video.pause();
    else if (!userPaused) tryPlay();
    setLabel();
  }, { threshold: 0.15 }).observe(section);

  reduceMotion.addEventListener?.('change', e => { if (e.matches) { userPaused = true; video.pause(); setLabel(); } });

  if (canAutoplay()) start();
  setLabel();

  return {
    pauseForPlayer() { if (started) video.pause(); },
    resume() { if (started && !userPaused && inView) tryPlay(); setLabel(); },
  };
})();

/* ---------- work grid ---------- */
(() => {
  const grid = $('[data-work-grid]');
  const ratioNum = r => { const [w, h] = r.split(':').map(Number); return w / h; };

  grid.innerHTML = PROJECTS.map((p, i) => `
    <li class="size-${p.size}${p.offset ? ' offset' : ''}" data-type="${p.type}">
      <button class="tile" type="button" data-project="${i}" aria-label="Play ${p.title}, ${TYPE_LABEL[p.type]} film, ${p.year}">
        <span class="tile-media" style="--ratio:${ratioNum(p.ratio)}">
          <img src="${posterOf(p)}" alt="" loading="lazy" decoding="async" width="1280" height="720">
          <span class="tile-ratio">${p.ratio}</span>
          <span class="tile-play" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M7 5v14l12-7z"/></svg></span>
        </span>
        <span class="tile-info">
          <span class="tile-title">${p.title}</span>
          <span class="tile-year">${p.year}</span>
          <span class="tile-client">${p.client} · <span class="type">${TYPE_LABEL[p.type]}</span></span>
        </span>
      </button>
    </li>`).join('');

  // counts on filters and service rows (true numbers from the list above)
  const count = t => PROJECTS.filter(p => t === 'all' || p.type === t).length;
  // a type with no films yet hides its filter button and its service count
  $$('[data-count]').forEach(el => {
    const n = count(el.dataset.count);
    el.textContent = n;
    if (!n) el.closest('[data-filter]').hidden = true;
  });
  $$('[data-service-count]').forEach(el => {
    const n = count(el.dataset.serviceCount);
    el.textContent = n;
    el.hidden = !n;
  });

  // filters
  const filterBtns = $$('[data-filter]');
  filterBtns.forEach(btn => btn.addEventListener('click', () => {
    const f = btn.dataset.filter;
    filterBtns.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    grid.classList.toggle('is-filtered', f !== 'all');
    $$('li', grid).forEach(li => { li.hidden = f !== 'all' && li.dataset.type !== f; });
  }));

  // hover previews: desktop only, loaded on hover intent, never on save-data / reduced motion
  if (finePointer.matches && canAutoplay()) {
    $$('.tile', grid).forEach(tile => {
      const p = PROJECTS[tile.dataset.project];
      let timer, video;
      tile.addEventListener('mouseenter', () => {
        timer = setTimeout(() => {
          if (!video) {
            video = document.createElement('video');
            video.muted = true; video.loop = true; video.playsInline = true; video.preload = 'none';
            video.setAttribute('aria-hidden', 'true');
            video.src = previewOf(p);
            $('.tile-media', tile).insertBefore(video, $('.tile-ratio', tile));
          }
          video.play().then(() => tile.classList.add('is-previewing')).catch(() => {});
        }, 160);
      });
      tile.addEventListener('mouseleave', () => {
        clearTimeout(timer);
        tile.classList.remove('is-previewing');
        if (video) { video.pause(); video.currentTime = 0; }
      });
    });
  }

  // player
  const dlg = $('[data-player]');
  const vid = $('[data-player-video]');
  const frame = $('[data-player-frame]');
  let returnFocus = null;

  const openPlayer = (p, trigger) => {
    returnFocus = trigger;
    media.pauseAllExcept(null);
    hero.pauseForPlayer();
    $('[data-player-title]').textContent = p.title;
    $('[data-player-meta]').textContent = `${TYPE_LABEL[p.type]} · ${p.client} · ${p.year} · ${p.ratio}`;
    $('[data-player-desc]').textContent = p.desc;
    const r = ratioNum(p.ratio);
    frame.style.setProperty('--ratio', r);
    frame.style.setProperty('--ratio-num', r);
    vid.muted = true; // every film plays without sound
    vid.poster = posterOf(p);
    vid.src = filmOf(p, isSmall());
    // 1080 isn't available for every clip: fall back to 720
    vid.onerror = () => { if (vid.src.endsWith('-1080.mp4')) vid.src = filmOf(p, true); };
    document.body.classList.add('is-locked');
    dlg.showModal();
    vid.play().catch(() => {});
  };
  const closePlayer = () => { if (dlg.open) dlg.close(); };

  dlg.addEventListener('close', () => {
    vid.pause();
    vid.removeAttribute('src');
    vid.load();
    document.body.classList.remove('is-locked');
    hero.resume();
    if (returnFocus) returnFocus.focus();
  });
  $('[data-player-close]').addEventListener('click', closePlayer);
  dlg.addEventListener('click', e => { if (e.target === dlg || e.target.classList.contains('player-inner')) closePlayer(); });
  vid.addEventListener('play', () => media.pauseAllExcept(vid));

  grid.addEventListener('click', e => {
    const tile = e.target.closest('[data-project]');
    if (tile) openPlayer(PROJECTS[tile.dataset.project], tile);
  });
})();

/* ---------- monthly plans: 3 / 6 / 12 month switch ---------- */
(() => {
  const plans = $('[data-plans]');
  if (!plans) return;
  const usd = (n) => '$' + Math.round(n).toLocaleString('en-US');
  const render = () => {
    const months = Number($('[data-term]:checked', plans).value);
    $$('[data-plan]', plans).forEach(row => {
      const base = Number(row.dataset.p3);
      const price = Number(row.dataset['p' + months]);
      const was = $('[data-was]', row);
      $('[data-price]', row).textContent = usd(price);
      was.hidden = price === base;
      was.textContent = usd(base);
      // Paying the whole term upfront saves an extra 5%
      $('[data-upfront]', row).textContent =
        `Or ${usd(price * months * 0.95)} upfront for ${months} months.`;
    });
  };
  $$('[data-term]', plans).forEach(r => r.addEventListener('change', render));
  render();
})();

/* ---------- booking ---------- */
(() => {
  const form = $('[data-book-form]');
  const status = $('[data-form-status]');
  const typeSel = $('#f-type');
  const pkgSel = $('#f-pkg');
  const term = () => $('[data-term]:checked')?.value || '3';

  // no booking dates in the past
  const today = new Date(); today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  $('#f-date').min = today.toISOString().slice(0, 10);

  // "Book this" links preselect the project type (and the package, if the link names one)
  $$('[data-book-type]').forEach(a => a.addEventListener('click', () => {
    typeSel.value = a.dataset.bookType;
    pkgSel.value = a.dataset.bookPackage || '';
  }));

  form.addEventListener('submit', e => {
    e.preventDefault();
    const required = $$('[required]', form);
    let firstBad = null;
    required.forEach(el => {
      const bad = !el.value.trim() || (el.type === 'email' && !/^\S+@\S+\.\S+$/.test(el.value));
      el.setAttribute('aria-invalid', String(bad));
      if (bad && !firstBad) firstBad = el;
    });
    if (firstBad) {
      status.className = 'form-status is-error';
      status.textContent = 'Please add your name, a valid email and the type of project.';
      firstBad.focus();
      return;
    }
    const d = Object.fromEntries(new FormData(form));
    const pkg = d.package
      ? d.package + (d.package.startsWith('Social plan') ? ` (${term()} months)` : '')
      : 'Not sure yet';
    const subject = `Booking request: ${d.package || d.type}${d.date ? ' on ' + d.date : ''}`;
    const body = [
      `Name: ${d.name}`, `Email: ${d.email}`, `Project: ${d.type}`, `Package: ${pkg}`,
      `Date: ${d.date || 'Not set yet'}`, `Location: ${d.location || '—'}`, '', d.message || ''
    ].join('\n');
    window.location.href = `mailto:${BOOKING_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    status.className = 'form-status is-ok';
    status.textContent = `Your email app should open with the details filled in. If it doesn't, email me at ${BOOKING_EMAIL}.`;
  });

  // copy email
  $$('[data-copy]').forEach(btn => btn.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(btn.dataset.copy); btn.textContent = 'Copied'; }
    catch { btn.textContent = 'Select & copy'; }
    setTimeout(() => { btn.textContent = 'Copy'; }, 2000);
  }));
})();
