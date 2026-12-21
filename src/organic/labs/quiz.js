import { LAB_QUIZZES } from '../data/quizzes.js';

// -------------------------------------------------------------------------
// 공통 셀프 체크 퀴즈 카드 (분석화학 실험실의 단원별 퀴즈 방식을 따름)
// -------------------------------------------------------------------------

const quizState = {}; // { [lab]: { [qi]: { picked, correct } } }

function initLabQuizzes() {
  Object.keys(LAB_QUIZZES).forEach((lab) => {
    const section = document.getElementById(`lab-${lab}`);
    if (!section) return;
    const box = document.createElement('div');
    box.id = `labQuiz-${lab}`;
    section.appendChild(box);
    quizState[lab] = {};
    renderLabQuiz(lab);
  });
}

function answerLabQuiz(lab, qi, oi) {
  const st = quizState[lab];
  if (st[qi]) return; // 첫 선택만 인정
  st[qi] = { picked: oi, correct: LAB_QUIZZES[lab][qi].answer === oi };
  renderLabQuiz(lab, true);
}

function resetLabQuiz(lab) {
  quizState[lab] = {};
  renderLabQuiz(lab, true);
}

function renderLabQuiz(lab, keepOpen = false) {
  const qs = LAB_QUIZZES[lab];
  const st = quizState[lab];
  const done = Object.keys(st).length;
  const score = Object.values(st).filter((s) => s.correct).length;
  const items = qs.map((item, qi) => {
    const s = st[qi];
    const opts = item.options.map((opt, oi) => {
      let cls = 'bg-white border-slate-300 hover:border-teal-700';
      if (s) {
        if (oi === item.answer) cls = 'bg-teal-50 border-teal-600 text-teal-900';
        else if (oi === s.picked) cls = 'bg-rose-50 border-rose-400 text-rose-900';
        else cls = 'bg-white border-slate-200 text-slate-400';
      }
      return `<button onclick="answerLabQuiz(${lab}, ${qi}, ${oi})" class="px-3 py-1.5 rounded-lg border font-semibold text-left ${cls}">${'①②③④'[oi]} ${opt}</button>`;
    }).join('');
    const fb = s
      ? `<div class="p-2.5 rounded-lg ${s.correct ? 'bg-teal-50 border border-teal-300 text-teal-950' : 'bg-rose-50 border border-rose-300 text-rose-950'}">${s.correct ? '✅ <strong>정답!</strong>' : '❌ <strong>아쉬워요.</strong>'} ${item.explain}</div>`
      : '';
    return `<div class="space-y-2 ${qi ? 'pt-3 border-t border-slate-200' : ''}">
        <p class="font-semibold text-slate-800">Q${qi + 1}. ${item.q}</p>
        <div class="flex flex-wrap gap-2">${opts}</div>${fb}
      </div>`;
  }).join('');

  const box = document.getElementById(`labQuiz-${lab}`);
  const wasOpen = keepOpen || box.querySelector('details')?.open;
  box.innerHTML = `
      <details class="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 text-xs" ${wasOpen ? 'open' : ''}>
        <summary class="font-bold cursor-pointer text-teal-800 flex flex-wrap items-center justify-between gap-2">
          <span>📝 제${lab}실 셀프 체크 퀴즈 (${qs.length}문항 · 클릭하여 열기)</span>
          <span class="font-mono text-[11px] text-slate-500">${done}/${qs.length} 풀이 · 정답 ${score}</span>
        </summary>
        <div class="mt-3 space-y-3">${items}
          ${done === qs.length ? `<div class="flex items-center justify-between pt-2 border-t border-slate-200"><strong class="text-slate-800">결과: ${qs.length}문항 중 ${score}문항 정답</strong><button onclick="resetLabQuiz(${lab})" class="px-3 py-1 rounded-lg bg-slate-100 border border-slate-300 font-bold">다시 풀기</button></div>` : ''}
        </div>
      </details>`;
}

export {
  initLabQuizzes,
  answerLabQuiz,
  resetLabQuiz,
};
