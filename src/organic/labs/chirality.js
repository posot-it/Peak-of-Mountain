import {
  RS_PROBLEMS,
  RS_SUBSTITUENTS,
  RS_POSITION_VECTORS,
  RS_POSITION_LABEL,
} from '../data/chirality.js';

// -------------------------------------------------------------------------
// 1-C. 키랄 중심 R/S 판별기
// -------------------------------------------------------------------------

let currentRSIdx = 0;
let showRSPriorities = false;
// 무한 랜덤 출제로 만든 문제 (없으면 연습 화합물 목록의 문제를 씀)
let generatedRS = null;
let generatedCount = 0;
let rsAnswered = false;
let rsStreak = 0;
let rsBest = 0;
let rsSolved = 0;
let rsTried = 0;

function currentProblem() {
  return generatedRS || RS_PROBLEMS[currentRSIdx];
}

// 세 벡터의 삼중곱 부호로 절대 배열을 계산합니다 (화면 그림 기준, 검증된 부호: + → S, − → R).
function computeRS(positionsByRank) {
  const [a, b, c] = positionsByRank.slice(0, 3).map((pos) => RS_POSITION_VECTORS[pos]);
  const cross = [b[1] * c[2] - b[2] * c[1], b[2] * c[0] - b[0] * c[2], b[0] * c[1] - b[1] * c[0]];
  const triple = a[0] * cross[0] + a[1] * cross[1] + a[2] * cross[2];
  return triple > 0 ? 'S' : 'R';
}

function shuffle(arr) {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function buildGeneratedProblem() {
  // 대부분 –H를 넣고, 가끔은 –H 없이 –CH₃ 등이 4순위가 되도록 섞습니다.
  const withH = Math.random() < 0.8;
  const pool = RS_SUBSTITUENTS.filter((s) => s.sym !== '–H');
  const picked = shuffle(pool).slice(0, withH ? 3 : 4);
  if (withH) picked.push(RS_SUBSTITUENTS.find((s) => s.sym === '–H'));
  picked.sort((x, y) => y.score - x.score);

  const positions = shuffle(['top', 'left', 'wedge', 'dash']);
  const groups = picked.map((sub, i) => ({ rank: i + 1, label: `${sub.sym} (${sub.why})`, pos: positions[i] }));
  const ans = computeRS(positions);
  const flip = ans === 'R' ? 'S' : 'R';
  const lowest = positions[3];
  const chain = groups.slice(0, 3).map((g) => `${g.rank}(${g.label.split(' ')[0]})`).join(' → ');

  let explain;
  if (lowest === 'dash') {
    explain = `4순위(${picked[3].sym})가 이미 뒤쪽 점선에 있습니다. ${chain} 방향을 그대로 읽으면 ${ans === 'R' ? '시계' : '반시계'} 방향이므로 (${ans}) 배열입니다.`;
  } else if (lowest === 'wedge') {
    explain = `4순위(${picked[3].sym})가 앞쪽 쐐기선에 있습니다. ${chain}는 겉보기에 ${flip === 'R' ? '시계' : '반시계'} 방향(${flip})이지만, 4순위가 앞에 있으니 반전해서 (${ans}) 배열이 정답입니다.`;
  } else {
    const swapWith = groups.find((g) => g.pos === 'dash');
    explain = `4순위(${picked[3].sym})가 평면 위 ${RS_POSITION_LABEL[lowest]} 자리에 있습니다. 4순위와 점선 치환기(${swapWith.label.split(' ')[0]})를 맞바꾸면 4순위가 뒤로 가고, 그 그림에서는 ${chain}가 ${flip === 'R' ? '시계' : '반시계'} 방향(${flip})으로 읽힙니다. 치환기를 한 번 맞바꾸면 배열이 뒤집히므로 원래 분자는 (${ans}) 배열입니다.`;
  }

  generatedCount += 1;
  return {
    title: `랜덤 입체중심 #${generatedCount}`,
    formula: `C(${picked.map((s) => s.sym.replace('–', '')).join(')(')})`,
    ans,
    lowestPos: RS_POSITION_LABEL[lowest] + (lowest === 'wedge' ? ' · 반전 필수!' : lowest === 'dash' ? '' : ' · 교환 필요'),
    groups,
    explain,
    generated: true,
  };
}

function initRSProblems() {
  const sel = document.getElementById('rsSelect');
  sel.innerHTML = RS_PROBLEMS.map((p, i) => `<option value="${i}">문제 ${i + 1}: ${p.title}</option>`).join('')
    + '<option value="-1" disabled>— 🎲 버튼: 무한 랜덤 출제 —</option>';
  loadRSProblem(0);
  renderRSScore();
}

// 🎲 버튼: 치환기와 위치를 무작위로 골라 새 입체중심을 만듭니다 (정답은 자동 계산).
function randomRSProblem() {
  generatedRS = buildGeneratedProblem();
  document.getElementById('rsSelect').value = '-1';
  resetRSFeedback();
  renderRS();
}

function resetRSFeedback() {
  rsAnswered = false;
  document.getElementById('rsFeedback').classList.add('hidden');
}

function renderRSScore() {
  const box = document.getElementById('rsScore');
  if (!box) return;
  box.innerHTML = `연속 정답 <strong class="text-teal-800">${rsStreak}</strong> · 최고 <strong>${rsBest}</strong> · 정답률 <strong>${rsTried ? Math.round((rsSolved / rsTried) * 100) : 0}%</strong> (${rsSolved}/${rsTried})`;
}

function toggleRSPriority() {
  showRSPriorities = !showRSPriorities;
  document.getElementById('rsPriorityList').classList.toggle('hidden', !showRSPriorities);
  renderRS();
}

function loadRSProblem(idx) {
  if (idx < 0 || Number.isNaN(idx)) return;
  currentRSIdx = idx;
  generatedRS = null;
  resetRSFeedback();
  renderRS();
}

function checkRSAnswer(choice) {
  const p = currentProblem();
  const fb = document.getElementById('rsFeedback');
  fb.classList.remove('hidden');
  // 한 문제에서는 첫 답만 점수에 반영합니다.
  if (!rsAnswered) {
    rsAnswered = true;
    rsTried += 1;
    if (choice === p.ans) {
      rsSolved += 1;
      rsStreak += 1;
      rsBest = Math.max(rsBest, rsStreak);
    } else {
      rsStreak = 0;
    }
    renderRSScore();
  }
  if (choice === p.ans) {
    fb.className = 'p-4 rounded-xl border border-teal-300 bg-teal-50 text-teal-950 text-xs leading-relaxed';
    fb.innerHTML = `✅ <strong>정답입니다! (${p.ans}) 배열</strong><br/>${p.explain}`;
  } else {
    fb.className = 'p-4 rounded-xl border border-rose-300 bg-rose-50 text-rose-950 text-xs leading-relaxed';
    fb.innerHTML = `❌ <strong>오답입니다.</strong><br/>${p.explain}`;
  }
}

function renderRS() {
  const p = currentProblem();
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
