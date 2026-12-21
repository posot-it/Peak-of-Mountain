/* ==========================================================================
   제6실: 배위화합물 반응 메커니즘 & 트랜스 효과 조립기 (Ch. 12)
========================================================================== */
let ptState = {
  goal: 'cis',
  start: 'PtCl4',
  ligands: ['Cl', 'Cl', 'Cl', 'Cl'],
  history: ['출발 물질: [PtCl₄]²⁻ 준비 완료']
};

function setLab6Mode(mode) {
  const isTrans = mode === 'trans';
  document.getElementById('lab6TransView').classList.toggle('hidden', !isTrans);
  document.getElementById('lab6OctView').classList.toggle('hidden', isTrans);
  document.getElementById('lab6OctView').classList.toggle('grid', !isTrans);

  document.getElementById('lab6TabTrans').className = isTrans
    ? 'px-4 py-2 rounded-xl text-xs font-semibold btn-teal transition'
    : 'px-4 py-2 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition';
  document.getElementById('lab6TabOct').className = !isTrans
    ? 'px-4 py-2 rounded-xl text-xs font-semibold btn-teal transition'
    : 'px-4 py-2 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition';
}

function setPtGoal(g) {
  ptState.goal = g;
  document.getElementById('ptGoalCis').className = g === 'cis'
    ? 'px-3 py-2 rounded-xl text-xs font-semibold btn-teal'
    : 'px-3 py-2 rounded-xl text-xs font-semibold bg-slate-100 text-slate-700';
  document.getElementById('ptGoalTrans').className = g === 'trans'
    ? 'px-3 py-2 rounded-xl text-xs font-semibold btn-teal'
    : 'px-3 py-2 rounded-xl text-xs font-semibold bg-slate-100 text-slate-700';
  resetPtStart(g === 'cis' ? 'PtCl4' : 'PtNH34');
}

function resetPtStart(startType) {
  ptState.start = startType;
  ptState.ligands = startType === 'PtCl4' ? ['Cl', 'Cl', 'Cl', 'Cl'] : ['NH3', 'NH3', 'NH3', 'NH3'];
  ptState.history = [`출발 물질: ${startType === 'PtCl4' ? '[PtCl₄]²⁻' : '[Pt(NH₃)₄]²⁺'} 초기화`];
  document.getElementById('ptStartCl').className = startType === 'PtCl4'
    ? 'px-2.5 py-1 rounded-lg text-xs font-mono-num font-semibold bg-amber-100 text-amber-900 border border-amber-300'
    : 'px-2.5 py-1 rounded-lg text-xs font-mono-num font-semibold bg-slate-100 text-slate-700 border border-slate-200';
  document.getElementById('ptStartNH3').className = startType === 'PtNH34'
    ? 'px-2.5 py-1 rounded-lg text-xs font-mono-num font-semibold bg-sky-100 text-sky-900 border border-sky-300'
    : 'px-2.5 py-1 rounded-lg text-xs font-mono-num font-semibold bg-slate-100 text-slate-700 border border-slate-200';
  renderPtSvg();
}

function getWeakestPtBondIndex(ligs) {
  let bestIdx = 0, bestScore = -1;
  for (let i = 0; i < 4; i++) {
    const opposite = ligs[(i + 2) % 4];
    const score = opposite === 'Cl' ? 10 : 2;
    if (score > bestScore) {
      bestScore = score;
      bestIdx = i;
    }
  }
  return bestIdx;
}

