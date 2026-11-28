// Logica dell'interfaccia (niente 3D qui: vedi viewer.js)

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Dati delle specifiche ---------- */
// Le prime 6 righe sono sempre visibili, le altre con "Mostra tutte le specifiche".
const SPECS = [
  {
    id: 'prestazioni', label: 'Prestazioni', still: 0, caption: 'Falco X4 in hovering, vista tre quarti',
    rows: [
      ['Autonomia di volo', '45 min'],
      ['Payload massimo', '2 kg'],
      ['Velocità massima', '72 km/h'],
      ['Resistenza al vento', '12 m/s'],
      ['Grado di protezione', 'IP55'],
      ['Portata di trasmissione', '8 km'],
      ['Tempo di hovering', '40 min'],
      ['Quota massima operativa', '5.000 m s.l.m.'],
      ['Temperatura operativa', '−20 / +50 °C'],
      ['Precisione di hovering (RTK)', '± 0,1 m'],
    ],
    stats: [['72', 'km/h', 'Velocità massima'], ['12', 'm/s', 'Resistenza al vento'], ['−20/+50', '°C', 'Temperatura operativa']],
  },
  {
    id: 'hardware', label: 'Hardware', still: 1, caption: 'Vista dall’alto: bracci aperti e batteria',
    rows: [
      ['Telaio', 'Fibra di carbonio'],
      ['Peso al decollo (senza payload)', '1,2 kg'],
      ['Batteria', 'Li-ion 4S 5.000 mAh, sostituibile a caldo'],
      ['Tempo di ricarica', '55 min'],
      ['Eliche', '9″ ripiegabili, a basso rumore'],
      ['Attacco payload', 'QuickMount, senza attrezzi'],
      ['Motori', '4 brushless, raffreddati ad aria'],
      ['Computer di bordo', '8 core + NPU da 8 TOPS'],
      ['Memoria', '256 GB + microSD'],
    ],
    stats: [['1,2', 'kg', 'Peso'], ['5.000', 'mAh', 'Batteria'], ['8', 'TOPS', 'Calcolo a bordo']],
  },
  {
    id: 'software', label: 'Software', still: 2, caption: 'Sensori frontali di rilevamento ostacoli',
    rows: [
      ['Sistema di volo', 'Volantis FlightOS 3'],
      ['App di missione', 'Volantis Mission (tablet)'],
      ['Missioni automatiche', 'Griglia, orbita, facciata, linea'],
      ['Rilevamento ostacoli', '360°, visione stereo'],
      ['Ritorno automatico', 'Batteria bassa o segnale perso'],
      ['Esportazione dati', 'GeoTIFF, LAS, MP4, R-JPEG'],
      ['SDK', 'Python e C++'],
      ['Aggiornamenti', 'Via rete (OTA)'],
      ['Registro di volo', 'Cifrato, esportabile'],
    ],
    stats: [['4', '', 'Tipi di missione'], ['360', '°', 'Anti-collisione'], ['2', '', 'Linguaggi SDK']],
  },
  {
    id: 'connettivita', label: 'Connettività', still: 3, caption: 'Vista posteriore: antenne e LED di stato',
    rows: [
      ['Trasmissione video', '1080p · 30 fps fino a 8 km'],
      ['Frequenze', '2,4 / 5,8 GHz'],
      ['Rete mobile', '5G integrato'],
      ['Wi-Fi', 'Wi-Fi 6'],
      ['Posizionamento', 'GPS, Galileo, GLONASS, BeiDou'],
      ['Latenza video', '< 200 ms'],
      ['RTK', 'Supportato'],
      ['Cifratura', 'AES-256'],
      ['Remote ID', 'Conforme UE'],
    ],
    stats: [['8', 'km', 'Collegamento video'], ['200', 'ms', 'Latenza massima'], ['5G', '', 'Rete mobile']],
  },
  {
    id: 'dimensioni', label: 'Dimensioni', still: 4, caption: 'Profilo laterale con carrello',
    rows: [
      ['Aperto (L × P × A)', '420 × 420 × 160 mm'],
      ['Chiuso (L × P × A)', '210 × 150 × 110 mm'],
      ['Diagonale (ingombro aperto)', '594 mm'],
      ['Peso', '1,2 kg'],
      ['Peso massimo al decollo', '3,2 kg'],
      ['Classe UE', 'C2'],
      ['Peso batteria', '330 g'],
      ['Custodia rigida', '520 × 380 × 220 mm'],
    ],
    stats: [['594', 'mm', 'Diagonale'], ['3,2', 'kg', 'Peso max al decollo'], ['C2', '', 'Classe UE']],
  },
];

