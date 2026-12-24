/* ===== DATI (modifica qui contenuti e immagini) ===== */
const U = (id, w = 1000) => {
  if (id.startsWith('http') || id.includes('/')) return id;
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
};

const MENU = {
  "Antipasti": [
    ["Tagliere del Castagnolo", "Selezione di salumi e formaggi nostrani con giardiniera home made (7,9,12)", "11", ["Per persona"]],
    ["Lingua bagnetto e prezzemolo", "Terra · (4,6,7,8,9,12)", "13", []],
    ["Uovo 63°", "Crema di cavolfiore e tartufo nero · (3,7,11,12)", "13", ["Vegetariano"]],
    ["Trota bianca marinata", "Al cavolo rosso con porro arrostito e gel di arancia · Agroittica Violi · (2,4,9,12)", "14", ["Acqua"]]
  ],

  "Primi piatti": [
    ["Risotto zucca e robiola", "Con polvere di funghi porcini · (7,9,12)", "15", ["Vegetariano", "Minimo 2 persone"]],
    ["Gnocchi di patate e grano saraceno", "Crema di rapa rossa e crumble di zola al naturale · (1,3,6,7,9,12)", "13", ["Vegetariano"]],
    ["Casoncelli ripieni di carne", "Specialità della tradizione · (1,3,6,7,9,12)", "15", ["Terra e tradizione"]]
  ],

  "Secondi piatti": [
    ["Pancia di maiale", "Marinata, cottura lenta con cipolla rossa caramellata e morbido di patate · (6,8,9,10,11,12)", "19", ["Terra e cortile"]],
    ["Bocconcini di cervo", "Brasati con cremoso di mais · (8,9,12,14)", "20", ["Terra e bosco"]],
    ["Salmone", "Cotto a bassa temperatura, pesto di spinaci e puntarelle · (4,7,8,9,10,11,12)", "21", ["Acqua e orto"]],
    ["Tagliata di manzo", "Radicchio rosso Trevisano stufato e fondo di vitello · (7,9,12)", "20", ["Terra e terra"]],
    ["Costata", "Prezzo per 100 g", "5,50/hg", []],
    ["Fiorentina", "Prezzo per 100 g", "6/hg", []],
    ["Selezione di formaggi", "Con confetture e miele · (7,12)", "13", []]
  ],

  "Contorni": [
    ["Patate al forno", "Contorno", "4,50", []],
    ["Patatine fritte", "Prodotto fresco o surgelato secondo disponibilità", "4", []],
    ["Spadellata d'inverno", "Contorno di stagione", "6", []]
  ],

  "Pizze": [
    ["Verdure di stagione", "Pomodoro, mozzarella Fior di Latte 100% italiana, verdure di stagione · (1,7)", "8", ["Vegetariano"]],
    ["Napoli", "Pomodoro, mozzarella Fior di Latte 100% italiana, filetti di acciughe del Cantabrico · (1,7)", "8,50", []],
    ["Prosciutto e Funghi", "Pomodoro, mozzarella Fior di Latte 100% italiana, prosciutto cotto alta qualità, funghi champignon · (1,7)", "8,50", []],
    ["Prosciutto", "Pomodoro, mozzarella Fior di Latte 100% italiana, prosciutto cotto alta qualità · (1,7)", "8", []],
    ["Capricciosa", "Pomodoro, mozzarella Fior di Latte 100% italiana, prosciutto cotto alta qualità, funghi champignon, carciofi, olive taggiasche, filetti di acciughe del Cantabrico · (1,7,4)", "10", []],
    ["Marinara", "Pomodoro, aglio, basilico fresco di stagione · (1,5)", "5,50", ["Senza mozzarella"]],
    ["Bresaola", "Pomodoro, mozzarella Fior di Latte 100% italiana, bresaola punta d'anca · (1,7)", "10", []],
    ["Patatine", "Pomodoro, mozzarella Fior di Latte 100% italiana, patatine · (1,7)", "9", []],
    ["Crudo", "Pomodoro, mozzarella Fior di Latte 100% italiana, crudo Fior di Fesa · (1,7)", "10", []],
    ["Speck", "Pomodoro, mozzarella Fior di Latte 100% italiana, speck Alto Adige · (1,7)", "9", []],
    ["Margherita", "Pomodoro, mozzarella Fior di Latte 100% italiana · (1,7)", "6,50", ["Vegetariano"]],
    ["Diavola", "Pomodoro, mozzarella Fior di Latte 100% italiana, salame piccante, provola, olive taggiasche · (1,7)", "12", []],
    ["Golosa", "Mozzarella Fior di Latte 100% italiana, pancetta cotta della Giovanna, stracciatella, granella di pistacchio · (1,7,8)", "13", []],
    ["Delicata", "Mozzarella Fior di Latte 100% italiana, pancetta cotta della Giovanna, cipolle caramellate, provola · (1,7,12)", "11", []],
    ["Montanara", "Pomodoro, mozzarella Fior di Latte 100% italiana, salsiccia, patate al forno, Silter D.O.P. in scaglie · (1,7)", "16", []],
    ["Tirolese", "Pomodoro, mozzarella Fior di Latte 100% italiana, funghi porcini, provola, speck Alto Adige · (1,7)", "11", []],
    ["Camuna", "Pomodoro, mozzarella Fior di Latte 100% italiana, Rosa Camuna, speck Alto Adige, funghi porcini · (1,7)", "12", []],
    ["Val Camonica", "Rosa Camuna, pancetta cotta della Giovanna, noci e miele · (1,7,8)", "15", []],
    ["Saporita", "Mozzarella Fior di Latte 100% italiana, prosciutto cotto alta qualità, asparagi, Silter D.O.P. in scaglie · (1,7)", "14", []],
    ["Baita", "Mozzarella Fior di Latte 100% italiana, patate al forno, lardo agli aromi, rosmarino · (1,7,12)", "11", []],
    ["Malga", "Pomodoro, mozzarella Fior di Latte 100% italiana, gorgonzola, lardo agli aromi, noci · (1,7,8,12)", "12", []],
    ["Il Castagnolo", "Pomodoro, mozzarella Fior di Latte 100% italiana, funghi porcini, castagne al miele, lardo agli aromi, Silter D.O.P. in scaglie · (1,7,8,12)", "18", ["Specialità della casa"]]
  ],

  "Vini rossi": [
    ["Valcamonica IGT Perbacco", "Cultivar delle Volte · Merlot e Barbera · 12,5% vol.", "18", []],
    ["Valpolicella Classico DOC", "Viviani · Corvina e Rondinella · 13% vol.", "16", []],
    ["Nebbiolo Langhe DOC", "Enzo Boglietti · Nebbiolo · 14% vol.", "25", []],
    ["Rosso di Montalcino DOC", "Pietroso · Sangiovese · 14% vol.", "37", []],
    ["Lagrein DOC Gummer zu Gries", "Malojer · Lagrein · 13% vol.", "25", []],
    ["Chianti Colli Senesi DOCG Al Canapo", "Bindi Sergardi · Sangiovese · 13,5% vol.", "18", []]
  ],

  "Vini bianchi": [
    ["Valcamonica IGT Giulia", "Cultivar delle Volte · Müller e Trebbiano · 12,5% vol.", "21", []],
    ["Lugana DOC Sorgente", "Citari · Turbiana · 12,5% vol.", "18", []],
    ["Kerner Alto Adige Valle Isarco DOC", "Köfererhof · Kerner · 13,5% vol.", "29", []]
  ],

  "Bollicine": [
    ["Spumante Metodo Classico Brut Gioia", "Cultivar delle Volte · Chardonnay e Müller-Thurgau · 12% vol.", "33", []],
    ["Prosecco DOC Treviso Millesimato Extra Dry", "Gemin · Glera · 11,5% vol.", "15", []],
    ["Franciacorta Brut DOCG", "Martinelli · Chardonnay e Pinot Nero · 12,5% vol.", "32", []],
    ["Franciacorta Satèn DOCG", "Martinelli · Chardonnay · 12,5% vol.", "38", []],
    ["Moscato Spumante Dolce Oltrepò Pavese DOC", "Torrevilla · Moscato · 6% vol.", "15", []]
  ],

  "Bevande analcoliche": [
    ["Coca Cola", "33 cl", "3", []],
    ["Coca Cola Zero", "33 cl", "3", []],
    ["Fanta", "33 cl", "3", []],
    ["Sprite", "33 cl", "3", []],
    ["Estathè Limone / Pesca", "33 cl", "3", []],
    ["Lemon Soda", "33 cl", "3", []],
    ["Acqua Tonica", "33 cl", "3", []],
    ["Coca Cola", "1 litro", "6", []],
    ["Acqua naturale Pineta", "75 cl", "3", []],
    ["Acqua frizzante Pineta", "75 cl", "3", []]
  ],

  "Birre": [
    ["Poretti 4 Luppoli Bionda", "Birra alla spina · Piccola", "3", []],
    ["Poretti 4 Luppoli Bionda", "Birra alla spina · Media", "5", []],
    ["Poretti 4 Luppoli Bionda", "Birra alla spina · 1 litro", "10", []],
    ["Poretti 4 Luppoli Rossa", "Birra alla spina · Piccola", "3,50", []],
    ["Poretti 4 Luppoli Rossa", "Birra alla spina · Media", "6", []],
    ["Poretti 4 Luppoli Rossa", "Birra alla spina · 1 litro", "12", []],
    ["PilsGana", "Birra Tonale", "7", []],
    ["Ipaghera", "Birra Tonale", "7", []],
    ["Weiss del Diaol", "Birra Tonale", "7", []],
    ["Pietra Rossa", "Birra Tonale", "7", []]
  ],

  "Vini alla spina e amari": [
    ["Vino bianco", "Vino alla spina · 1 litro", "8", []],
    ["Vino rosso", "Vino alla spina · 1 litro", "8", []],
    ["Grappa Riserva", "Distillato", "4", []],
    ["Amari classici", "Selezione di amari", "3,50", []]
  ]
};
const GAL = [
  ["Images/Galleria2.jpg", "Piatto della cucina tradizionale"],
  ["Images/Galleria1.jpg", "Specialità della casa"],
  ["Images/Galleria3.jpg", "Sala del ristorante"],
  ["Images/Galleria5.jpg", "Atmosfera del locale"],
  ["Images/Galleria4.jpg", "Sapori del territorio"]
];
const REV = [
  ["Un ambiente accogliente, piatti gustosi e ingredienti di qualità. È sempre un piacere tornare!", "Giulia R."],
  ["Ottima cucina, pizza fragrante e un servizio cordiale. Abbiamo passato davvero una bella serata.", "Marco B."],
  ["Un posto dove sentirsi a casa, tra sapori genuini, attenzione ai dettagli e una bella atmosfera.", "Elena e Paolo"]
];

