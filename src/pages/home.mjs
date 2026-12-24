import { SECTORS, arrow, btn, contactBand, linkArrow, mailto, privacyNote, secHead, europeMap } from '../components.mjs';
import { sectorDrawing } from '../figures.mjs';

const CITIES = [
  ['roma', 'Roma', '41.9028° N', '12.4964° E'], ['madrid', 'Madrid', '40.4168° N', '3.7038° W'],
  ['paris', 'Paris', '48.8566° N', '2.3522° E'], ['berlin', 'Berlin', '52.5200° N', '13.4050° E'],
  ['warszawa', 'Warszawa', '52.2297° N', '21.0122° E'], ['budapest', 'Budapest', '47.4979° N', '19.0402° E'],
  ['wien', 'Wien', '48.2082° N', '16.3738° E'], ['lisboa', 'Lisboa', '38.7223° N', '9.1393° W'],
  ['bruxelles', 'Bruxelles', '50.8503° N', '4.3517° E'], ['praha', 'Praha', '50.0755° N', '14.4378° E'],
  ['athina', 'Athína', '37.9838° N', '23.7275° E'], ['stockholm', 'Stockholm', '59.3293° N', '18.0686° E'],
];

// What Orthanc is (hero), the four sectors, the three modules, the principles behind the data, contact.
export default function home(c) {
  const t = c.t;
  const h = k => t(`home.${k}`);
  const email = c.site.company.email;
  const [first] = CITIES;

  const hero = `<section class="hero hero--home" aria-labelledby="hero-title">
    <div class="wrap hero__grid">
      <div class="hero__copy">
        <p class="eyebrow mono">${h('hero.eyebrow')}</p>
        <h1 class="h1" id="hero-title">${h('hero.title')}</h1>
        <p class="lead hero__lead">${h('hero.lead')}</p>
        <div class="actions">${btn('#contact', t('common.cta.demo'))}</div>
      </div>
      <div class="hero__visual">
        ${europeMap(c, { className: 'map--hero' })}
        <div class="ticker" data-ticker='${JSON.stringify(CITIES.map(([k, n, la, lo]) => [k, n.toUpperCase(), `${la} · ${lo}`]))}'>
          <p class="ticker__text mono" aria-hidden="true"><span class="ticker__dot"></span><span class="ticker__city" data-ticker-city>${first[1].toUpperCase()}</span><span class="ticker__coord" data-ticker-coord>${first[2]} · ${first[3]}</span></p>
          <button type="button" class="ticker__btn mono" data-ticker-toggle hidden data-label-pause="${c.attr(h('hero.tickerPause'))}" data-label-play="${c.attr(h('hero.tickerPlay'))}" data-aria-pause="${c.attr(h('hero.tickerPauseLabel'))}" data-aria-play="${c.attr(h('hero.tickerPlayLabel'))}" aria-label="${c.attr(h('hero.tickerPauseLabel'))}">${h('hero.tickerPause')}</button>
        </div>
      </div>
    </div>
  </section>`;

  const sectors = `<section class="sec" id="sectors" aria-labelledby="sectors-title">
    <div class="wrap">
      ${secHead({ idx: '01', label: h('sectors.label'), title: h('sectors.title'), lead: h('sectors.lead'), id: 'sectors-title' })}
      <ul class="sectors">
        ${SECTORS.map(({ id }) => {
          const s = k => t(`sectors.${id}.${k}`);
          return `<li class="sector">
          <div class="sector__fig" aria-hidden="true">${sectorDrawing(c, id)}</div>
          <p class="sector__tag mono">${s('tag')}</p>
          <h3 class="sector__name"><a href="${c.href(id)}">${s('name')}${arrow}</a></h3>
          <p class="sector__body">${s('summary')}</p>
        </li>`;
        }).join('')}
      </ul>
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