/* ---------- Menu mobile ---------- */
const navToggle = $('[data-nav-toggle]');
const mainNav = $('#main-nav');
navToggle?.addEventListener('click', () => {
  const open = navToggle.getAttribute('aria-expanded') !== 'true';
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? 'Chiudi il menu' : 'Apri il menu');
  mainNav.classList.toggle('is-open', open);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && mainNav.classList.contains('is-open')) { navToggle.click(); navToggle.focus(); }
});
// Su mobile il menu si chiude quando scegli una sezione
mainNav.addEventListener('click', (e) => {
  if (e.target.closest('a') && mainNav.classList.contains('is-open')) navToggle.click();
});

/* ---------- Sub-nav che compare allo scroll ---------- */
const subnav = $('[data-subnav]');
const stage = $('[data-stage]');
subnav.inert = true;
let subnavShown = false;
function updateSubnav() {
  const limit = stage.offsetTop + stage.offsetHeight * 0.55;
  const show = window.scrollY > limit;
  if (show === subnavShown) return;
  subnavShown = show;
  subnav.classList.toggle('is-visible', show);
  subnav.inert = !show;
  subnav.setAttribute('aria-hidden', String(!show));
}
let ticking = false;
window.addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => { updateSubnav(); ticking = false; });
}, { passive: true });
updateSubnav();

// Evidenzia la sezione corrente nella sub-nav
const subLinks = $$('.subnav__links a');
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    subLinks.forEach((a) => a.classList.toggle('is-current', a.hash === `#${entry.target.id}`));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
['panoramica', 'specifiche', 'video', 'risorse'].forEach((id) => {
  const el = document.getElementById(id);
  if (el) sectionObserver.observe(el);
});

/* ---------- Specifiche a tab ---------- */
const tabList = $('[data-tabs]');
const panelsRoot = $('[data-panels]');
const fallbackPlate = $('.feature .plate');

SPECS.forEach((spec, i) => {
  const tab = document.createElement('button');
  tab.className = 'tab';
  tab.type = 'button';
  tab.id = `tab-${spec.id}`;
  tab.setAttribute('role', 'tab');
  tab.setAttribute('aria-controls', `panel-${spec.id}`);
  tab.setAttribute('aria-selected', String(i === 0));
  tab.tabIndex = i === 0 ? 0 : -1;
  tab.textContent = spec.label;
  tabList.append(tab);

  const panel = document.createElement('div');
  panel.className = 'panel';
  panel.id = `panel-${spec.id}`;
  panel.setAttribute('role', 'tabpanel');
  panel.setAttribute('aria-labelledby', tab.id);
  panel.tabIndex = 0;
  panel.hidden = i !== 0;

  const extra = spec.rows.length - 6;
  panel.innerHTML = `
    <figure class="panel__media" data-still-slot="${spec.still}">
      <figcaption class="panel__caption">${spec.caption}</figcaption>
    </figure>
    <div>
      <table class="spec-table">
        <caption>${spec.label}</caption>
        <tbody>
          ${spec.rows.map(([k, v], r) => `<tr${r >= 6 ? ' data-extra' : ''}><th scope="row">${k}</th><td>${v}</td></tr>`).join('')}
        </tbody>
      </table>
      ${extra > 0 ? `<button class="panel__more" type="button" aria-expanded="false">
        <span>Mostra tutte le specifiche</span> <svg class="icon"><use href="#i-chevron-down"/></svg></button>` : ''}
    </div>
    <div class="panel__stats">
      ${spec.stats.map(([v, u, l]) => `<div class="stat lit"><p class="stat__value">${v}${u ? `<small>${u}</small>` : ''}</p><p class="stat__label">${l}</p></div>`).join('')}
    </div>`;

  // Finché il viewer non produce le foto del drone, mostra la tavola tecnica
  if (fallbackPlate) panel.querySelector('.panel__media').prepend(fallbackPlate.cloneNode(true));
  panelsRoot.append(panel);
});

