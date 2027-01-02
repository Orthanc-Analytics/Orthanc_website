// Line diagrams, one per sector. Decorative data only: every figure is captioned as an illustration.
// They carry no text, so they work in both languages and at any size. Colours come from the CSS tokens.
import { italyMap } from './components.mjs';

const svg = body => `<svg class="fig-svg" viewBox="0 0 480 300" aria-hidden="true" focusable="false">${body}</svg>`;

// Corporate: phases of a site between approval and opening, with one deadline at risk, then regular checks while it runs.
function schedule() {
  const rows = [[50, 78], [86, 96], [116, 112], [190, 84], [238, 82]];
  const bars = rows.map(([x, w], i) => {
    const y = 58 + i * 42;
    return `<path class="f-line" d="M50 ${y + 6}H320"/><rect class="${i === 2 ? 'f-on' : 'f-mid'}" x="${x}" y="${y}" width="${w}" height="12"/>`;
  }).join('');
  const checks = [346, 376, 406, 436].map(x => `<circle class="f-node" cx="${x}" cy="148" r="5"/>`).join('');
  return svg(`<path class="f-edge" d="M50 34V262M320 34V262"/>${bars}<circle class="f-ring" cx="228" cy="148" r="15"/><circle class="f-on" cx="228" cy="148" r="4"/><path class="f-line2" d="M320 148H456"/>${checks}`);
}

// Security: incidents along a timeline, verified (filled) or not yet (hollow).
function events() {
  const pts = [[64, 60, 1], [98, 96, 1], [124, 44, 0], [170, 78, 1], [212, 130, 1], [232, 92, 1], [250, 164, 1], [272, 116, 0], [292, 70, 1], [344, 52, 1], [384, 104, 0], [416, 66, 1]];
  return svg(`<path class="f-edge" d="M40 236H440"/>${Array.from({ length: 11 }, (_, i) => `<path class="f-edge" d="M${40 + i * 40} 236v8"/>`).join('')}
    ${pts.map(([x, h, ok]) => `<path class="f-line2" d="M${x} 236V${236 - h + 7}"/><circle class="${ok ? 'f-on' : 'f-hollow'}" cx="${x}" cy="${236 - h}" r="6"/>`).join('')}`);
}

// Defence: a three-level supply chain in which several suppliers depend on the same one.
function chain() {
  const top = [240, 50];
  const mid = [[96, 146], [240, 146], [384, 146]];
  const low = [[50, 244], [126, 244], [240, 244], [354, 244], [430, 244]];
  const link = (a, b, on) => `<path class="${on ? 'f-link-on' : 'f-line2'}" d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}"/>`;
  const node = ([x, y], cls = 'f-node', r = 8) => `<circle class="${cls}" cx="${x}" cy="${y}" r="${r}"/>`;
  return svg([
    ...mid.map(m => link(top, m)),
    link(mid[0], low[0]), link(mid[0], low[1]), link(mid[2], low[3]), link(mid[2], low[4]),
    ...mid.map(m => link(m, low[2], true)),
    node(top, 'f-node', 11), ...mid.map(m => node(m)), ...low.map((l, i) => node(l, i === 2 ? 'f-on' : 'f-node')),
    `<circle class="f-ring" cx="240" cy="244" r="17"/>`,
  ].join(''));
}

const DRAW = { corporate: schedule, security: events, defence: chain };

function sectorDrawing(c, id) {
  return id === 'political' ? italyMap(c, { alt: '', className: 'map--fit' }) : DRAW[id]();
}

// The framed figure with its caption (sector pages).
export function sectorFigure(c, id) {
  return `<figure class="sfig">
    <div class="frame frame--fig" role="img" aria-label="${c.attr(c.t(`sectors.${id}.figAlt`))}">${sectorDrawing(c, id)}</div>
    <figcaption class="fig"><span class="mono">${c.t('sector.figure')}</span> ${c.t(`sectors.${id}.figCaption`)}</figcaption>
  </figure>`;
}