const WORDS = [
  "Sapori genuini",
  "Cucina di tradizione",
  "Ingredienti selezionati",
  "Ospitalità di famiglia"
];

const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
gsap.registerPlugin(ScrollTrigger);
const RM = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ===== MARQUEE ===== */
$('#track').innerHTML = Array(8).fill(WORDS.map(w => `<span>${w} ✦</span>`).join('')).join('');

/* ===== MENU: tab con transizione ===== */
const tabs = $('#tabs'), list = $('#dishes');
function renderMenu(cat) {
  list.innerHTML = MENU[cat].map(d => `<article class="dish"><div class="top"><h3>${d[0]}</h3><span class="price">€ ${d[2]}</span></div><p>${d[1]}</p>${d[3].map(b => `<span class="badge">${b}</span>`).join('')}</article>`).join('');
  gsap.from('.dish', { y: 24, opacity: 0, stagger: .07, duration: .6, ease: 'power3.out' });
}
Object.keys(MENU).forEach((c, i) => {
  const b = document.createElement('button'); b.className = 'tab'; b.role = 'tab'; b.textContent = c; b.setAttribute('aria-selected', i == 0);
  b.onclick = () => { $$('.tab').forEach(t => t.setAttribute('aria-selected', t === b)); renderMenu(c) };
  tabs.append(b);
});
renderMenu(Object.keys(MENU)[0]);
tabs.addEventListener('scroll', () => { if (tabs.scrollLeft > 8) $('#hint').classList.add('off') }, { passive: true });

