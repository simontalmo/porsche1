import { createPhotoRenderer } from './studio-renderer.js';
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
  openDialog(dialogTop('A PROJECT BY SIMON TALMO') + '<div class="about-body"><h2 id="detail-title">A shared obsession.</h2><p>Porsche Perspective is an independent enthusiast concept, originally designed and coded by Simon Talmo. This new edition brings that original passion into an editorial experience.</p><p>This is not an official Porsche website, dealership or ordering service. The design studio changes paint and wheel finishes on the same photograph. A shared concept interior shows Black and Cognac leather; it is not a model-specific specification. Colours are illustrative. Actual options, pricing and availability are provided by Porsche.</p><p>The model collection includes photographs of earlier generations and original concept illustrations. Photography: Porsche / PistonHeads and Unsplash. The model illustrations were newly AI-generated for this edition and are creative representations. Driving footage comes from Simon’s original project.</p><p><a href="https://github.com/simontalmo/porsche1" target="_blank" rel="noopener noreferrer">Explore the project on GitHub</a></p></div>');
}

let configuration;
function setupStudio() {
  const form = $('#configuration-form');
  if (!form) return;
  const hash = new URLSearchParams(location.hash.slice(1));
  configuration = validConfiguration(hash.has('model') ? Object.fromEntries(hash) : storage.read('design', {}));
  $('[data-studio-models]').innerHTML = models.map(model => `<label><input type="radio" name="model" value="${model.id}"><span>${model.name}</span></label>`).join('');
  $('[data-swatches]').innerHTML = finishes.map(finish => `<label class="swatch-label" title="${finish.name}"><input type="radio" name="finish" value="${finish.id}" aria-label="${finish.name}"><span style="--swatch:${finish.color}"></span></label>`).join('');
  let studioView = 'exterior';
  const renderPhoto = createPhotoRenderer($('[data-studio-canvas]'), $('[data-studio-photo]'), state => {
    $('[data-render-status]').textContent = state === 'error' ? 'Preview unavailable. Your selections are kept. Try another model or reload.' : state === 'loading' ? 'Preparing your preview…' : '';
    $('.studio-photograph').setAttribute('aria-busy', String(state === 'loading'));
  });
  document.querySelectorAll('[data-studio-view]').forEach(button => button.addEventListener('click', () => {
    studioView = button.dataset.studioView;
    updateStudio();
  }));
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
    const reference = $('[data-studio-photo]');
    reference.alt = model.alt;
    document.querySelectorAll('[data-studio-view]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.studioView === studioView)));
    $('[data-reference-kind]').textContent = studioView === 'interior' ? 'Concept interior · Material preview' : 'Your exterior · Colour study';
    $('[data-stage-model]').textContent = studioView === 'interior' ? (configuration.interior === 'tan' ? 'Cognac' : 'Black') : model.name;
    void renderPhoto(model, finish, { ...configuration }, studioView);
    $('[data-wheel-name]').textContent = configuration.wheel === 'dark' ? 'Satin dark' : 'Brushed silver';
    $('[data-interior-name]').textContent = configuration.interior === 'tan' ? 'Cognac' : 'Black';
    $('[data-finish-name]').textContent = finish.name;
    $('[data-selected-color]').textContent = finish.name;
    $('[data-finish-mood]').textContent = finish.mood;
    $('[data-config-summary]').textContent = `${model.name} · ${finish.name} · ${configuration.wheel === 'dark' ? 'Satin dark' : 'Brushed silver'} · ${configuration.interior === 'tan' ? 'Cognac' : 'Black'}`;
    $('[data-official-config]').href = model.url;
    history.replaceState(null, '', '#' + new URLSearchParams(configuration).toString());
  }
  form.addEventListener('change', event => { configuration = validConfiguration(Object.fromEntries(new FormData(form))); studioView = event.target.name === 'interior' ? 'interior' : 'exterior'; updateStudio(); });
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
