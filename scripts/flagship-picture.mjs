// Draws the flagship picture, "The upgraded human at the end of 2026": every upgrade on the tree, placed
// where on (or off) a person it acts, with the stage it has reached.
//   node scripts/flagship-picture.mjs [out.png]     default docs/drafts/flagship-picture-2026-12-23.png (2160 by 2700)
//   node scripts/flagship-picture.mjs --table       prints the same 35 as a Markdown table, for a post that shows the picture
// Stages, years, counts and the headline sentence come from the record (site/src/data/tree.json and
// data/headline.json; run scripts/export.py first). This file supplies only the drawing: a short name, a
// place and, for some, a plain line taken from the entry's own description. It stops if an upgrade on the
// tree has no place here, or a place has no upgrade, so nothing can be dropped without notice.
// Needs `sharp` in site/node_modules (`npm ci` in site/). Modeled on The Belt Equation's solar-map.mjs.
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { readFileSync } from 'node:fs';
const sharp = createRequire(new URL('../site/', import.meta.url))('sharp');
const read = (f) => JSON.parse(readFileSync(new URL(`../${f}`, import.meta.url), 'utf8'));
const tree = read('site/src/data/tree.json'), head = read('data/headline.json');
const YEAR = '2026';

const W = 1080, H = 1350;
// The light theme of site/src/styles/skin.css ("Plate").
const C = { bg: '#f3eee3', soft: '#eae3d3', panel: '#faf6ed', text: '#1c1a16', text2: '#3a362f', muted: '#6e675b', accent: '#2e5f4b', sepia: '#8a5a2b', data: '#2f7f68' };
const SANS = "'Helvetica Neue', Helvetica, Arial, sans-serif", MONO = "Menlo, 'SF Mono', Consolas, monospace";
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const f1 = (v) => (+v).toFixed(1);
const T = (x, y, s, { size = 15, fill = C.text2, w = 400, a = 'start', font = SANS, ls = 0, halo = C.bg } = {}) =>
  `<text x="${f1(x)}" y="${f1(y)}" font-family="${font}" font-size="${size}" font-weight="${w}" text-anchor="${a}" letter-spacing="${ls}" fill="${fill}"${halo ? ` stroke="${halo}" stroke-width="4" stroke-linejoin="round" paint-order="stroke"` : ''}>${esc(s)}</text>`;
