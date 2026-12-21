import { NAMED_REACTIONS } from '../data/namedReactions.js';

// -------------------------------------------------------------------------
// 2-B. 인명 반응 도감 (14종)
// -------------------------------------------------------------------------

let selectedNamedId = 'aldol';
let currentNamedCat = 'all';

function initNamedReactions() {
  filterNamedReactions();
  selectNamedReaction('aldol');
}

function setNamedCategory(cat) {
  currentNamedCat = cat;
  document.querySelectorAll('.named-cat-btn').forEach((btn) => {
    const active = btn.dataset.cat === cat;
    btn.className = active
      ? 'named-cat-btn px-2.5 py-1 rounded-lg text-[11px] font-bold bg-teal-700 text-white'
      : 'named-cat-btn px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-100 text-slate-600';
  });
  filterNamedReactions();
}

function filterNamedReactions() {
  const q = (document.getElementById('namedSearchInput')?.value || '').toLowerCase();
  const filtered = NAMED_REACTIONS.filter((r) => {
    const matchCat = currentNamedCat === 'all' || r.cat === currentNamedCat;
    const matchText = !q || r.title.toLowerCase().includes(q) || r.inventor.toLowerCase().includes(q) || r.reagent.toLowerCase().includes(q);
    return matchCat && matchText;
  });

  document.getElementById('namedReactionList').innerHTML = filtered.map((r) => `
        <button onclick="selectNamedReaction('${r.id}')"
          class="w-full text-left p-3 rounded-xl border transition ${r.id === selectedNamedId ? 'border-teal-700 bg-teal-50/70' : 'border-slate-200 bg-slate-50 hover:border-teal-400'}">
          <div class="flex items-center justify-between text-[10px] font-mono text-teal-800 font-bold">
            <span>${r.catLabel}</span>
            <span>${r.inventor.split('·')[1] || ''}</span>
          </div>
          <div class="text-xs font-extrabold text-slate-900 mt-0.5">${r.title}</div>
          <div class="text-[11px] text-slate-500 truncate mt-0.5">${r.reagent}</div>
        </button>
      `).join('');
}

function selectNamedReaction(id) {
  selectedNamedId = id;
  filterNamedReactions();
  const rxn = NAMED_REACTIONS.find((r) => r.id === selectedNamedId) || NAMED_REACTIONS[0];
  document.getElementById('nrCategoryBadge').textContent = rxn.catLabel;
  document.getElementById('nrInventorBadge').textContent = rxn.inventor;
  document.getElementById('nrTitle').textContent = rxn.title;
  document.getElementById('nrSubtitle').textContent = `${rxn.react}  →  ${rxn.prod}`;
  document.getElementById('nrReagentTag').textContent = rxn.reagent;
  document.getElementById('nrRegio').textContent = rxn.regio;
  document.getElementById('nrStereo').textContent = rxn.stereo;
  document.getElementById('nrLabTip').textContent = ' ' + rxn.tip;

  document.getElementById('nrStepsList').innerHTML = rxn.steps.map((st) => `
        <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700">${st}</div>
      `).join('');

  document.getElementById('nrSvg').innerHTML = `
        <rect x="20" y="45" width="210" height="105" rx="16" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2" />
        <text x="125" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="#64748B">출발 기질 (Reactants)</text>
        <text x="125" y="106" text-anchor="middle" font-size="12" font-weight="800" fill="#0F172A">${rxn.react}</text>

        <line x1="245" y1="98" x2="415" y2="98" stroke="#0F766E" stroke-width="3" />
        <polygon points="422,98 408,91 408,105" fill="#0F766E" />
        <text x="330" y="82" text-anchor="middle" font-size="11" font-weight="800" fill="#0F766E">${rxn.reagent}</text>
        <text x="330" y="120" text-anchor="middle" font-size="10" font-weight="600" fill="#64748B">${rxn.catLabel}</text>

        <rect x="435" y="45" width="225" height="105" rx="16" fill="#FFFFFF" stroke="#0F766E" stroke-width="2.2" />
        <text x="547" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0F766E">주요 생성물 (Product)</text>
        <text x="547" y="106" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">${rxn.prod}</text>
      `;
}

export { initNamedReactions, filterNamedReactions, setNamedCategory, selectNamedReaction };
