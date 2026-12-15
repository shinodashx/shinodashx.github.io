'use strict';
const $ = q => document.querySelector(q);
const {categories, papers} = catalog;
const form = $('form'), jump = $('#jump'), dialog = $('dialog');
const groups = new Map();
const byDate = p => p.date || String(p.year);
papers.sort((a, b) => byDate(b).localeCompare(byDate(a)) || a.title.localeCompare(b.title));
function node(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text) el.textContent = text;
  return el;
}
function link(label, url) {
  const a = node('a', '', label);
  a.href = url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  return a;
}
function resources(paper, all) {
  const links = Object.entries(paper.links)
    .filter(([key]) => all || !['Resources', 'DOI', 'Checkpoint'].includes(key))
    .map(([key, url]) => link(key, url));
  if (all && paper.figure) links.push(link('Figure in PDF', paper.figure));
  return links;
}
function detail(paper) {
  $('#detail-title').textContent = paper.title;
  $('#detail-meta').textContent = categories[paper.category] + ' · ' + paper.venue + ' · ' + byDate(paper);
  $('#full').href = $('#full img').src = paper.image;
  $('#full img').alt = paper.title;
  $('#summary').textContent = paper.summary;
  $('#status').textContent = '代码 · ' + paper.status;
  $('#resources').replaceChildren(...resources(paper, true));
  dialog.showModal();
  dialog.scrollTop = 0;
}
$('#close').onclick = () => dialog.close();
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close() });

let itemsBuilt = 0;
function card(paper) {
  const article = node('article');
  const button = node('button', 'open');
  button.title = 'View figure and summary';
  const img = node('img');
  img.alt = '';
  img.loading = itemsBuilt++ < 6 ? 'eager' : 'lazy';
  img.decoding = 'async';
  img.src = paper.image;
  button.append(img, node('span', 'title', paper.title));
  button.onclick = () => detail(paper);
  const links = node('div', 'links');
  links.append(...resources(paper, false));
  const meta = node('div', 'meta');
  const time = node('time', '', byDate(paper));
  time.dateTime = byDate(paper);
  time.title = paper.links.Paper.includes('arxiv.org/') ? 'First arXiv submission' : 'Publication date';
  meta.append(time, node('span', '', paper.venue));
  const topic = node('a','topic-link',categories[paper.category]);
  topic.href = '#' + paper.category;
  const reason = node('div', 'reason');
  reason.hidden = true;
  article.append(button, topic, meta, links, reason);
  return article;
}
for (const year of [...new Set(papers.flatMap(p => [byDate(p).slice(0,4), String(p.year)]))].sort().reverse()) {
  $('#year').add(new Option(year, year));
}
function venueNames(p) {
  return p.venue.split(' · ').map(s => s.replace(/ 20[0-9]{2}.*/, ''));
}
const venues = new Set(papers.flatMap(venueNames));
for (const name of [...venues].sort()) {
  $('#venue').add(new Option(name === 'arXiv' ? 'Has arXiv paper' : name, name));
}
function filterYear(p, venue) {
  return venue && venue !== 'arXiv' ? String(p.year) : byDate(p).slice(0, 4);
}
function matchesVenue(p, venue) {
  if (!venue) return true;
  if (venue === 'graphics') return /SIGGRAPH|TOG/.test(p.venue);
  if (venue === 'arXiv') return p.links.Paper.includes('arxiv.org/');
  return venueNames(p).includes(venue);
}
const latest = node('section');
latest.id = 'latest';
const head = node('div', 'section-head');
const grouped = node('a', '', 'Group by topic');
grouped.href = '#topics';
head.append(node('h2', '', 'Latest papers'), grouped);
const timeline = node('div', 'grid');
latest.append(head, node('p', 'order-note', 'Newest first · First arXiv submission, or publication date when no arXiv link is listed.'), timeline);
$('main').append(latest);
const home = node('a', '', 'Latest papers');
home.href = '#latest';
$('nav').append(home);
for (const [key, name] of Object.entries(categories)) {
  const section = node('section'), grid = node('div', 'grid');
  section.id = key;
  const bar = node('div', 'section-head');
  const back = node('a', '', 'Latest papers');
  back.href = '#latest';
  bar.append(node('h2', '', name), back);
  section.append(bar, grid);
  $('main').append(section);
  const nav = node('a','',name), count = node('small');
  nav.href = '#' + key;
  nav.append(count);
  $('nav').append(nav);
  groups.set(key, {section, grid, nav, count, name});
}
const normalize = str => str.normalize('NFKC').toLowerCase().replace(/[\s\p{Pd}−_:×·]/gu, '');
const names = new Set();
const items = papers.map(p => {
  const title = normalize(p.title);
  const name = normalize(p.title.split(':')[0]);
  if (name.length >= 5 && name !== title) names.add(name);
  const search = [
    p.title, byDate(p), p.venue, p.topic, p.summary, categories[p.category],
    p.llm && 'LLM', ...Object.values(p.links)
  ].filter(Boolean).map(normalize).join(' ');
  const el = card(p);
  el.dataset.topic = p.category;
  el.dataset.id = p.id;
  return {p, el, search, title, name, reason: el.querySelector('.reason'), topic: el.querySelector('.topic-link')};
});
const searchInput = $('input[type=search]');
const outside = $('#outside');
const outsideGrid = $('#outside .grid');