/* ===== GALLERIA + LIGHTBOX ===== */

$('#gal').innerHTML = GAL.map((g, i) => `
  <figure data-i="${i}">
    <img loading="lazy" src="${U(g[0], 900)}" alt="${g[1]}">
  </figure>
`).join('');

const lb = $('#lb'), lbi = $('img', lb);
let cur = 0;

const show = i => {
  cur = (i + GAL.length) % GAL.length;
  lbi.src = U(GAL[cur][0], 1800);
  lbi.alt = GAL[cur][1];
};

$$('#gal figure').forEach(f => f.onclick = () => {
  show(+f.dataset.i);
  lb.classList.add('open');
  gsap.from(lbi, {
    scale: .92,
    opacity: 0,
    duration: .5
  });
});

$('.x', lb).onclick = () => lb.classList.remove('open');

$('.p', lb).onclick = () => show(cur - 1);
$('.n', lb).onclick = () => show(cur + 1);

lb.onclick = e => {
  if (e.target === lb) lb.classList.remove('open');
};

/* ===== CAROSELLO ===== */
const sl = $('#slides'), dots = $('#dots'); let ri = 0, rt;
sl.innerHTML = REV.map(r => `<div class="slide"><blockquote>“${r[0]}”</blockquote><cite>${r[1]}</cite></div>`).join('');
REV.forEach((_, i) => { const b = document.createElement('button'); b.setAttribute('aria-label', 'Recensione ' + (i + 1)); b.onclick = () => go(i); dots.append(b) });
function go(i) { ri = i; sl.style.transform = `translateX(-${i * 100}%)`; $$('button', dots).forEach((b, j) => b.classList.toggle('on', j === i)); clearInterval(rt); rt = setInterval(() => go((ri + 1) % REV.length), 6000) }
go(0);

