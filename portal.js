'use strict';
const get = id => document.getElementById(id);
const root = document.documentElement;
const input = get('filter');
const frame = document.querySelector('iframe');
const cards = Array.from(document.querySelectorAll('.card'));
function read(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}
function save(key, value) {
  try { localStorage.setItem(key, value); } catch { /* Private or restricted browser */ }
}
// Only resource URLs are stored, never AppSheet records.
const saved = new Set((read('uu-saved') || '').split('\n').filter(Boolean));
const items = cards.map(card => {
  const box = document.createElement('div');
  box.className = 'item';
  const star = document.createElement('button');
  star.className = 'star';
  star.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 3 6.5 7 .9-5.2 5 1.5 7-6.3-3.5-6.3 3.5 1.5-7-5.2-5 7-.9Z" stroke="currentColor" stroke-linejoin="round" stroke-width="1.7"/></svg>';
  card.replaceWith(box);
  box.append(card, star);
  star.onclick = () => {
    if (saved.has(card.href)) saved.delete(card.href);
    else saved.add(card.href);
    save('uu-saved', [...saved].join('\n'));
    filter();
    if (box.hidden) groups.querySelector('[data-group="saved"]').focus();
  };
  return {card, star, box};
});
function showDate() {
  get('today').textContent = new Date().toLocaleDateString(root.lang === 'bn' ? 'bn-BD' : 'en-GB',
    {timeZone:'Asia/Dhaka', weekday:'long', day:'numeric', month:'long', year:'numeric'});
}
setInterval(showDate, 60000);
function render() {
  showDate();
  const bn = root.lang === 'bn';
  get('lang').setAttribute('aria-label', bn ? 'Switch to English' : 'বাংলায় দেখুন');
  get('theme').setAttribute('aria-label', bn ? 'থিম বদলান' : 'Change theme');
  input.placeholder = bn ? 'বাংলা বা ইংরেজিতে খুঁজুন' : 'Search resources';
  input.setAttribute('aria-label', input.placeholder);
  get('label').textContent = frame.hidden ? (bn ? 'প্রিভিউ দেখুন' : 'Load preview') : (bn ? 'আবার লোড করুন' : 'Reload preview');
}
root.lang = read('app-lang') === 'bn' ? 'bn' : 'en';
root.dataset.theme = read('color-theme') === 'dark' ? 'dark' : 'light';
get('lang').onclick = () => {
  root.lang = root.lang === 'bn' ? 'en' : 'bn';
  save('app-lang', root.lang);
  render(); filter();
};
get('theme').onclick = () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  save('color-theme', root.dataset.theme);
};
let group = 'all';
const groups = document.querySelector('.groups');
groups.hidden = false;
function filter() {
  const terms = input.value.normalize().toLowerCase().trim().split(/\s+/);
  const bn = root.lang === 'bn';
  for (const {card, star, box} of items) {
    const selected = saved.has(card.href);
    const title = card.querySelector('span[lang="' + root.lang + '"]').textContent;
    star.title = (selected ? (bn ? 'পছন্দ থেকে সরান' : 'Remove from saved') : (bn ? 'পছন্দে রাখুন' : 'Save in this browser')) + ' · ' + title;
    star.setAttribute('aria-label', star.title);
    star.setAttribute('aria-pressed', String(selected));
    const text = (card.textContent + ' ' + card.dataset.tags).normalize().toLowerCase();
    box.hidden = (group === 'saved' ? !selected : group !== 'all' && card.dataset.section !== group) || !terms.every(term => text.includes(term));
  }
  const count = items.filter(item => !item.box.hidden).length;
  const noSaved = group === 'saved' && !items.some(item => saved.has(item.card.href));
  get('no-saved').hidden = !noSaved;
  get('no-match').hidden = noSaved;
  get('empty').hidden = count > 0;
  get('total').textContent = count.toLocaleString(root.lang);
}
function selectGroup(value) {
  group = value;
  for (const button of groups.children) {
    button.setAttribute('aria-pressed', String(button.dataset.group === group));
  }
  filter();
}
groups.onclick = event => {
  const button = event.target.closest('button');
  if (button) selectGroup(button.dataset.group);
};
input.oninput = filter;
get('clear').onclick = () => { input.value = ''; selectGroup('all'); input.focus(); };
function load() {
  get('close-preview').hidden = false;
  frame.hidden = false;
  frame.src = frame.dataset.src;
  render(); filter();
}
get('load').onclick = load;
get('close-preview').onclick = () => {
  frame.hidden = true;
  frame.removeAttribute('src');
  get('close-preview').hidden = true;
  get('label').textContent = root.lang === 'bn' ? 'প্রিভিউ দেখুন' : 'Load preview';
  get('load').focus();
};
document.querySelector('a[href="#app-preview"]').onclick = () => { if (frame.hidden) load(); };
if (location.hash === '#app-preview') load();
render();
filter();
document.addEventListener('keydown', event => {
  if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey ||
      event.target.matches('input,textarea,select,[contenteditable]')) return;
  event.preventDefault();
  input.focus();
  input.select();
});
document.querySelector('nav a[href="#resources"]').addEventListener('click', () => {
  input.value = '';
  selectGroup('all');
});