function applyPtReagent(reagent) {
  const ligs = ptState.ligands;
  const targetPos = getWeakestPtBondIndex(ligs);
  const leaving = ligs[targetPos];
  const director = ligs[(targetPos + 2) % 4];
  const posNames = ['상단(12시)', '우측(3시)', '하단(6시)', '좌측(9시)'];

  if (leaving === reagent) {
    ptState.history.push(`• ${reagent === 'NH3' ? 'NH₃' : 'Cl⁻'} 투입 → 가장 약화된 ${posNames[targetPos]} 결합에 이미 같은 리간드가 있어 겉보기 변화가 없습니다.`);
  } else {
    ligs[targetPos] = reagent;
    ptState.history.push(`• ${reagent === 'NH3' ? 'NH₃' : 'Cl⁻'} 투입 → 반대편 ${director === 'NH3' ? 'NH₃' : 'Cl⁻'}의 트랜스 효과로 약화된 ${posNames[targetPos]}의 ${leaving === 'NH3' ? 'NH₃' : 'Cl⁻'}가 치환되었습니다.`);
  }
  renderPtSvg();
}

function renderPtSvg() {
  const ligs = ptState.ligands;
  const weakIdx = getWeakestPtBondIndex(ligs);
  const nh3Count = ligs.filter(x => x === 'NH3').length;
  const clCount = ligs.filter(x => x === 'Cl').length;

  document.getElementById('ptStepBadge').textContent = `조성: NH₃(${nh3Count}), Cl⁻(${clCount})`;

  let statusTag = '중간 단계 착물';
  let explain = '트랜스 효과가 더 강한 Cl⁻의 반대편 결합이 선택적으로 약화되어 다음 치환 자리가 결정됩니다.';
  if (nh3Count === 2 && clCount === 2) {
    const isTrans = (ligs[0] === ligs[2]);
    const currentIsomer = isTrans ? 'trans' : 'cis';
    if (currentIsomer === ptState.goal) {
      statusTag = `성공! ${currentIsomer}-[Pt(NH₃)₂Cl₂] 합성 완료`;
      explain = isTrans
        ? '정답입니다! [Pt(NH₃)₄]²⁺에 Cl⁻를 2단계 투입하면 첫 Cl⁻가 들어간 뒤 강한 Cl⁻의 트랜스 지향성으로 반대편 NH₃가 치환되어 trans 이성질체가 생성됩니다.'
        : '정답입니다! [PtCl₄]²⁻에 NH₃를 2단계 투입하면 첫 NH₃가 들어간 뒤 여전히 트랜스 효과가 큰 Cl⁻의 반대편 Cl⁻가 치환되어 cis-시스플라틴이 생성됩니다.';
    } else {
      statusTag = `주의: 반대 이성질체(${currentIsomer})가 생성됨`;
      explain = `목표는 ${ptState.goal} 이성질체이지만 현재 ${currentIsomer} 배열이 만들어졌습니다. 출발 물질을 바꾸어 시약 투입 순서를 반대로 설계해 보세요!`;
    }
  }
  document.getElementById('ptResultTag').textContent = statusTag;
  document.getElementById('ptExplain').textContent = explain;
  document.getElementById('ptHistoryList').innerHTML = ptState.history.slice(-4).map(h => `<div>${h}</div>`).join('');

  const coords = [
    { x: 270, y: 65 },
    { x: 375, y: 155 },
    { x: 270, y: 245 },
    { x: 165, y: 155 }
  ];

  let svg = `
        <text x="270" y="26" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">
          점선(---) 표시 위치가 트랜스 효과로 가장 약화된 결합입니다
        </text>
      `;

  coords.forEach((c, idx) => {
    const isWeak = idx === weakIdx;
    svg += `
          <line x1="270" y1="155" x2="${c.x}" y2="${c.y}"
            stroke="${isWeak ? '#DC2626' : '#64748B'}"
            stroke-width="${isWeak ? '3.5' : '3'}"
            ${isWeak ? 'stroke-dasharray="6,4" class="animate-dash"' : ''} />
        `;
    if (isWeak) {
      svg += `<text x="${(270 + c.x) / 2 + (idx % 2 === 0 ? 48 : 0)}" y="${(155 + c.y) / 2 + (idx % 2 === 1 ? -10 : 4)}" text-anchor="middle" font-size="10" font-weight="700" fill="#DC2626">약화됨(이탈 우선)</text>`;
    }
  });

  svg += `
        <circle cx="270" cy="155" r="24" fill="#334155" stroke="#FFFFFF" stroke-width="2" />
        <text x="270" y="160" text-anchor="middle" font-size="13" font-weight="700" fill="#FFFFFF">Pt²⁺</text>
      `;

  coords.forEach((c, idx) => {
    const isCl = ligs[idx] === 'Cl';
    svg += `
          <circle cx="${c.x}" cy="${c.y}" r="21" fill="${isCl ? '#D97706' : '#0284C7'}" stroke="#FFFFFF" stroke-width="2" />
          <text x="${c.x}" y="${c.y + 4}" text-anchor="middle" font-size="12" font-weight="700" fill="#FFFFFF">${isCl ? 'Cl⁻' : 'NH₃'}</text>
        `;
  });

  document.getElementById('ptSvg').innerHTML = svg;
}

