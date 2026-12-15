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
  article.append(button, topic, meta, links);
  return article;
}
for (const year of [...new Set(papers.map(p => byDate(p).slice(0,4)))].sort().reverse()) {
  $('#year').add(new Option(year, year));
}
function venueNames(p) {
  return p.venue.split(' · ').map(s => s.replace(/ 20[0-9]{2}.*/, ''));
}
const venues = new Set(papers.flatMap(venueNames));
for (const name of [...venues].sort()) $('#venue').add(new Option(name, name));
function matchesVenue(p, venue) {
  if (!venue) return true;
  if (venue === 'graphics') return /SIGGRAPH|TOG/.test(p.venue);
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
const normalize = str => str.toLowerCase().replace(/[\s\-–—_:×]/g, '');
const items = papers.map(p => {
  const search = normalize([p.title, byDate(p), p.venue, p.topic, p.summary, categories[p.category], ...Object.values(p.links)].join(' '));
  const el = card(p);
  el.dataset.topic = p.category;
  return {p, el, search};
});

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
  for (const {p, el} of items) {
    el.querySelector('.topic-link').hidden = group;
    (group ? groups.get(p.category).grid : timeline).append(el);
  }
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
  const venue = $('#venue').value;
  const query = $('input[type=search]').value.trim();
  const words = query.split(/\s+/).map(normalize);
  const year = $('#year').value, llm = $('#llm').checked, code = $('#code').checked;
  const counts = new Map();
  let total = 0;
  for (const {p, el, search} of items) {
    const show = (!year || year === byDate(p).slice(0,4)) && (!llm || p.llm) && matchesVenue(p, venue) &&
      (!code || p.links.Code) && words.every(word => search.includes(word));
    el.hidden = !show;
    if (show) {
      total++;
      counts.set(p.category, (counts.get(p.category) || 0) + 1);
    }
  }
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
  $('output').textContent = total + (total === 1 ? ' paper' : ' papers');
  $('[type=reset]').hidden = !(venue || year || llm || code || words.some(Boolean));
  $('#empty').hidden = !!total;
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
  if (!scroll || key === 'top') return;
  const target = groups.get(key)?.section;
  const first = $('main section:not([hidden])') || $('#empty');
  (target && !target.hidden ? target : first).scrollIntoView({behavior:'instant'});
  if (target && !target.hidden) jump.value = key;
  highlight();
}
jump.onchange = () => {
  if (location.hash === '#' + jump.value) route(true);
  else location.hash = jump.value;
};
form.oninput = () => filter();
form.onsubmit = event => event.preventDefault();
form.onreset = () => requestAnimationFrame(() => filter());
$('#empty button').onclick = () => form.reset();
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
