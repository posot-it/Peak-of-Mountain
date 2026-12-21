import { CHEM_MAJORS } from './data.js';
import { enterWorkspace } from './hub.js';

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

export { closeDetailModal, openDetailModal };
