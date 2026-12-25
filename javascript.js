'use strict';

const menu = document.getElementById('menu');
const nav = document.getElementById('nav');
menu.hidden = false;
menu.closest('.bar').classList.add('enhanced');
nav.classList.add('closed');
function setMenu(open) {
  nav.classList.toggle('closed', !open);
  menu.setAttribute('aria-expanded', String(open));
  if (open) nav.querySelector('a').focus({preventScroll: true});
}
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') === 'false'));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('focusin', event => {
  if (!nav.contains(event.target) && !menu.contains(event.target)) setMenu(false);
});
const options = Array.from(nav.querySelectorAll('a'));
let current;
function activeSection() {
  const match = options.filter(a => document.querySelector(a.hash).getBoundingClientRect().top <= 148).pop();
  const next = document.getElementById('contact').getBoundingClientRect().top < innerHeight * .7 ? null : match;
  if (current === next) return;
  if (current) current.removeAttribute('aria-current');
  if (next) next.setAttribute('aria-current', 'location');
  current = next;
}
activeSection();
window.addEventListener('scroll', activeSection, {passive: true});
window.addEventListener('resize', activeSection);

const tp = document.getElementById('tp');
function revealFiles() {
  if (location.hash === '#tp') tp.open = true;
}
revealFiles();
window.addEventListener('hashchange', revealFiles);
document.querySelector('a[href="#tp"]').addEventListener('click', () => { tp.open = true; });

document.querySelector('.tests').hidden = false;
const tests = document.querySelectorAll('.tests button');
tests.forEach(button => button.addEventListener('click', () => {
  tests.forEach(tab => {
    tab.setAttribute('aria-pressed', String(tab === button));
    document.getElementById(tab.getAttribute('aria-controls')).hidden = tab !== button;
  });
}));

const certs = [...document.querySelectorAll('.cert')];
const filters = document.querySelector('.filters');
for (const name of ['Tout', ...new Set(certs.map(item => item.dataset.cat))]) {
  const button = document.createElement('button');
  button.textContent = name;
  button.setAttribute('aria-pressed', String(name === 'Tout'));
  button.addEventListener('click', () => {
    for (const other of filters.children) other.setAttribute('aria-pressed', String(button === other));
    certs.forEach(item => { item.hidden = name !== 'Tout' && item.dataset.cat !== name; });
    const count = certs.filter(item => !item.hidden).length;
    document.getElementById('results').textContent = count + (count === 1 ? ' résultat' : ' résultats');
  });
  filters.append(button);
}

const copy = document.getElementById('copy');
const feedback = document.getElementById('feedback');
if (navigator.clipboard) {
  copy.hidden = false;
  let timeout;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(document.querySelector('address a').textContent.trim());
      feedback.textContent = 'Adresse copiée';
    } catch {
      feedback.textContent = 'Sélectionnez l’adresse pour la copier';
    }
    clearTimeout(timeout);
    timeout = setTimeout(() => { feedback.textContent = ''; }, 2500);
  });
}
