// ================= BAMBU LAB A1 OWNER'S REFERENCE — APPLE HIG APP LOGIC =================

const VALID_TABS = ['overview', 'filaments', 'studio', 'products', 'cheatsheet', 'maintenance', 'troubleshooting', 'accessories', 'finder'];

let state = {
  activeTab: 'overview',
  activeHotspot: 'toolhead',
  activeNozzle: '0.4',
  studioGoal: 'display',
  studioMaterial: 'pla',
  studioColor: 'multi',
  compat: 'all',
  family: 'all',
  view: 'cards',
  accTier: 'all',
  search: ''
};

// ================= HELPERS =================
function renderBar(value, colorClass, max = 5) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  return `
    <div class="w-full h-1.5 rounded-full bg-black/[0.07] dark:bg-white/[0.1] overflow-hidden">
      <div class="h-full ${colorClass} rounded-full transition-all duration-300" style="width:${pct}%"></div>
    </div>
  `;
}

function getCompatPill(compat, label) {
  if (compat === 'ideal') {
    return `<span class="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#00a843] dark:text-[#30d158]"><span class="status-dot bg-[#00a843] dark:bg-[#30d158]"></span>${label}</span>`;
  }
  if (compat === 'hardened') {
    return `<span class="inline-flex items-center gap-1.5 text-[11px] font-medium text-amber-600 dark:text-amber-400"><span class="status-dot bg-amber-500"></span>${label}</span>`;
  }
  return `<span class="inline-flex items-center gap-1.5 text-[11px] font-medium text-rose-600 dark:text-rose-400"><span class="status-dot bg-rose-500"></span>${label}</span>`;
}

function safeStorageGet(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function safeStorageSet(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {}
}

function parseMaxTemp(str) {
  const nums = (str || '').match(/\d+/g);
  if (!nums || !nums.length) return 0;
  return Math.max(...nums.map(Number));
}

// ================= THEME =================
function initTheme() {
  const saved = safeStorageGet('a1_hub_theme', 'dark');
  document.documentElement.classList.toggle('dark', saved !== 'light');
  document.getElementById('themeToggle').addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark');
    safeStorageSet('a1_hub_theme', isDark ? 'dark' : 'light');
  });
}

// ================= LIGHTBOX =================
function openLightbox(src, caption) {
  const modal = document.getElementById('lightboxModal');
  document.getElementById('lightboxImg').src = src;
  document.getElementById('lightboxImg').alt = caption || 'Preview';
  document.getElementById('lightboxCaption').textContent = caption || '';
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeLightbox() {
  const modal = document.getElementById('lightboxModal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

// ================= TAB NAVIGATION =================
function switchTab(tabId, updateHash = true) {
  if (!VALID_TABS.includes(tabId)) tabId = 'overview';
  state.activeTab = tabId;

  document.querySelectorAll('.nav-tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabId);
  });
  document.querySelectorAll('.tab-panel').forEach(panel => {
    panel.classList.toggle('hidden', panel.id !== `tab-${tabId}`);
  });

  if (updateHash && window.location.hash !== `#${tabId}`) {
    history.replaceState(null, '', `#${tabId}`);
  }
  window.scrollTo(0, 0);
}

// ================= INTERACTIVE A1 ANATOMY EXPLORER =================
function renderAnatomyExplorer() {
  const pinsContainer = document.getElementById('anatomyHotspots');
  const pillsContainer = document.getElementById('anatomyQuickPills');

  pinsContainer.innerHTML = ANATOMY_HOTSPOTS.map(h => `
    <button
      type="button"
      data-hotspot="${h.id}"
      aria-label="Inspect ${h.name}"
      title="${h.num}. ${h.name}"
      class="hotspot-pin ${h.id === state.activeHotspot ? 'active' : ''}"
      style="left:${h.x}%; top:${h.y}%;"
    >${h.num}</button>
  `).join('');

  pillsContainer.innerHTML = ANATOMY_HOTSPOTS.map(h => `
    <button
      type="button"
      data-hotspot="${h.id}"
      class="px-2.5 py-1 rounded-full text-[11px] font-medium transition ${
        h.id === state.activeHotspot
          ? 'bg-[#1d1d1f] dark:bg-white text-white dark:text-black'
          : 'bg-black/[0.05] dark:bg-white/[0.07] text-[#6e6e73] dark:text-[#a1a1a6] hover:text-[var(--text-primary)]'
      }"
    >
      ${h.num}. ${h.name.split(' &')[0]}
    </button>
  `).join('');

  const active = ANATOMY_HOTSPOTS.find(h => h.id === state.activeHotspot) || ANATOMY_HOTSPOTS[0];
  document.getElementById('anatomyInspector').innerHTML = `
    <div class="space-y-4">
      <div class="flex items-center justify-between gap-2">
        <span class="text-xs font-semibold uppercase tracking-[0.1em] text-[#00a843] dark:text-[#30d158]">${active.tag}</span>
        <span class="text-xs font-mono text-[#86868b]">0${active.num} / 07</span>
      </div>
      <div>
        <h3 class="text-xl font-bold leading-snug">${active.name}</h3>
        <p class="text-sm text-[#6e6e73] dark:text-[#a1a1a6] mt-1.5 leading-relaxed">${active.summary}</p>
      </div>
      <div class="apple-subsurface p-4 text-xs space-y-1">
        <div class="font-semibold text-[11px] uppercase tracking-wider text-[#86868b]">Care Rule</div>
        <p class="leading-relaxed">${active.careRule}</p>
      </div>
      <p class="text-xs text-[#6e6e73] dark:text-[#a1a1a6] leading-relaxed">
        <strong class="text-[var(--text-primary)]">Tip:</strong> ${active.proTip}
      </p>
      <button type="button" data-anatomy-jump="${active.jumpTab}" class="btn-secondary w-full text-xs font-semibold">
        ${active.jumpLabel}
      </button>
    </div>
  `;

  document.querySelectorAll('[data-hotspot]').forEach(el => {
    el.addEventListener('click', () => {
      state.activeHotspot = el.dataset.hotspot;
      renderAnatomyExplorer();
    });
  });

  document.querySelectorAll('[data-anatomy-jump]').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.anatomyJump));
  });
}

