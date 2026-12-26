// ================= BAMBU LAB A1 OWNER'S HUB — APP LOGIC =================

const VALID_TABS = ['overview', 'filaments', 'products', 'cheatsheet', 'maintenance', 'troubleshooting', 'accessories', 'finder'];

let state = {
  activeTab: 'overview',
  compat: 'all',
  family: 'all',
  view: 'cards',
  accTier: 'all',
  search: ''
};

// ================= HELPERS =================
function renderBar(value, colorClass) {
  const pct = Math.min(100, Math.max(0, (value / 5) * 100));
  return `
    <div class="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
      <div class="h-full ${colorClass} rounded-full" style="width:${pct}%"></div>
    </div>
  `;
}

function getCompatBadge(compat, label) {
  if (compat === 'ideal') {
    return `<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-bambu-700 dark:text-emerald-300 border border-emerald-500/30">${label}</span>`;
  }
  if (compat === 'hardened') {
    return `<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30">${label}</span>`;
  }
  return `<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-500/30">${label}</span>`;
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

// ================= THEME =================
function initTheme() {
  const saved = safeStorageGet('a1_hub_theme', 'dark');
  document.documentElement.classList.toggle('dark', saved !== 'light');
  document.getElementById('themeToggle').addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark');
    safeStorageSet('a1_hub_theme', isDark ? 'dark' : 'light');
  });
}

// ================= TAB NAVIGATION & HASH ROUTING =================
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
}