function matchesQuery(item, term, words) {
  // Searching a known short title should not match the prefix of a longer one.
  if (names.has(term)) return item.name === term || item.title === term;
  return !term || item.search.includes(term) || words.every(w => item.search.includes(w));
}
function filterReasons(p, f) {
  const reasons = [];
  if (f.llm && !p.llm) reasons.push('No LLM tag');
  if (f.code && !p.links.Code) reasons.push('No code link listed');
  if (f.year && filterYear(p, f.venue) !== f.year) {
    reasons.push((f.useVenueYear ? 'Venue year ' : 'Release year ') + filterYear(p, f.venue));
  }
  if (!matchesVenue(p, f.venue)) reasons.push(f.venue === 'arXiv' ? 'No arXiv link' : 'Venue: ' + p.venue);
  return reasons;
}
function clearFilters() {
  for (const key of ['llm', 'code']) $('#' + key).checked = false;
  for (const key of ['year', 'venue']) $('#' + key).value = '';
  filter();
}
$('#clear-filters').onclick = clearFilters;
function updateResults(f, total, blocked, term) {
  const filters = [
    ['venue', f.venue && $('#venue').selectedOptions[0].textContent],
    ['year', f.year && (f.useVenueYear ? 'Venue ' : 'Release ') + f.year],
    ['llm', f.llm && 'LLM × CAD'], ['code', f.code && 'Has code link']
  ].filter(([, label]) => label);
  const all = total + blocked;
  const hasSearch = Boolean(term);
  const showTools = filters.length > 0 && all > 0;
  $('#search-info').hidden = !showTools;
  const resultCount = total + (total === 1 ? ' paper' : ' papers');
  $('#match-count').textContent = !blocked ? resultCount
    : total ? total + ' of ' + all + ' matches shown' : 'Active filters';
  $('#active-filters').replaceChildren(...filters.map(([key,label]) => {
    const btn = node('button', 'filter-chip', label + ' ×');
    btn.setAttribute('aria-label', 'Remove ' + label);
    btn.onclick = () => {
      const control = $('#' + key);
      if (control.type === 'checkbox') control.checked = false;
      else control.value = '';
      filter();
    };
    return btn;
  }));
  $('#clear-filters').textContent = hasSearch ? 'Clear filters, keep search' : 'Clear filters';
  outside.hidden = !blocked;
  outside.classList.toggle('single', blocked === 1);
  outside.open = blocked > 0 && !total;
  $('#outside summary').textContent = blocked + (blocked === 1 ? ' match outside your filters' : ' matches outside your filters');
  $('#empty').hidden = all > 0;
  if (!all) {
    $('#empty h2').textContent = hasSearch ? 'No matches in the catalog' : 'No papers match these filters';
    $('#empty p').textContent = hasSearch
      ? 'All ' + papers.length + ' papers were searched. Try a shorter title or an arXiv ID.'
      : 'Try another combination of year, venue and availability.';
    $('#empty button').textContent = hasSearch ? 'Clear search' : 'Clear filters';
    $('#empty button').onclick = hasSearch ? () => {
      searchInput.value = '';
      filter();
      searchInput.focus();
    } : clearFilters;
  }
  $('output').textContent = blocked ? all + (all === 1 ? ' match' : ' matches') : total + (total === 1 ? ' paper' : ' papers');
  $('[type=reset]').hidden = !(filters.length || f.query);
}

let current, isGrouped;
function layout(group) {
  if (group === isGrouped) return;
  isGrouped = group;
  current?.nav.classList.remove('active');
  current?.nav.removeAttribute('aria-current');
  current = null;
  home.classList.toggle('active', !group);
  if (!group) home.setAttribute('aria-current', 'page');
  else home.removeAttribute('aria-current');
}

