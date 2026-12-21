import { RS_PROBLEMS } from '../data/chirality.js';

// -------------------------------------------------------------------------
// 1-C. 키랄 중심 R/S 판별기
// -------------------------------------------------------------------------

let currentRSIdx = 0;
let showRSPriorities = false;

function initRSProblems() {
  const sel = document.getElementById('rsSelect');
  sel.innerHTML = RS_PROBLEMS.map((p, i) => `<option value="${i}">문제 ${i + 1}: ${p.title}</option>`).join('');
  loadRSProblem(0);
}

function randomRSProblem() {
  const next = (currentRSIdx + 1) % RS_PROBLEMS.length;
  document.getElementById('rsSelect').value = next;
  loadRSProblem(next);
}

function toggleRSPriority() {
  showRSPriorities = !showRSPriorities;
  document.getElementById('rsPriorityList').classList.toggle('hidden', !showRSPriorities);
  renderRS();
}

function loadRSProblem(idx) {
  currentRSIdx = idx;
  document.getElementById('rsFeedback').classList.add('hidden');
  renderRS();
}

function checkRSAnswer(choice) {
  const p = RS_PROBLEMS[currentRSIdx];
  const fb = document.getElementById('rsFeedback');
  fb.classList.remove('hidden');
  if (choice === p.ans) {
    fb.className = 'p-4 rounded-xl border border-teal-300 bg-teal-50 text-teal-950 text-xs leading-relaxed';
    fb.innerHTML = `✅ <strong>정답입니다! (${p.ans}) 배열</strong><br/>${p.explain}`;
  } else {
    fb.className = 'p-4 rounded-xl border border-rose-300 bg-rose-50 text-rose-950 text-xs leading-relaxed';
    fb.innerHTML = `❌ <strong>오답입니다.</strong><br/>${p.explain}`;
  }
}

function renderRS() {
  const p = RS_PROBLEMS[currentRSIdx];
  document.getElementById('rsTitle').textContent = p.title;
  document.getElementById('rsFormula').textContent = `분자식: ${p.formula}`;
  document.getElementById('rsLowestBadge').textContent = `4순위 위치: ${p.lowestPos}`;

  const sorted = [...p.groups].sort((a, b) => a.rank - b.rank);
  document.getElementById('rsPriorityList').innerHTML = sorted
    .map((g) => `<div class="p-1.5 rounded bg-white border border-slate-200"><strong>${g.rank}순위:</strong> ${g.label}</div>`)
    .join('');

  const getGrp = (pos) => p.groups.find((g) => g.pos === pos);
  const topG = getGrp('top'), leftG = getGrp('left'), wedgeG = getGrp('wedge'), dashG = getGrp('dash');
  const fmt = (g) => `${g.label.split(' ')[0]}${showRSPriorities ? ` [${g.rank}]` : ''}`;

  document.getElementById('rsSvg').innerHTML = `
        <text x="190" y="148" text-anchor="middle" font-size="18" font-weight="800" fill="#0F766E">C*</text>
        <line x1="190" y1="125" x2="190" y2="55" stroke="#0F172A" stroke-width="3" />
        <text x="190" y="42" text-anchor="middle" font-size="13" font-weight="800" fill="#0F172A">${fmt(topG)}</text>

        <line x1="170" y1="145" x2="95" y2="175" stroke="#0F172A" stroke-width="3" />
        <text x="82" y="182" text-anchor="end" font-size="13" font-weight="800" fill="#0F172A">${fmt(leftG)}</text>

        <!-- 앞쪽 쐐기선 (Wedge) -->
        <polygon points="208,148 275,205 262,218" fill="#0F766E" />
        <text x="282" y="218" font-size="13" font-weight="800" fill="#0F766E">${fmt(wedgeG)} (앞)</text>

        <!-- 뒤쪽 점선 (Dash) -->
        <line x1="212" y1="136" x2="282" y2="105" stroke="#64748B" stroke-width="4" stroke-dasharray="4,4" />
        <text x="290" y="108" font-size="13" font-weight="800" fill="#64748B">${fmt(dashG)} (뒤)</text>
      `;
}

export {
  initRSProblems,
  randomRSProblem,
  loadRSProblem,
  toggleRSPriority,
  checkRSAnswer,
};
