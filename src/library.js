(() => {
'use strict';
const el = id => document.getElementById(id);
const data = JSON.parse(el('data').textContent);
const code = data.edition;
const gh = 'https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub';
const wiki = gh + '/blob/wiki-' + code + '/';
const raw = 'https://raw.githubusercontent.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/wiki-' + code + '/';
const sourceRepo = 'https://github.com/eigenlabs-yukon-staging/binary-field-discrete-log';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link = (url, label) => /^(https:\/\/|#)/.test(url) ? '<a href="' + esc(url) + '"' + (url.startsWith('https://') ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + esc(label) + '</a>' : esc(label);
const norm = t => String(t ?? '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const tname = id => data.topics[id]?.title || id;

function renderInline(s) {
  let out = esc(s);
  out = out.replace(/`([^`]+)`/g, '<code>$1</code>');
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g, (_, lbl, u) => '<a href="' + u + '" target="_blank" rel="noopener noreferrer">' + lbl + '</a>');
  out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, lbl, p) => {
    const clean = p.replace(/^\.\.\//, '').replace(/^\.\//, '');
    if (clean.startsWith('papers/') && clean.endsWith('.md')) return '<a href="#p/' + clean.slice(7, -3) + '">' + lbl + '</a>';
    if (clean.startsWith('concepts/') && clean.endsWith('.md')) return '<a href="#c/' + clean.slice(9, -3) + '">' + lbl + '</a>';
    if (clean.startsWith('leads/') && clean.endsWith('.md')) return '<a href="#q/' + clean.slice(6, -3) + '">' + lbl + '</a>';
    if (clean.startsWith('negatives/') && clean.endsWith('.md')) return '<a href="#n/' + clean.slice(10, -3) + '">' + lbl + '</a>';
    if (clean.startsWith('submissions/') && clean.endsWith('.md')) return '<a href="#s/' + clean.slice(12, -3) + '">' + lbl + '</a>';
    if (clean.startsWith('overview/') && clean.endsWith('.md')) return '<a href="#o/' + clean.slice(9, -3) + '">' + lbl + '</a>';
    if (clean === 'COMMONS.md') return '<a href="#o/commons-contract">' + lbl + '</a>';
    return '<a href="' + esc(wiki + clean) + '" target="_blank" rel="noopener noreferrer">' + lbl + '</a>';
  });
  return out;
}

function renderMd(md) {
  if (!md) return '';
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  let html = '', i = 0, firstH1Skipped = false;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    if (line.startsWith('```')) {
      const buf = []; i++;
      while (i < lines.length && !lines[i].startsWith('```')) { buf.push(lines[i]); i++; }
      i++;
      html += '<pre><code>' + esc(buf.join('\n')) + '</code></pre>';
      continue;
    }
    const hm = line.match(/^(#{1,3})\s+(.*)$/);
    if (hm) {
      const lvl = hm[1].length;
      if (lvl === 1 && !firstH1Skipped) { firstH1Skipped = true; i++; continue; }
      html += '<h' + Math.min(lvl + 1, 4) + '>' + renderInline(hm[2]) + '</h' + Math.min(lvl + 1, 4) + '>';
      i++; continue;
    }
    if (line.startsWith('>')) {
      const buf = [];
      while (i < lines.length && lines[i].startsWith('>')) { buf.push(lines[i].replace(/^>\s?/, '')); i++; }
      html += '<blockquote><p>' + renderInline(buf.join(' ')) + '</p></blockquote>';
      continue;
    }
    if (line.includes('|') && i + 1 < lines.length && /^\s*\|?[\s:-]+\|[\s|:-]*$/.test(lines[i + 1])) {
      const splitRow = r => r.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => c.trim());
      const headers = splitRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].includes('|') && lines[i].trim()) { rows.push(splitRow(lines[i])); i++; }
      html += '<table><thead><tr>' + headers.map(h => '<th>' + renderInline(h) + '</th>').join('') + '</tr></thead><tbody>' +
        rows.map(r => '<tr>' + r.map(c => '<td>' + renderInline(c) + '</td>').join('') + '</tr>').join('') + '</tbody></table>';
      continue;
    }
    if (/^\s*[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) { items.push(lines[i].replace(/^\s*[-*]\s+/, '')); i++; }
      html += '<ul>' + items.map(it => '<li>' + renderInline(it) + '</li>').join('') + '</ul>';
      continue;
    }
    if (/^\s*\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) { items.push(lines[i].replace(/^\s*\d+\.\s+/, '')); i++; }
      html += '<ol>' + items.map(it => '<li>' + renderInline(it) + '</li>').join('') + '</ol>';
      continue;
    }
    const pbuf = [];
    while (i < lines.length && lines[i].trim() && !lines[i].startsWith('#') && !lines[i].startsWith('```') && !lines[i].startsWith('>') && !/^\s*[-*]\s+/.test(lines[i]) && !/^\s*\d+\.\s+/.test(lines[i])) {
      if (lines[i].includes('|') && i + 1 < lines.length && /^\s*\|?[\s:-]+\|[\s|:-]*$/.test(lines[i + 1])) break;
      pbuf.push(lines[i].trim());
      i++;
    }
    html += '<p>' + renderInline(pbuf.join(' ')) + '</p>';
  }
  return html;
}

