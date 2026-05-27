// ============================================
// POLSKI w drodze — App-Logik
// ============================================

const STORAGE_KEY = 'polski_v1';

let state = {
  flashCategory: 'all',
  flashIndex: 0,
  flashShuffle: [],
  flashShowBack: false,
  installDismissed: false,
};

// ===== Persistenz =====
function loadState() {
  try {
    const s = localStorage.getItem(STORAGE_KEY);
    if (s) state = { ...state, ...JSON.parse(s) };
  } catch (e) { console.warn('Load failed', e); }
}
function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  catch (e) { console.warn('Save failed', e); }
}

// ===== NAVIGATION =====
function showScreen(name) {
  // Inhalte lazy laden — Performance & Klarheit
  if (name === 'nouns')           injectOnce('content-nouns', CONTENT.nouns);
  if (name === 'verbs')           injectOnce('content-verbs', CONTENT.verbs);
  if (name === 'cases-overview')  injectOnce('content-cases-overview', CONTENT.casesOverview);
  if (name === 'irregular')       injectOnce('content-irregular', CONTENT.irregular);
  if (name === 'pronouns')        injectOnce('content-pronouns', CONTENT.pronouns);
  if (name === 'pronunciation')   injectOnce('content-pronunciation', CONTENT.pronunciation);
  if (name === 'flashcards')      renderFlashcards();

  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const el = document.getElementById('screen-' + name);
  if (el) el.classList.add('active');

  // Bottom-Nav-Highlight
  document.querySelectorAll('.nav-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.screen === name);
  });

  window.scrollTo({ top: 0, behavior: 'instant' });
}

function injectOnce(id, html) {
  const el = document.getElementById(id);
  if (el && !el.dataset.loaded) {
    el.innerHTML = html;
    el.dataset.loaded = 'true';
  }
}

// ===== ACCORDIONS =====
function toggleAccordion(headEl) {
  const acc = headEl.closest('.accordion');
  acc.classList.toggle('open');
}

// ===== FLASHCARDS =====
function renderFlashcards() {
  const root = document.getElementById('content-flashcards');
  if (root.dataset.initialized) {
    // Nur Karte neu rendern, nicht UI
    updateFlashCard();
    return;
  }

  // Kategorien sammeln
  const cats = ['all', ...new Set(CONTENT.flashcards.map(c => c.cat))];

  let html = `
    <div class="intro-card">
      Tippe auf <strong>"Antwort zeigen"</strong>. Du musst nicht alle Karten am Stück machen — die App merkt sich, wo du warst (lokal auf deinem Gerät).
    </div>

    <div class="flash-category-picker" id="flashChips">
      ${cats.map(c => `
        <button class="flash-chip ${c === state.flashCategory ? 'active' : ''}" data-cat="${c}">
          ${c === 'all' ? 'Alle' : c}
        </button>
      `).join('')}
    </div>

    <div class="flash-stage" id="flashStage">
      <div class="flash-category" id="flashCat"></div>
      <div class="flash-counter" id="flashCounter"></div>
      <div class="flash-front" id="flashFront"></div>
      <div class="flash-back" id="flashBack"></div>
      <div class="flash-controls" id="flashControls"></div>
    </div>

    <div class="tip">
      <strong>Lerntipp:</strong> Versuche, dir die Antwort <em>laut</em> zu sagen, bevor du sie aufdeckst. Aktives Erinnern ist die effektivste Lernmethode.
    </div>
  `;
  root.innerHTML = html;
  root.dataset.initialized = 'true';

  // Chip-Events
  root.querySelectorAll('.flash-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      state.flashCategory = chip.dataset.cat;
      state.flashIndex = 0;
      state.flashShowBack = false;
      buildShuffle();
      root.querySelectorAll('.flash-chip').forEach(c => c.classList.toggle('active', c.dataset.cat === state.flashCategory));
      updateFlashCard();
      saveState();
    });
  });

  buildShuffle();
  updateFlashCard();
}

function buildShuffle() {
  const filtered = state.flashCategory === 'all'
    ? [...CONTENT.flashcards]
    : CONTENT.flashcards.filter(c => c.cat === state.flashCategory);

  // Fisher-Yates Shuffle
  for (let i = filtered.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [filtered[i], filtered[j]] = [filtered[j], filtered[i]];
  }
  state.flashShuffle = filtered;

  if (state.flashIndex >= state.flashShuffle.length) state.flashIndex = 0;
}

function updateFlashCard() {
  if (!state.flashShuffle || state.flashShuffle.length === 0) buildShuffle();
  const card = state.flashShuffle[state.flashIndex];
  if (!card) return;

  document.getElementById('flashCat').textContent = card.cat;
  document.getElementById('flashCounter').textContent = `${state.flashIndex + 1} / ${state.flashShuffle.length}`;
  document.getElementById('flashFront').innerHTML = `<span class="pl-word">${card.front}</span>`;
  document.getElementById('flashBack').innerHTML = card.back;

  const back = document.getElementById('flashBack');
  back.classList.toggle('show', state.flashShowBack);

  const controls = document.getElementById('flashControls');
  if (state.flashShowBack) {
    controls.innerHTML = `
      <button class="flash-btn secondary" onclick="prevFlash()">‹ Zurück</button>
      <button class="flash-btn" onclick="nextFlash()">Nächste ›</button>
    `;
  } else {
    controls.innerHTML = `
      <button class="flash-btn show-back" onclick="revealFlash()">Antwort zeigen</button>
    `;
  }
}

function revealFlash() {
  state.flashShowBack = true;
  updateFlashCard();
}
function nextFlash() {
  state.flashIndex = (state.flashIndex + 1) % state.flashShuffle.length;
  state.flashShowBack = false;
  // Bei Index 0 → neu mischen für Vielfalt
  if (state.flashIndex === 0) buildShuffle();
  updateFlashCard();
  saveState();
  if (navigator.vibrate) navigator.vibrate(15);
}
function prevFlash() {
  state.flashIndex = (state.flashIndex - 1 + state.flashShuffle.length) % state.flashShuffle.length;
  state.flashShowBack = false;
  updateFlashCard();
  saveState();
}

// Funktionen global verfügbar machen für inline onclick
window.showScreen = showScreen;
window.toggleAccordion = toggleAccordion;
window.revealFlash = revealFlash;
window.nextFlash = nextFlash;
window.prevFlash = prevFlash;

// ===== INSTALL =====
let deferredPrompt = null;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  if (!state.installDismissed) {
    document.getElementById('installBanner').classList.add('show');
  }
});
document.getElementById('installBtn')?.addEventListener('click', async () => {
  if (deferredPrompt) {
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    document.getElementById('installBanner').classList.remove('show');
  }
});
document.getElementById('installClose')?.addEventListener('click', () => {
  state.installDismissed = true;
  saveState();
  document.getElementById('installBanner').classList.remove('show');
});

// ===== SERVICE WORKER =====
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(err => console.warn('SW reg failed', err));
  });
}

// ===== INIT =====
loadState();
