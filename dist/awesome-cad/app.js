'use strict';
const $ = q => document.querySelector(q);
const {categories, papers} = catalog;
const form = $('form'), jump = $('#jump'), dialog = $('dialog');
const groups = new Map();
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
    .filter(([key]) => all || key !== 'Resources')
    .map(([key, url]) => link(key, url));
  if (all && paper.figure) links.push(link('Figure in PDF', paper.figure));
  return links;
}
function detail(paper) {
  $('#detail-title').textContent = paper.title;
  $('#detail-meta').textContent = categories[paper.category] + ' · ' + paper.venue;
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

let itemsBuilt = 0;function card(paper) {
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
  article.append(button, node('div', 'meta', paper.venue), links);
  return article;
}
for (const year of [...new Set(papers.map(p => p.year))].sort().reverse()) {
  $('#year').add(new Option(year, year));
}
for (const [key, name] of Object.entries(categories)) {
  const section = node('section'), grid = node('div', 'grid');
  section.id = key;
  section.append(node('h2', '', name), grid);
  $('main').append(section);
  const nav = node('a','',name), count = node('small');
  nav.href = '#' + key;
  nav.append(count);
  $('nav').append(nav);
  groups.set(key, {section, grid, nav, count, name});
}
const normalize = str => str.toLowerCase().replace(/[\s\-–—_:×]/g, '');
const items = papers.map(p => {
  const search = normalize([p.title, p.venue, p.topic, p.summary, categories[p.category], ...Object.values(p.links)].join(' '));
  const el = card(p);
  groups.get(p.category).grid.append(el);
  return {p, el, search};
});

let current;
function highlight() {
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
  const words = $('input[type=search]').value.trim().split(/\s+/).map(normalize);
  const year = $('#year').value, llm = $('#llm').checked, code = $('#code').checked;
  const counts = new Map();
  let total = 0;
  for (const {p, el, search} of items) {
    const show = (!year || +year === p.year) && (!llm || p.llm) &&
      (!code || p.links.Code) && words.every(word => search.includes(word));
    el.hidden = !show;
    if (show) {
      total++;
      counts.set(p.category, (counts.get(p.category) || 0) + 1);
    }
  }
  jump.length = 1;
  for (const [key, g] of groups) {
    const n = counts.get(key) || 0;
    g.nav.hidden = g.section.hidden = !n;
    g.count.textContent = n;
    if (n) jump.add(new Option(g.name + ' (' + n + ')', key));
  }
  $('output').textContent = total + (total === 1 ? ' paper' : ' papers');
  $('[type=reset]').hidden = !(year || llm || code || words.some(Boolean));
  $('#empty').hidden = !!total;
  jump.disabled = !total;
  if (resetPosition) {
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    const y = $('.layout').getBoundingClientRect().top;
    if (y < 0) window.scrollBy({top: y - 20, behavior: 'instant'});
  }
  highlight();
}
jump.onchange = () => {
  if (jump.value) {
    location.hash = jump.value;
    groups.get(jump.value).section.scrollIntoView();
    jump.selectedIndex = 0;
  }
};
form.oninput = () => filter();
form.onsubmit = event => event.preventDefault();
form.onreset = () => requestAnimationFrame(() => filter());
$('#empty button').onclick = () => form.reset();
filter(false);
window.addEventListener('scroll', highlight, {passive:true});
window.addEventListener('resize', highlight);
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'});