let octMech = 'D', etMech = 'inner';
function setOctMech(m) {
  octMech = m;
  document.querySelectorAll('.oct-btn').forEach(b => {
    b.className = b.dataset.oct === m
      ? 'oct-btn px-2.5 py-1 rounded-lg text-xs font-semibold btn-teal'
      : 'oct-btn px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700';
  });
  renderOctSvg();
}
function setEtMech(m) {
  etMech = m;
  document.querySelectorAll('.et-btn').forEach(b => {
    b.className = b.dataset.et === m
      ? 'et-btn px-2.5 py-1 rounded-lg text-xs font-semibold btn-teal'
      : 'et-btn px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700';
  });
  renderEtSvg();
}

function renderOctSvg() {
  let path = '', label = '', desc = '';
  if (octMech === 'D') {
    path = 'M 60 200 Q 150 60 250 115 Q 350 75 440 205';
    label = '5배위 중간체 [ML₅] (에너지 우물)';
    desc = '해리성(D) 메커니즘: 먼저 M–X 결합이 끊어져 배위수 5인 중간체를 형성한 뒤 들어오는 리간드 Y가 결합합니다. 반응 속도는 [Y]에 무관한 1차 속도식을 따릅니다.';
  } else if (octMech === 'I') {
    path = 'M 60 200 Q 250 45 440 205';
    label = '단일 전이상태 [X···ML₅···Y]‡';
    desc = '교환(Interchange, I) 메커니즘: 뚜렷한 중간체 에너지 우물 없이 M–X 결합 약화와 M–Y 결합 형성이 하나의 전이상태에서 협동적으로 일어납니다.';
  } else {
    path = 'M 60 200 Q 150 65 250 120 Q 350 70 440 205';
    label = '7배위 중간체 [ML₅XY] (에너지 우물)';
    desc = '회합성(A) 메커니즘: 들어오는 리간드 Y가 먼저 결합해 배위수 7인 중간체를 만든 뒤 X가 떨어져 나갑니다. 큰 금속 중심이나 전자 부족 착물에서 유리합니다.';
  }
  document.getElementById('octDesc').textContent = desc;
  document.getElementById('octSvg').innerHTML = `
        <line x1="40" y1="20" x2="40" y2="230" stroke="#64748B" stroke-width="1.5" />
        <line x1="40" y1="230" x2="470" y2="230" stroke="#64748B" stroke-width="1.5" />
        <path d="${path}" fill="none" stroke="#0F766E" stroke-width="3" />
        <text x="250" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#0F766E">${label}</text>
        <text x="65" y="220" font-size="11" font-weight="700" fill="#334155">ML₅X + Y</text>
        <text x="415" y="220" font-size="11" font-weight="700" fill="#334155">ML₅Y + X</text>
      `;
}