// ================= INTERACTIVE NOZZLE SELECTOR =================
function renderNozzleSelector() {
  const btns = document.getElementById('nozzleButtons');
  btns.innerHTML = NOZZLE_SIZES.map(n => `
    <button type="button" data-nozzle="${n.id}" class="option-tile text-center py-2.5 px-2 ${n.id === state.activeNozzle ? 'active' : ''}">
      <div class="font-mono font-bold text-sm">${n.size}</div>
      <div class="text-[10px] text-[#86868b] truncate mt-0.5">${n.badge}</div>
    </button>
  `).join('');

  const n = NOZZLE_SIZES.find(item => item.id === state.activeNozzle) || NOZZLE_SIZES[1];
  document.getElementById('nozzleInspector').innerHTML = `
    <div class="space-y-5">
      <div class="flex items-center gap-4">
        <div class="w-14 h-14 rounded-2xl bg-[#141416] border border-white/10 flex items-center justify-center shrink-0" title="Relative orifice scale">
          <div class="rounded-full bg-[#30d158] transition-all duration-300" style="width:${n.orificePx}px; height:${n.orificePx}px;"></div>
        </div>
        <div>
          <div class="flex flex-wrap items-center gap-2">
            <h3 class="text-lg font-bold font-mono">${n.size} Hotend</h3>
            <span class="text-xs text-[#86868b]">• ${n.steel}</span>
          </div>
          <p class="text-xs text-[#6e6e73] dark:text-[#a1a1a6] mt-0.5">Layer heights <strong class="font-mono text-[var(--text-primary)]">${n.layerRange}</strong> — ${n.bestFor}</p>
        </div>
      </div>

      <div class="grid grid-cols-3 gap-4 text-xs">
        <div>
          <div class="flex justify-between text-[#86868b] mb-1.5"><span>Detail</span><span class="font-semibold text-[var(--text-primary)]">${n.detailScore}%</span></div>
          ${renderBar(n.detailScore, 'bg-sky-500', 100)}
        </div>
        <div>
          <div class="flex justify-between text-[#86868b] mb-1.5"><span>Speed</span><span class="font-semibold text-[var(--text-primary)]">${n.speedScore}%</span></div>
          ${renderBar(n.speedScore, 'bg-[#30d158]', 100)}
        </div>
        <div>
          <div class="flex justify-between text-[#86868b] mb-1.5"><span>Strength</span><span class="font-semibold text-[var(--text-primary)]">${n.strengthScore}%</span></div>
          ${renderBar(n.strengthScore, 'bg-amber-500', 100)}
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div>
          <div class="text-[11px] font-semibold text-[#00a843] dark:text-[#30d158] mb-1.5">Recommended</div>
          <div class="flex flex-wrap gap-1.5">${n.safe.map(s => `<span class="px-2.5 py-0.5 rounded-full bg-black/[0.05] dark:bg-white/[0.08] text-[11px]">${s}</span>`).join('')}</div>
        </div>
        <div>
          <div class="text-[11px] font-semibold text-rose-500 mb-1.5">Avoid</div>
          <div class="flex flex-wrap gap-1.5">${n.avoid.map(s => `<span class="px-2.5 py-0.5 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400 text-[11px]">${s}</span>`).join('')}</div>
        </div>
      </div>

      <p class="text-xs text-[#6e6e73] dark:text-[#a1a1a6] leading-relaxed">${n.note}</p>
    </div>
  `;

  btns.querySelectorAll('[data-nozzle]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.activeNozzle = btn.dataset.nozzle;
      renderNozzleSelector();
    });
  });
}

// ================= RENDER OVERVIEW =================
function renderOverview() {
  renderAnatomyExplorer();
  document.getElementById('statIdeal').textContent = FILAMENTS.filter(f => f.compat === 'ideal').length;
  document.getElementById('statHardened').textContent = FILAMENTS.filter(f => f.compat === 'hardened').length;
  document.getElementById('statNotRec').textContent = FILAMENTS.filter(f => f.compat === 'not-recommended').length;

  document.querySelectorAll('[data-stat-jump]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.compat = btn.dataset.statJump;
      state.family = 'all';
      document.querySelectorAll('.compat-pill').forEach(p => p.classList.toggle('active', p.dataset.compat === state.compat));
      document.querySelectorAll('.family-pill').forEach(p => p.classList.toggle('active', p.dataset.family === 'all'));
      renderFilaments();
      switchTab('filaments');
    });
  });

  document.getElementById('officialLinksGrid').innerHTML = OFFICIAL_LINKS.map(link => `
    <a href="${link.url}" target="_blank" rel="noopener noreferrer" class="apple-card apple-card-hover p-5 flex flex-col gap-2 group">
      <div class="flex items-center justify-between">
        <span class="text-[11px] font-semibold uppercase tracking-wider text-[#86868b]">${link.tag}</span>
        <span class="text-xs text-[#86868b] group-hover:text-[#00a843] dark:group-hover:text-[#30d158] transition">↗</span>
      </div>
      <div class="font-semibold text-sm group-hover:text-[#00a843] dark:group-hover:text-[#30d158] transition">${link.title}</div>
      <p class="text-xs text-[#6e6e73] dark:text-[#a1a1a6] leading-relaxed">${link.desc}</p>
    </a>
  `).join('');

  document.getElementById('specsGrid').innerHTML = A1_SPECS.map(s => `
    <div class="apple-subsurface p-3.5">
      <div class="text-[11px] text-[#86868b]">${s.label}</div>
      <div class="font-semibold mt-0.5">${s.value}</div>
    </div>
  `).join('');

  renderSetupChecklist();
}

function renderSetupChecklist() {
  const saved = safeStorageGet('a1_setup_checklist', {});
  const container = document.getElementById('setupChecklistItems');
  container.innerHTML = SETUP_CHECKLIST.map(item => {
    const checked = !!saved[item.id];
    return `
      <label class="apple-subsurface flex items-start gap-3 p-4 cursor-pointer transition ${checked ? 'opacity-65' : ''}">
        <input type="checkbox" data-setup="${item.id}" ${checked ? 'checked' : ''} class="mt-0.5 w-4 h-4 accent-[#30d158] rounded shrink-0" />
        <div>
          <div class="text-xs sm:text-sm font-semibold ${checked ? 'line-through' : ''}">${item.title}</div>
          <div class="text-xs text-[#6e6e73] dark:text-[#a1a1a6] mt-0.5">${item.desc}</div>
        </div>
      </label>
    `;
  }).join('');

  const done = SETUP_CHECKLIST.filter(i => saved[i.id]).length;
  document.getElementById('setupProgressText').textContent = `${done} / ${SETUP_CHECKLIST.length} done`;
  document.getElementById('setupBar').style.width = `${(done / SETUP_CHECKLIST.length) * 100}%`;

  container.querySelectorAll('input[type="checkbox"]').forEach(cb => {
    cb.addEventListener('change', () => {
      saved[cb.dataset.setup] = cb.checked;
      safeStorageSet('a1_setup_checklist', saved);
      renderSetupChecklist();
    });
  });
}

// ================= RENDER FILAMENTS + DEEP-DIVE MODAL =================
function getFilteredFilaments() {
  const q = state.search.toLowerCase().trim();
  return FILAMENTS.filter(f => {
    const matchCompat = state.compat === 'all' || f.compat === state.compat;
    const matchFamily = state.family === 'all' || f.family === state.family;
    const haystack = `${f.name} ${f.family} ${f.summary} ${f.bestFor} ${f.finishText} ${f.nozzle} ${f.feedPath} ${f.details.explanation}`.toLowerCase();
    return matchCompat && matchFamily && (!q || haystack.includes(q));
  });
}

