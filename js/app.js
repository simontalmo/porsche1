import { models, finishes, validConfiguration } from './data.js';

const $ = selector => document.querySelector(selector);
const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[char]));
const storage = {
  read(key, fallback) { try { return JSON.parse(localStorage.getItem('porsche-perspective:' + key)) ?? fallback; } catch { return fallback; } },
  write(key, value) { try { localStorage.setItem('porsche-perspective:' + key, JSON.stringify(value)); return true; } catch { return false; } },
};
const storedSaved = storage.read('saved', []);
const saved = new Set(Array.isArray(storedSaved) ? storedSaved.filter(id => models.some(model => model.id === id)) : []);
const detailDialog = $('#detail-dialog');
const navigation = $('#navigation');
let filter = 'all';
let toastTimer;
let lastFocus;
let observer;
function notify(text) {
  const toast = $('#toast');
  toast.textContent = text;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 4300);
}
function openDialog(html, extraClass = '') {
  lastFocus = document.activeElement;
  detailDialog.className = 'detail-dialog ' + extraClass;
  detailDialog.innerHTML = html;
  detailDialog.showModal();
}
function dialogTop(label) {
  return `<div class="dialog-top"><span class="eyebrow">${escape(label)}</span><button class="icon-button close-button" data-close aria-label="Close dialog">×</button></div>`;
}
function observeReveals() {
  if (!('IntersectionObserver' in window)) return;
  observer ??= new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('in-view'); observer.unobserve(entry.target); }
  }), { threshold: .08 });
  document.querySelectorAll('.reveal:not(.in-view)').forEach(element => observer.observe(element));
}
function modelCard(model) {
  return `<article class="model-card reveal" data-id="${model.id}"><button class="model-image" data-detail="${model.id}" aria-label="Explore the ${model.name}"><img src="${model.image}" alt="${model.alt}" loading="lazy" width="900" height="650"><span class="model-category">${model.kind}</span></button><button class="save-model" data-save-model="${model.id}" aria-label="${saved.has(model.id) ? 'Remove' : 'Save'} ${model.name}${saved.has(model.id) ? ' from saved models' : ''}" aria-pressed="${saved.has(model.id)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.1 3.8 12A5.4 5.4 0 0 1 12 5a5.4 5.4 0 0 1 8.2 7Z"/></svg></button><div class="model-card-body"><div><h3>${model.name}</h3><p>${model.character}</p></div><button class="card-open" data-detail="${model.id}" aria-label="View ${model.name} details">+</button></div></article>`;
}
function renderModels() {
  const grid = $('[data-model-grid]');
  const home = $('[data-home-models]');
  if (home) home.innerHTML = [models[0], models[2], models[3]].map(modelCard).join('');
  if (grid) {
    const selected = models.filter(model => filter === 'all' || (filter === 'saved' ? saved.has(model.id) : model.kind === filter));
    grid.innerHTML = selected.length ? selected.map(modelCard).join('') : '<div class="empty-state"><h2>Your collection starts here.</h2><p>Save a model with the heart to keep it in your personal collection.</p><button class="button button-green" data-filter="all">Explore the models</button></div>';
    $('#model-count').textContent = `${selected.length} ${selected.length === 1 ? 'model' : 'models'} to discover`;
  }
  document.querySelectorAll('[data-saved-count]').forEach(element => { element.textContent = saved.size; });
  observeReveals();
}
function showModel(id) {
  const model = models.find(model => model.id === id);
  if (!model) return;
  openDialog(dialogTop('THE COLLECTION · ' + model.kind) + `<div class="detail-layout"><img class="detail-photo" src="${model.image}" alt="${model.alt}"><div class="detail-copy"><span class="eyebrow">${model.character}</span><h2 id="detail-title">${model.name}</h2><p>${model.description}</p><p>${model.detail}</p><dl class="detail-specs"><div><dt>Character</dt><dd>${model.layout}</dd></div><div><dt>Perspective</dt><dd>${model.power}</dd></div><div><dt>Body styles</dt><dd>${model.body}</dd></div></dl><div class="detail-actions"><a class="button button-green" href="manufactors.html#model=${model.id}">Create your expression</a><a class="button button-outline" href="${model.url}" target="_blank" rel="noopener noreferrer">Explore at Porsche</a></div></div></div>`);
}
function showFilm() {
  openDialog(dialogTop('THE FEELING, IN MOTION') + '<h2 id="detail-title" class="sr-only">The driving film</h2><video controls autoplay playsinline preload="metadata" poster="assets/film-poster.webp"><source src="assets/the-drive.mp4" type="video/mp4"><p>Your browser cannot play this video. <a href="assets/the-drive.mp4">Open the film</a>.</p></video><p>Original driving footage from Simon’s first Porsche project. Closed road. Professional driver.</p>', 'film-dialog');
  detailDialog.querySelector('video').play().catch(() => {});
}
function showStory() {
  openDialog(dialogTop('AN ENDURING OBSESSION') + '<div class="story-body"><div><span class="eyebrow">THE STORY</span><h2 id="detail-title">A restless<br><em>kind of heritage.</em></h2></div><ol class="timeline"><li><strong>1948</strong><p>The 356 marks the beginning of the Porsche sports car story. A light, purposeful idea with a lasting influence.</p></li><li><strong>1963</strong><p>The car that would become the 911 makes its debut. The silhouette begins a story that continues to evolve.</p></li><li><strong>2002</strong><p>The Cayenne opens a new chapter, bringing Porsche’s sporting perspective to a different kind of vehicle.</p></li><li><strong>2019</strong><p>The Taycan introduces a fully electric expression of the Porsche sports car.</p></li></ol></div>');
}
function showAbout() {
  openDialog(dialogTop('A PROJECT BY SIMON TALMO') + '<div class="about-body"><h2 id="detail-title">A shared obsession.</h2><p>Porsche Perspective is an independent enthusiast concept, originally designed and coded by Simon Talmo. This new edition brings that original passion into an editorial experience.</p><p>This is not an official Porsche website, dealership or ordering service. The design studio is an illustrative colour study. Actual options, pricing and availability are provided by Porsche.</p><p>The model collection includes photographs of earlier generations and original concept illustrations. Photography: Porsche / PistonHeads and Unsplash. The model illustrations were newly AI-generated for this edition and are creative representations. Driving footage comes from Simon’s original project.</p><p><a href="https://github.com/simontalmo/porsche1" target="_blank" rel="noopener noreferrer">Explore the project on GitHub</a></p></div>');
}

