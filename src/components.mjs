// Shared markup helpers. Every function takes the page context `c` (see build.mjs → makeContext).

export const arrow = '<span class="arr" aria-hidden="true">→</span>';

export function btn(href, text, variant = '') {
  return `<a class="btn${variant ? ` btn--${variant}` : ''}" href="${href}">${text}${arrow}</a>`;
}

export function linkArrow(href, text, attrs = '') {
  return `<a class="link-arrow" href="${href}"${attrs}><span class="u">${text}</span>${arrow}</a>`;
}

// Link to a section of the home page: a plain fragment on the home page itself, so the browser scrolls
// without reloading; a relative link to the home page from every other page.
export function section(c, hash) {
  return c.page.id === 'home' ? `#${hash}` : c.href('home', { hash });
}

// The four sectors, in the order we work on them. Each has its own page (src/pages/sector.mjs) and its copy
// under `sectors.<id>`. `later` marks the sectors that are planned: their pages invite an email, not a demo.
export const SECTORS = [
  { id: 'political' },
  { id: 'corporate' },
  { id: 'security', later: true },
  { id: 'defence', later: true },
];
export const sectorOf = c => SECTORS.find(s => s.id === c.page.id);

// The three modules, in the order of the home page. Their names are the same in both languages.
export const PRODUCTS = [['polis', 'Orthanc Polis'], ['logos', 'Orthanc Logos'], ['solo', 'Orthanc Solo']];

export function mailto(email, subject, body = '') {
  const q = [`subject=${encodeURIComponent(subject)}`];
  if (body) q.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${email}?${q.join('&')}`;
}

export function secHead({ idx, label, title, lead, id, level = 2 }) {
  return `<header class="sec__head">
    ${idx ? `<p class="idx mono"><span class="idx__n">[${idx}]</span> ${label}</p>` : ''}
    <h${level} class="h2" id="${id}">${title}</h${level}>
    ${lead ? `<p class="lead">${lead}</p>` : ''}
  </header>`;
}

export function europeMap(c, { pins = true, caption = true, className = '' } = {}) {
  const m = c.content.maps.europe;
  const pinHtml = pins
    ? Object.entries(m.markers).map(([k, p]) =>
        `<span class="pin" data-city="${k}" style="--x:${p.x}%;--y:${p.y}%"></span>`).join('')
    : '';
  return `<figure class="map ${className}">
    <div class="map__box" style="aspect-ratio:${m.width}/${m.height}">
      <img src="${c.asset('img/europe-dots.svg')}" width="${m.width}" height="${m.height}" alt="${c.attr(c.t('maps.europeAlt'))}" decoding="async">
      ${pinHtml}
    </div>
    ${caption ? `<figcaption class="fig">${c.t('maps.europeCaption')}</figcaption>` : ''}
  </figure>`;
}

export function italyMap(c, { pins = true, caption = '', className = '', alt } = {}) {
  const m = c.content.maps.italy;
  const pinHtml = pins
    ? Object.entries(m.markers).map(([k, p]) =>
        `<span class="pin pin--static" data-city="${k}" style="--x:${p.x}%;--y:${p.y}%"></span>`).join('')
    : '';
  return `<figure class="map ${className}">
    <div class="map__box" style="aspect-ratio:${m.width}/${m.height}">
      <img src="${c.asset('img/italy-dots.svg')}" width="${m.width}" height="${m.height}" alt="${c.attr(alt ?? c.t('maps.italyAlt'))}" loading="lazy" decoding="async">
      ${pinHtml}
    </div>
    ${caption ? `<figcaption class="fig">${caption}</figcaption>` : ''}
  </figure>`;
}

// Contact band that closes the home page and every sector page. `primary` and `secondary` are { href, text }.
export function contactBand(c, { idx, label, title, lead, primary, secondary }) {
  const email = c.site.company.email;
  return `<section class="band band--cta" id="contact" aria-labelledby="contact-title">
    <div class="band__bg" aria-hidden="true"></div>
    <div class="wrap band__in">
      <p class="idx mono"><span class="idx__n">[${idx}]</span> ${label}</p>
      <h2 class="h2" id="contact-title">${title}</h2>
      <p class="lead">${lead}</p>
      <div class="actions">
        ${btn(primary.href, primary.text)}
        ${secondary ? btn(secondary.href, secondary.text, 'ghost') : ''}
      </div>
      <p class="note">${c.t('home.contact.fallback').replace('{email}', `<a href="mailto:${email}">${c.esc(email)}</a>`)}</p>
      ${privacyNote(c)}
    </div>
  </section>`;
}

export function fmtDate(c, ymd) {
  const [y, m, d] = ymd.split('-').map(Number);
  return new Intl.DateTimeFormat(c.lang === 'it' ? 'it-IT' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
    .format(new Date(Date.UTC(y, m - 1, d)));
}

// The founders' names: "A and B" / "A e B" in prose, "A, B" for the copyright line.
// A missing name shows as a placeholder ([NAME 1] / [NOME 1]).
export function founderNames(c, { list = false } = {}) {
  const names = c.site.company.founders.map((n, i) => c.ph(n, 'common.placeholders.founder', { n: i + 1 }));
  if (list) return names.join(', ');
  return new Intl.ListFormat(c.lang === 'it' ? 'it' : 'en-GB', { style: 'long', type: 'conjunction' }).format(names);
}

// Short privacy note, shown next to every mailto link (except inside the privacy policy itself).
export function privacyNote(c) {
  const link = `<a href="${c.href('privacy')}">${c.t('common.mailNoteLink')}</a>`;
  return `<p class="mailnote">${c.t('common.mailNote', { link })}</p>`;
}

// Where the founders are: the city, preceded by the street address once company.address is set.
export function location(c) {
  const { address } = c.site.company;
  return `${address ? `${c.esc(address)}, ` : ''}${c.t('common.operator.city')}`;
}

// Who runs the site before incorporation (footer of every page): founders, address, email.
export function operatorBlock(c) {
  const co = c.site.company;
  const email = `<a href="mailto:${co.email}">${c.esc(co.email)}</a>`;
  return `<div class="who">
    <p class="who__line">${c.t('common.operator.who', { founders: founderNames(c) })}</p>
    <p class="who__addr">${location(c)} · ${email}</p>
    ${privacyNote(c)}
  </div>`;
}

// Visible breadcrumb for the legal pages.
export function crumbs(c) {
  return `<nav class="crumbs mono" aria-label="${c.attr(c.t('common.breadcrumbLabel'))}">
    <ol><li><a href="${c.href('home')}">${c.t('common.breadcrumbHome')}</a></li><li aria-current="page">${c.t(`${c.page.key}.navTitle`)}</li></ol>
  </nav>`;
}