function renderFilaments() {
  const filtered = getFilteredFilaments();
  document.getElementById('resultCount').textContent = `${filtered.length} of ${FILAMENTS.length}`;

  const cardsEl = document.getElementById('filamentCardsContainer');
  const tableWrap = document.getElementById('filamentTableContainer');
  const tableBody = document.getElementById('filamentTableBody');
  const emptyEl = document.getElementById('libraryEmpty');

  if (filtered.length === 0) {
    cardsEl.classList.add('hidden');
    tableWrap.classList.add('hidden');
    emptyEl.classList.remove('hidden');
    return;
  }

  emptyEl.classList.add('hidden');
  cardsEl.classList.toggle('hidden', state.view !== 'cards');
  tableWrap.classList.toggle('hidden', state.view !== 'table');

  cardsEl.innerHTML = filtered.map(f => `
    <article class="apple-card apple-card-hover p-5 flex flex-col">
      <div class="flex items-start justify-between gap-2 mb-2">
        <div>
          <span class="text-[11px] font-semibold uppercase tracking-wider text-[#86868b]">${f.family}</span>
          <h3 class="text-base font-bold leading-snug mt-0.5">${f.name}</h3>
        </div>
        <div class="shrink-0 mt-1">${getCompatPill(f.compat, f.compat === 'ideal' ? 'Ideal' : f.compat === 'hardened' ? 'Hardened' : 'Enclosed')}</div>
      </div>

      <p class="text-xs text-[#6e6e73] dark:text-[#a1a1a6] mb-4 leading-relaxed">${f.summary}</p>

      <!-- Minimal Swatch Dots -->
      <div class="flex items-center gap-1.5 mb-4">
        ${f.swatches.map(c => `<span class="w-3.5 h-3.5 rounded-full border border-black/10 dark:border-white/15 shrink-0" style="background:${c}"></span>`).join('')}
        <span class="text-[11px] text-[#86868b] truncate ml-1">${f.finishText}</span>
      </div>

      <!-- Clean Metric Bars -->
      <div class="apple-subsurface grid grid-cols-3 gap-3 p-3.5 mb-4 text-[11px]">
        <div>
          <div class="flex justify-between text-[#86868b] mb-1"><span>Strength</span><span class="font-semibold text-[var(--text-primary)]">${f.strength}/5</span></div>
          ${renderBar(f.strength, 'bg-[#30d158]')}
        </div>
        <div>
          <div class="flex justify-between text-[#86868b] mb-1"><span>Flex</span><span class="font-semibold text-[var(--text-primary)]">${f.flex}/5</span></div>
          ${renderBar(f.flex, 'bg-sky-500')}
        </div>
        <div>
          <div class="flex justify-between text-[#86868b] mb-1"><span>Ease</span><span class="font-semibold text-[var(--text-primary)]">${f.ease}/5</span></div>
          ${renderBar(f.ease, 'bg-amber-500')}
        </div>
      </div>

      <div class="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs mb-4 mt-auto">
        <div><span class="text-[#86868b]">Heat</span> <span class="font-medium ml-1">${f.heat}</span></div>
        <div><span class="text-[#86868b]">Dry</span> <span class="font-medium ml-1">${f.drySpec.split('•')[0]}</span></div>
        <div class="col-span-2"><span class="text-[#86868b]">Temp</span> <span class="font-mono text-[11px] ml-1">${f.temp}</span></div>
        <div class="col-span-2"><span class="text-[#86868b]">Feed</span> <span class="ml-1">${f.feedPath}</span></div>
        <div class="col-span-2"><span class="text-[#86868b]">Nozzle</span> <span class="ml-1">${f.nozzle}</span></div>
      </div>

      <div class="pt-3 border-t border-black/[0.06] dark:border-white/[0.08] flex items-center gap-2">
        <button type="button" data-open-filament="${f.id}" class="btn-secondary flex-1 text-xs font-semibold py-2">Full Guide</button>
        <a href="${f.storeUrl}" target="_blank" rel="noopener noreferrer" class="btn-secondary text-xs py-2 px-3.5" title="Bambu Lab Store">Store ↗</a>
      </div>
    </article>
  `).join('');

  tableBody.innerHTML = filtered.map(f => `
    <tr class="hover:bg-black/[0.02] dark:hover:bg-white/[0.03] transition">
      <td class="px-4 py-3 font-semibold">${f.name}<div class="text-[10px] font-normal text-[#86868b]">${f.family}</div></td>
      <td class="px-2.5 py-3 whitespace-nowrap">${getCompatPill(f.compat, f.compat === 'ideal' ? 'Ideal' : f.compat === 'hardened' ? 'Hardened' : 'Enclosed')}</td>
      <td class="px-2.5 py-3 font-mono text-[11px] whitespace-nowrap">${f.strength} / ${f.flex} / ${f.ease}</td>
      <td class="px-2.5 py-3 whitespace-nowrap">${f.heat}</td>
      <td class="px-2.5 py-3 text-[#6e6e73] dark:text-[#a1a1a6]">${f.nozzle}</td>
      <td class="px-2.5 py-3 text-[#6e6e73] dark:text-[#a1a1a6]">${f.feedPath}</td>
      <td class="px-2.5 py-3 font-mono text-[11px] whitespace-nowrap">${f.temp}</td>
      <td class="px-2.5 py-3 text-[#6e6e73] dark:text-[#a1a1a6] whitespace-nowrap">${f.drySpec.split(' (')[0]}</td>
      <td class="px-4 py-3 text-right whitespace-nowrap">
        <button type="button" data-open-filament="${f.id}" class="text-xs font-semibold text-[#00a843] dark:text-[#30d158] hover:underline">Guide</button>
      </td>
    </tr>
  `).join('');

  document.querySelectorAll('[data-open-filament]').forEach(btn => {
    btn.addEventListener('click', () => openFilamentModal(btn.dataset.openFilament));
  });
}

