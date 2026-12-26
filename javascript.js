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

const books = {"gsb-1.pdf": ["GSB 1  •  Préparation des postes itinérants", 3, [[1, "Un poste pour chaque visiteur médical"], [2, "Du poste modèle à l’image Windows"], [3, "Accéder au serveur de déploiement"]]], "gsb-2.pdf": ["GSB 2  •  Segmentation du réseau et services", 8, [[1, "Segmenter le réseau de GSB"], [2, "De la prise réseau à la sortie Internet"], [3, "Associer chaque prise à un VLAN"], [4, "Acheminer les requêtes des clients"], [5, "Installer et initialiser pfSense"], [6, "Relayer le DHCP et filtrer les accès"], [7, "Préparer REZOLAB et INTRALAB"], [8, "Que démontre le test de connexion ?"]]], "gsb-3.pdf": ["GSB 3  •  Active Directory et droits d’accès", 8, [[1, "Un domaine pour quatre services"], [2, "Organiser les comptes et les groupes"], [3, "Séparer les fichiers personnels et communs"], [4, "Ouvrir les bons lecteurs à la connexion"], [5, "Contrôler les ouvertures de session"], [6, "Préparer Firefox par stratégie de groupe"], [7, "Tester avec deux profils différents"], [8, "Six contrôles validés sur sept"]]], "Rapport de stage.pdf": ["Région Île-de-France  •  Transformation numérique", 3, [[1, "Région Île-de-France"], [2, "Suivre un document et tester un outil"], [3, "Ce que je retiens du travail en collectivité"]]], "Rapport de stage Youssef Bergam Paris cité.pdf": ["Université Paris Cité  •  Support de proximité", 5, [[1, "Université Paris Cité"], [2, "Préparer un poste et traiter une panne"], [3, "Rétablir la connexion d’un poste et d’une salle"], [4, "Préparer 50 tablettes pour les examens"], [5, "Du dépannage à la documentation"]]], "tp/tails.pdf": ["Tails sur clé USB et réseau Tor", 2, [[1, "Démarrer Tails depuis une clé USB"], [2, "Que démontre la connexion à Tor ?"]]], "tp/nat-pat.pdf": ["NAT, PAT et routage dynamique", 3, [[1, "Suivre une adresse à travers le routeur"], [2, "Comparer deux chemins après une panne"], [3, "Publier la page web du site Z"]]], "tp/extensions.pdf": ["Comparer trois extensions de navigateur", 2, [[1, "Comparer trois extensions de navigateur"], [2, "Isoler l’effet de chaque extension"]]], "tp/gpo.pdf": ["Stratégies de groupe et logiciels", 2, [[1, "Appliquer une règle au bon utilisateur"], [2, "Vérifier le déploiement côté client"]]], "tp/domaine.pdf": ["Configurer un domaine de test", 1, [[1, "Préparer un domaine de test"]]], "tp/utilisateurs.pdf": ["Comptes et profils itinérants", 2, [[1, "Gérer les comptes et les profils"], [2, "Comparer trois types de connexion"]]], "tp/maquette.pdf": ["VirtualBox, Kali Linux et pfSense", 2, [[1, "Construire une maquette isolée"], [2, "Vérifier le chemin jusqu’au service web"]]], "tp/ntfs.pdf": ["Droits NTFS et dossiers partagés", 1, [[1, "Qui peut modifier les fichiers du service ?"]]], "tp/inventaire.pdf": ["Inventaire et suivi des mises à jour", 2, [[1, "Suivre les mises à jour d’un poste"], [2, "Inventaire des autres applications"]]], "tp/recueil.pdf": ["11 travaux pratiques • BTS SIO SISR", 20, [[1, "Sommaire"], [2, "Configurer un domaine de test"], [3, "Comptes et profils itinérants"], [5, "Droits NTFS et dossiers partagés"], [6, "Stratégies de groupe et logiciels"], [8, "NAT, PAT et routage dynamique"], [11, "Continuité de service avec HSRP"], [12, "Tails sur clé USB et réseau Tor"], [14, "Comparer trois extensions de navigateur"], [16, "Cookies et empreinte numérique"], [17, "VirtualBox, Kali Linux et pfSense"], [19, "Inventaire et suivi des mises à jour"]]], "tp/cookies.pdf": ["Cookies et empreinte numérique", 1, [[1, "Un navigateur peut-il rester reconnaissable ?"]]], "tp/hsrp.pdf": ["Continuité de service avec HSRP", 1, [[1, "Conserver la passerelle pendant une panne"]]]};
const reader=document.querySelector('#reader');
const closeBook=document.querySelector('#closeBook');
closeBook.onclick=()=>reader.close();
reader.addEventListener('click',e=>{
 const r=reader.getBoundingClientRect();
 if(e.target===reader && (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom))reader.close();
});
if(reader.showModal) for(const card of document.querySelectorAll('.projects article,.sheet,.stage')){
 const link=card.querySelector('a.inline,.s-links a,.read a');
 const dl=card.querySelector('a[download]');
 const path=decodeURIComponent(link.getAttribute('href'));
 if(!books[path])continue;
 const [,count,chapters]=books[path];
 const title=card.querySelector('h4,h3').textContent;
 const tag=card.querySelector('.visual span,.s-top small')?.textContent || 'Rapport de stage';
 function display(e){
  if(e.ctrlKey||e.metaKey||e.shiftKey)return;
  e.preventDefault();
  document.querySelector('#bookCategory').textContent=tag+' · '+count+(count>1?' pages':' page');
  document.querySelector('#bookTitle').textContent=title;
  document.querySelector('#openPdf').href=link.href;
  const take=document.querySelector('#take');
  take.href=link.href;take.download=dl.download;
  const parts=document.querySelector('#parts');
  parts.replaceChildren();
  for(const [number,heading] of chapters){
   const item=document.createElement('a');
   item.href=link.href+'#page='+number; item.target='_blank';item.rel='noopener';
   const page=document.createElement('span');page.textContent='p. '+number;
   item.append(page,heading);parts.append(item);
  }
  reader.showModal(); reader.scrollTop=0;
 }
 link.setAttribute('aria-haspopup','dialog');
 link.setAttribute('aria-label','Sommaire — '+title);
 link.textContent='Sommaire';
 link.onclick=display;
 if(!card.matches('.stage')){
  card.classList.add('selectable');
  card.addEventListener('click',e=>{if(!e.target.closest('a,button')&&!window.getSelection().toString())display(e)});
 }
 if(card.matches('.projects article'))dl.append('Télécharger');
}
