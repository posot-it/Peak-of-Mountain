import { RETRO_PUZZLES } from '../data/retrosynthesis.js';

// -------------------------------------------------------------------------
// 5. 다단계 역합성 퍼즐 (Retrosynthesis Puzzle Engine)
// -------------------------------------------------------------------------

let currentRetroIdx = 0;
let chosenRetroSteps = [];

function initRetroLab() {
  const sel = document.getElementById('retroTargetSelect');
  sel.innerHTML = RETRO_PUZZLES.map((p, i) => `<option value="${i}">퍼즐 ${i + 1}: ${p.title}</option>`).join('');
  loadRetroPuzzle(0);
}

function loadRetroPuzzle(idx) {
  currentRetroIdx = idx;
  chosenRetroSteps = [];
  const puz = RETRO_PUZZLES[idx];
  document.getElementById('retroTitle').textContent = puz.title;
  document.getElementById('retroStepBadge').textContent = `${puz.solutionSteps.length}단계 합성`;
  document.getElementById('retroDesc').textContent = puz.desc;
  document.getElementById('retroHintBox').classList.add('hidden');
  document.getElementById('retroHintBox').innerHTML = `<strong>💡 역합성 전략:</strong> ${puz.synthonHint}`;
  document.getElementById('retroResultBox').classList.add('hidden');
  renderRetroPool();
  renderRetroTimeline();
  renderRetroSvg();
}

function toggleRetroHint() { document.getElementById('retroHintBox').classList.toggle('hidden'); }
function resetRetroSteps() { chosenRetroSteps = []; document.getElementById('retroResultBox').classList.add('hidden'); renderRetroTimeline(); renderRetroSvg(); }

function addRetroStep(reagId) {
  const puz = RETRO_PUZZLES[currentRetroIdx];
  if (chosenRetroSteps.length >= puz.solutionSteps.length) return;
  chosenRetroSteps.push(reagId);
  renderRetroTimeline();
  renderRetroSvg();
  evaluateRetroProgress();
}

function trimRetroSteps(idx) {
  chosenRetroSteps = chosenRetroSteps.slice(0, idx);
  document.getElementById('retroResultBox').classList.add('hidden');
  renderRetroTimeline();
  renderRetroSvg();
}

function renderRetroPool() {
  const puz = RETRO_PUZZLES[currentRetroIdx];
  document.getElementById('retroReagentPool').innerHTML = puz.reagents.map((r) => `
        <button onclick="addRetroStep('${r.id}')"
          class="w-full text-left px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:border-teal-700 text-xs font-semibold transition flex items-center justify-between">
          <span class="text-slate-800">+ ${r.label}</span>
          <span class="text-[11px] text-teal-700 font-bold">추가</span>
        </button>
      `).join('');
}

function renderRetroTimeline() {
  const puz = RETRO_PUZZLES[currentRetroIdx];
  const tl = document.getElementById('retroTimeline');
  if (chosenRetroSteps.length === 0) {
    tl.innerHTML = `<span class="text-xs text-slate-400">왼쪽 시약 버튼을 순서대로 클릭해 합성 경로를 조립하세요.</span>`;
    return;
  }
  tl.innerHTML = chosenRetroSteps.map((rid, idx) => {
    const r = puz.reagents.find((item) => item.id === rid);
    return `
          <button onclick="trimRetroSteps(${idx})" title="클릭하여 이 단계 이후 취소"
            class="px-2.5 py-1.5 rounded-lg bg-teal-50 border border-teal-200 text-xs font-bold text-teal-900">
            ${idx + 1}단계: ${r ? r.label.split('(')[0].trim() : rid} ✕
          </button>
        `;
  }).join(' <span class="text-slate-400">→</span> ');
}

function evaluateRetroProgress() {
  const puz = RETRO_PUZZLES[currentRetroIdx];
  const box = document.getElementById('retroResultBox');
  if (chosenRetroSteps.length < puz.solutionSteps.length) return;
  box.classList.remove('hidden');
  const isCorrect = puz.solutionSteps.every((val, i) => val === chosenRetroSteps[i]);
  if (isCorrect) {
    box.className = 'p-4 rounded-xl border border-teal-300 bg-teal-50 text-teal-950 text-xs leading-relaxed';
    box.innerHTML = `<strong>🎉 합성 경로 완성! 정답입니다.</strong><br/>${puz.explanation}`;
  } else {
    const lastReag = puz.reagents.find((r) => r.id === chosenRetroSteps[chosenRetroSteps.length - 1]);
    box.className = 'p-4 rounded-xl border border-rose-300 bg-rose-50 text-rose-950 text-xs leading-relaxed';
    box.innerHTML = `<strong>⚠️ 합성 경로 오류 또는 부반응 발생!</strong><br/>선택하신 시약으로 인해 <em>"${lastReag ? lastReag.inter : '부생성물'}"</em>이 생성되었습니다.`;
  }
}

function renderRetroSvg() {
  const puz = RETRO_PUZZLES[currentRetroIdx];
  let curSpecies = puz.startMat;
  if (chosenRetroSteps.length > 0) {
    const lastId = chosenRetroSteps[chosenRetroSteps.length - 1];
    const r = puz.reagents.find((item) => item.id === lastId);
    if (r) curSpecies = r.inter;
  }

  document.getElementById('retroSvg').innerHTML = `
        <text x="320" y="24" text-anchor="middle" font-size="11" font-weight="800" fill="#B45309">역합성 단절 분석 (Retrosynthetic Analysis)</text>
        <rect x="45" y="38" width="215" height="66" rx="14" fill="#FFFFFF" stroke="#D97706" stroke-width="2" />
        <text x="152" y="60" text-anchor="middle" font-size="10" font-weight="700" fill="#B45309">목표 분자 (Target)</text>
        <text x="152" y="84" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">${puz.targetMat}</text>

        <text x="320" y="80" text-anchor="middle" font-size="24" font-weight="800" fill="#D97706">⇒</text>

        <rect x="380" y="38" width="215" height="66" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2" />
        <text x="487" y="60" text-anchor="middle" font-size="10" font-weight="700" fill="#64748B">출발 물질 (Starting Material)</text>
        <text x="487" y="84" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">${puz.startMat}</text>

        <line x1="30" y1="126" x2="610" y2="126" stroke="#CBD5E1" stroke-dasharray="4,4" />

        <text x="320" y="148" text-anchor="middle" font-size="11" font-weight="800" fill="#0F766E">순방향 합성 진행 현황 (${chosenRetroSteps.length} / ${puz.solutionSteps.length} 단계 조립됨)</text>
        <rect x="95" y="162" width="450" height="80" rx="16" fill="#FFFFFF" stroke="#0F766E" stroke-width="2.2" />
        <text x="320" y="190" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0F766E">현재 플라스크 내부 물질</text>
        <text x="320" y="220" text-anchor="middle" font-size="13" font-weight="800" fill="#0F172A">${curSpecies}</text>
      `;
}

export {
  initRetroLab,
  loadRetroPuzzle,
  toggleRetroHint,
  resetRetroSteps,
  addRetroStep,
  trimRetroSteps,
};