function highlight() {
  if (!isGrouped) return;
  let next;
  for (const g of groups.values()) {
    if (g.section.hidden) continue;
    if (!next || g.section.getBoundingClientRect().top <= 95) next = g;
  }
  if (next === current) return;
  if (current) {
    current.nav.classList.remove('active');
    current.nav.removeAttribute('aria-current');
  }
  if (next) {
    next.nav.classList.add('active');
    next.nav.setAttribute('aria-current', 'location');
    const panel = $('aside');
    if (panel.scrollHeight > panel.clientHeight) {
      const top = next.nav.offsetTop;
      if (top < panel.scrollTop || top + 32 > panel.scrollTop + panel.clientHeight) {
        panel.scrollTop = top < panel.scrollTop ? Math.max(0, top - 180) : top - panel.clientHeight + 40;
      }
    }
  }
  current = next;
}
function filter(resetPosition = true) {
  const venue = $('#venue').value, query = searchInput.value.trim();
  const year = $('#year').value, llm = $('#llm').checked, code = $('#code').checked;
  const useVenueYear = Boolean(venue && venue !== 'arXiv');
  const f = {venue, query, year, llm, code, useVenueYear};
  const yearType = useVenueYear ? 'venue' : 'release';
  $('#year').options[0].textContent = 'All ' + yearType + ' years';
  $('#year').setAttribute('aria-label', useVenueYear ? 'Venue year' : 'First release year');
  $('#year').title = useVenueYear ? 'Year listed by the selected venue' : 'First arXiv submission or publication year';
  const term = normalize(query);
  const words = query.split(/\s+/).map(normalize).filter(Boolean);
  const counts = new Map();
  let total = 0, blocked = 0;
  // Each paper has one DOM card. Keep both result sets in the same date order.
  const previous = new Map();
  for (const item of items) {
    const {p, el, topic, reason} = item;
    const match = matchesQuery(item, term, words);
    const reasons = match ? filterReasons(p, f) : [];
    const excluded = reasons.length > 0;
    const showOutside = excluded && !!term;
    const show = match && !excluded;
    el.hidden = !(show || showOutside);
    reason.hidden = !showOutside;
    topic.hidden = isGrouped || showOutside;
    if (showOutside) {
      reason.textContent = reasons.join(' · ');
      blocked++;
    } else if (show) {
      total++;
      counts.set(p.category, (counts.get(p.category) || 0) + 1);
    }
    const grid = showOutside ? outsideGrid : isGrouped ? groups.get(p.category).grid : timeline;
    const last = previous.get(grid);
    const next = last ? last.nextElementSibling : grid.firstElementChild;
    if (next !== el) grid.insertBefore(el, next);
    previous.set(grid, el);
  }
  updateResults(f, total, blocked, term);
  $('#latest h2').textContent = term ? 'Search results' : 'Latest papers';
  latest.hidden = isGrouped || !total;
  jump.length = 1;
  jump.options[0].value = 'latest';
  jump.add(new Option('Group by topic', 'topics'));
  for (const [key, g] of groups) {
    const n = counts.get(key) || 0;
    g.nav.hidden = !n;
    g.section.hidden = !isGrouped || !n;
    g.count.textContent = n;
    if (n) jump.add(new Option(g.name + ' (' + n + ')', key));
  }
  jump.value = isGrouped ? 'topics' : 'latest';
  jump.disabled = !total;
  if (resetPosition) {
    const url = new URL(location.href);
    url.hash = isGrouped ? 'topics' : '';
    for (const [k, v] of Object.entries({q: query, venue, year, llm: llm && '1', code: code && '1'})) {
      if (v) url.searchParams.set(k, v);
      else url.searchParams.delete(k);
    }
    if (location.protocol !== 'file:') history.replaceState(null, '', url);
    const y = $('.layout').getBoundingClientRect().top;
    if (y < 0) window.scrollBy({top: y - 20, behavior: 'instant'});
  }
  highlight();
}
function route(scroll) {
  const key = location.hash.slice(1);
  layout(key === 'topics' || groups.has(key));
  filter(false);
  if (!scroll || !key || key === 'top') return;
  const target = groups.get(key)?.section;
  const first = !$('#search-info').hidden ? $('#search-info') : $('main section:not([hidden])') || $('#empty');
  (target && !target.hidden ? target : first).scrollIntoView({behavior:'instant'});
  if (target && !target.hidden) jump.value = key;
  highlight();
}
jump.onchange = () => {
  if (location.hash === '#' + jump.value) route(true);
  else location.hash = jump.value;
};
form.oninput = e => { if (!e.isComposing) filter(); };
searchInput.oncompositionend = () => filter();
form.onsubmit = event => event.preventDefault();
form.onreset = () => requestAnimationFrame(() => filter());

function loadFilters() {
  const params = new URLSearchParams(location.search);
  $('input[type=search]').value = params.get('q') || '';
  for (const name of ['llm', 'code']) $('#' + name).checked = params.get(name) === '1';
  for (const name of ['year', 'venue']) {
    const el = $('#' + name);
    el.value = params.get(name) || '';
    if (el.selectedIndex < 0) el.selectedIndex = 0;
  }
}
loadFilters();
route(Boolean(location.hash));
window.addEventListener('popstate', () => { loadFilters(); route(false); });
window.addEventListener('hashchange', () => route(true));
window.addEventListener('scroll', highlight, {passive:true});
window.addEventListener('resize', highlight);
