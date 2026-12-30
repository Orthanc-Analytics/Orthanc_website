import { PRODUCTS, SECTORS, btn, contactBand, crumbs, mailto, secHead, sectorOf } from '../components.mjs';
import { sectorFigure } from '../figures.mjs';

// One page per sector: promise, problem, who it is for, planned features by module, limits, contact.
export default function sector(c) {
  const { id, later } = sectorOf(c);
  const s = k => c.t(`sectors.${id}.${k}`);
  const u = k => c.t(`sector.${k}`);
  const { email } = c.site.company;
  const ctaText = c.t('common.cta.email');

  const hero = `<section class="hero hero--sub hero--sector" aria-labelledby="hero-title">
    <div class="wrap hero__grid">
      <div class="hero__copy">
        ${crumbs(c)}
        <p class="eyebrow mono">${s('tag')}</p>
        <h1 class="h1" id="hero-title">${s('promise')}</h1>
        <p class="lead hero__lead">${s('lead')}</p>
        ${email ? `<div class="actions">${btn('#contact', ctaText)}</div>` : ''}
      </div>
      <div class="hero__visual">${sectorFigure(c, id)}</div>
    </div>
  </section>`;

  const fact = s('fact');
  const problem = `<section class="sec" id="problem" aria-labelledby="problem-title">
    <div class="wrap split">
      ${secHead({ idx: '01', label: u('problem'), title: s('problemTitle'), id: 'problem-title' })}
      <div>
        <p class="lead lead--flush">${s('problemBody')}</p>
        ${fact ? `<div class="fact">
          <p class="fact__value">${fact.value}</p>
          <p class="fact__body">${fact.body}</p>
          <p class="fig">${u('source')} <a href="${c.esc(fact.url)}" rel="noopener">${fact.source}</a></p>
        </div>` : ''}
      </div>
    </div>
  </section>`;

  const who = `<section class="sec" id="who" aria-labelledby="who-title">
    <div class="wrap split">
      ${secHead({ idx: '02', label: u('who'), title: s('whoTitle'), id: 'who-title' })}
      <ul class="audience">
        ${s('who').map(a => `<li class="audience__item"><h3 class="audience__title">${a.title}</h3><p>${a.body}</p></li>`).join('')}
      </ul>
    </div>
  </section>`;

  const modules = s('modules');
  const purpose = Object.fromEntries(c.t('home.platform.modules').map(m => [m.id, m.purpose]));
  const build = `<section class="sec" id="features" aria-labelledby="features-title">
    <div class="wrap">
      ${secHead({ idx: '03', label: u(later ? 'buildLater' : 'build'), title: s('buildTitle'), lead: u('buildNote'), id: 'features-title' })}
      <div class="mods">
        ${PRODUCTS.map(([m, name]) => `<article class="mod" aria-labelledby="m-${m}">
          <div class="mod__head">
            <h3 class="mod__name" id="m-${m}">${name}</h3>
            <p class="mod__purpose">${purpose[m]}</p>
          </div>
          <ul class="feats">
            ${modules[m].map(f => `<li class="feat"><h4 class="feat__title">${f.title}</h4><p>${f.body}</p></li>`).join('')}
          </ul>
        </article>`).join('')}
      </div>
    </div>
  </section>`;

  const limits = `<section class="sec" id="limits" aria-labelledby="limits-title">
    <div class="wrap split">
      ${secHead({ idx: '04', label: u('limits'), title: u('limitsTitle'), id: 'limits-title' })}
      <ul class="limits">${s('limits').map(l => `<li>${l}</li>`).join('')}</ul>
    </div>
  </section>`;

  const contact = contactBand(c, {
    idx: '05', label: u('contact'), title: s('contactTitle'), lead: s('contactLead'),
    primary: { href: mailto(email, s('mailSubject'), s('mailBody')), text: ctaText },
  });

  const others = `<nav class="sec sec--others" aria-labelledby="others-title">
    <div class="wrap">
      <h2 class="idx mono" id="others-title">${u('others')}</h2>
      <ul class="others">
        ${SECTORS.filter(x => x.id !== id).map(x => `<li><a class="others__link" href="${c.href(x.id)}"><span class="others__name">${c.t(`sectors.${x.id}.name`)}</span><span class="others__promise">${c.t(`sectors.${x.id}.promise`)}</span></a></li>`).join('')}
      </ul>
    </div>
  </nav>`;

  return {
    title: `${s('metaTitle')} | ${c.site.brandName}`,
    description: s('description'),
    body: [hero, problem, who, build, limits, contact, others].join('\n'),
  };
}
