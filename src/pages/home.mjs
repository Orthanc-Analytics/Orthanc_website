import { SECTORS, arrow, btn, contactBand, linkArrow, mailto, privacyNote, secHead } from '../components.mjs';

// What Orthanc is (hero), the four sectors, the three modules, the principles behind the data, contact.
export default function home(c) {
  const t = c.t;
  const h = k => t(`home.${k}`);
  const email = c.site.company.email;

  // Background film: Europe at night, rendered from satellite data (docs/brand-kit.md, section 7).
  // The page ships the still image; main.js adds the film unless the visitor asked for less motion or less data.
  const film = rel => c.asset(`video/${rel}`);
  const hero = `<section class="hero hero--home" aria-labelledby="hero-title">
    <div class="film" data-film>
      <picture>
        <source media="(max-width: 767px)" srcset="${film('europe-night-phone.webp')}">
        <img class="film__still" src="${film('europe-night-desktop.webp')}" width="1600" height="900" alt="" fetchpriority="high">
      </picture>
      <video class="film__video" data-film-video data-src-desktop="${film('europe-night-desktop.mp4')}" data-src-phone="${film('europe-night-phone.mp4')}" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1" hidden></video>
    </div>
    <div class="wrap hero__grid">
      <div class="hero__copy">
        <p class="eyebrow mono">${h('hero.eyebrow')}</p>
        <h1 class="h1" id="hero-title">${h('hero.title')}</h1>
        <p class="lead hero__lead">${h('hero.lead')}</p>
        <div class="actions">${btn('#contact', t('common.cta.demo'))}</div>
      </div>
    </div>
    <div class="wrap film__bar">
      <p class="film__cap">${h('hero.filmCaption')} <a href="${c.href('terms', { hash: c.lang === 'it' ? 'proprieta-intellettuale' : 'ip' })}">${h('hero.filmCredits')}</a></p>
      <button type="button" class="film__btn mono" data-film-toggle hidden data-label-pause="${c.attr(h('hero.filmPause'))}" data-label-play="${c.attr(h('hero.filmPlay'))}" data-aria-pause="${c.attr(h('hero.filmPauseLabel'))}" data-aria-play="${c.attr(h('hero.filmPlayLabel'))}"></button>
    </div>
  </section>`;

  const sectors = `<section class="sec" id="sectors" aria-labelledby="sectors-title">
    <div class="wrap">
      ${secHead({ idx: '01', label: h('sectors.label'), title: h('sectors.title'), lead: h('sectors.lead'), id: 'sectors-title' })}
      <ul class="sectors">
        ${SECTORS.map(({ id }) => {
          const s = k => t(`sectors.${id}.${k}`);
          return `<li class="sector">
          <img class="sector__img sector__img--${id}" src="${c.asset(`img/sector-${id}.webp`)}" width="960" height="686" alt="" loading="lazy" decoding="async">
          <p class="sector__tag mono">${s('tag')}</p>
          <h3 class="sector__name"><a href="${c.href(id)}">${s('name')}${arrow}</a></h3>
          <p class="sector__body">${s('summary')}</p>
        </li>`;
        }).join('')}
      </ul>
      <p class="sectors__credit"><a href="${c.href('terms', { hash: c.lang === 'it' ? 'proprieta-intellettuale' : 'ip' })}">${h('sectors.photoCredits')}</a></p>
    </div>
  </section>`;

  const platform = `<section class="sec" id="platform" aria-labelledby="platform-title">
    <div class="wrap">
      ${secHead({ idx: '02', label: h('platform.label'), title: h('platform.title'), lead: h('platform.lead'), id: 'platform-title' })}
      <div class="plat">
        ${h('platform.modules').map(m => `<article class="plat__item" id="${m.id}" aria-labelledby="${m.id}-title">
          <p class="mono plat__tag">${m.tag}</p>
          <h3 class="plat__name" id="${m.id}-title">${m.name}</h3>
          <p class="plat__purpose">${m.purpose}</p>
          <p>${m.body}</p>
          ${m.link ? `${linkArrow(mailto(email, m.mailSubject), m.link)}${privacyNote(c)}` : ''}
        </article>`).join('')}
      </div>
    </div>
  </section>`;

  const principles = `<section class="sec" id="principles" aria-labelledby="principles-title">
    <div class="wrap split">
      ${secHead({ idx: '03', label: h('principles.label'), title: h('principles.title'), id: 'principles-title' })}
      <ul class="audience">
        ${h('principles.items').map(p => `<li class="audience__item"><h3 class="audience__title">${p.title}</h3><p>${p.body}</p></li>`).join('')}
      </ul>
    </div>
  </section>`;

  const k = key => h(`contact.${key}`);
  const contact = contactBand(c, {
    idx: '04', label: k('label'), title: k('title'), lead: k('lead'),
    primary: { href: mailto(email, k('demoSubject'), k('demoBody')), text: k('demo') },
    secondary: { href: mailto(email, k('emailSubject')), text: k('email') },
  });

  return {
    title: h('meta.title'),
    description: h('meta.description'),
    body: [hero, sectors, platform, principles, contact].join('\n'),
  };
}
