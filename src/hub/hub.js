import { DEFAULT_LAB_ROUTES, CHEM_MAJORS } from './data.js';

let currentFilter = 'all';

function getSavedUrls() {
  try {
    return JSON.parse(localStorage.getItem('chem_lab_urls') || '{}');
  } catch (e) {
    return {};
  }
}

function enterWorkspace(labId) {
  const savedUrls = getSavedUrls();
  const targetUrl = savedUrls[labId] || DEFAULT_LAB_ROUTES[labId];
  if (!targetUrl) {
    alert('연결된 실험실 경로가 없습니다. 우측 상단 [배포 경로 · URL 설정]에서 주소를 입력해 주세요.');
    return;
  }
  window.location.href = targetUrl;
}

function setFilter(cat) {
  currentFilter = cat;
  document.querySelectorAll('.hub-filter-btn').forEach(btn => {
    if (btn.dataset.filter === cat) {
      btn.className = 'hub-filter-btn px-3.5 py-2 rounded-xl text-xs font-semibold bg-teal-700 text-white transition';
    } else {
      btn.className = 'hub-filter-btn px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 transition';
    }
  });
  renderHubGrid();
}

function renderHubGrid() {
  const keyword = (document.getElementById('hubSearchInput').value || '').trim().toLowerCase();
  const grid = document.getElementById('hubGrid');
  const emptyState = document.getElementById('emptyState');

  const filtered = CHEM_MAJORS.filter(item => {
    const matchCat = currentFilter === 'all' || item.cat === currentFilter;
    if (!matchCat) return false;
    if (!keyword) return true;
    const searchable = [item.title, item.subtitle, ...item.tags, ...item.modules].join(' ').toLowerCase();
    return searchable.includes(keyword);
  });

  if (filtered.length === 0) {
    grid.innerHTML = '';
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');
  grid.innerHTML = filtered.map(lab => `
        <article onclick="enterWorkspace('${lab.id}')" class="card-hairline p-5 flex flex-col justify-between hover:border-teal-600 hover:shadow-md transition cursor-pointer group">
          <div class="space-y-3">
            <div class="flex items-center justify-between">
              <span class="px-2.5 py-1 rounded-lg bg-teal-50 text-teal-800 border border-teal-200 font-mono-num text-xs font-bold">
                ${lab.code}
              </span>
              <span class="font-mono-num text-[11px] text-slate-400 font-medium">${lab.en}</span>
            </div>

            <div>
              <h3 class="text-base font-bold text-slate-900 group-hover:text-teal-700 transition leading-snug">
                ${lab.title}
              </h3>
              <p class="text-xs text-slate-600 mt-1.5 leading-relaxed">
                ${lab.subtitle}
              </p>
            </div>

            <div class="flex flex-wrap gap-1.5 pt-1">
              ${lab.tags.map(t => `
                <span class="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[11px] font-medium">
                  ${t}
                </span>
              `).join('')}
            </div>
          </div>

          <div class="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between gap-2">
            <button
              type="button"
              onclick="event.stopPropagation(); openDetailModal('${lab.id}')"
              class="text-xs font-medium text-slate-500 hover:text-slate-900 underline underline-offset-4 transition"
            >
              커리큘럼 상세
            </button>
            <span class="inline-flex items-center gap-1 text-xs font-semibold text-teal-700">
              <span>실험실 입장하기</span>
              <span class="group-hover:translate-x-1 transition-transform">→</span>
            </span>
          </div>
        </article>
      `).join('');
}

export { enterWorkspace, getSavedUrls, renderHubGrid, setFilter };