// The width of a line of text, near enough to place lines and to catch one that would run off the picture.
const wide = (s, size, bold) => [...s].reduce((n, ch) => n + (/[ilj'.,;]/.test(ch) ? 0.25 : /[ tfrI-]/.test(ch) ? 0.33 : /[mwMW]/.test(ch) ? 0.85 : /[A-Z]/.test(ch) ? 0.69 : 0.555), 0) * size * (bold ? 1.03 : 1);
const fits = (s, x, size, right) => { if (x + wide(s, size, true) > right) console.warn(`runs past ${right}: ${s}`); };

// Places. `at` is measured from the center of the magnified head (HEAD) or the top of the body (BODY).
const HEAD = { x: 540, y: 416, r: 188 }, BODY = { x: 540, y: 664 };
const PLACES = {
  // in the head, left column, top to bottom
  'link-scalp-headset-controls-a-device-without-surgery': { in: 'headL', at: [-62, -146], name: 'Headset that reads brain signals' },
  'mood-psychedelic-therapy-approved-for-prescription': { in: 'headL', at: [-58, -103], name: 'Psychedelic therapy' },
  'mind-drug-raises-a-measured-thinking-ability-in-healthy-adults': { in: 'headL', at: [-88, -72], name: 'A pill that makes you think better' },
  'link-brain-implant-turns-intended-speech-into-text': { in: 'headL', at: [-32, -56], name: 'Attempted speech turned to text' },
  'mood-brain-implant-lifts-severe-depression': { in: 'headL', at: [-70, -36], name: 'Implant for severe depression' },
  'senses-gene-therapy-restores-sight-in-an-inherited-blindness': { in: 'headL', at: [-116, 0], name: 'Gene therapy for inherited blindness' },
  'senses-implant-restores-sight-to-a-blind-person': { in: 'headL', at: [-101, 9], name: 'Eye implant for blindness', after: '; since withdrawn' },
  'mood-closed-loop-implant-detects-and-corrects-a-mood-state': { in: 'headL', at: [-46, -14], name: 'Implant that senses and lifts mood' },
  'mood-treatment-removes-a-specific-fear-memory': { in: 'headL', at: [-22, 14], name: 'Removing one fear memory' },
  // in the head, right column
  'mind-electrical-stimulation-improves-learning-in-healthy-adults': { in: 'headR', at: [24, -152], name: 'Current that speeds up learning', after: '; disputed' },
  'link-wired-brain-implant-controls-a-cursor': { in: 'headR', at: [2, -112], name: 'Wired implant that moves a cursor' },
  'link-brain-implant-gives-a-person-touch-from-a-robotic-hand': { in: 'headR', at: [38, -104], name: 'Feeling through a robot hand' },
  'link-brain-link-carries-more-information-than-speech': { in: 'headR', at: [76, -86], name: 'Brain link faster than speech' },
  'link-wireless-brain-implant-controls-a-computer': { in: 'headR', at: [-8, -66], name: 'Wireless brain chip' },
  'senses-implant-in-the-visual-cortex-gives-sight-without-eyes': { in: 'headR', at: [111, -14], name: 'Sight without eyes, by implant' },
  'mind-brain-implant-improves-memory-recall-in-a-person': { in: 'headR', at: [22, 4], name: 'Implant that improves memory' },
  'senses-cochlear-implant-gives-a-deaf-person-hearing': { in: 'headR', at: [40, 48], name: 'Cochlear implant for hearing' },
  'senses-gene-therapy-restores-hearing-in-a-child-born-deaf': { in: 'headR', at: [28, 64], name: 'Gene therapy for inherited deafness' },
  // on the body, left column
  'lifespan-a-drug-clears-aged-cells-from-a-persons-body': { in: 'bodyL', at: [-70, 92], name: 'Drug that clears aged cells', line: 'Tried in people with kidney disease', whole: true },
  'lifespan-organ-from-a-gene-edited-pig-keeps-a-person-alive': { in: 'bodyL', at: [9, 130], name: 'Organ from a gene-edited pig', line: "A man lived two months on a pig's heart" },
  'senses-device-gives-a-person-a-new-sense': { in: 'bodyL', at: [-34, 206], name: 'A new sense', line: 'A belt that lets you feel which way is north' },
  'movement-prosthetic-arm-moves-by-thought-and-feeds-back-touch': { in: 'bodyL', at: [-103, 254], name: 'Artificial hand that can feel', line: "Sends touch back into the wearer's nerves" },
  'movement-powered-exoskeleton-lets-a-paralysed-person-walk': { in: 'bodyL', at: [-51, 348], name: 'Powered suit for walking', line: 'A motorized frame swings the legs' },
  'lifespan-a-drug-adds-healthy-years-to-a-life': { in: 'bodyL', at: [-57, 418], name: 'Drug that adds healthy years', line: 'Works in mice; not shown in people', whole: true },
  // on the body, right column
  'lifespan-partially-resetting-cells-reverses-ageing-in-an-animal': { in: 'bodyR', at: [70, 92], name: 'Resetting cells to a younger state', line: "Now being tested in a few people's eyes", whole: true },
  'movement-bone-anchored-prosthetic-limb-with-nerve-control': { in: 'bodyR', at: [73, 152], name: 'Artificial limb fixed to the bone', line: "Controlled by the wearer's nerves and muscles" },
  'movement-spinal-implant-lets-a-paralysed-person-walk-again': { in: 'bodyR', at: [0, 190], name: 'Spinal implant for walking', line: 'Paralyzed people took steps on their own legs' },
  'lifespan-lab-grown-organ-works-in-a-person-for-a-year': { in: 'bodyR', at: [0, 236], name: 'Lab-grown organ', line: "Bladders grown from patients' own cells" },
  'movement-gene-therapy-builds-stronger-muscle-in-a-healthy-body': { in: 'bodyR', at: [31, 312], name: 'Gene therapy for more muscle', line: 'Worked in mice and monkeys' },
  // not in or on a living adult
  'inheritance-baby-born-with-donor-mitochondria': { in: 'birth', name: 'Baby with donor mitochondria' },
  'inheritance-embryos-chosen-by-a-genetic-score-for-traits': { in: 'birth', name: 'Embryos picked for traits' },
  'inheritance-child-born-from-a-gene-edited-embryo': { in: 'birth', name: 'Gene-edited babies' },
  'inheritance-mammal-carried-to-birth-in-an-artificial-womb': { in: 'birth', name: 'Birth from an artificial womb' },
  'mind-ai-assistant-used-daily-by-most-adults-in-a-country': { in: 'outside', name: 'Always-on AI assistant' },
  'link-uploaded-animal-brain-reproduces-what-it-learned': { in: 'outside', name: 'Uploaded animal brain' },
};
const ups = tree.upgrades.filter((u) => u.status !== 'superseded');
const missing = ups.filter((u) => !PLACES[u.id]).map((u) => u.id), extra = Object.keys(PLACES).filter((id) => !ups.some((u) => u.id === id));
if (missing.length || extra.length) { console.error('no place drawn for:', missing, '\nnot on the tree:', extra); process.exit(1); }
if (ups.length !== head.headline.total) { console.error('tree and headline file disagree'); process.exit(1); }
const items = Object.entries(PLACES).map(([id, p]) => ({ ...p, u: ups.find((u) => u.id === id) }));
const group = (k) => items.filter((i) => i.in === k);
const year = (u) => (u.stage_reached_on || '').slice(0, 4);
// A stage in wide use is dated by the count that showed it (a survey, a sales figure), not by an event, so it
// reads "by 2019" and is never called new.
const isNew = (u) => year(u) === YEAR && u.stage !== 'in-wide-use';

// The mark for each stage: hollow until a person has had it, then filled, darker and ringed as use widens.
function mark(rank, x, y, r = 5.4) {
  const c = (rr, fill, extra = '') => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(rr)}" fill="${fill}" ${extra}/>`;
  if (rank === 0) return c(r, C.bg, `stroke="${C.text2}" stroke-width="1.4" stroke-dasharray="2.2 2"`);
  if (rank === 1) return c(r, C.bg, `stroke="${C.data}" stroke-width="2"`);
  if (rank === 2) return c(r, '#8dbcab', `stroke="${C.accent}" stroke-width="1.4"`);
  if (rank === 3) return c(r + 0.6, C.data, `stroke="${C.bg}" stroke-width="1"`);
  return c(r + 4, C.bg, `stroke="${C.data}" stroke-width="1.8"`) + c(r + 0.8, C.data);
}
const stageLine = (i) => i.u.stage_label + (isNew(i.u) ? `, new in ${YEAR}` : year(i.u) ? (i.u.stage === 'in-wide-use' ? ` by ${year(i.u)}` : `, ${year(i.u)}`) : '') + (i.after || '');
const stageText = (i, x, y, size, halo) => T(x, y, stageLine(i), { size, w: isNew(i.u) ? 700 : 400, fill: isNew(i.u) ? C.sepia : C.muted, halo });

if (process.argv[2] === '--table') {
  const WHERE = { headL: 'In the head', headR: 'In the head', bodyL: 'On the body', bodyR: 'On the body', birth: 'Before birth', outside: 'Outside the body' };
  let last = '';
  console.log('| On the picture | The upgrade | Stage |\n|---|---|---|');
  for (const i of items) {
    if (WHERE[i.in] !== last) console.log(`| **${(last = WHERE[i.in])}** | | |`);
    console.log(`| ${i.name} | [${i.u.name}](${i.u.path}) | ${stageLine(i)} |`);
  }
  process.exit(0);
}

// ---- the magnified head: a plain profile, facing left ----
const g = (o, s) => `<g transform="translate(${o.x} ${o.y})">${s}</g>`;
const ink = (w = 1.6, o = 1) => `fill="none" stroke="${C.text}" stroke-width="${w}" stroke-opacity="${o}" stroke-linecap="round" stroke-linejoin="round"`;
const PROFILE = 'M 74,200 C 68,150 82,118 106,90 C 142,48 152,-10 134,-62 C 112,-125 45,-158 -20,-153 C -85,-147 -122,-106 -127,-56 C -128,-42 -124,-32 -129,-17 C -135,3 -153,24 -157,36 C -158,44 -149,47 -141,49 C -139,57 -146,62 -147,69 C -147,75 -141,77 -139,79 C -143,84 -144,91 -137,95 C -134,104 -139,111 -131,121 C -119,133 -92,128 -70,122 C -56,140 -54,170 -58,200 Z';
const BRAIN = 'M -106,-52 C -110,-97 -62,-133 -5,-133 C 60,-135 114,-97 121,-46 C 125,-12 110,13 86,18 C 62,23 42,18 22,25 C -6,36 -42,34 -58,16 C -66,4 -62,-9 -73,-15 C -93,-18 -105,-31 -106,-52 Z';
const folds = ['M 22,-132 C 10,-108 26,-92 14,-68 C 8,-52 14,-42 4,-30', 'M -58,-14 C -34,-34 -10,-24 14,-30 C 40,-36 58,-48 82,-46', 'M -30,-129 C -40,-112 -24,-98 -34,-80', 'M -92,-88 C -74,-84 -66,-92 -54,-84 C -46,-78 -52,-66 -62,-62', 'M -102,-50 C -86,-54 -80,-44 -62,-48', 'M 52,-122 C 46,-104 60,-92 52,-76', 'M 84,-104 C 76,-92 90,-80 82,-64', 'M 120,-52 C 106,-50 100,-58 88,-52', 'M -44,2 C -20,-10 8,6 34,-8 C 56,-18 74,-8 92,-16'];
const headArt = `<path d="${PROFILE}" fill="${C.soft}" stroke="${C.text}" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M 30,25 C 34,60 30,100 44,150" ${ink(9, 0.12)}/><ellipse cx="80" cy="36" rx="34" ry="18" fill="#cfe0d6" stroke="${C.text}" stroke-width="1.1" stroke-opacity="0.6"/>${[-10, 0, 10].map((d) => `<path d="M ${54},${36 + d * 0.8} Q 80,${32 + d} 106,${36 + d * 0.8}" ${ink(0.8, 0.35)}/>`).join('')}
<path d="${BRAIN}" fill="#cfe0d6" stroke="${C.text}" stroke-width="1.4"/>${folds.map((d) => `<path d="${d}" ${ink(1.2, 0.34)}/>`).join('')}
<path d="M -131,-6 Q -112,-18 -94,-2 M -128,2 Q -114,16 -96,8" ${ink(1.4)}/><path d="M -126,-26 Q -112,-34 -94,-26" ${ink(1.8, 0.7)}/>
<path d="M 24,86 C 12,72 8,46 24,38 C 44,28 60,44 54,62 C 50,74 40,76 38,86 C 36,96 26,96 24,86 Z" fill="${C.soft}" stroke="${C.text}" stroke-width="1.4"/>
<path d="M -139,80 Q -124,82 -114,78" ${ink(1.4)}/><path d="M -126,-62 C -112,-128 -62,-160 -14,-156 C 10,-154 22,-152 34,-150" fill="none" stroke="${C.accent}" stroke-width="3" stroke-opacity="0.55"/>`;

// ---- the body: a plain front-facing outline, drawn from rounded limbs so that one line runs around it all ----
const SHAPES = (stroke, grow, fill = stroke) => {
  const l = (d, w) => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w + grow * 2}" stroke-linecap="round" stroke-linejoin="round"/>`;
  return `<ellipse cx="0" cy="30" rx="${22 + grow}" ry="${28 + grow}" fill="${fill}"/>` + l('M 0,52 L 0,84', 20)
    + `<path d="M -11,74 C -24,86 -52,86 -60,104 C -58,138 -45,168 -42,202 C -42,222 -47,236 -46,258 L 46,258 C 47,236 42,222 42,202 C 45,168 58,138 60,104 C 52,86 24,86 11,74 Z" fill="${fill}" stroke="${stroke}" stroke-width="${grow * 2}" stroke-linejoin="round"/>`
    + [-1, 1].map((s) => l(`M ${s * 57},106 L ${s * 80},178`, 22) + l(`M ${s * 80},178 L ${s * 99},240`, 17) + `<ellipse cx="${s * 104}" cy="256" rx="${9 + grow}" ry="${14 + grow}" transform="rotate(${s * -14} ${s * 104} 256)" fill="${fill}"/>`
      + `<path d="M ${s * 46},250 C ${s * 50},292 ${s * 46},326 ${s * 44},346 C ${s * 47},374 ${s * 42},408 ${s * 40},436 L ${s * 23},436 C ${s * 21},404 ${s * 17},374 ${s * 18},346 C ${s * 16},318 ${s * 8},290 ${s * 5},256 Z" fill="${fill}" stroke="${stroke}" stroke-width="${grow * 2}" stroke-linejoin="round"/>` + l(`M ${s * 32},441 L ${s * 41},446`, 15)).join('');
};
const joint = (x, y, r = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.panel}" stroke="${C.text}" stroke-width="1.5"/>`;
const bodyArt = `<g opacity="0.55">${SHAPES('#d3e2d6', 15)}</g>${SHAPES(C.text, 1.6)}${SHAPES(C.soft, 0)}
<path d="M 0,86 L 0,232" ${ink(4, 0.28)} stroke-dasharray="1 6"/><rect x="-5" y="178" width="10" height="24" rx="3" fill="#8dbcab" stroke="${C.accent}" stroke-width="1.2"/>
<path d="M 9,146 C -8,132 -4,118 5,120 C 8,120 9,123 10,125 C 13,119 23,119 23,128 C 23,136 15,141 9,146 Z" fill="#cfe0d6" stroke="${C.text}" stroke-width="1.3"/>
<path d="M -11,228 Q 0,222 11,228 Q 13,240 0,246 Q -13,240 -11,228 Z" fill="#cfe0d6" stroke="${C.text}" stroke-width="1.3"/>
<path d="M -42,206 Q 0,218 42,206" fill="none" stroke="${C.accent}" stroke-width="6"/>${[-26, -13, 13, 26].map((x) => `<circle cx="${x}" cy="${211}" r="1.7" fill="${C.bg}"/>`).join('')}
<path d="M -83,188 L -99,240" stroke="${C.panel}" stroke-width="17" stroke-linecap="butt"/><path d="M -90.5,186 L -107,238 M -75,191 L -91,243 M -92,196 L -77,200 M -97,212 L -82,216 M -102,228 L -87,232" ${ink(1.4)}/><path d="M -110,262 L -112,272 M -104,265 L -105,276 M -98,263 L -98,273" ${ink(1.4)}/>${joint(-81, 184)}
<path d="M 62,121 L 78,171" ${ink(5, 0.9)}/><path d="M 62,121 L 78,171" fill="none" stroke="${C.panel}" stroke-width="2.4"/><path d="M 81,186 L 97,238 M 74,181 L 88,177" ${ink(1.5)}/>
<path d="M -50,262 L -51,348 L -47,436 M -50,268 L -12,268 M -51,300 L -12,300 M -51,386 L -18,386 M -47,440 L -30,452" ${ink(2.6)}/>${joint(-50, 264)}${joint(-51, 348, 5)}${joint(-47, 438)}
<path d="M 20,276 Q 14,308 26,338 M 31,274 Q 25,308 32,338 M 41,280 Q 40,310 38,336" ${ink(1.3, 0.5)}/>`;

// ---- labels and their lines ----
let lines = '', dots = '', labels = '';
const column = (list, origin, x, y0, step, side, big) => list.forEach((i, n) => {
  const px = origin.x + i.at[0], py = origin.y + i.at[1], y = y0 + n * step, size = big ? 17.6 : 16.4;
  [[i.name, size], [stageLine(i), 15.2], [i.line || '', 15]].forEach(([t, z]) => fits(t, x, z, side === 'L' ? (big ? 350 : 338) : 1042));
  const ex = side === 'L' ? x + wide(i.name, size, true) + 9 : x - 7;
  const elbow = side === 'L' ? Math.max(ex + 6, 334) : x - 14;
  lines += `<path d="M ${f1(ex)},${f1(y - 5)} L ${f1(elbow)},${f1(y - 5)} L ${f1(px)},${f1(py)}" fill="none" stroke="${isNew(i.u) ? C.sepia : C.muted}" stroke-width="${isNew(i.u) ? 1.3 : 1}" stroke-opacity="${isNew(i.u) ? 0.95 : 0.7}"/>`;
  dots += mark(i.u.stage_rank, px, py);
  labels += T(x, y, i.name, { size, w: 700, fill: isNew(i.u) ? C.sepia : C.text }) + stageText(i, x, y + 18, 15.2, C.bg);
  if (i.line) labels += T(x, y + 36, i.line, { size: 15, fill: C.text2 });
});
column(group('headL'), HEAD, 40, 240, 46, 'L');
column(group('headR'), HEAD, 750, 240, 46, 'R');
column(group('bodyL'), BODY, 40, 698, 75, 'L', true);
column(group('bodyR'), BODY, 700, 706, 88, 'R', true);

// ---- the panels under the figure ----
const PY = 1156, PH = 132;
const box = (x, w) => `<rect x="${x}" y="${PY}" width="${w}" height="${PH}" rx="4" fill="${C.panel}" stroke="${C.text}" stroke-opacity="0.24"/>`;
let panels = box(40, 636) + T(56, PY + 27, 'Before birth', { size: 16.5, w: 700, fill: C.accent, halo: false }) + box(692, 348) + T(708, PY + 27, 'Outside the body', { size: 16.5, w: 700, fill: C.accent, halo: false });
const cell = (i, x, y) => { panels += mark(i.u.stage_rank, x, y - 5) + T(x + 18, y, i.name, { size: 16, w: 700, fill: isNew(i.u) ? C.sepia : C.text, halo: false }) + stageText(i, x + 18, y + 18, 14.6, false); };
group('birth').forEach((i, n) => cell(i, 66 + (n % 2) * 310, PY + 57 + Math.floor(n / 2) * 44));
group('outside').forEach((i, n) => cell(i, 718, PY + 57 + n * 44));

// ---- the ladder of five stages, with how many upgrades sit on each ----
let key = '', kx = 47;
tree.stages.forEach((s) => {
  const n = head.by_stage.find((b) => b.key === s.key).count, t = `${n} ${s.label.toLowerCase()}`;
  key += mark(s.rank, kx, 170) + T(kx + 16, 175, t, { size: 15.6, w: 600, fill: C.text });
  kx += wide(t, 15.6, true) + 62;
});
const longDate = (iso) => { const d = new Date(`${iso}T12:00:00Z`), n = d.getUTCDate(), th = n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th'; return `${d.toLocaleString('en-US', { month: 'long', timeZone: 'UTC' })} ${n}${th}, ${d.getUTCFullYear()}`; };
const inHead = group('headL').length + group('headR').length, small = { x: BODY.x, y: BODY.y + 30 };
const rule = (y) => `<path d="M 40,${y} H 1040 M 40,${y + 4} H 1040" stroke="${C.text}" stroke-opacity="0.24" stroke-width="0.8"/>`;
const words = ['none', 'one', 'two', 'three', 'four', 'five', 'six'], fresh = ups.filter(isNew).length;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W * 2}" height="${H * 2}" viewBox="0 0 ${W} ${H}">
<defs><clipPath id="lens"><circle r="${HEAD.r - 1}"/></clipPath></defs>
<rect width="${W}" height="${H}" fill="${C.bg}"/>${rule(20)}
${T(40, 56, 'THE UPGRADE TREE', { size: 16, w: 600, ls: 3, fill: C.accent })}${T(1040, 56, 'theupgradetree.com', { size: 16, font: MONO, a: 'end' })}
${T(39, 104, `The upgraded human at the end of ${YEAR}`, { size: 46, w: 700, fill: C.text, ls: -1 })}
${T(40, 135, `${head.headline.words}.`, { size: 17.5 })}
${key}
<path d="M ${small.x - 25},${small.y - 8} L ${HEAD.x - 122},${HEAD.y + 143} M ${small.x + 25},${small.y - 8} L ${HEAD.x + 122},${HEAD.y + 143}" ${ink(1, 0.45)} stroke-dasharray="2 4"/>
<circle cx="${HEAD.x}" cy="${HEAD.y}" r="${HEAD.r}" fill="${C.panel}"/>${g(HEAD, `<g clip-path="url(#lens)">${headArt}</g>`)}
<circle cx="${HEAD.x}" cy="${HEAD.y}" r="${HEAD.r}" fill="none" stroke="${C.text}" stroke-opacity="0.55" stroke-width="1.4"/>
${g(BODY, bodyArt)}<ellipse cx="${small.x}" cy="${small.y}" rx="31" ry="37" ${ink(1.2, 0.55)}/>
${lines}${dots}${labels}
<rect x="${HEAD.x - 112}" y="${HEAD.y + HEAD.r + 7}" width="224" height="23" fill="${C.bg}"/>${T(HEAD.x, HEAD.y + HEAD.r + 24, `${inHead} of the ${ups.length} act in the head`, { size: 15.5, w: 700, fill: C.accent, a: 'middle' })}
${panels}
${T(40, 1310, `Brown marks the ${words[fresh] || fresh} that moved up a stage in ${YEAR}. Each year is when the record first shows that stage. The body's pale edge marks what acts all through it.`, { size: 14, fill: C.muted })}
${T(40, 1328, `Places inside the head are approximate. The list is chosen examples, not every possible change. News last read ${longDate(tree.last_checked.date)}.`, { size: 14, fill: C.muted })}
</svg>`;
const out = process.argv[2] || fileURLToPath(new URL('../docs/drafts/flagship-picture-2026-12-23.png', import.meta.url));
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out);
console.log('wrote', out);
