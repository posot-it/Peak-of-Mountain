import { CHEM_MAJORS, DEFAULT_LAB_ROUTES } from './data.js';
import { enterWorkspace, getSavedUrls } from './hub.js';

/* ==================== 커리큘럼 상세 모달 ==================== */
function openDetailModal(labId) {
  const lab = CHEM_MAJORS.find(l => l.id === labId);
  if (!lab) return;

  document.getElementById('modalBadge').textContent = lab.code;
  document.getElementById('modalEnTitle').textContent = lab.en;
  document.getElementById('modalTitle').textContent = lab.title;
  document.getElementById('modalDesc').textContent = lab.subtitle;
  document.getElementById('modalModules').innerHTML = lab.modules
    .map(m => `<li class="flex items-start gap-2"><span class="text-teal-700 font-bold">•</span><span>${m}</span></li>`)
    .join('');
  document.getElementById('modalEnterBtn').onclick = () => enterWorkspace(lab.id);

  document.getElementById('detailModal').classList.remove('hidden');
}

function closeDetailModal() {
  document.getElementById('detailModal').classList.add('hidden');
}

/* ==================== 배포 경로 · URL 설정 모달 ==================== */
function openUrlModal() {
  const saved = getSavedUrls();
  const wrap = document.getElementById('urlInputsWrap');
  wrap.innerHTML = CHEM_MAJORS.map(lab => `
        <div class="space-y-1">
          <label class="block text-xs font-semibold text-slate-700">
            ${lab.title} <span class="font-mono-num text-[11px] text-slate-400">(${lab.en})</span>
          </label>
          <input
            type="text"
            id="url-input-${lab.id}"
            value="${saved[lab.id] || DEFAULT_LAB_ROUTES[lab.id]}"
            class="w-full px-3 py-2 rounded-xl text-xs font-mono-num border border-slate-200 bg-slate-50 text-slate-800 focus:outline-none focus:bg-white focus:border-teal-600"
          />
        </div>
      `).join('');
  document.getElementById('urlModal').classList.remove('hidden');
}

function closeUrlModal() {
  document.getElementById('urlModal').classList.add('hidden');
}

function saveUrls() {
  const next = {};
  CHEM_MAJORS.forEach(lab => {
    const val = (document.getElementById(`url-input-${lab.id}`).value || '').trim();
    if (val) next[lab.id] = val;
  });
  localStorage.setItem('chem_lab_urls', JSON.stringify(next));
  closeUrlModal();
}

function resetUrls() {
  localStorage.removeItem('chem_lab_urls');
  openUrlModal();
}

export {
  openUrlModal,
  closeDetailModal,
  closeUrlModal,
  resetUrls,
  saveUrls,
  openDetailModal,
};