function selectTab(tab, focus = true) {
  $$('.tab', tabList).forEach((t) => {
    const on = t === tab;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
  });
  if (focus) tab.focus();
}
tabList.addEventListener('click', (e) => {
  const tab = e.target.closest('.tab');
  if (tab) selectTab(tab, false);
});
tabList.addEventListener('keydown', (e) => {
  const tabs = $$('.tab', tabList);
  const i = tabs.indexOf(document.activeElement);
  if (i < 0) return;
  const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
  if (next === undefined) return;
  e.preventDefault();
  selectTab(tabs[(next + tabs.length) % tabs.length]);
});
panelsRoot.addEventListener('click', (e) => {
  const btn = e.target.closest('.panel__more');
  if (!btn) return;
  const panel = btn.closest('.panel');
  const open = !panel.classList.contains('is-expanded');
  panel.classList.toggle('is-expanded', open);
  btn.setAttribute('aria-expanded', String(open));
  btn.querySelector('span').textContent = open ? 'Mostra meno specifiche' : 'Mostra tutte le specifiche';
});

/* ---------- Foto del drone generate dal viewer 3D ---------- */
// viewer.js disegna il drone da più angolazioni e le manda qui.
window.addEventListener('falco:stills', (e) => {
  const { spec = [] } = e.detail || {};
  $$('[data-still-slot]').forEach((slot) => {
    const url = spec[Number(slot.dataset.stillSlot)];
    if (!url) return;
    slot.querySelector('.plate')?.remove();
    const img = new Image();
    img.src = url;
    img.alt = slot.querySelector('.panel__caption')?.textContent || 'Falco X4';
    slot.prepend(img);
  });
});

/* ---------- Player video ---------- */
const player = $('[data-player]');
const video = $('[data-player-video]');
const playBtn = $('[data-player-play]');
playBtn.addEventListener('click', () => {
  video.controls = true;          // da qui in poi pausa, volume e barra sono quelli del browser
  video.play();
});
video.addEventListener('play', () => player.classList.add('is-playing'));
video.addEventListener('ended', () => {
  // a fine video torna la copertina con il pulsante per rivederlo
  player.classList.remove('is-playing');
  video.controls = false;
  video.load();
  playBtn.setAttribute('aria-label', 'Rivedi: Test in volo');
  playBtn.focus();
});

/* ---------- Carosello prodotti ---------- */
const track = $('[data-carousel-track]');
const prev = $('[data-carousel="prev"]');
const next = $('[data-carousel="next"]');
function stepWidth() {
  const card = track.firstElementChild;
  return card ? card.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 16) : 300;
}
function updateArrows() {
  const max = track.scrollWidth - track.clientWidth - 2;
  prev.disabled = track.scrollLeft <= 2;
  next.disabled = track.scrollLeft >= max;
}
prev.addEventListener('click', () => track.scrollBy({ left: -stepWidth(), behavior: reduceMotion ? 'auto' : 'smooth' }));
next.addEventListener('click', () => track.scrollBy({ left: stepWidth(), behavior: reduceMotion ? 'auto' : 'smooth' }));
track.addEventListener('scroll', () => requestAnimationFrame(updateArrows), { passive: true });
window.addEventListener('resize', updateArrows);
updateArrows();

/* ---------- Luce che segue il cursore sulle card ---------- */
$$('.file, .product__link, .feature__media').forEach((el) => el.classList.add('lit'));
if (!reduceMotion && window.matchMedia('(hover: hover)').matches) {
  document.addEventListener('pointermove', (e) => {
    const card = e.target.closest?.('.lit');
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  }, { passive: true });
}

/* ---------- Modulo preventivo ---------- */
const form = $('[data-quote]');
const done = $('[data-quote-done]');
const checks = {
  name: (v) => v.trim().length > 1,
  company: (v) => v.trim().length > 1,
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
};
function validate(input) {
  const ok = checks[input.name](input.value);
  const err = document.getElementById(`${input.id}-err`);
  input.setAttribute('aria-invalid', String(!ok));
  if (ok) input.removeAttribute('aria-describedby'); else input.setAttribute('aria-describedby', err.id);
  err.hidden = ok;
  return ok;
}
Object.keys(checks).forEach((name) => {
  const input = form.elements[name];
  input.addEventListener('blur', () => { if (input.value) validate(input); });
  input.addEventListener('input', () => { if (input.getAttribute('aria-invalid') === 'true') validate(input); });
});
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const inputs = Object.keys(checks).map((n) => form.elements[n]);
  const results = inputs.map(validate);
  const firstBad = inputs[results.indexOf(false)];
  if (firstBad) { firstBad.focus(); return; }
  const btn = $('.quote__submit', form);
  btn.disabled = true;
  btn.textContent = 'Invio in corso…';
  setTimeout(() => {
    btn.disabled = false;
    btn.textContent = 'Richiedi preventivo';
    form.reset();
    inputs.forEach((i) => i.removeAttribute('aria-invalid'));
    done.hidden = false;
  }, 800);
});
