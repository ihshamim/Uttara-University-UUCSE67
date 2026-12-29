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
function render() {
  const bn = root.lang === 'bn';
  get('lang').setAttribute('aria-label', bn ? 'Switch to English' : 'বাংলায় দেখুন');
  get('theme').setAttribute('aria-label', bn ? 'থিম বদলান' : 'Change theme');
  input.placeholder = bn ? 'বাংলা বা ইংরেজিতে খুঁজুন' : 'Search resources';
  input.setAttribute('aria-label', input.placeholder);
  if (frame.hasAttribute('src')) get('label').textContent = bn ? 'আবার লোড করুন' : 'Reload preview';
}
root.lang = read('app-lang') === 'bn' ? 'bn' : 'en';
root.dataset.theme = read('color-theme') === 'dark' ? 'dark' : 'light';
get('lang').onclick = () => {
  root.lang = root.lang === 'bn' ? 'en' : 'bn';
  save('app-lang', root.lang);
  render();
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
  for (const card of cards) {
    const text = (card.textContent + ' ' + card.dataset.tags).normalize().toLowerCase();
    card.hidden = (group !== 'all' && card.dataset.section !== group) || !terms.every(term => text.includes(term));
  }
  get('empty').hidden = cards.some(card => !card.hidden);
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
input.oninput = () => selectGroup('all');
get('clear').onclick = () => { input.value = ''; selectGroup('all'); input.focus(); };
function load() {
  frame.hidden = false;
  frame.src = frame.dataset.src;
  render();
}
get('load').onclick = load;
document.querySelector('a[href="#app-preview"]').onclick = () => { if (frame.hidden) load(); };
if (location.hash === '#app-preview') load();
render();