function renderEtSvg() {
  if (etMech === 'inner') {
    document.getElementById('etDesc').textContent = '내부권(Inner-Sphere) 전자 전달: 환원제 [Cr(H₂O)₆]²⁺(불안정)가 산화제 [Co(NH₃)₅Cl]²⁺(비활성)의 Cl⁻ 리간드와 다리(Bridge) 결합을 형성해 Cl⁻를 통해 전자를 전달하고 Cl⁻ 자체도 Cr 쪽으로 이동합니다.';
    document.getElementById('etSvg').innerHTML = `
          <text x="250" y="28" text-anchor="middle" font-size="12" font-weight="700" fill="#0F766E">다리 리간드(Cl⁻) 경유 전구체 착물</text>
          <circle cx="150" cy="125" r="28" fill="#0284C7" /><text x="150" y="130" text-anchor="middle" fill="#FFF" font-size="12" font-weight="700">Co(III)</text>
          <circle cx="250" cy="125" r="18" fill="#D97706" /><text x="250" y="129" text-anchor="middle" fill="#FFF" font-size="11" font-weight="700">Cl⁻</text>
          <circle cx="350" cy="125" r="28" fill="#0F766E" /><text x="350" y="130" text-anchor="middle" fill="#FFF" font-size="12" font-weight="700">Cr(II)</text>
          <line x1="178" y1="125" x2="232" y2="125" stroke="#334155" stroke-width="3" />
          <line x1="268" y1="125" x2="322" y2="125" stroke="#334155" stroke-width="3" />
          <path d="M 335 92 Q 250 55 165 92" fill="none" stroke="#DC2626" stroke-width="2" stroke-dasharray="4,3" />
          <text x="250" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#DC2626">e⁻ 이동 (다리 결합 경유)</text>
          <text x="250" y="205" text-anchor="middle" font-size="11" fill="#334155">생성물: [Co(H₂O)₆]²⁺ + [Cr(H₂O)₅Cl]²⁺ (리간드 전이 동반)</text>
        `;
  } else {
    document.getElementById('etDesc').textContent = '외부권(Outer-Sphere) 전자 전달: 두 착물([Fe(CN)₆]⁴⁻ 와 [Fe(CN)₆]³⁻) 모두 치환 비활성(Inert)이므로 배위권이 그대로 유지된 채 용매 껍질 너머 양자 터널링으로 전자만 이동합니다.';
    document.getElementById('etSvg').innerHTML = `
          <text x="250" y="28" text-anchor="middle" font-size="12" font-weight="700" fill="#0284C7">배위권 유지 · 전자 터널링 전달</text>
          <circle cx="155" cy="125" r="46" fill="none" stroke="#0284C7" stroke-dasharray="4,3" stroke-width="2" />
          <circle cx="155" cy="125" r="24" fill="#0284C7" /><text x="155" y="130" text-anchor="middle" fill="#FFF" font-size="11" font-weight="700">Fe(II)</text>
          <circle cx="345" cy="125" r="46" fill="none" stroke="#7C3AED" stroke-dasharray="4,3" stroke-width="2" />
          <circle cx="345" cy="125" r="24" fill="#7C3AED" /><text x="345" y="130" text-anchor="middle" fill="#FFF" font-size="11" font-weight="700">Fe(III)</text>
          <line x1="205" y1="125" x2="295" y2="125" stroke="#DC2626" stroke-width="2.5" stroke-dasharray="5,3" />
          <text x="250" y="112" text-anchor="middle" font-size="11" font-weight="700" fill="#DC2626">e⁻ 터널링</text>
          <text x="250" y="205" text-anchor="middle" font-size="11" fill="#334155">M–L 결합 절단 없이 전하만 교환 (프랑크-콘돈 원리 적용)</text>
        `;
  }
}

export {
  renderPtSvg,
  renderOctSvg,
  renderEtSvg,
  setLab6Mode,
  setPtGoal,
  resetPtStart,
  applyPtReagent,
  setOctMech,
  setEtMech,
};