// A deliberately illustrative sports car, rather than a misleading vehicle configurator.
function carIllustration(model) {
  const suv = ['macan', 'cayenne'].includes(model);
  const saloon = ['panamera', 'taycan'].includes(model);
  const roof = suv ? 'M218 164 C235 144 270 109 304 104 L470 104 C506 108 544 139 575 159' : saloon ? 'M218 164 C246 146 279 115 314 111 L439 111 C482 116 513 148 550 164' : 'M218 164 C250 147 279 113 313 109 C369 101 420 117 458 142 L492 164';
  return `<div class="car-art"><svg viewBox="0 0 800 330" role="img" aria-label="Illustrative ${escape(model)} silhouette in your selected finish"><defs><linearGradient id="paint" x1="0" y1="0" x2="0.15" y2="1"><stop offset="0" stop-color="var(--paint-light)"/><stop offset=".38" stop-color="var(--paint)"/><stop offset=".76" stop-color="var(--paint-dark)"/><stop offset="1" stop-color="var(--paint)"/></linearGradient><linearGradient id="glass" x1="0" y1="0" x2=".4" y2="1"><stop stop-color="#74928c"/><stop offset=".55" stop-color="#243d38"/><stop offset="1" stop-color="#11221e"/></linearGradient><radialGradient id="tire"><stop offset=".6" stop-color="#151b19"/><stop offset=".85" stop-color="#303732"/><stop offset="1" stop-color="#111613"/></radialGradient><filter id="shadow"><feGaussianBlur stdDeviation="8"/></filter></defs><ellipse cx="404" cy="265" rx="310" ry="11" fill="#1b2f20" opacity=".19" filter="url(#shadow)"/>
  <path d="M92 210 Q88 185 140 177 L218 164 ${roof.slice(8)} Q605 163 660 180 L702 195 Q720 207 711 235 L665 249 L139 249 Q103 242 94 229Z" fill="url(#paint)" stroke="#13291d" stroke-width="1.5"/>
  <path d="${roof} Q394 153 218 164Z" fill="url(#paint)" stroke="#183528" stroke-width="1.3"/>
  <path d="${suv ? 'M248 155 Q274 121 311 119 L462 119 Q491 124 533 155Z' : saloon ? 'M251 157 Q280 125 316 124 L432 124 Q464 126 507 157Z' : 'M252 157 Q282 124 316 122 Q375 115 414 139 L441 157Z'}" fill="url(#glass)" stroke="#a6b9a6" stroke-width="1.4"/>
  <path d="${suv ? 'M361 119 361 155 M455 119 472 155' : saloon ? 'M354 124 354 157 M435 125 450 157' : 'M348 121 347 158'}" fill="none" stroke="#132c21" stroke-width="5"/>
  <path d="M${suv ? '367' : '348'} 163 L${suv ? '370' : '356'} 232 Q444 240 503 232 L520 170" fill="none" stroke="#142b20" opacity=".55"/>
  <path d="M230 170 Q445 156 663 187" fill="none" stroke="#ffffff" stroke-width="2" opacity=".3"/>
  <path d="M277 227 Q418 239 535 225" fill="none" stroke="#99ac8c" stroke-width="1.4" opacity=".5"/>
  <path d="M141 238 H654" stroke="#11281b" stroke-width="9"/>
  <path d="M660 181 685 189" stroke="#bd3e30" stroke-width="5" stroke-linecap="round"/>
  <ellipse cx="117" cy="195" rx="17" ry="8" transform="rotate(-12 117 195)" fill="#e5eedb" stroke="#697f6a" stroke-width="2"/><path d="M104 197 129 191" stroke="#fff" stroke-width="2"/>
  <path d="M95 218 140 213 M662 220 708 215" stroke="#0c1c13" stroke-width="5"/>
  <path d="M411 173h18" stroke="#1d3427" stroke-width="4" stroke-linecap="round"/>
  <path d="M447 151 462 153 468 161 444 160Z" fill="var(--paint-dark)" stroke="#203e2d"/>
  <path d="M290 155 L293 145 Q295 141 300 142 L304 148 L309 155Z M373 156 L376 147 Q379 144 383 147 L390 156Z" fill="var(--interior)"/>
  ${[209,588].map((x,i)=>`<g transform="translate(${x} 232)"><circle r="51" fill="url(#tire)"/><circle r="40" fill="#879088"/><circle r="36" fill="#1a211e"/><path d="M20-23 24 18" stroke="#c8a642" stroke-width="8"/><g class="wheel-metal">${Array.from({length:10},(_,n)=>`<path transform="rotate(${n*36})" d="M-3-5-4-34 1-37 5-7Z"/>`).join('')}</g><circle r="12" fill="#929e94"/><circle r="7" fill="#353e36"/><circle r="2" fill="#cbb47c"/><circle r="44" fill="none" stroke="#606b61" opacity=".5"/></g>`).join('')}
  <path d="M159 228 Q165 175 208 175 Q254 175 261 228 M536 228 Q541 176 588 176 Q635 176 641 228" fill="none" stroke="var(--paint-light)" opacity=".5" stroke-width="2"/>
  <path d="M106 233 151 243 M648 243 700 230" fill="none" stroke="#dce5cf" opacity=".25"/>
  <text x="459" y="204" fill="#c6d5bb" font-size="9" font-family="Arial" letter-spacing="2">${escape(model.toUpperCase())}</text></svg></div>`;
}
let configuration;
function setupStudio() {
  const form = $('#configuration-form');
  if (!form) return;
  const hash = new URLSearchParams(location.hash.slice(1));
  configuration = validConfiguration(hash.has('model') ? Object.fromEntries(hash) : storage.read('design', {}));
  $('[data-studio-models]').innerHTML = models.map(model => `<label><input type="radio" name="model" value="${model.id}"><span>${model.name}</span></label>`).join('');
  $('[data-swatches]').innerHTML = finishes.map(finish => `<label class="swatch-label" title="${finish.name}"><input type="radio" name="finish" value="${finish.id}" aria-label="${finish.name}"><span style="--swatch:${finish.color}"></span></label>`).join('');
  function syncInputs() {
    for (const [name,value] of Object.entries(configuration)) form.querySelector(`[name="${name}"][value="${value}"]`).checked = true;
    updateStudio();
  }
  function updateStudio() {
    const model = models.find(model => model.id === configuration.model);
    const finish = finishes.find(finish => finish.id === configuration.finish);
    document.documentElement.style.setProperty('--paint', finish.color);
    document.documentElement.style.setProperty('--paint-light', finish.light);
    document.documentElement.style.setProperty('--paint-dark', finish.dark);
    document.documentElement.style.setProperty('--wheel', configuration.wheel === 'dark' ? '#565f59' : '#cbd0ce');
    document.documentElement.style.setProperty('--interior', configuration.interior === 'tan' ? '#ac7950' : '#272a29');
    $('[data-stage-model]').textContent = model.name;
    $('[data-car-art]').innerHTML = carIllustration(model.id);
    $('[data-finish-name]').textContent = finish.name;
    $('[data-selected-color]').textContent = finish.name;
    $('[data-finish-mood]').textContent = finish.mood;
    $('[data-config-summary]').textContent = `${model.name} · ${finish.name} · ${configuration.wheel === 'dark' ? 'Satin dark' : 'Brushed silver'} · ${configuration.interior === 'tan' ? 'Cognac' : 'Black'}`;
    $('[data-official-config]').href = model.url;
    history.replaceState(null, '', '#' + new URLSearchParams(configuration).toString());
  }
  form.addEventListener('change', () => { configuration = validConfiguration(Object.fromEntries(new FormData(form))); updateStudio(); });
  $('[data-reset]').addEventListener('click', () => { configuration = validConfiguration(); syncInputs(); notify('Back to the original expression.'); });
  $('[data-save-design]').addEventListener('click', () => {
    const ok = storage.write('design', configuration);
    $('[data-storage-note]').textContent = ok ? 'Your design is saved in this browser. Come back to it any time.' : 'Browser storage is unavailable. Copy your design link to keep it.';
    notify(ok ? 'Your signature, saved. Come back to it any time.' : 'Could not save here. Copy your design link instead.');
  });
  $('[data-share-design]').addEventListener('click', async () => {
    const url = new URL('manufactors.html', location.href);
    url.hash = new URLSearchParams(configuration).toString();
    try { await navigator.clipboard.writeText(url.href); notify('Design link copied. Share your expression.'); }
    catch {
      openDialog(dialogTop('YOUR DESIGN LINK') + `<div class="about-body"><h2 id="detail-title">Keep your expression.</h2><p>Copy this link to revisit or share your design.</p><label class="copy-fallback">Design link<input readonly aria-label="Design link" value="${escape(url.href)}"></label></div>`);
      const input = detailDialog.querySelector('input'); input.focus(); input.select();
    }
  });
  syncInputs();
  window.addEventListener('hashchange', () => { configuration = validConfiguration(Object.fromEntries(new URLSearchParams(location.hash.slice(1)))); syncInputs(); });
}