/* ===== NAVBAR E MENU MOBILE ===== */
const nav = $('#nav'), burger = $('#burger'), mob = $('#mob'); let mobOpen = false;
addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 60), { passive: true });
function toggleMob(force) {
  mobOpen = force ?? !mobOpen; burger.classList.toggle('open', mobOpen); nav.classList.toggle('menu-open', mobOpen); burger.setAttribute('aria-expanded', mobOpen); mob.setAttribute('aria-hidden', !mobOpen);
  document.body.style.overflow = mobOpen ? 'hidden' : '';
  if (mobOpen) { gsap.set(mob, { visibility: 'visible' }); gsap.fromTo(mob, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: .7, ease: 'power4.inOut' }); gsap.from('#mob>*', { y: 50, opacity: 0, stagger: .06, delay: .25, duration: .6 }) }
  else gsap.to(mob, { clipPath: 'inset(100% 0 0 0)', duration: .6, ease: 'power4.inOut', onComplete: () => gsap.set(mob, { visibility: 'hidden' }) });
}
burger.onclick = () => toggleMob();
/* Navigazione: chiude il menu mobile e poi scorre alla sezione */
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const t = $(a.getAttribute('href')); if (!t) return;
  e.preventDefault();
  const wasOpen = mobOpen; if (wasOpen) toggleMob(false);
  setTimeout(() => t.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' }), wasOpen ? 450 : 0);
}));
addEventListener('keydown', e => { if (e.key === 'Escape' && mobOpen) toggleMob(false) });
/* Voce attiva nella navbar */
['home', 'storia', 'menu', 'galleria', 'recensioni', 'contatti'].forEach(id => {
  ScrollTrigger.create({ trigger: '#' + id, start: 'top 50%', end: 'bottom 50%', onToggle: s => $$('.links a[href="#' + id + '"]').forEach(a => a.classList.toggle('active', s.isActive)) });
});