function openFilamentModal(id) {
  const f = FILAMENTS.find(item => item.id === id);
  if (!f) return;
  const d = f.details;
  const maxNozzle = parseMaxTemp(d.a1Settings.nozzleTemp);
  const maxBed = parseMaxTemp(d.a1Settings.bedTemp);
  const maxHeat = parseMaxTemp(f.heat);

  document.getElementById('modalContent').innerHTML = `
    <div class="space-y-5">
      <div class="pr-8">
        <div class="flex items-center gap-3 mb-1.5">
          <span class="text-xs font-semibold uppercase tracking-wider text-[#86868b]">${f.family}</span>
          ${getCompatPill(f.compat, f.compatLabel)}
        </div>
        <h2 id="modalTitle" class="text-2xl font-bold">${f.name}</h2>
        <p class="text-sm text-[#6e6e73] dark:text-[#a1a1a6] mt-2 leading-relaxed">${d.explanation}</p>
      </div>

      <div class="apple-subsurface grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 text-xs">
        <div>
          <div class="flex justify-between mb-1.5"><span class="text-[#86868b]">Nozzle (300 °C max)</span><strong class="font-mono">${maxNozzle ? maxNozzle + ' °C' : 'N/A'}</strong></div>
          ${renderBar(maxNozzle, 'bg-rose-500', 300)}
        </div>
        <div>
          <div class="flex justify-between mb-1.5"><span class="text-[#86868b]">Bed (100 °C max)</span><strong class="font-mono">${maxBed ? maxBed + ' °C' : 'N/A'}</strong></div>
          ${renderBar(maxBed, 'bg-amber-500', 100)}
        </div>
        <div>
          <div class="flex justify-between mb-1.5"><span class="text-[#86868b]">Heat Limit</span><strong class="font-mono">${f.heat}</strong></div>
          ${renderBar(maxHeat, 'bg-sky-500', 120)}
        </div>
      </div>

      <div class="apple-subsurface p-4 space-y-2.5">
        <div class="text-[11px] font-semibold uppercase tracking-wider text-[#86868b]">Recommended A1 Settings</div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          <div><span class="text-[#86868b]">Nozzle Temp:</span> <strong>${d.a1Settings.nozzleTemp}</strong></div>
          <div><span class="text-[#86868b]">Bed Temp:</span> <strong>${d.a1Settings.bedTemp}</strong></div>
          <div><span class="text-[#86868b]">Cooling:</span> <strong>${d.a1Settings.cooling}</strong></div>
          <div><span class="text-[#86868b]">Max Flow:</span> <strong>${d.a1Settings.maxFlow}</strong></div>
          <div class="sm:col-span-2"><span class="text-[#86868b]">Build Plate:</span> <strong>${d.a1Settings.plate}</strong></div>
          <div><span class="text-[#86868b]">Feed Path:</span> <strong>${f.feedPath}</strong></div>
          <div><span class="text-[#86868b]">Drying:</span> <strong>${f.drySpec}</strong></div>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div class="apple-subsurface p-4">
          <div class="font-semibold text-[#00a843] dark:text-[#30d158] mb-1.5">Strengths</div>
          <ul class="space-y-1 text-[#6e6e73] dark:text-[#a1a1a6] list-disc list-inside">
            ${d.pros.map(p => `<li>${p}</li>`).join('')}
          </ul>
        </div>
        <div class="apple-subsurface p-4">
          <div class="font-semibold text-rose-500 mb-1.5">Limitations</div>
          <ul class="space-y-1 text-[#6e6e73] dark:text-[#a1a1a6] list-disc list-inside">
            ${d.cons.map(c => `<li>${c}</li>`).join('')}
          </ul>
        </div>
      </div>

      <p class="text-xs text-[#6e6e73] dark:text-[#a1a1a6] leading-relaxed">
        <strong class="text-[var(--text-primary)]">Watch-out:</strong> ${d.watchOut}
      </p>

      <div class="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-black/[0.06] dark:border-white/[0.08]">
        <div class="text-xs text-[#86868b]">Best for: <span class="text-[var(--text-primary)] font-medium">${f.bestFor}</span></div>
        <a href="${f.storeUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary text-xs">View on Store ↗</a>
      </div>
    </div>
  `;

  const modal = document.getElementById('filamentModal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeFilamentModal() {
  const modal = document.getElementById('filamentModal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

// ================= RENDER FINISHES =================
function renderFinishes() {
  const q = state.search.toLowerCase().trim();
  const filtered = FINISHES.filter(f => !q || `${f.name} ${f.examples} ${f.look} ${f.tip}`.toLowerCase().includes(q));
  document.getElementById('finishesGrid').innerHTML = filtered.map(f => `
    <div class="apple-card overflow-hidden flex flex-col">
      <div class="h-20 w-full ${f.swatchClass}"></div>
      <div class="p-3.5 flex-1 flex flex-col gap-1.5">
        <div class="font-semibold text-sm">${f.name}</div>
        <div class="text-[11px] text-[#00a843] dark:text-[#30d158] font-medium">${f.examples}</div>
        <p class="text-xs text-[#6e6e73] dark:text-[#a1a1a6] leading-snug">${f.look}</p>
        <p class="text-[11px] text-[#86868b] mt-auto pt-2 border-t border-black/[0.05] dark:border-white/[0.06]">${f.tip}</p>
      </div>
    </div>
  `).join('') || `<p class="text-[#86868b] text-xs col-span-full">No finishes match your search.</p>`;
}

// ================= BAMBU STUDIO INTERACTIVE SETTINGS BUILDER =================
function renderStudioBuilder() {
  const goalBtns = document.getElementById('studioGoalBtns');
  const matBtns = document.getElementById('studioMaterialBtns');
  const colorBtns = document.getElementById('studioColorBtns');

  goalBtns.innerHTML = Object.entries(STUDIO_GOALS).map(([key, g]) => `
    <button type="button" data-studio-goal="${key}" class="option-tile text-xs font-medium py-2.5 px-3 ${state.studioGoal === key ? 'active' : ''}">
      ${g.label}
    </button>
  `).join('');

  matBtns.innerHTML = Object.entries(STUDIO_MATERIALS).map(([key, m]) => `
    <button type="button" data-studio-mat="${key}" class="option-tile text-xs font-medium py-2.5 px-3.5 flex items-center justify-between gap-2 ${state.studioMaterial === key ? 'active' : ''}">
      <span>${m.label}</span>
      <span class="font-mono text-[10px] text-[#86868b]">${m.nozzle.split(' ')[0]}</span>
    </button>
  `).join('');

  colorBtns.innerHTML = Object.entries(STUDIO_COLOR_MODES).map(([key, c]) => `
    <button type="button" data-studio-color="${key}" class="option-tile text-xs py-2.5 px-3.5 ${state.studioColor === key ? 'active' : ''}">
      <div class="font-medium">${c.label}</div>
      <div class="text-[10px] text-[#86868b] mt-0.5">${c.flushRange}</div>
    </button>
  `).join('');

  const g = STUDIO_GOALS[state.studioGoal];
  const m = STUDIO_MATERIALS[state.studioMaterial];
  const c = STUDIO_COLOR_MODES[state.studioColor];

  document.getElementById('studioRecipeTitle').textContent = `${g.label} — ${m.label} (${c.label})`;

  document.getElementById('studioRecipeOutput').innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 text-xs">
      <div class="apple-subsurface p-4 space-y-1.5">
        <div class="text-[11px] font-semibold uppercase tracking-wider text-[#86868b] mb-2">1. Quality Tab</div>
        <div><span class="text-[#86868b]">Layer Height:</span> <strong class="font-mono">${g.quality.layerHeight}</strong></div>
        <div><span class="text-[#86868b]">Initial Layer:</span> <strong class="font-mono">${g.quality.initialLayer}</strong></div>
        <div><span class="text-[#86868b]">Seam:</span> <strong>${g.quality.seam}</strong></div>
        <div><span class="text-[#86868b]">Wall Generator:</span> <strong>${g.quality.wallGen}</strong></div>
        <div><span class="text-[#86868b]">Wall Order:</span> <strong>${g.quality.wallOrder}</strong></div>
        <div><span class="text-[#86868b]">Ironing:</span> <strong>${g.quality.ironing}</strong></div>
      </div>

      <div class="apple-subsurface p-4 space-y-1.5">
        <div class="text-[11px] font-semibold uppercase tracking-wider text-[#86868b] mb-2">2. Strength Tab</div>
        <div><span class="text-[#86868b]">Wall Loops:</span> <strong class="font-mono">${g.strength.walls}</strong></div>
        <div><span class="text-[#86868b]">Shells:</span> <strong>${g.strength.topBottom}</strong></div>
        <div><span class="text-[#86868b]">Infill Density:</span> <strong class="font-mono">${g.strength.infillDensity}</strong></div>
        <div><span class="text-[#86868b]">Infill Pattern:</span> <strong>${g.strength.infillPattern}</strong></div>
      </div>

      <div class="apple-subsurface p-4 space-y-1.5">
        <div class="text-[11px] font-semibold uppercase tracking-wider text-[#86868b] mb-2">3. Speed Tab</div>
        <div><span class="text-[#86868b]">Outer Wall:</span> <strong class="font-mono">${g.speed.outerWall}</strong></div>
        <div><span class="text-[#86868b]">Inner Wall:</span> <strong class="font-mono">${g.speed.innerWall}</strong></div>
        <div><span class="text-[#86868b]">First Layer:</span> <strong class="font-mono">${g.speed.firstLayer}</strong></div>
        <div><span class="text-[#86868b]">Overhangs:</span> <strong>${g.speed.overhangs}</strong></div>
      </div>

      <div class="apple-subsurface p-4 space-y-1.5">
        <div class="text-[11px] font-semibold uppercase tracking-wider text-[#86868b] mb-2">4. Filament Settings</div>
        <div><span class="text-[#86868b]">Nozzle:</span> <strong class="font-mono">${m.nozzle}</strong></div>
        <div><span class="text-[#86868b]">Heatbed:</span> <strong class="font-mono">${m.bed}</strong></div>
        <div><span class="text-[#86868b]">Part Cooling:</span> <strong>${m.fan}</strong></div>
        <div><span class="text-[#86868b]">Max Flow:</span> <strong class="font-mono">${m.maxFlow}</strong></div>
        <div><span class="text-[#86868b]">Retraction:</span> <strong class="font-mono">${m.retraction}</strong></div>
      </div>

      <div class="apple-subsurface p-4 space-y-1.5">
        <div class="text-[11px] font-semibold uppercase tracking-wider text-[#86868b] mb-2">5. Support &amp; Adhesion</div>
        <div><span class="text-[#86868b]">Support:</span> <strong>${g.support.type}</strong></div>
        <div><span class="text-[#86868b]">Angle:</span> <strong class="font-mono">${g.support.angle}</strong></div>
        <div><span class="text-[#86868b]">Top Z Distance:</span> <strong class="font-mono">${g.support.topZ}</strong></div>
        <div><span class="text-[#86868b]">Brim:</span> <strong>${g.adhesion.brim}</strong></div>
        <div><span class="text-[#86868b]">Brim Gap:</span> <strong class="font-mono">${g.adhesion.brimGap}</strong></div>
      </div>

      <div class="apple-subsurface p-4 space-y-1.5 border-[#00a843]/30 dark:border-[#30d158]/30">
        <div class="text-[11px] font-semibold uppercase tracking-wider text-[#00a843] dark:text-[#30d158] mb-2">6. Color &amp; Waste</div>
        <div><span class="text-[#86868b]">Flush Multiplier:</span> <strong class="font-mono">${c.multiplier}</strong></div>
        <div><span class="text-[#86868b]">Prime Tower:</span> <strong>${c.primeTower}</strong></div>
        <div><span class="text-[#86868b]">Flush Infill:</span> <strong>${c.flushInfill}</strong></div>
        <div><span class="text-[#86868b]">Flush Support:</span> <strong>${c.flushSupport}</strong></div>
        <div><span class="text-[#86868b]">Target Flush:</span> <strong class="font-mono">${c.flushRange}</strong></div>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-[#6e6e73] dark:text-[#a1a1a6]">
      <div class="apple-subsurface p-3.5"><strong class="text-[var(--text-primary)]">Object:</strong> ${g.note}</div>
      <div class="apple-subsurface p-3.5"><strong class="text-[var(--text-primary)]">Material:</strong> ${m.note}</div>
      <div class="apple-subsurface p-3.5"><strong class="text-[var(--text-primary)]">Waste:</strong> ${c.tip}</div>
    </div>
  `;

  document.getElementById('flushMatrixBody').innerHTML = FLUSH_MATRIX.map(row => `
    <tr>
      <td class="px-3.5 py-2.5 font-medium">${row.transition}</td>
      <td class="px-3.5 py-2.5 font-mono font-semibold text-[#00a843] dark:text-[#30d158] whitespace-nowrap">${row.recommended}</td>
      <td class="px-3.5 py-2.5 font-mono text-[#86868b] line-through whitespace-nowrap">${row.defaultVal}</td>
      <td class="px-3.5 py-2.5 text-[#6e6e73] dark:text-[#a1a1a6]">${row.why}</td>
    </tr>
  `).join('');

  goalBtns.querySelectorAll('[data-studio-goal]').forEach(btn => {
    btn.addEventListener('click', () => { state.studioGoal = btn.dataset.studioGoal; renderStudioBuilder(); });
  });
  matBtns.querySelectorAll('[data-studio-mat]').forEach(btn => {
    btn.addEventListener('click', () => { state.studioMaterial = btn.dataset.studioMat; renderStudioBuilder(); });
  });
  colorBtns.querySelectorAll('[data-studio-color]').forEach(btn => {
    btn.addEventListener('click', () => { state.studioColor = btn.dataset.studioColor; renderStudioBuilder(); });
  });
}

// ================= RENDER PRODUCTS =================
function renderProducts() {
  const q = state.search.toLowerCase().trim();
  const filtered = PRODUCTS.filter(p => !q || `${p.category} ${p.examples} ${p.best} ${p.alt} ${p.settings} ${p.tip}`.toLowerCase().includes(q));
  document.getElementById('productsGrid').innerHTML = filtered.map(p => `
    <div class="apple-card apple-card-hover p-5 flex flex-col gap-3">
      <div>
        <h3 class="font-bold text-base">${p.category}</h3>
        <p class="text-xs text-[#86868b] mt-0.5">${p.examples}</p>
      </div>
      <div class="apple-subsurface p-3.5 space-y-1.5 text-xs">
        <div><span class="text-[#86868b]">Primary:</span> <strong class="text-[#00a843] dark:text-[#30d158]">${p.best}</strong></div>
        <div><span class="text-[#86868b]">Alternative:</span> <span>${p.alt}</span></div>
        <div><span class="text-[#86868b]">Nozzle:</span> <span>${p.nozzle}</span></div>
        <div><span class="text-[#86868b]">Slicer:</span> <span class="font-mono text-[11px]">${p.settings}</span></div>
      </div>
      <p class="text-xs text-[#6e6e73] dark:text-[#a1a1a6] mt-auto leading-relaxed"><strong class="text-[var(--text-primary)]">Tip:</strong> ${p.tip}</p>
    </div>
  `).join('') || `<p class="text-[#86868b] text-sm col-span-full">No matching categories found.</p>`;
  return filtered.length;
}

// ================= SPOOL CHECKLIST =================
function renderSpoolChecklist() {
  const saved = safeStorageGet('a1_spool_checklist', {});
  const container = document.getElementById('checklistItems');
  container.innerHTML = SPOOL_CHECKLIST.map(item => {
    const checked = !!saved[item.id];
    return `
      <label class="apple-subsurface flex items-start gap-3 p-4 cursor-pointer transition ${checked ? 'opacity-65' : ''}">
        <input type="checkbox" data-check="${item.id}" ${checked ? 'checked' : ''} class="mt-0.5 w-4 h-4 accent-[#30d158] rounded shrink-0" />
        <div>
          <div class="text-sm font-semibold ${checked ? 'line-through' : ''}">${item.title}</div>
          <div class="text-xs text-[#6e6e73] dark:text-[#a1a1a6] mt-0.5">${item.desc}</div>
        </div>
      </label>
    `;
  }).join('');

  const done = SPOOL_CHECKLIST.filter(i => saved[i.id]).length;
  document.getElementById('checklistProgressText').textContent = `${done} / ${SPOOL_CHECKLIST.length} completed`;
  document.getElementById('checklistBar').style.width = `${(done / SPOOL_CHECKLIST.length) * 100}%`;

  container.querySelectorAll('input[type="checkbox"]').forEach(cb => {
    cb.addEventListener('change', () => {
      saved[cb.dataset.check] = cb.checked;
      safeStorageSet('a1_spool_checklist', saved);
      renderSpoolChecklist();
    });
  });
}

// ================= MAINTENANCE =================
function renderMaintenanceAccordions() {
  const q = state.search.toLowerCase().trim();
  const filtered = MAINTENANCE_GUIDES.filter(g => !q || `${g.title} ${g.freq} ${g.warning} ${g.steps.join(' ')}`.toLowerCase().includes(q));
  const container = document.getElementById('maintenanceAccordions');
  container.innerHTML = filtered.map((g, idx) => `
    <div class="apple-card overflow-hidden">
      <button type="button" data-acc-btn="${g.id}" class="w-full px-6 py-4 flex items-center justify-between gap-3 text-left hover:bg-black/[0.02] dark:hover:bg-white/[0.03] transition">
        <div>
          <div class="text-sm sm:text-base font-semibold">${g.title}</div>
          <div class="text-xs text-[#00a843] dark:text-[#30d158] mt-0.5">${g.freq}</div>
        </div>
        <span class="acc-chevron text-[#86868b] text-base transition-transform duration-200 ${idx === 0 ? 'rotate-180' : ''}">▾</span>
      </button>
      <div id="acc-body-${g.id}" class="${idx === 0 ? '' : 'hidden'} px-6 pb-6 border-t border-black/[0.06] dark:border-white/[0.08] pt-4 space-y-3.5">
        <div class="apple-subsurface p-3.5 text-xs leading-relaxed">
          <strong class="text-amber-500">Important:</strong> <span class="text-[#6e6e73] dark:text-[#a1a1a6]">${g.warning}</span>
        </div>
        <ol class="space-y-2 text-xs sm:text-sm text-[#6e6e73] dark:text-[#a1a1a6] list-decimal list-inside">
          ${g.steps.map(s => `<li class="leading-relaxed">${s}</li>`).join('')}
        </ol>
        <a href="${g.wikiUrl}" target="_blank" rel="noopener noreferrer" class="inline-block text-xs font-semibold text-[#00a843] dark:text-[#30d158] hover:underline">Official Bambu Lab Guide ↗</a>
      </div>
    </div>
  `).join('') || `<p class="text-[#86868b] text-sm">No maintenance guides match your search.</p>`;

  container.querySelectorAll('[data-acc-btn]').forEach(btn => {
    btn.addEventListener('click', () => {
      const body = document.getElementById(`acc-body-${btn.dataset.accBtn}`);
      const chevron = btn.querySelector('.acc-chevron');
      const isHidden = body.classList.contains('hidden');
      body.classList.toggle('hidden', !isHidden);
      chevron.classList.toggle('rotate-180', isHidden);
    });
  });

  return filtered.length;
}

function renderMaintenanceLog() {
  const saved = safeStorageGet('a1_maint_log', {});
  const hoursInput = document.getElementById('printerHoursInput');
  hoursInput.value = safeStorageGet('a1_printer_hours', '');

  const container = document.getElementById('maintLogItems');
  container.innerHTML = MAINT_CHECKLIST.map(item => {
    const entry = saved[item.id];
    const checked = !!entry;
    const lastDone = entry && typeof entry === 'string' ? `Last done: ${entry}` : 'Not logged yet';
    return `
      <label class="apple-subsurface flex items-start gap-3 p-4 cursor-pointer transition ${checked ? 'opacity-65' : ''}">
        <input type="checkbox" data-maint="${item.id}" ${checked ? 'checked' : ''} class="mt-0.5 w-4 h-4 accent-[#30d158] rounded shrink-0" />
        <div class="min-w-0">
          <div class="text-sm font-semibold ${checked ? 'line-through' : ''}">${item.title}</div>
          <div class="text-[11px] text-[#86868b] mt-0.5">${item.freq} • <span class="${checked ? 'text-[#00a843] dark:text-[#30d158] font-medium' : ''}">${lastDone}</span></div>
        </div>
      </label>
    `;
  }).join('');

  const done = MAINT_CHECKLIST.filter(i => !!saved[i.id]).length;
  document.getElementById('maintProgressText').textContent = `${done} / ${MAINT_CHECKLIST.length} done`;
  document.getElementById('maintBar').style.width = `${(done / MAINT_CHECKLIST.length) * 100}%`;

  container.querySelectorAll('input[type="checkbox"]').forEach(cb => {
    cb.addEventListener('change', () => {
      if (cb.checked) {
        const now = new Date();
        const hrs = hoursInput.value ? ` (${hoursInput.value}h)` : '';
        saved[cb.dataset.maint] = now.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }) + hrs;
      } else {
        delete saved[cb.dataset.maint];
      }
      safeStorageSet('a1_maint_log', saved);
      renderMaintenanceLog();
    });
  });
}

// ================= VISUAL TROUBLESHOOTING & TIPS =================
function renderTroubleshooting() {
  const q = state.search.toLowerCase().trim();
  const filteredFixes = TROUBLESHOOTING_GUIDES
    .map((t, idx) => ({ ...t, origIdx: idx }))
    .filter(t => !q || `${t.symptom} ${t.causes} ${t.fixes.join(' ')}`.toLowerCase().includes(q));
  const filteredTips = PRO_TIPS.filter(t => !q || `${t.title} ${t.body}`.toLowerCase().includes(q));

  document.getElementById('troubleshootingGrid').innerHTML = filteredFixes.map(t => `
    <article class="apple-card p-6 flex flex-col gap-4">
      <div class="flex items-center gap-4">
        <div class="w-24 h-16 rounded-xl bg-[#111113] border border-white/10 p-1.5 shrink-0 flex items-center justify-center">
          ${DEFECT_SVGS[t.origIdx] || ''}
        </div>
        <div class="min-w-0 flex-1">
          <div class="text-[11px] font-semibold uppercase tracking-wider text-rose-500 mb-0.5">${t.severity}</div>
          <h4 class="font-bold text-base leading-snug">${t.symptom}</h4>
        </div>
      </div>
      <p class="text-xs text-[#6e6e73] dark:text-[#a1a1a6]"><strong class="text-[var(--text-primary)]">Likely Cause:</strong> ${t.causes}</p>
      <div class="apple-subsurface p-4 text-xs">
        <div class="font-semibold text-[11px] uppercase tracking-wider text-[#86868b] mb-2">Fix Steps</div>
        <ol class="space-y-1.5 text-[#6e6e73] dark:text-[#a1a1a6] list-decimal list-inside">
          ${t.fixes.map(f => `<li class="leading-relaxed">${f}</li>`).join('')}
        </ol>
      </div>
      <a href="${t.wikiUrl}" target="_blank" rel="noopener noreferrer" class="text-xs font-semibold text-[#00a843] dark:text-[#30d158] hover:underline mt-auto">Official Wiki Diagnostic ↗</a>
    </article>
  `).join('') || `<p class="text-[#86868b] text-sm col-span-full">No troubleshooting guides match your search.</p>`;

  document.getElementById('proTipsGrid').innerHTML = filteredTips.map(t => `
    <div class="apple-card p-5 flex flex-col gap-2">
      <h4 class="font-semibold text-sm">${t.title}</h4>
      <p class="text-xs text-[#6e6e73] dark:text-[#a1a1a6] leading-relaxed">${t.body}</p>
    </div>
  `).join('') || `<p class="text-[#86868b] text-sm col-span-full">No pro tips match your search.</p>`;

  return filteredFixes.length + filteredTips.length;
}

// ================= ACCESSORIES =================
function renderAccessories() {
  const q = state.search.toLowerCase().trim();
  const filtered = ACCESSORIES.filter(a => {
    const matchTier = state.accTier === 'all' || a.tier === state.accTier;
    const haystack = `${a.name} ${a.tierLabel} ${a.what} ${a.maintenanceImportance} ${a.steps.join(' ')} ${a.tip}`.toLowerCase();
    return matchTier && (!q || haystack.includes(q));
  });

  document.getElementById('accessoriesGrid').innerHTML = filtered.map(a => `
    <article class="apple-card apple-card-hover p-6 flex flex-col gap-3.5">
      <div class="flex items-start justify-between gap-3">
        <h3 class="font-bold text-base leading-snug">${a.name}</h3>
        <span class="text-[11px] font-semibold text-[#00a843] dark:text-[#30d158] whitespace-nowrap shrink-0">${a.tierLabel}</span>
      </div>

      <p class="text-xs text-[#6e6e73] dark:text-[#a1a1a6] leading-relaxed">${a.what}</p>

      <div class="apple-subsurface p-3.5 text-xs leading-relaxed">
        <div class="text-[10px] font-semibold uppercase tracking-wider text-[#00a843] dark:text-[#30d158] mb-1">Maintenance Importance</div>
        <p>${a.maintenanceImportance}</p>
      </div>

      <div class="apple-subsurface p-3.5 text-xs">
        <div class="text-[10px] font-semibold uppercase tracking-wider text-[#86868b] mb-1.5">How to Use</div>
        <ol class="space-y-1.5 text-[#6e6e73] dark:text-[#a1a1a6] list-decimal list-inside">
          ${a.steps.map(s => `<li class="leading-relaxed">${s}</li>`).join('')}
        </ol>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-3 mt-auto pt-3 border-t border-black/[0.06] dark:border-white/[0.08] text-xs">
        <p class="text-[#6e6e73] dark:text-[#a1a1a6] flex-1 min-w-[200px]"><strong class="text-[var(--text-primary)]">Tip:</strong> ${a.tip}</p>
        ${a.officialUrl ? `<a href="${a.officialUrl}" target="_blank" rel="noopener noreferrer" class="btn-secondary text-[11px] py-1.5 px-3">${a.officialLabel}</a>` : ''}
      </div>
    </article>
  `).join('') || `<p class="text-[#86868b] text-sm col-span-full">No matching accessories found.</p>`;

  return filtered.length;
}

// ================= PROJECT FINDER =================
function showFinderResult(goal) {
  const data = FINDER_GOALS[goal];
  if (!data) return;
  document.querySelectorAll('.finder-btn').forEach(btn => {
    const active = btn.dataset.goal === goal;
    btn.classList.toggle('active', active && goal !== 'heat');
    btn.classList.toggle('active-warn', active && goal === 'heat');
  });

  document.getElementById('finderResult').innerHTML = `
    <div class="w-full space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h3 class="text-xl font-bold">${data.primary}</h3>
        <span class="text-xs font-semibold ${goal === 'heat' ? 'text-rose-500' : 'text-[#00a843] dark:text-[#30d158]'}">${data.badge}</span>
      </div>
      <p class="text-sm text-[#6e6e73] dark:text-[#a1a1a6] leading-relaxed">${data.why}</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
        <div class="apple-subsurface p-3.5"><div class="text-[#86868b] mb-0.5">Alternative</div><div class="font-semibold">${data.alt}</div></div>
        <div class="apple-subsurface p-3.5"><div class="text-[#86868b] mb-0.5">Nozzle</div><div class="font-semibold">${data.nozzle}</div></div>
        <div class="apple-subsurface p-3.5"><div class="text-[#86868b] mb-0.5">Build Plate</div><div class="font-semibold">${data.plate}</div></div>
        <div class="apple-subsurface p-3.5"><div class="text-[#86868b] mb-0.5">Feed Path</div><div class="font-semibold">${data.feed}</div></div>
      </div>
      <p class="text-xs text-[#6e6e73] dark:text-[#a1a1a6]"><strong class="text-[var(--text-primary)]">A1 Pro-Tip:</strong> ${data.tip}</p>
    </div>
  `;
}

// ================= GLOBAL SEARCH =================
function runGlobalSearch() {
  const filCount = getFilteredFilaments().length;
  renderFilaments();
  renderFinishes();
  const prodCount = renderProducts();
  const maintCount = renderMaintenanceAccordions();
  const troubleCount = renderTroubleshooting();
  const accCount = renderAccessories();

  const q = state.search.trim();
  const banner = document.getElementById('searchStatusBanner');
  const counts = {
    filaments: filCount,
    products: prodCount,
    maintenance: maintCount,
    troubleshooting: troubleCount,
    accessories: accCount
  };

  Object.entries(counts).forEach(([tab, count]) => {
    const badge = document.querySelector(`[data-badge="${tab}"]`);
    if (!badge) return;
    if (q && count > 0) {
      badge.textContent = count;
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }
  });

  if (!q) {
    banner.classList.add('hidden');
    return;
  }

  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  banner.classList.remove('hidden');
  document.getElementById('searchStatusText').textContent = `${total} matches for "${q}"`;

  const labels = { filaments: 'Filaments', products: 'What to Print', maintenance: 'Maintenance', troubleshooting: 'Fixes', accessories: 'Accessories' };
  document.getElementById('searchQuickJump').innerHTML = Object.entries(counts)
    .filter(([, c]) => c > 0)
    .map(([tab, c]) => `<button type="button" data-jump-tab="${tab}" class="px-2.5 py-0.5 rounded-full bg-black/[0.06] dark:bg-white/[0.1] hover:bg-[#30d158] hover:text-black font-medium transition">${labels[tab]} (${c})</button>`)
    .join('') || `<span>No matches</span>`;

  document.querySelectorAll('[data-jump-tab]').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.jumpTab));
  });
}

// ================= INIT =================
function init() {
  initTheme();
  renderOverview();
  renderFilaments();
  renderFinishes();
  renderStudioBuilder();
  renderProducts();
  renderNozzleSelector();
  renderSpoolChecklist();
  renderMaintenanceAccordions();
  renderMaintenanceLog();
  renderTroubleshooting();
  renderAccessories();

  const initialHash = window.location.hash.replace('#', '');
  switchTab(VALID_TABS.includes(initialHash) ? initialHash : 'overview', false);
  window.addEventListener('hashchange', () => {
    const h = window.location.hash.replace('#', '');
    if (VALID_TABS.includes(h)) switchTab(h, false);
  });

  document.querySelectorAll('.nav-tab').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  document.querySelectorAll('[data-quick-family]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.family = btn.dataset.quickFamily;
      state.compat = 'all';
      document.querySelectorAll('.family-pill').forEach(p => p.classList.toggle('active', p.dataset.family === state.family));
      document.querySelectorAll('.compat-pill').forEach(p => p.classList.toggle('active', p.dataset.compat === 'all'));
      renderFilaments();
    });
  });
  document.querySelectorAll('[data-quick-compat]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.compat = btn.dataset.quickCompat;
      state.family = 'all';
      document.querySelectorAll('.compat-pill').forEach(p => p.classList.toggle('active', p.dataset.compat === state.compat));
      document.querySelectorAll('.family-pill').forEach(p => p.classList.toggle('active', p.dataset.family === 'all'));
      renderFilaments();
    });
  });

  document.querySelectorAll('.compat-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      state.compat = pill.dataset.compat;
      document.querySelectorAll('.compat-pill').forEach(p => p.classList.toggle('active', p.dataset.compat === state.compat));
      renderFilaments();
    });
  });

  document.querySelectorAll('.family-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      state.family = pill.dataset.family;
      document.querySelectorAll('.family-pill').forEach(p => p.classList.toggle('active', p.dataset.family === state.family));
      renderFilaments();
    });
  });

  const viewCardsBtn = document.getElementById('viewCardsBtn');
  const viewTableBtn = document.getElementById('viewTableBtn');
  viewCardsBtn.addEventListener('click', () => {
    state.view = 'cards';
    viewCardsBtn.classList.add('active');
    viewTableBtn.classList.remove('active');
    renderFilaments();
  });
  viewTableBtn.addEventListener('click', () => {
    state.view = 'table';
    viewTableBtn.classList.add('active');
    viewCardsBtn.classList.remove('active');
    renderFilaments();
  });

  const searchInput = document.getElementById('globalSearch');
  const clearBtn = document.getElementById('clearSearch');
  searchInput.addEventListener('input', () => {
    state.search = searchInput.value;
    clearBtn.classList.toggle('hidden', !state.search);
    runGlobalSearch();
  });
  clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    state.search = '';
    clearBtn.classList.add('hidden');
    runGlobalSearch();
  });

  document.addEventListener('keydown', e => {
    if (e.key === '/' && document.activeElement !== searchInput && document.activeElement.tagName !== 'INPUT') {
      e.preventDefault();
      searchInput.focus();
    } else if (e.key === 'Escape') {
      closeFilamentModal();
      closeLightbox();
      if (document.activeElement === searchInput) searchInput.blur();
    }
  });

  document.querySelectorAll('[data-lightbox]').forEach(btn => {
    btn.addEventListener('click', () => openLightbox(btn.dataset.lightbox, btn.dataset.lightboxCaption));
  });
  document.getElementById('closeLightboxBtn').addEventListener('click', closeLightbox);
  document.getElementById('lightboxModal').addEventListener('click', e => {
    if (e.target.id === 'lightboxModal') closeLightbox();
  });

  document.getElementById('resetFiltersBtn').addEventListener('click', () => {
    state.compat = 'all';
    state.family = 'all';
    state.search = '';
    searchInput.value = '';
    clearBtn.classList.add('hidden');
    document.querySelector('.compat-pill[data-compat="all"]').click();
    document.querySelector('.family-pill[data-family="all"]').click();
    runGlobalSearch();
  });
  document.getElementById('resetSetupBtn').addEventListener('click', () => { safeStorageSet('a1_setup_checklist', {}); renderSetupChecklist(); });
  document.getElementById('resetChecklistBtn').addEventListener('click', () => { safeStorageSet('a1_spool_checklist', {}); renderSpoolChecklist(); });
  document.getElementById('resetMaintBtn').addEventListener('click', () => { safeStorageSet('a1_maint_log', {}); renderMaintenanceLog(); });
  document.getElementById('printerHoursInput').addEventListener('input', e => safeStorageSet('a1_printer_hours', e.target.value));

  document.querySelectorAll('.acc-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      state.accTier = pill.dataset.accTier;
      document.querySelectorAll('.acc-pill').forEach(p => p.classList.toggle('active', p.dataset.accTier === state.accTier));
      renderAccessories();
    });
  });

  document.querySelectorAll('.finder-btn').forEach(btn => {
    btn.addEventListener('click', () => showFinderResult(btn.dataset.goal));
  });

  const copyStudioBtn = document.getElementById('copyStudioRecipeBtn');
  if (copyStudioBtn) {
    copyStudioBtn.addEventListener('click', () => {
      const g = STUDIO_GOALS[state.studioGoal];
      const m = STUDIO_MATERIALS[state.studioMaterial];
      const c = STUDIO_COLOR_MODES[state.studioColor];
      const text = [
        `Bambu Studio A1: ${g.label} | ${m.label} | ${c.label}`,
        `Quality: Layer ${g.quality.layerHeight}, Initial ${g.quality.initialLayer}, Seam ${g.quality.seam}, Wall Gen ${g.quality.wallGen}`,
        `Strength: ${g.strength.walls}, ${g.strength.topBottom}, Infill ${g.strength.infillDensity} ${g.strength.infillPattern}`,
        `Speed: Outer Wall ${g.speed.outerWall}, First Layer ${g.speed.firstLayer}`,
        `Filament: Nozzle ${m.nozzle}, Bed ${m.bed}, Cooling ${m.fan}, Max Flow ${m.maxFlow}`,
        `Support/Brim: ${g.support.type}, Top Z ${g.support.topZ}, Brim ${g.adhesion.brim}`,
        `AMS/Color: Multiplier ${c.multiplier}, Prime Tower ${c.primeTower}, Flush Infill ${c.flushInfill}, Target ${c.flushRange}`
      ].join('\n');
      navigator.clipboard?.writeText(text).then(() => {
        copyStudioBtn.textContent = 'Copied';
        setTimeout(() => { copyStudioBtn.textContent = 'Copy Summary'; }, 1600);
      }).catch(() => {});
    });
  }

  document.getElementById('closeModalBtn').addEventListener('click', closeFilamentModal);
  document.getElementById('filamentModal').addEventListener('click', e => {
    if (e.target.id === 'filamentModal') closeFilamentModal();
  });
}

window.addEventListener('DOMContentLoaded', init);