document.addEventListener('click', event => {
  const target = event.target.closest('button,a');
  if (!target) return;
  if (target.hasAttribute('data-open-menu')) { navigation.showModal(); $('[data-open-menu]').setAttribute('aria-expanded', 'true'); }
  if (target.hasAttribute('data-close')) target.closest('dialog')?.close();
  if (target.hasAttribute('data-detail')) showModel(target.dataset.detail);
  if (target.hasAttribute('data-film')) showFilm();
  if (target.hasAttribute('data-story')) showStory();
  if (target.hasAttribute('data-about')) showAbout();
  if (target.hasAttribute('data-filter')) {
    filter = target.dataset.filter;
    document.querySelectorAll('.filter-list [data-filter]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === filter)));
    renderModels();
    document.querySelector(`.filter-list [data-filter="${filter}"]`)?.focus({ preventScroll: true });
  }
  if (target.hasAttribute('data-save-model')) {
    const id = target.dataset.saveModel;
    const wasSaved = saved.has(id);
    wasSaved ? saved.delete(id) : saved.add(id);
    const persisted = storage.write('saved', [...saved]);
    renderModels();
    document.querySelector(`[data-save-model="${id}"]`)?.focus({ preventScroll: true });
    notify(!persisted ? 'Saved for this visit. Browser storage is unavailable.' : wasSaved ? 'Removed from your personal collection.' : 'Added to your personal collection.');
  }
});
for (const dialog of [detailDialog, navigation]) {
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    dialog.querySelector('video')?.pause();
    if (dialog === navigation) { $('[data-open-menu]').setAttribute('aria-expanded', 'false'); }
    else lastFocus?.focus({ preventScroll: true });
  });
}
const documentPage = document.body.dataset.page;
if (documentPage === 'models' || documentPage === 'home') renderModels();
if (documentPage === 'studio') setupStudio();
const requested = new URLSearchParams(location.search).get('model');
if (documentPage === 'models' && requested) showModel(requested);
document.querySelectorAll('[data-year]').forEach(element => { element.textContent = new Date().getFullYear(); });
observeReveals();
// Reveal enhancement is enabled only after the observer and all page behaviour are ready.
if (observer) document.documentElement.classList.add('js-ready');