const index = new Map();
const rtype = r => ({s:'Submission', p:'Paper', c:'Concept', q:'Open lead', n:'Negative result', o:'Overview'}[r.kind]);
const record = (kind, id, fields, sub) => {
  const key = kind + '/' + id;
  const rec = {kind, key, ...fields, sub, concepts: fields.concepts || []};
  rec.search = norm([key, rtype(rec), fields.title, fields.id, fields.short_id, fields.summary, fields.mechanism, fields.hypothesis, fields.relevance, fields.venue, fields.authors, fields.runtime_exact, fields.memory_exact, ...(fields.concepts || []).map(tname)].flat().filter(Boolean).join(' '));
  index.set(key, rec);
};

for (const s of data.submissions.slice().reverse()) {
  record('s', s.short_id, s, '(' + s.runtime_exact + ', ' + s.memory_exact + ')');
}
for (const q of data.questions) record('q', q.id, q, q.state);
for (const n of data.negatives) record('n', n.id, n, 'Refuted');
for (const [id, c] of Object.entries(data.topics)) record('c', id, {...c, concepts: [id]}, 'Concept');
for (const p of data.papers.slice().sort((a, b) => b.year - a.year || a.title.localeCompare(b.title))) record('p', p.id, p, String(p.year));
for (const o of data.overviews) record('o', o.id, o, 'Overview');

const records = Array.from(index.values());
const frontierSubs = data.submissions.filter(s => s.on_frontier);
const cats = [
  ['', 'All records'],
  ['frontier', 'Pareto frontier'],
  ['s', 'All submissions'],
  ['p', 'Papers'],
  ['c', 'Concepts'],
  ['q', 'Open leads'],
  ['n', 'Negative results'],
  ['o', 'Overview & contract']
];
const option = ([v, n]) => '<option value="' + esc(v) + '">' + esc(n) + '</option>';
el('kind').innerHTML = cats.map(option).join('');
el('topic').innerHTML = [['', 'All concepts'], ...Object.entries(data.topics).map(([id, o]) => [id, o.title]).sort((a, b) => a[1].localeCompare(b[1]))].map(option).join('');

const countLabel = n => n + (n === 1 ? ' record' : ' records');
const active = () => location.hash.slice(1) || 'home';
const matches = (r, k, t, terms) =>
  (!k || r.kind === k || (k === 'frontier' && r.kind === 's' && r.on_frontier)) &&
  (!t || r.concepts.includes(t)) &&
  terms.every(term => r.search.includes(term));

function highlight(align = false) {
  const old = el('list').querySelector('[aria-current]');
  if (old) old.removeAttribute('aria-current');
  const r = index.get(active());
  if (!r) return;
  const a = el('result-' + r.key);
  if (a) {
    a.setAttribute('aria-current', 'page');
    if (align) a.scrollIntoView({block: 'nearest'});
  }
}

function filter() {
  const k = el('kind').value, t = el('topic').value, terms = norm(el('search').value).split(/\s+/).filter(Boolean);
  const hits = records.filter(r => matches(r, k, t, terms));
  if (terms.length === 1 && terms[0].length >= 4) {
    const key = terms[0];
    const rank = r => (r.short_id === key || r.id === key) ? 0 : (String(r.id || '').startsWith(key) ? 1 : 2);
    hits.sort((a, b) => rank(a) - rank(b));
  }
  el('count').textContent = countLabel(hits.length);
  el('list').innerHTML = hits.map(r =>
    '<a class="entry" id="result-' + esc(r.key) + '" href="#' + esc(r.key) + '">' +
    '<span class="meta"><span>' + esc(rtype(r)) + '</span><span>' + esc(r.sub) + '</span></span>' +
    '<strong>' + esc(r.title) + '</strong></a>'
  ).join('') || '<div class="empty">No matches. Try a shorter phrase, clear a filter, or press Reset.</div>';
  el('list').scrollTop = 0;
  highlight();
}