/* ===== CURSORE PERSONALIZZATO ===== */
const c = $('#cur');
if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
  const mx = gsap.quickTo(c, 'x', { duration: .25, ease: 'power3' }), my = gsap.quickTo(c, 'y', { duration: .25, ease: 'power3' });
  addEventListener('mousemove', e => { mx(e.clientX); my(e.clientY) });
  document.addEventListener('mouseover', e => c.classList.toggle('big', !!e.target.closest('a,button,.tab,#gal figure,input,select')));
}

/* ===== BOTTONE MAGNETICO ===== */
$$('.magnetic').forEach(b => {
  b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .35, y: (e.clientY - r.top - r.height / 2) * .35, duration: .4 }) });
  b.addEventListener('mouseleave', () => gsap.to(b, { x: 0, y: 0, duration: .7, ease: 'elastic.out(1,.4)' }));
});

/* ===== ANIMAZIONI ALLO SCROLL (reversibili) ===== */
function initScroll() {
  gsap.to('#heroBg', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  $$('.reveal').forEach(el => gsap.fromTo(el, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play reverse play reverse' } }));
  $$('.collage img').forEach(img => {
    gsap.fromTo(img, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.3, ease: 'power4.out', scrollTrigger: { trigger: img, start: 'top 85%', toggleActions: 'play reverse play reverse' } });
    gsap.to(img, { y: +img.dataset.speed, ease: 'none', scrollTrigger: { trigger: '.collage', start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  $$('#gal figure').forEach((f, i) => gsap.fromTo(f, { clipPath: 'inset(0 0 100% 0)', y: 40 }, { clipPath: 'inset(0 0 0% 0)', y: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: f, start: 'top 92%', toggleActions: 'play reverse play reverse' } }));
  gsap.from('.fgrid>div', { y: 60, opacity: 0, stagger: .15, duration: 1, scrollTrigger: { trigger: 'footer', start: 'top 80%', toggleActions: 'play reverse play reverse' } });
}

/* ===== PROGRESSO SCROLL E CONTATORI ===== */
gsap.to('#prog', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: .3 } });
$$('.stats dt').forEach(el => { const o = { v: 0 }; ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => gsap.to(o, { v: +el.dataset.n, duration: 2, ease: 'power2.out', onUpdate: () => el.textContent = Math.round(o.v) }) }) });
/* ===== TITOLO HERO LETTERA PER LETTERA ===== */
$$('.hl').forEach(h => { h.setAttribute('aria-hidden', 'true'); h.innerHTML = [...h.textContent].map(l => l === ' ' ? ' ' : `<span class="ch">${l}</span>`).join('') });

/* ===== PRELOADER + INTRO HERO ===== */
const pl = $('#preLogo');
pl.innerHTML = [...'CASTAGNOLO'].map(l => `<span style="display:inline-block">${l}</span>`).join('');
const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
if (RM) { $('#pre').remove(); initScroll() }
else {
  document.body.style.overflow = 'hidden';
  tl.from('#preLogo span', { yPercent: 110, opacity: 0, stagger: .06, duration: .8 })
    .to('#pre .bar i', { scaleX: 1, duration: 1, ease: 'power2.inOut' }, '-=.3')
    .to('#pre', { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'power4.inOut' }, '+=.15')
    .set('#pre', { display: 'none' })
    .from('.ch', { yPercent: 120, rotate: 6, duration: 1.1, stagger: .04, ease: 'power4.out' }, '-=.5')
    .from('.hero .row>*', { y: 30, opacity: 0, stagger: .15, duration: .9 }, '-=.7')
    .from('nav', { y: -40, opacity: 0, duration: .8 }, '-=.8')
    .add(() => { document.body.style.overflow = ''; initScroll() });
}
