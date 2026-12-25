// Orthanc Analytics: progressive enhancements. The site works without this file:
// the menu links stay visible, the hero shows a still image and nothing animates.
(() => {
  const d = document;
  const html = d.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // ---------------------------------------------------------------- mobile menu
  const hdr = d.querySelector('[data-hdr]');
  const menuBtn = hdr && hdr.querySelector('.menu-btn');
  const nav = d.getElementById('site-nav');
  if (hdr && menuBtn && nav) {
    const label = menuBtn.querySelector('.menu-btn__label');
    const outside = [d.querySelector('main'), d.querySelector('footer')].filter(Boolean);
    const setOpen = (open) => {
      hdr.classList.toggle('is-open', open);
      html.classList.toggle('menu-open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      if (label) label.textContent = open ? menuBtn.dataset.labelClose : menuBtn.dataset.labelOpen;
      outside.forEach((el) => { el.inert = open; });
      if (open) {
        const first = nav.querySelector('a');
        if (first) first.focus();
      }
    };
    menuBtn.addEventListener('click', () => setOpen(menuBtn.getAttribute('aria-expanded') !== 'true'));
    d.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && hdr.classList.contains('is-open')) {
        setOpen(false);
        menuBtn.focus();
      }
    });
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    window.matchMedia('(min-width: 960px)').addEventListener('change', (e) => { if (e.matches) setOpen(false); });
  }

  // ---------------------------------------------------------------- hero film (Europe at night)
  // The film loads after the page, and only starts by itself when the visitor has not asked
  // for less motion or less data. The button always works, so those visitors can still play it.
  const film = d.querySelector('[data-film]');
  const video = film && film.querySelector('[data-film-video]');
  const filmBtn = d.querySelector('[data-film-toggle]');
  if (video && filmBtn && video.canPlayType('video/mp4')) {
    const saveData = Boolean(navigator.connection && navigator.connection.saveData);
    let wanted = !reduceMotion.matches && !saveData;
    let onScreen = true;

    const label = () => {
      filmBtn.textContent = wanted ? filmBtn.dataset.labelPause : filmBtn.dataset.labelPlay;
      filmBtn.setAttribute('aria-label', wanted ? filmBtn.dataset.ariaPause : filmBtn.dataset.ariaPlay);
    };
    const sync = () => {
      if (!wanted || !onScreen || d.hidden) { video.pause(); return; }
      if (!video.src) {
        video.src = window.matchMedia('(max-width: 767px)').matches ? video.dataset.srcPhone : video.dataset.srcDesktop;
        video.hidden = false;
      }
      const started = video.play();
      // Some phones block autoplay in low-power mode: keep the still image and offer the button.
      if (started) started.catch((e) => { if (e.name === 'NotAllowedError') { wanted = false; label(); } });
    };

    video.muted = true;
    video.addEventListener('playing', () => film.classList.add('is-playing'), { once: true });
    filmBtn.addEventListener('click', () => { wanted = !wanted; label(); sync(); });
    reduceMotion.addEventListener('change', (e) => { if (e.matches) { wanted = false; label(); sync(); } });
    d.addEventListener('visibilitychange', sync);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; sync(); }).observe(film);
    }
    label();
    filmBtn.hidden = false;
    if (d.readyState === 'complete') sync(); else window.addEventListener('load', sync, { once: true });
  }

  // ---------------------------------------------------------------- reveal on scroll
  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    const items = d.querySelectorAll('.sec__head, .audience__item, .sector, .plat__item, .mod, .fact, .limits li, .band__in');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
    items.forEach((el) => { el.classList.add('reveal'); io.observe(el); });
    html.classList.add('reveal-ready');
  }
})();