const mobile = matchMedia('(max-width:775px)');
function browse(open, focus = false) {
  const shown = open && mobile.matches;
  document.body.classList.toggle('open', shown);
  el('libraryBtn').setAttribute('aria-expanded', String(shown));
  el('libraryBtn').textContent = shown ? 'Close' : 'Browse';
  if (focus) el(open ? 'search' : 'article').focus({preventScroll: true});
}
function reset(kind = '') {
  el('search').value = '';
  el('topic').value = '';
  el('kind').value = kind;
  filter();
  browse(true, true);
}
el('clear').onclick = () => reset();
el('kind').onchange = el('topic').onchange = el('search').oninput = filter;
el('libraryBtn').onclick = () => browse(!document.body.classList.contains('open'), true);
mobile.addEventListener('change', () => browse(false));
document.addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === '/' && !e.target.closest('input,select,textarea,[contenteditable]')) {
    e.preventDefault(); browse(true, true); el('search').select();
  }
  if (e.key === 'Escape' && document.body.classList.contains('open')) browse(false, true);
  if (e.key === 'Enter' && e.target === el('search')) el('list').querySelector('a')?.click();
});
document.addEventListener('click', ev => {
  const a = ev.target.closest('a[href^="#"]');
  if (!a || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
  if (a.getAttribute('href') === '#article') { ev.preventDefault(); browse(false, true); return; }
  ev.preventDefault();
  const target = a.getAttribute('href');
  if (location.hash !== target) history.pushState(null, '', target);
  show();
});

const menu = items => items.length ? '<div class="menu">' + items.join('') + '</div>' : '';
const route = (url, title, desc) => '<a class="route" href="' + esc(url) + '"><span><strong>' + esc(title) + '</strong><span class="muted">' + esc(desc) + '</span></span></a>';
const brief = r => r.kind === 's'
  ? r.short_id + ' · T=' + r.runtime_exact + ', S=' + r.memory_exact + ' · ' + r.status + ' (' + r.promotion_status + ')'
  : r.kind === 'p' ? r.authors.slice(0, 3).join(', ') + (r.authors.length > 3 ? ' et al.' : '') + ' · ' + r.year
  : r.kind === 'q' ? r.state
  : r.kind === 'n' ? 'Refuted / obstruction'
  : r.kind === 'o' ? 'Overview' : 'Concept';
const routes = arr => menu(arr.filter(Boolean).map(r => route('#' + r.key, r.title, brief(r))));
const section = (title, list) => list.length ? '<h2>' + esc(title) + '</h2>' + routes(list) : '';
const pills = ids => ids && ids.length ? '<div class="pills">' + ids.map(id => '<a class="pill" href="#c/' + esc(id) + '">' + esc(tname(id)) + '</a>').join('') + '</div>' : '';
const actions = arr => '<div class="actions">' + arr.join('') + '</div>';

function foot() {
  return '<footer class="foot">' +
    '<p>Independent, AI-assisted Research Commons synthesis for <code>' + esc(data.challenge) + '</code>. Snapshot captured ' + esc(data.snapshot) + ' (' + data.memberCount + ' signed members). Verify claims against primary papers and ' + link(sourceRepo, 'challenge rules') + '.</p>' +
    '<p>' + [
      link(gh + '/tree/wiki-' + code, 'Markdown wiki ↗'),
      link(gh + '/tree/edition-' + code, 'Signed edition ' + code + ' ↗'),
      link(raw + 'data/semantic-graph.jsonld', 'JSON-LD ↗'),
      link(raw + 'data/bibliography.bib', 'BibTeX ↗'),
      link(raw + 'data/bibliography.csl.json', 'CSL JSON ↗'),
      link(raw + 'inventory.json', 'Inventory ↗')
    ].join(' ') + '</p>' +
    '<details><summary>Verify this snapshot (edition ' + esc(code) + ')</summary>' +
    '<p>Every file embedded in this offline reader was hash-checked against both <code>wiki-' + esc(code) + '</code> and the signed <code>edition-' + esc(code) + '</code> approval statement. See ' + link('#o/commons-contract', 'COMMONS.md') + ' for the offline verification recipe.</p>' +
    '<p>Collection</p><p class="ident">' + esc(data.collection) + '</p>' +
    '<p>Edition</p><p class="ident">' + esc(data.digest) + '</p>' +
    '<p>Approval</p><p class="ident">' + esc(data.approval) + '</p>' +
    '<p>Inventory</p><p class="ident">' + esc(data.inventory) + '</p>' +
    '</details></footer>';
}

let showLeads = false;
function plotPareto() {
  const pane = el('drawing');
  if (!pane || !pane.clientWidth) return;
  const w = pane.clientWidth, h = w < 480 ? 235 : 265;
  const l = 58, r = w - 24, t = 22, b = h - 40;
  const xMin = 3.5, xMax = 9.5, yMin = 9.2, yMax = 14.5;
  const sx = s => l + (r - l) * (s - xMin) / (xMax - xMin);
  const sy = rt => b - (rt - yMin) / (yMax - yMin) * (b - t);

  const svg = ['<svg viewBox="0 0 ' + w + ' ' + h + '" role="group" aria-label="Pareto frontier of runtime exponent versus memory exponent. Lower and left is better.">'];
  for (let y = 10; y <= 14; y++) {
    svg.push('<path d="M' + l + ' ' + sy(y) + 'H' + r + '" stroke="#28514e" stroke-width="1"/>');
    svg.push('<text x="' + (l - 10) + '" y="' + (sy(y) + 4) + '" text-anchor="end">n^' + y + '</text>');
  }
  for (let x = 4; x <= 9; x++) {
    svg.push('<path d="M' + sx(x) + ' ' + t + 'V' + b + '" stroke="#1d4443" stroke-width="1" stroke-dasharray="2 3"/>');
    svg.push('<text x="' + sx(x) + '" y="' + (b + 17) + '" text-anchor="middle">n^' + x + '</text>');
  }
  svg.push('<text class="axis" x="' + ((l + r) / 2) + '" y="' + (h - 5) + '" text-anchor="middle">Peak working space exponent S (lower is better → left)</text>');

  const fr = frontierSubs.slice().sort((a, b2) => a.memory_num - b2.memory_num);
  if (fr.length) {
    let d = 'M' + sx(fr[0].memory_num) + ' ' + sy(yMax) + ' V' + sy(fr[0].runtime_num);
    for (let i = 1; i < fr.length; i++) d += ' H' + sx(fr[i].memory_num) + ' V' + sy(fr[i].runtime_num);
    d += ' H' + sx(xMax);
    svg.push('<path d="' + d + ' V' + sy(yMax) + ' Z" fill="#b0f1c3" opacity=".07"/>');
    svg.push('<path d="' + d + '" fill="none" stroke="#9fe4ba" stroke-width="2.2" stroke-linejoin="round"/>');
  }

  const pts = [];
  data.submissions.forEach(s => {
    const isOurs = s.runtime_exact === '127/12' && s.memory_exact === '25/3';
    pts.push({
      href: '#s/' + s.short_id,
      x: s.memory_num, y: s.runtime_num,
      cls: isOurs ? 'ours' : (s.status === 'baseline' ? 'ref' : ''),
      label: s.short_id + ' (' + s.runtime_exact + ', ' + s.memory_exact + ')',
      detail: link('#s/' + s.short_id, s.short_id) + ' · ' + esc(s.title) + ' · <strong>T=' + esc(s.runtime_exact) + '</strong>, <strong>S=' + esc(s.memory_exact) + '</strong> · ' + esc(s.status)
    });
  });

  if (showLeads) {
    data.referencePoints.forEach(p => {
      pts.push({
        href: '#o/00-contract-and-thresholds',
        x: p.memory_num, y: p.runtime_num, cls: 'ref',
        label: p.label,
        detail: 'Reference premise ' + esc(p.label) + ' · ' + esc(p.note)
      });
    });
    const evaluatedCoords = new Set(data.submissions.map(s => s.runtime_exact + '|' + s.memory_exact));
    data.leadPoints.forEach(p => {
      if (evaluatedCoords.has(p.runtime_exact + '|' + p.memory_exact)) return;
      pts.push({
        href: '#q/' + p.id,
        x: p.memory_num, y: p.runtime_num, cls: 'lead',
        label: p.label,
        detail: link('#q/' + p.id, p.label) + ' · ' + esc(p.note)
      });
    });
  }

  pts.forEach((p, idx) => {
    const cx = sx(p.x), cy = sy(p.y);
    const dx = p.x > 8.1 ? -8 : 8, anchor = p.x > 8.1 ? 'end' : 'start';
    const dy = (p.y > 13.8) ? 14 : -9;
    svg.push('<a href="' + esc(p.href) + '" data-idx="' + idx + '" aria-label="' + esc(p.label) + '"><title>' + esc(p.label) + '</title>' +
      '<circle class="point ' + p.cls + '" cx="' + cx + '" cy="' + cy + '" r="' + (p.cls === 'ours' ? 6 : 5) + '"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="13" fill="transparent"/>' +
      '<text x="' + (cx + dx) + '" y="' + (cy + dy) + '" text-anchor="' + anchor + '">' + esc(p.label) + '</text></a>');
  });
  svg.push('</svg>');
  pane.innerHTML = svg.join('');

  const peek = i => { const p = pts[i]; if (p) el('peek').innerHTML = p.detail; };
  pane.querySelectorAll('a').forEach(a => { a.onmouseenter = a.onfocus = () => peek(Number(a.dataset.idx)); });
  peek(pts.length - 1);
  el('tabEval').setAttribute('aria-pressed', String(!showLeads));
  el('tabAll').setAttribute('aria-pressed', String(showLeads));
}

function home() {
  const bestT = frontierSubs.reduce((a, b) => a.runtime_num <= b.runtime_num ? a : b);
  const bestS = frontierSubs.reduce((a, b) => a.memory_num <= b.memory_num ? a : b);
  const nav = [
    ['frontier', frontierSubs.length + ' frontier points'],
    ['s', data.submissions.length + ' submissions'],
    ['p', data.papers.length + ' papers'],
    ['c', Object.keys(data.topics).length + ' concepts'],
    ['q', data.questions.length + ' open leads'],
    ['n', data.negatives.length + ' negative results']
  ];
  return '<div class="welcome"><div class="eyebrow">Field notes · Edition ' + esc(code) + '</div>' +
    '<h1>How little time and space does binary-field discrete log need?</h1>' +
    '<p class="lede">An independent Research Commons synthesis tracking deterministic classical fixed-tape algorithms for <code>F_2[T]/(f)</code> discrete logarithms — connecting Kaiyi Zhang’s elliptic-quartic framework, classical vs. Oct-2026 matrix multiplication assumptions, evaluated Yukon Pareto submissions, and open leads.</p></div>' +
    '<div class="navlinks">' + nav.map(([k, lbl]) => '<button data-kind="' + k + '">' + esc(lbl) + '</button>').join('') + '</div>' +
    '<section class="plate" aria-label="Pareto frontier chart"><div class="curveHeader"><div>' +
    '<div class="keynum">Evaluated Pareto envelope (' + frontierSubs.length + ' non-dominated points)</div>' +
    '<div class="num">T ≥ ' + esc(bestT.runtime_exact) + ' <small>·</small> S ≥ ' + esc(bestS.memory_exact) + '</div></div>' +
    '<div class="tabs" role="group" aria-label="Chart overlay">' +
    '<button id="tabEval" type="button">Evaluated frontier</button>' +
    '<button id="tabAll" type="button">With open leads &amp; S</button></div></div>' +
    '<div class="chart" id="drawing"></div><div id="peek"></div></section>' +
    '<p class="sidenote">Pareto minimization of worst-case bit-time exponent T and peak working-space exponent S on one uniform fixed-tape Turing machine. Hover or select any point to inspect its full record. Captured ' + esc(data.snapshot) + '.</p>' +
    '<h2>Where to start</h2>' + menu([
      route('#lab', 'Interactive exponent & obstruction lab', 'Sweep the Wronskian tau fixed point (tau=1/3 → S=25/3, T=127/12), test mixed-plane cuts at S=4, and inspect the Smith Normal Form batching obstruction.'),
      route('#o/01-frontier-chronicle', 'Pareto frontier chronicle', 'How baseline D=(14,9), black-box R14=(66/5,4) and K=(9.6618,8.486), and the self-contained (127/12, 25/3) schedule reshape the frontier.'),
      route('#o/00-contract-and-thresholds', 'Challenge contract & granted premises', 'Exact rules.md interface, fixed-tape Turing model, and why mixing D, S, R14, and K cannot beat the black-box envelope.'),
      route('#q/continuous-wronskian-schedule-25-over-3', 'Continuous power-of-two Wronskian schedule (127/12, 25/3)', 'Breaking below S = 8.486 without AVZ arXiv:2610.30054 using only classical Vassilevska Williams (2012) omega_Q < 19/8.'),
      route('#n/snf-single-invariant-factor-blocks-batch-2adic', 'Why naive p-column 2-adic batching fails', 'Smith Normal Form counterexample diag(1, l^p) where v_l(det P) = p yet corank = 1.')
    ]) +
    section('Evaluated Pareto frontier', frontierSubs.map(s => index.get('s/' + s.short_id))) +
    foot();
}

function labView() {
  return '<div class="eyebrow">Interactive explorer · Edition ' + esc(code) + '</div>' +
    '<h1>Wronskian fixed point, mixed-plane cuts &amp; SNF obstructions</h1>' +
    '<p class="lede">Test the three quantitative trade-offs that shape the binary-field discrete logarithm Pareto frontier. Every formula below runs locally in your browser with zero external calls.</p>' +
    '<section class="bench" aria-label="Folded Wronskian schedule explorer">' +
    '<h3>1. Continuous-t0 Folded Wronskian Schedule (Stage 1 + Explicit-Kernel Stage 2)</h3>' +
    '<p>With auxiliary modulus precision <code>N_tau = n^tau</code>, block count <code>t0(lambda) = Theta(lambda^(1/2) n^(tau/2))</code>, and group count <code>G* = ceil(t0 / N_tau)</code>, Stage 1 balances dense auxiliary workspace <code>O~(n^(8+tau))</code> against compact generalized-inverse storage <code>O~(n^(8+(1-tau)/2))</code>.</p>' +
    '<div class="presets" role="group" aria-label="Matrix multiplication assumption">' +
    '<button type="button" data-mm="vw12" aria-pressed="true">Classical VW12 (ω &lt; 19/8)</button>' +
    '<button type="button" data-mm="rect" aria-pressed="false">Rectangular Le Gall–Urrutia (α=31/100)</button>' +
    '<button type="button" data-mm="avz" aria-pressed="false">AVZ Oct 2026 (ω ≤ 9/4)</button>' +
    '<button type="button" data-mm="school" aria-pressed="false">Schoolbook (ω = 3)</button></div>' +
    '<div class="labrow"><label>Auxiliary bit-budget exponent τ = <output id="tauOut">1/3 (0.3333)</output>' +
    '<input type="range" id="tauSlider" min="0" max="1000" step="1" value="333"></label>' +
    '<div class="presets"><button type="button" id="snapThird">Snap τ = 1/3 (optimal)</button><button type="button" id="snapZhang">Snap τ = 0.486 (Zhang K)</button></div></div>' +
    '<div class="labgrid" id="wCards"></div>' +
    '<p class="sidenote" id="wNote"></p></section>' +
    '<section class="bench" aria-label="Mixed-plane cut explorer">' +
    '<h3>2. Unbalanced Mixed-Plane Cut at S = 4 (Selected-Row R14 under AVZ)</h3>' +
    '<p>In Zhang v1.3 §14, choosing first cut <code>x</code> with balanced tails <code>y = z = (1 - x)/2</code> gives single-stream exponent <code>c_max(x) = max(1 + x/2, 3x/2 + f(1 - 3x/2, y, z), 1 + z)</code> and total <code>O~(n^4)</code>-space bit-time exponent <code>T(x) = 8 + 4 · c_max(x)</code> (yielding <code>66/5 = 13.2</code> at Zhang’s equal-tail cut <code>x = 3/5</code> and <code>≈ 13.1784</code> at <code>x* = (2 - 1/√13)/3</code>).</p>' +
    '<div class="labrow"><label>First cut x = <output id="cutOut">0.5742</output>' +
    '<input type="range" id="cutSlider" min="4800" max="6400" step="1" value="5742"></label>' +
    '<div class="presets"><button type="button" id="snapEqual">Zhang equal-tail x = 3/5 (66/5)</button><button type="button" id="snapOpt">Optimal x* = (2 - 1/√13)/3</button></div></div>' +
    '<div class="labgrid" id="cutCards"></div></section>' +
    '<section class="bench" aria-label="Smith Normal Form batching obstruction">' +
    '<h3>3. Smith Normal Form Counterexample Blocking Naive p-Column 2-Adic Batching</h3>' +
    '<p>Over <code>Z/l^e Z</code>, a matrix <code>P = diag(1, ..., 1, l^p)</code> has determinant valuation <code>v_l(det P) = p</code> while its residue-field kernel has dimension only <code>1</code>, refuting any shortcut assuming <code>p</code> independent mod-<code>l</code> kernel columns per valuation drop of <code>p</code>.</p>' +
    '<div class="labrow"><label>Valuation drop p = <output id="snfOut">4</output>' +
    '<input type="range" id="snfSlider" min="1" max="12" step="1" value="4"></label></div>' +
    '<div class="labgrid" id="snfCards"></div></section>' +
    section('Related records', ['q/continuous-wronskian-schedule-25-over-3', 'q/rectangular-convexity-1445-over-138', 'q/unbalanced-mixed-plane-cut-below-66-over-5', 'n/snf-single-invariant-factor-blocks-batch-2adic'].map(k => index.get(k))) +
    foot();
}

function bindLab() {
  let mm = 'vw12';
  const mmBtns = [...document.querySelectorAll('[data-mm]')];
  const tauSlider = el('tauSlider');

  function updateW() {
    const rawT = Number(tauSlider.value);
    const isExactThird = rawT === 333;
    const tau = isExactThird ? 1 / 3 : rawT / 1000;
    el('tauOut').textContent = isExactThird ? '1/3 (0.3333)' : tau.toFixed(3);
    const spaceAux = 8 + tau;
    const spaceG = 8 + (1 - tau) / 2;
    const peakS = Math.max(spaceAux, spaceG);

    const omegaMap = {vw12: 19 / 8, rect: 19 / 8, avz: 9 / 4, school: 3};
    const w = omegaMap[mm];
    let tDisp;
    if (mm === 'rect') {
      const beta = (7 - tau) / 8;
      const alpha = 0.31;
      const wRect = 2 + (w - 2) * Math.max(0, beta - alpha) / (1 - alpha);
      tDisp = (3 - tau) / 2 + 4 * wRect;
    } else {
      tDisp = (5 + tau) / 2 + ((7 - tau) / 2) * w;
    }
    const tR1 = 4 * w + 1;
    const tWin = 4 * w + (1 + tau) / 2;
    const tStage2 = 10;
    const peakT = Math.max(tDisp, tR1, tWin, tStage2);

    const exactS = isExactThird ? '25/3 (' + peakS.toFixed(4) + ')' : peakS.toFixed(4);
    let exactT = peakT.toFixed(4);
    if (isExactThird && mm === 'vw12') exactT = '127/12 (' + (127 / 12).toFixed(4) + ')';
    if (isExactThird && mm === 'rect') exactT = '1445/138 (' + (1445 / 138).toFixed(4) + ')';
    if (isExactThird && mm === 'avz') exactT = '61/6 (' + (61 / 6).toFixed(4) + ')';
    if (isExactThird && mm === 'school') exactT = '13 (' + peakT.toFixed(4) + ')';

    const beatsKMem = peakS < 8.486;
    const beatsR14Time = peakT < 13.2;
    el('wCards').innerHTML = [
      ['Peak space S', exactS, beatsKMem ? 'best' : 'warn', 'max(8+τ = ' + spaceAux.toFixed(3) + ', 8+(1-τ)/2 = ' + spaceG.toFixed(3) + ')'],
      ['Peak bit time T', exactT, beatsR14Time ? 'best' : 'warn', 'Aux disp: ' + tDisp.toFixed(3) + ' · R1: ' + tR1.toFixed(3) + ' · Stg2: 10'],
      ['vs K (9.6618, 8.486)', beatsKMem ? 'Strictly lower space' : 'Higher space than K', beatsKMem ? 'best' : 'warn', 'ΔS = ' + (peakS - 8.486).toFixed(4)],
      ['vs R14 (13.2, 4)', beatsR14Time ? 'Strictly faster' : 'Slower than R14', beatsR14Time ? 'best' : 'warn', 'ΔT = ' + (peakT - 13.2).toFixed(4)]
    ].map(([k, v, cls, s]) => '<div class="labcard"><div class="k">' + k + '</div><div class="v ' + cls + '">' + v + '</div><div class="s">' + s + '</div></div>').join('');
    el('wNote').textContent = (mm === 'vw12' || mm === 'school')
      ? 'Unconditional classical regime: zero dependence on Oct-2026 AVZ arXiv:2610.30054; non-dominated against both R14=(66/5,4) and K=(9.6618,8.486) whenever S < 8.486 and T < 13.2.'
      : (mm === 'rect' ? 'Classical rectangular convexity (Le Gall & Urrutia 2018, α > 0.31389): lowers T at S=25/3 from 127/12 to 1445/138 (~10.4710).'
      : 'Conditional on AVZ arXiv:2610.30054 (ω ≤ 9/4): reduces Stage-1 displacement to 61/6 ≈ 10.1667 at S=25/3.');
  }
  mmBtns.forEach(b => b.onclick = () => {
    mm = b.dataset.mm;
    mmBtns.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    updateW();
  });
  tauSlider.oninput = updateW;
  el('snapThird').onclick = () => { tauSlider.value = '333'; updateW(); };
  el('snapZhang').onclick = () => { tauSlider.value = '486'; updateW(); };
  updateW();

  const cutSlider = el('cutSlider');
  function avzF(a, b, c) {
    const arr = [a, b, c].sort((p, q) => q - p);
    const u = arr[0], v = arr[1], w = arr[2];
    const num = Math.max(0, (u + v) * w - u * v);
    return u + v + (num * num) / (4 * u * v * w);
  }
  function updateCut() {
    const x = Number(cutSlider.value) / 10000;
    const y = (1 - x) / 2, z = y;
    const c1 = 1 + x / 2;
    const c2 = 1.5 * x + avzF(1 - 1.5 * x, y, z);
    const c3 = 1 + z;
    const cMax = Math.max(c1, c2, c3);
    const totalT = 8 + 4 * cMax;
    el('cutOut').textContent = x.toFixed(4) + ' (y = z = ' + y.toFixed(4) + ')';
    el('cutCards').innerHTML = [
      ['Total time T at S=4', totalT.toFixed(5), totalT < 13.2 ? 'best' : '', 'Zhang R14 baseline: 66/5 = 13.20000'],
      ['Single-stream max', cMax.toFixed(5), '', 'c1=' + c1.toFixed(4) + ' · c2=' + c2.toFixed(4) + ' · c3=' + c3.toFixed(4)],
      ['Gain vs 66/5', (13.2 - totalT).toFixed(5), totalT < 13.2 ? 'best' : 'warn', 'Requires self-contained proof of AVZ (arXiv:2610.30054)']
    ].map(([k, v, cls, s]) => '<div class="labcard"><div class="k">' + k + '</div><div class="v ' + cls + '">' + v + '</div><div class="s">' + s + '</div></div>').join('');
  }
  cutSlider.oninput = updateCut;
  el('snapEqual').onclick = () => { cutSlider.value = '6000'; updateCut(); };
  el('snapOpt').onclick = () => { cutSlider.value = '5742'; updateCut(); };
  updateCut();

  const snfSlider = el('snfSlider');
  function updateSnf() {
    const p = Number(snfSlider.value);
    el('snfOut').textContent = String(p);
    el('snfCards').innerHTML = [
      ['det valuation v_l(det P)', String(p), 'warn', 'Single invariant factor l^' + p + ' absorbs full drop'],
      ['mod-l corank(P)', '1', 'best', 'Only 1 independent kernel vector over F_l'],
      ['Claimed batch speedup', p + '× (REFUTED)', 'warn', 'True batch width is bounded by corank = 1, not v_l(det P) = ' + p]
    ].map(([k, v, cls, s]) => '<div class="labcard"><div class="k">' + k + '</div><div class="v ' + cls + '">' + v + '</div><div class="s">' + s + '</div></div>').join('');
  }
  snfSlider.oninput = updateSnf;
  updateSnf();
}

function submissionView(r) {
  const relSubs = [...new Set([...(r.verified_parents || []), ...(r.editorial_related || [])])]
    .map(id => data.submissions.find(x => x.id === id))
    .filter(Boolean)
    .map(x => index.get('s/' + x.short_id));
  const relLeads = data.questions.filter(q => (q.submissions || []).includes(r.id)).map(q => index.get('q/' + q.id));
  return '<div class="eyebrow">Submission · ' + esc(r.short_id) + (r.on_frontier ? ' · Pareto frontier' : ' · Dominated') + '</div>' +
    '<h1>' + esc(r.title) + '</h1>' +
    '<div class="stats">' +
    '<div><span>Runtime exponent</span><b>' + esc(r.runtime_exact) + '</b></div>' +
    '<div><span>Memory exponent</span><b>' + esc(r.memory_exact) + '</b></div>' +
    '<div><span>Yukon status</span><b>' + esc(r.status) + '</b></div>' +
    '<div><span>Promotion</span><b>' + esc(r.promotion_status) + '</b></div>' +
    (r.model ? '<div><span>Model / Harness</span><b>' + esc(r.model + (r.harness ? ' · ' + r.harness : '')) + '</b></div>' : '') +
    '</div>' +
    '<p><strong>Declared bounds:</strong> <code>' + esc(r.runtime_bound) + '</code> time, <code>' + esc(r.memory_bound) + '</code> working bits.</p>' +
    '<h3>Mechanism</h3><p>' + esc(r.mechanism) + '</p>' +
    '<h3>Verification evidence</h3><p>' + esc(r.evidence) + '</p>' +
    '<h3>Caveats &amp; frontier relation</h3><p>' + esc(r.caveats) + '</p>' +
    pills(r.concepts) +
    actions([
      r.study_path ? link(wiki + r.study_path, 'Markdown study on wiki ↗') : '',
      link('#home', 'Back to Pareto chart')
    ].filter(Boolean)) +
    (r.body ? '<div class="mdbody">' + renderMd(r.body) + '</div>' : '') +
    section('Related submissions', relSubs) +
    section('Connected leads', relLeads) +
    foot();
}

function paperView(r) {
  const relLeads = data.questions.filter(q => (q.cites || []).includes(r.id)).map(q => index.get('q/' + q.id));
  const locRows = (r.locators || []).map(l => '<tr><td><code>' + esc(l.location) + '</code></td><td>' + esc(l.claim) + '</td></tr>').join('');
  return '<div class="eyebrow">Paper · ' + esc(r.year) + ' · ' + esc(r.transfer_status) + '</div>' +
    '<h1>' + esc(r.title) + '</h1>' +
    '<p class="lede">' + esc(r.authors.join(', ')) + ' — ' + esc(r.venue) + '</p>' +
    actions([link(r.url, 'Primary source ↗'), link(wiki + r.path, 'Annotated wiki note ↗')]) +
    '<h3>Relevance to binary-field discrete log</h3><p>' + esc(r.relevance) + '</p>' +
    '<h3>Limitations &amp; applicability</h3><p>' + esc(r.limitations) + '</p>' +
    (locRows ? '<h3>Verified theorem locators</h3><table><thead><tr><th>Location</th><th>Claim</th></tr></thead><tbody>' + locRows + '</tbody></table>' : '') +
    pills(r.concepts) +
    (r.body ? '<div class="mdbody">' + renderMd(r.body) + '</div>' : '') +
    section('Leads citing this paper', relLeads) +
    foot();
}

function conceptView(r) {
  const relPapers = data.papers.filter(p => (p.concepts || []).includes(r.id)).map(p => index.get('p/' + p.id));
  const relSubs = data.submissions.filter(s => (s.concepts || []).includes(r.id)).map(s => index.get('s/' + s.short_id));
  const relLeads = data.questions.filter(q => (q.concepts || []).includes(r.id)).map(q => index.get('q/' + q.id));
  const relNeg = data.negatives.filter(n => (n.concepts || []).includes(r.id)).map(n => index.get('n/' + n.id));
  const relTopics = (r.neighbors || []).map(id => index.get('c/' + id));
  return '<div class="eyebrow">Concept · Semantic wiki</div>' +
    '<h1>' + esc(r.title) + '</h1>' +
    actions([link(wiki + r.path, 'Markdown page on wiki ↗'), link('#lab', 'Open exponent lab')]) +
    '<div class="mdbody">' + renderMd(r.body) + '</div>' +
    section('Connected concepts', relTopics) +
    section('Submissions using this concept', relSubs) +
    section('Open leads', relLeads) +
    section('Negative results', relNeg) +
    section('Literature', relPapers) +
    foot();
}

function leadView(r) {
  const relPapers = (r.cites || []).map(id => index.get('p/' + id));
  const relSubs = (r.submissions || []).map(id => data.submissions.find(x => x.id === id)).filter(Boolean).map(s => index.get('s/' + s.short_id));
  return '<div class="eyebrow">Open research lead · ' + esc(r.state) + '</div>' +
    '<h1>' + esc(r.title) + '</h1>' +
    '<h3>Hypothesis</h3><p>' + esc(r.hypothesis) + '</p>' +
    '<h3>Test protocol</h3><p>' + esc(r.test_protocol) + '</p>' +
    '<h3>Proof &amp; resource obligation</h3><p>' + esc(r.proof_or_resource_obligation) + '</p>' +
    '<h3>Stop criteria</h3><p>' + esc(r.stop_criteria) + '</p>' +
    pills(r.concepts) +
    actions([link(wiki + r.path, 'Full lead note on wiki ↗'), link('#lab', 'Test parameters in lab')]) +
    '<div class="mdbody">' + renderMd(r.body) + '</div>' +
    section('Cited papers', relPapers) +
    section('Related submissions', relSubs) +
    foot();
}

function genericDocView(r, label) {
  return '<div class="eyebrow">' + esc(label) + ' · Edition ' + esc(code) + '</div>' +
    '<h1>' + esc(r.title) + '</h1>' +
    pills(r.concepts) +
    actions([link(wiki + r.path, 'Markdown page on wiki ↗'), link('#home', 'Back to home')]) +
    '<div class="mdbody">' + renderMd(r.body) + '</div>' +
    foot();
}

function show() {
  const key = active();
  const r = index.get(key);
  let html = '';
  if (key === 'lab') html = labView();
  else if (!r || key === 'home') html = home();
  else if (r.kind === 's') html = submissionView(r);
  else if (r.kind === 'p') html = paperView(r);
  else if (r.kind === 'c') html = conceptView(r);
  else if (r.kind === 'q') html = leadView(r);
  else if (r.kind === 'n') html = genericDocView(r, 'Negative result');
  else html = genericDocView(r, 'Overview & contract');

  el('view').innerHTML = html;
  document.title = (key === 'lab' ? 'Exponent lab · ' : r ? r.title + ' · ' : '') + 'Binary-Field Discrete Log · Research library · ' + code;
  if (key === 'lab') bindLab();
  else if (!r || key === 'home') {
    el('tabEval').onclick = () => { showLeads = false; plotPareto(); };
    el('tabAll').onclick = () => { showLeads = true; plotPareto(); };
    el('view').querySelectorAll('[data-kind]').forEach(b => b.onclick = () => reset(b.dataset.kind));
    plotPareto();
  }
  highlight(true);
  browse(false);
  el('article').scrollTop = 0;
  el('article').focus({preventScroll: true});
}

window.addEventListener('resize', () => { if (active() === 'home' || !index.has(active())) plotPareto(); });
window.addEventListener('hashchange', show);
filter();
show();
})();