// ================= RENDER OVERVIEW =================
function renderOverview() {
  document.getElementById('statIdeal').textContent = FILAMENTS.filter(f => f.compat === 'ideal').length;
  document.getElementById('statHardened').textContent = FILAMENTS.filter(f => f.compat === 'hardened').length;
  document.getElementById('statNotRec').textContent = FILAMENTS.filter(f => f.compat === 'not-recommended').length;

  document.getElementById('officialLinksGrid').innerHTML = OFFICIAL_LINKS.map(link => `
    <a href="${link.url}" target="_blank" rel="noopener noreferrer"
       class="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 p-4 hover:border-bambu-500/60 hover:-translate-y-0.5 transition flex flex-col gap-2 shadow-sm">
      <div class="flex items-center justify-between">
        <span class="text-xl">${link.icon}</span>
        <span class="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 group-hover:bg-bambu-500/15 group-hover:text-bambu-700 dark:group-hover:text-emerald-300 transition">${link.tag} ↗</span>
      </div>
      <div class="font-bold text-sm text-slate-900 dark:text-white group-hover:text-bambu-600 dark:group-hover:text-emerald-400 transition">${link.title}</div>
      <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">${link.desc}</p>
    </a>
  `).join('');

  document.getElementById('specsGrid').innerHTML = A1_SPECS.map(s => `
    <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800">
      <div class="text-[11px] text-slate-500 dark:text-slate-400">${s.label}</div>
      <div class="font-semibold text-slate-900 dark:text-slate-100 mt-0.5">${s.value}</div>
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
      <label class="flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition ${checked ? 'border-bambu-500/40 bg-bambu-500/10' : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 hover:border-slate-300 dark:hover:border-slate-700'}">
        <input type="checkbox" data-setup="${item.id}" ${checked ? 'checked' : ''} class="mt-0.5 w-4 h-4 accent-emerald-500 rounded shrink-0" />
        <div>
          <div class="text-xs sm:text-sm font-semibold ${checked ? 'text-bambu-800 dark:text-emerald-200 line-through' : 'text-slate-900 dark:text-white'}">${item.title}</div>
          <div class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">${item.desc}</div>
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

// ================= RENDER FILAMENTS + MODAL =================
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
  document.getElementById('resultCount').textContent = `Showing ${filtered.length} of ${FILAMENTS.length}`;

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
    <article class="flex flex-col rounded-2xl border ${f.compat === 'not-recommended' ? 'border-rose-500/35 bg-rose-500/5 dark:bg-rose-950/10' : f.compat === 'hardened' ? 'border-amber-500/35 bg-white dark:bg-slate-900/80' : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80'} p-4 hover:border-bambu-500/50 transition shadow-sm">
      <div class="flex items-start justify-between gap-2 mb-2">
        <div>
          <span class="text-[10px] font-bold uppercase tracking-wider text-slate-400">${f.family}</span>
          <h3 class="text-base font-bold text-slate-900 dark:text-white leading-snug">${f.name}</h3>
        </div>
        <div class="shrink-0">${getCompatBadge(f.compat, f.compat === 'ideal' ? 'Ideal' : f.compat === 'hardened' ? 'Hardened' : 'No Enclosure')}</div>
      </div>

      <p class="text-xs text-slate-600 dark:text-slate-400 mb-3">${f.summary}</p>

      <div class="flex items-center gap-1.5 mb-3">
        ${f.swatches.map(c => `<span class="w-4 h-4 rounded-full border border-black/15 dark:border-white/15 shrink-0" style="background:${c}"></span>`).join('')}
        <span class="text-[11px] text-slate-500 dark:text-slate-400 truncate ml-1">${f.finishText}</span>
      </div>

      <div class="grid grid-cols-3 gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800/80 mb-3 text-[11px]">
        <div>
          <div class="flex justify-between text-slate-500 dark:text-slate-400 mb-1"><span>Strength</span><span class="text-slate-800 dark:text-slate-200 font-semibold">${f.strength}/5</span></div>
          ${renderBar(f.strength, 'bg-emerald-500')}
        </div>
        <div>
          <div class="flex justify-between text-slate-500 dark:text-slate-400 mb-1"><span>Flex</span><span class="text-slate-800 dark:text-slate-200 font-semibold">${f.flex}/5</span></div>
          ${renderBar(f.flex, 'bg-sky-500')}
        </div>
        <div>
          <div class="flex justify-between text-slate-500 dark:text-slate-400 mb-1"><span>Ease</span><span class="text-slate-800 dark:text-slate-200 font-semibold">${f.ease}/5</span></div>
          ${renderBar(f.ease, 'bg-amber-500')}
        </div>
      </div>

      <div class="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs mb-3 mt-auto">
        <div><span class="text-slate-400">Heat:</span> <span class="text-slate-800 dark:text-slate-200 font-medium">${f.heat}</span></div>
        <div><span class="text-slate-400">Dry:</span> <span class="text-slate-800 dark:text-slate-200 font-medium">${f.drySpec.split('•')[0]}</span></div>
        <div class="col-span-2"><span class="text-slate-400">Temp:</span> <span class="text-slate-800 dark:text-slate-200 font-mono text-[11px]">${f.temp}</span></div>
        <div class="col-span-2"><span class="text-slate-400">Feed:</span> <span class="text-slate-700 dark:text-slate-200">${f.feedPath}</span></div>
        <div class="col-span-2"><span class="text-slate-400">Nozzle:</span> <span class="text-slate-700 dark:text-slate-200">${f.nozzle}</span></div>
      </div>

      <div class="pt-2.5 border-t border-slate-200 dark:border-slate-800/80 text-xs mb-3">
        <span class="text-bambu-600 dark:text-emerald-400 font-semibold">Best for:</span>
        <span class="text-slate-600 dark:text-slate-300">${f.bestFor}</span>
      </div>

      <div class="flex items-center gap-2">
        <button type="button" data-open-filament="${f.id}" class="flex-1 py-2 px-3 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-bambu-500 hover:text-slate-950 text-white text-xs font-bold transition">
          Full Guide & Settings
        </button>
        <a href="${f.storeUrl}" target="_blank" rel="noopener noreferrer" class="py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-bambu-500 text-slate-600 dark:text-slate-300 hover:text-bambu-600 dark:hover:text-emerald-400 text-xs font-semibold transition" title="Official Bambu Lab Store">
          Store ↗
        </a>
      </div>
    </article>
  `).join('');

  tableBody.innerHTML = filtered.map(f => `
    <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
      <td class="px-3 py-2.5 font-semibold text-slate-900 dark:text-white">
        ${f.name}
        <div class="text-[10px] font-normal text-slate-500 dark:text-slate-400">${f.family}</div>
      </td>
      <td class="px-2.5 py-2.5 whitespace-nowrap">${getCompatBadge(f.compat, f.compatLabel)}</td>
      <td class="px-2.5 py-2.5 font-mono text-[11px] text-slate-700 dark:text-slate-200 whitespace-nowrap">${f.strength}/${f.flex}/${f.ease}</td>
      <td class="px-2.5 py-2.5 text-slate-700 dark:text-slate-200 whitespace-nowrap">${f.heat}</td>
      <td class="px-2.5 py-2.5 text-slate-600 dark:text-slate-300">${f.nozzle}</td>
      <td class="px-2.5 py-2.5 text-slate-600 dark:text-slate-300">${f.feedPath}</td>
      <td class="px-2.5 py-2.5 font-mono text-[11px] text-slate-600 dark:text-slate-300 whitespace-nowrap">${f.temp}</td>
      <td class="px-2.5 py-2.5 text-slate-600 dark:text-slate-300 whitespace-nowrap">${f.drySpec.split(' (')[0]}</td>
      <td class="px-2.5 py-2.5 text-right whitespace-nowrap">
        <button type="button" data-open-filament="${f.id}" class="px-2.5 py-1 rounded-lg bg-bambu-500/15 hover:bg-bambu-500 text-bambu-700 dark:text-emerald-300 hover:text-slate-950 text-xs font-bold transition">Guide</button>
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
  document.getElementById('modalContent').innerHTML = `
    <div class="space-y-4">
      <div class="pr-8">
        <div class="flex flex-wrap items-center gap-2 mb-1">
          <span class="text-xs font-bold uppercase tracking-wider text-slate-400">${f.family}</span>
          ${getCompatBadge(f.compat, f.compatLabel)}
        </div>
        <h2 id="modalTitle" class="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">${f.name}</h2>
        <p class="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">${d.explanation}</p>
      </div>

      <div class="rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 p-4">
        <h3 class="text-xs font-bold uppercase tracking-wider text-bambu-600 dark:text-emerald-400 mb-2.5">Recommended Bambu Lab A1 Settings</h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
          <div><span class="text-slate-500">Nozzle Temp:</span> <strong class="text-slate-900 dark:text-white">${d.a1Settings.nozzleTemp}</strong></div>
          <div><span class="text-slate-500">Bed Temp:</span> <strong class="text-slate-900 dark:text-white">${d.a1Settings.bedTemp}</strong></div>
          <div><span class="text-slate-500">Cooling Fan:</span> <strong class="text-slate-900 dark:text-white">${d.a1Settings.cooling}</strong></div>
          <div><span class="text-slate-500">Max Flow:</span> <strong class="text-slate-900 dark:text-white">${d.a1Settings.maxFlow}</strong></div>
          <div class="sm:col-span-2"><span class="text-slate-500">Build Plate:</span> <strong class="text-slate-900 dark:text-white">${d.a1Settings.plate}</strong></div>
          <div><span class="text-slate-500">Feed Path:</span> <strong class="text-slate-900 dark:text-white">${f.feedPath}</strong></div>
          <div><span class="text-slate-500">Drying Spec:</span> <strong class="text-slate-900 dark:text-white">${f.drySpec}</strong></div>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div class="rounded-xl bg-emerald-500/10 border border-emerald-500/25 p-3.5">
          <div class="font-bold text-bambu-700 dark:text-emerald-300 mb-1.5">✓ Strengths</div>
          <ul class="space-y-1 text-slate-700 dark:text-slate-300 list-disc list-inside">
            ${d.pros.map(p => `<li>${p}</li>`).join('')}
          </ul>
        </div>
        <div class="rounded-xl bg-rose-500/10 border border-rose-500/25 p-3.5">
          <div class="font-bold text-rose-700 dark:text-rose-300 mb-1.5">✕ Limitations</div>
          <ul class="space-y-1 text-slate-700 dark:text-slate-300 list-disc list-inside">
            ${d.cons.map(c => `<li>${c}</li>`).join('')}
          </ul>
        </div>
      </div>

      <div class="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
        <strong>💡 A1 Watch-Out & Pro-Tip:</strong> ${d.watchOut}
      </div>

      <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
        <div class="text-xs text-slate-500">Best for: <span class="text-slate-800 dark:text-slate-200 font-medium">${f.bestFor}</span></div>
        <a href="${f.storeUrl}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-xl bg-bambu-500 hover:bg-bambu-600 text-slate-950 font-bold text-xs transition">
          View on Bambu Lab Store ↗
        </a>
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
    <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 overflow-hidden flex flex-col shadow-sm">
      <div class="h-16 w-full ${f.swatchClass} relative flex items-end p-2.5">
        <span class="px-2 py-0.5 rounded-md bg-slate-950/75 backdrop-blur-sm text-[11px] font-bold text-white border border-white/10">${f.name}</span>
      </div>
      <div class="p-3 flex-1 flex flex-col gap-1.5">
        <div class="text-[11px] font-semibold text-bambu-600 dark:text-emerald-400">${f.examples}</div>
        <p class="text-xs text-slate-600 dark:text-slate-300 leading-snug">${f.look}</p>
        <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-auto pt-1.5 border-t border-slate-200 dark:border-slate-800/80"><strong class="text-slate-700 dark:text-slate-200">Tip:</strong> ${f.tip}</p>
      </div>
    </div>
  `).join('') || `<p class="text-slate-500 text-xs col-span-full">No finishes match your search.</p>`;
}

// ================= RENDER PRODUCTS =================
function renderProducts() {
  const q = state.search.toLowerCase().trim();
  const filtered = PRODUCTS.filter(p => !q || `${p.category} ${p.examples} ${p.best} ${p.alt} ${p.settings} ${p.tip}`.toLowerCase().includes(q));
  document.getElementById('productsGrid').innerHTML = filtered.map(p => `
    <div class="rounded-2xl border ${p.category.includes('Warning') ? 'border-rose-500/35 bg-rose-500/5 dark:bg-rose-950/10' : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80'} p-4 flex flex-col gap-2.5 shadow-sm">
      <div class="flex items-center gap-2.5">
        <span class="text-2xl">${p.icon}</span>
        <div>
          <h3 class="font-bold text-slate-900 dark:text-white text-base">${p.category}</h3>
          <p class="text-[11px] text-slate-500 dark:text-slate-400">${p.examples}</p>
        </div>
      </div>
      <div class="space-y-1.5 text-xs bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800/80 rounded-xl p-3">
        <div><span class="text-slate-500">Recommended:</span> <span class="text-bambu-600 dark:text-emerald-300 font-semibold">${p.best}</span></div>
        <div><span class="text-slate-500">Alternative:</span> <span class="text-slate-800 dark:text-slate-200">${p.alt}</span></div>
        <div><span class="text-slate-500">Nozzle:</span> <span class="text-slate-800 dark:text-slate-200">${p.nozzle}</span></div>
        <div><span class="text-slate-500">Slicer:</span> <span class="text-slate-700 dark:text-slate-300 font-mono text-[11px]">${p.settings}</span></div>
      </div>
      <p class="text-xs text-slate-600 dark:text-slate-300 mt-auto"><span class="text-amber-600 dark:text-amber-300 font-semibold">Pro-tip:</span> ${p.tip}</p>
    </div>
  `).join('') || `<p class="text-slate-500 text-sm col-span-full">No matching categories found.</p>`;
  return filtered.length;
}

// ================= SPOOL CHECKLIST =================
function renderSpoolChecklist() {
  const saved = safeStorageGet('a1_spool_checklist', {});
  const container = document.getElementById('checklistItems');
  container.innerHTML = SPOOL_CHECKLIST.map(item => {
    const checked = !!saved[item.id];
    return `
      <label class="flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition ${checked ? 'border-bambu-500/40 bg-bambu-500/10' : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 hover:border-slate-300 dark:hover:border-slate-700'}">
        <input type="checkbox" data-check="${item.id}" ${checked ? 'checked' : ''} class="mt-0.5 w-4 h-4 accent-emerald-500 rounded shrink-0" />
        <div>
          <div class="text-sm font-semibold ${checked ? 'text-bambu-800 dark:text-emerald-200 line-through' : 'text-slate-900 dark:text-white'}">${item.title}</div>
          <div class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">${item.desc}</div>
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
    <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 overflow-hidden shadow-sm">
      <button type="button" data-acc-btn="${g.id}" class="w-full px-5 py-4 flex items-center justify-between gap-3 text-left hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
        <div>
          <div class="text-sm sm:text-base font-bold text-slate-900 dark:text-white">${g.title}</div>
          <div class="text-xs text-bambu-600 dark:text-emerald-400 font-medium mt-0.5">${g.freq}</div>
        </div>
        <span class="acc-chevron text-slate-400 text-lg transition-transform duration-200 ${idx === 0 ? 'rotate-180' : ''}">▾</span>
      </button>
      <div id="acc-body-${g.id}" class="${idx === 0 ? '' : 'hidden'} px-5 pb-5 border-t border-slate-200 dark:border-slate-800/80 pt-4 space-y-3">
        <div class="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-900 dark:text-amber-200">
          <strong>⚠️ Important:</strong> ${g.warning}
        </div>
        <ol class="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 list-decimal list-inside">
          ${g.steps.map(s => `<li class="leading-relaxed">${s}</li>`).join('')}
        </ol>
        <div class="pt-1">
          <a href="${g.wikiUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 text-xs font-semibold text-bambu-600 dark:text-emerald-400 hover:underline">
            View Official Bambu Lab Guide ↗
          </a>
        </div>
      </div>
    </div>
  `).join('') || `<p class="text-slate-500 text-sm">No maintenance guides match your search.</p>`;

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
      <label class="flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition ${checked ? 'border-bambu-500/40 bg-bambu-500/10' : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 hover:border-slate-300 dark:hover:border-slate-700'}">
        <input type="checkbox" data-maint="${item.id}" ${checked ? 'checked' : ''} class="mt-0.5 w-4 h-4 accent-emerald-500 rounded shrink-0" />
        <div class="min-w-0">
          <div class="text-sm font-semibold ${checked ? 'text-bambu-800 dark:text-emerald-200 line-through' : 'text-slate-900 dark:text-white'}">${item.title}</div>
          <div class="text-[11px] mt-0.5 flex flex-wrap items-center gap-2">
            <span class="text-slate-500 dark:text-slate-400">${item.freq}</span>
            <span class="text-slate-400">•</span>
            <span class="${checked ? 'text-bambu-700 dark:text-emerald-300 font-medium' : 'text-slate-400 dark:text-slate-500'}">${lastDone}</span>
          </div>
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

// ================= TROUBLESHOOTING & TIPS =================
function renderTroubleshooting() {
  const q = state.search.toLowerCase().trim();
  const filteredFixes = TROUBLESHOOTING_GUIDES.filter(t => !q || `${t.symptom} ${t.causes} ${t.fixes.join(' ')}`.toLowerCase().includes(q));
  const filteredTips = PRO_TIPS.filter(t => !q || `${t.title} ${t.body}`.toLowerCase().includes(q));

  document.getElementById('troubleshootingGrid').innerHTML = filteredFixes.map(t => `
    <article class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-5 flex flex-col gap-3 shadow-sm">
      <div class="flex items-start justify-between gap-2">
        <div class="flex items-center gap-2.5">
          <span class="text-2xl shrink-0">${t.icon}</span>
          <h4 class="font-bold text-slate-900 dark:text-white text-base leading-snug">${t.symptom}</h4>
        </div>
        <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-500/30 whitespace-nowrap">${t.severity}</span>
      </div>
      <p class="text-xs text-slate-500 dark:text-slate-400"><strong class="text-slate-700 dark:text-slate-200">Likely Cause:</strong> ${t.causes}</p>
      <div class="rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800/80 p-3.5 text-xs">
        <div class="font-bold text-bambu-600 dark:text-emerald-400 uppercase tracking-wider text-[10px] mb-1.5">Step-by-Step Fix</div>
        <ol class="space-y-1.5 text-slate-700 dark:text-slate-300 list-decimal list-inside">
          ${t.fixes.map(f => `<li class="leading-relaxed">${f}</li>`).join('')}
        </ol>
      </div>
      <a href="${t.wikiUrl}" target="_blank" rel="noopener noreferrer" class="text-xs font-semibold text-bambu-600 dark:text-emerald-400 hover:underline mt-auto">Official Wiki Diagnostic ↗</a>
    </article>
  `).join('') || `<p class="text-slate-500 text-sm col-span-full">No troubleshooting guides match your search.</p>`;

  document.getElementById('proTipsGrid').innerHTML = filteredTips.map(t => `
    <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-4 flex flex-col gap-2 shadow-sm">
      <div class="flex items-center gap-2">
        <span class="text-xl">${t.icon}</span>
        <h4 class="font-bold text-sm text-slate-900 dark:text-white">${t.title}</h4>
      </div>
      <p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">${t.body}</p>
    </div>
  `).join('') || `<p class="text-slate-500 text-sm col-span-full">No pro tips match your search.</p>`;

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

  const badgeStyle = tier => {
    if (tier === 'maintenance') return 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/35';
    if (tier === 'must') return 'bg-emerald-500/15 text-bambu-700 dark:text-emerald-300 border-emerald-500/35';
    if (tier === 'recommended') return 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/35';
    return 'bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-500/35';
  };

  document.getElementById('accessoriesGrid').innerHTML = filtered.map(a => `
    <article class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-5 flex flex-col gap-3 hover:border-bambu-500/45 transition shadow-sm">
      <div class="flex items-start justify-between gap-2">
        <div class="flex items-center gap-2.5">
          <span class="text-2xl shrink-0">${a.icon}</span>
          <h3 class="font-bold text-slate-900 dark:text-white text-base leading-snug">${a.name}</h3>
        </div>
        <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold border whitespace-nowrap shrink-0 ${badgeStyle(a.tier)}">${a.tierLabel}</span>
      </div>

      <p class="text-xs text-slate-600 dark:text-slate-300"><span class="text-slate-400 font-semibold">What it is:</span> ${a.what}</p>

      <div class="p-3 rounded-xl bg-bambu-500/10 border border-bambu-500/25 text-xs text-slate-800 dark:text-emerald-100">
        <strong class="text-bambu-700 dark:text-emerald-300">Why it matters for A1 maintenance:</strong> ${a.maintenanceImportance}
      </div>

      <div class="rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800/80 p-3.5 text-xs">
        <div class="font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider text-[10px] mb-1.5">How to Use It</div>
        <ol class="space-y-1.5 text-slate-600 dark:text-slate-300 list-decimal list-inside">
          ${a.steps.map(s => `<li class="leading-relaxed">${s}</li>`).join('')}
        </ol>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-2 mt-auto pt-2.5 border-t border-slate-200 dark:border-slate-800/80 text-xs">
        <p class="text-amber-700 dark:text-amber-200/90 flex-1 min-w-[200px]"><strong class="text-amber-600 dark:text-amber-300">Tip:</strong> ${a.tip}</p>
        ${a.officialUrl ? `<a href="${a.officialUrl}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-slate-800 hover:bg-bambu-500 hover:text-slate-950 text-white font-bold text-[11px] whitespace-nowrap transition">${a.officialLabel}</a>` : ''}
      </div>
    </article>
  `).join('') || `<p class="text-slate-500 text-sm col-span-full">No matching accessories found.</p>`;

  return filtered.length;
}

// ================= PROJECT FINDER =================
function showFinderResult(goal) {
  const data = FINDER_GOALS[goal];
  if (!data) return;
  document.querySelectorAll('.finder-btn').forEach(btn => {
    const active = btn.dataset.goal === goal;
    btn.classList.toggle('active', active && goal !== 'heat');
    btn.classList.toggle('active-heat', active && goal === 'heat');
  });

  document.getElementById('finderResult').innerHTML = `
    <div class="w-full space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h3 class="text-xl font-bold text-slate-900 dark:text-white">${data.primary}</h3>
        <span class="px-3 py-1 rounded-full text-xs font-bold border ${data.badgeClass}">${data.badge}</span>
      </div>
      <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">${data.why}</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
        <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800">
          <div class="text-slate-500 mb-0.5">Alternative</div>
          <div class="text-slate-900 dark:text-slate-200 font-semibold">${data.alt}</div>
        </div>
        <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800">
          <div class="text-slate-500 mb-0.5">Recommended Nozzle</div>
          <div class="text-slate-900 dark:text-slate-200 font-semibold">${data.nozzle}</div>
        </div>
        <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800">
          <div class="text-slate-500 mb-0.5">Build Plate</div>
          <div class="text-slate-900 dark:text-slate-200 font-semibold">${data.plate}</div>
        </div>
        <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800">
          <div class="text-slate-500 mb-0.5">Feed Path</div>
          <div class="text-slate-900 dark:text-slate-200 font-semibold">${data.feed}</div>
        </div>
      </div>
      <div class="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-900 dark:text-amber-200">
        <strong>A1 Pro-Tip:</strong> ${data.tip}
      </div>
    </div>
  `;
}

// ================= GLOBAL SEARCH ORCHESTRATION =================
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
  document.getElementById('searchStatusText').textContent = `Found ${total} matches for "${q}" across the hub:`;

  const labels = {
    filaments: 'Filaments',
    products: 'What to Print',
    maintenance: 'Maintenance',
    troubleshooting: 'Fixes & Tips',
    accessories: 'Accessories'
  };

  document.getElementById('searchQuickJump').innerHTML = Object.entries(counts)
    .filter(([, c]) => c > 0)
    .map(([tab, c]) => `<button type="button" data-jump-tab="${tab}" class="px-2 py-0.5 rounded-md bg-white dark:bg-slate-900 border border-bambu-500/40 text-bambu-700 dark:text-emerald-300 font-semibold hover:bg-bambu-500 hover:text-slate-950 transition">${labels[tab]} (${c})</button>`)
    .join('') || `<span class="text-slate-500">No matches found — try a shorter keyword.</span>`;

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
  renderProducts();
  renderSpoolChecklist();
  renderMaintenanceAccordions();
  renderMaintenanceLog();
  renderTroubleshooting();
  renderAccessories();

  // Hash routing on load
  const initialHash = window.location.hash.replace('#', '');
  switchTab(VALID_TABS.includes(initialHash) ? initialHash : 'overview', false);
  window.addEventListener('hashchange', () => {
    const h = window.location.hash.replace('#', '');
    if (VALID_TABS.includes(h)) switchTab(h, false);
  });

  // Tab clicks
  document.querySelectorAll('.nav-tab').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  // Compat pills
  document.querySelectorAll('.compat-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      state.compat = pill.dataset.compat;
      document.querySelectorAll('.compat-pill').forEach(p => p.classList.toggle('active', p.dataset.compat === state.compat));
      renderFilaments();
    });
  });

  // Family pills
  document.querySelectorAll('.family-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      state.family = pill.dataset.family;
      document.querySelectorAll('.family-pill').forEach(p => p.classList.toggle('active', p.dataset.family === state.family));
      renderFilaments();
    });
  });

  // Cards vs Table toggle
  const viewCardsBtn = document.getElementById('viewCardsBtn');
  const viewTableBtn = document.getElementById('viewTableBtn');
  viewCardsBtn.addEventListener('click', () => {
    state.view = 'cards';
    viewCardsBtn.className = 'px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm transition';
    viewTableBtn.className = 'px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition';
    renderFilaments();
  });
  viewTableBtn.addEventListener('click', () => {
    state.view = 'table';
    viewTableBtn.className = 'px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm transition';
    viewCardsBtn.className = 'px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition';
    renderFilaments();
  });

  // Global search & keyboard shortcut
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
      if (document.activeElement === searchInput) searchInput.blur();
    }
  });

  // Reset buttons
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
  document.getElementById('resetSetupBtn').addEventListener('click', () => {
    safeStorageSet('a1_setup_checklist', {});
    renderSetupChecklist();
  });
  document.getElementById('resetChecklistBtn').addEventListener('click', () => {
    safeStorageSet('a1_spool_checklist', {});
    renderSpoolChecklist();
  });
  document.getElementById('resetMaintBtn').addEventListener('click', () => {
    safeStorageSet('a1_maint_log', {});
    renderMaintenanceLog();
  });

  // Printer hours save
  document.getElementById('printerHoursInput').addEventListener('input', e => {
    safeStorageSet('a1_printer_hours', e.target.value);
  });

  // Accessory tier filter
  document.querySelectorAll('.acc-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      state.accTier = pill.dataset.accTier;
      document.querySelectorAll('.acc-pill').forEach(p => p.classList.toggle('active', p.dataset.accTier === state.accTier));
      renderAccessories();
    });
  });

  // Project finder
  document.querySelectorAll('.finder-btn').forEach(btn => {
    btn.addEventListener('click', () => showFinderResult(btn.dataset.goal));
  });

  // Modal close handlers
  document.getElementById('closeModalBtn').addEventListener('click', closeFilamentModal);
  document.getElementById('filamentModal').addEventListener('click', e => {
    if (e.target.id === 'filamentModal') closeFilamentModal();
  });
}

window.addEventListener('DOMContentLoaded', init);
