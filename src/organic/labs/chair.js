// -------------------------------------------------------------------------
// 1-B. 사이클로헥세인 의자 반전 (Chair Flip & A-value) 엔진
// -------------------------------------------------------------------------
const A_VALUES = { tBu: 22.8, iPr: 9.2, Et: 7.9, Me: 7.6, OH: 4.2, Cl: 2.0 };
const SUB_LABELS = { tBu: 't-Bu', iPr: 'i-Pr', Et: 'Et', Me: 'CH₃', OH: 'OH', Cl: 'Cl' };
let chairDir1 = 'up';
let chairDir2 = 'up';
let activeChairIsB = false;

function setChairDir(idx, dir) {
  if (idx === 1) {
    chairDir1 = dir;
    document.getElementById('c1-up').className = dir === 'up' ? 'px-2.5 py-0.5 rounded bg-teal-700 text-white font-bold' : 'px-2.5 py-0.5 rounded bg-slate-200 text-slate-600 font-semibold';
    document.getElementById('c1-down').className = dir === 'down' ? 'px-2.5 py-0.5 rounded bg-teal-700 text-white font-bold' : 'px-2.5 py-0.5 rounded bg-slate-200 text-slate-600 font-semibold';
  } else {
    chairDir2 = dir;
    document.getElementById('c2-up').className = dir === 'up' ? 'px-2.5 py-0.5 rounded bg-sky-700 text-white font-bold' : 'px-2.5 py-0.5 rounded bg-slate-200 text-slate-600 font-semibold';
    document.getElementById('c2-down').className = dir === 'down' ? 'px-2.5 py-0.5 rounded bg-sky-700 text-white font-bold' : 'px-2.5 py-0.5 rounded bg-slate-200 text-slate-600 font-semibold';
  }
  updateChair();
}

function triggerRingFlip() {
  activeChairIsB = !activeChairIsB;
  document.getElementById('chairActiveBadge').textContent = activeChairIsB ? '현재 활성: 형태 B (Flipped)' : '현재 활성: 형태 A';
  document.getElementById('chairCardA').className = !activeChairIsB
    ? 'p-3 rounded-2xl border-2 border-teal-700 bg-slate-50 transition-all'
    : 'p-3 rounded-2xl border border-slate-200 bg-slate-50 transition-all';
  document.getElementById('chairCardB').className = activeChairIsB
    ? 'p-3 rounded-2xl border-2 border-amber-500 bg-slate-50 transition-all'
    : 'p-3 rounded-2xl border border-slate-200 bg-slate-50 transition-all';
}

function updateChair() {
  const s1 = document.getElementById('chairSub1').value;
  const pos2 = document.getElementById('chairPos2').value;
  const s2 = document.getElementById('chairSub2').value;
  document.getElementById('chairSub2Controls').style.display = pos2 === 'none' ? 'none' : 'block';

  // 형태 A에서 C1은 Up=Axial, Down=Equatorial; C2는 Up=Eq, Down=Ax; C3는 Up=Ax, Down=Eq; C4는 Up=Eq, Down=Ax
  const isC1AxInA = chairDir1 === 'up';
  let strainA = isC1AxInA ? A_VALUES[s1] : 0;
  let strainB = !isC1AxInA ? A_VALUES[s1] : 0;

  let c2AxInA = false;
  if (pos2 !== 'none') {
    const pNum = parseInt(pos2);
    const upIsAxial = pNum % 2 === 1;
    c2AxInA = chairDir2 === 'up' ? upIsAxial : !upIsAxial;
    if (c2AxInA) strainA += A_VALUES[s2];
    else strainB += A_VALUES[s2];
  }

  const deltaG = strainB - strainA;
  const keq = Math.exp((-deltaG * 1000) / (8.314 * 298.15));
  const pctB = (keq / (1 + keq)) * 100;
  const pctA = 100 - pctB;

  document.getElementById('chairStrainA').textContent = `${strainA.toFixed(1)} kJ/mol`;
  document.getElementById('chairStrainB').textContent = `${strainB.toFixed(1)} kJ/mol`;
  document.getElementById('chairDeltaG').textContent = `${deltaG >= 0 ? '+' : ''}${deltaG.toFixed(1)} kJ/mol`;
  document.getElementById('chairKeq').textContent = keq >= 100 || keq <= 0.01 ? keq.toExponential(2) : keq.toFixed(2);
  document.getElementById('chairBarA').style.width = `${pctA}%`;
  document.getElementById('chairBarB').style.width = `${pctB}%`;
  document.getElementById('chairRatioA').textContent = `형태 A: ${pctA.toFixed(1)}%`;
  document.getElementById('chairRatioB').textContent = `형태 B: ${pctB.toFixed(1)}%`;

  document.getElementById('chairSummary').textContent =
    pctA > 55
      ? `의자 형태 A가 ${deltaG.toFixed(1)} kJ/mol 더 안정하여 평형 혼합물의 ${pctA.toFixed(1)}%를 차지합니다.`
      : pctB > 55
      ? `의자 형태 B가 ${Math.abs(deltaG).toFixed(1)} kJ/mol 더 안정하여 평형 혼합물의 ${pctB.toFixed(1)}%를 차지합니다.`
      : '두 의자 형태의 1,3-이축 무리 에너지가 동일하여 50 : 50 평형을 이룹니다.';

  renderChairSvg('chairSvgA', false, SUB_LABELS[s1], isC1AxInA, pos2, SUB_LABELS[s2], c2AxInA);
  renderChairSvg('chairSvgB', true, SUB_LABELS[s1], !isC1AxInA, pos2, SUB_LABELS[s2], !c2AxInA);
}

function renderChairSvg(svgId, isFlipped, lbl1, c1Ax, pos2, lbl2, c2Ax) {
  const svg = document.getElementById(svgId);
  const pts = isFlipped
    ? '65,100 120,130 185,130 220,100 165,70 100,70'
    : '60,120 115,90 180,90 220,120 165,150 100,150';
  const c1Pt = isFlipped ? [220, 100] : [220, 120];
  const c1End = c1Ax ? [c1Pt[0], c1Pt[1] - 42] : [c1Pt[0] + 38, c1Pt[1] + 15];

  let sub2Html = '';
  if (pos2 !== 'none') {
    const pMap = isFlipped
      ? { '2': [165, 70], '3': [100, 70], '4': [65, 100] }
      : { '2': [165, 150], '3': [100, 150], '4': [60, 120] };
    const p2 = pMap[pos2];
    const e2 = c2Ax ? [p2[0], p2[1] + (pos2 === '3' ? -40 : 40)] : [p2[0] - 36, p2[1] - 12];
    sub2Html = `
          <line x1="${p2[0]}" y1="${p2[1]}" x2="${e2[0]}" y2="${e2[1]}" stroke="#0369A1" stroke-width="3" />
          <text x="${e2[0]}" y="${e2[1] + (e2[1] < p2[1] ? -6 : 14)}" text-anchor="middle" font-size="11" font-weight="800" fill="#0369A1">
            ${lbl2} (${c2Ax ? 'ax' : 'eq'})
          </text>
        `;
  }

  svg.innerHTML = `
        <polygon points="${pts}" fill="none" stroke="#1E293B" stroke-width="3" stroke-linejoin="round" />
        <line x1="${c1Pt[0]}" y1="${c1Pt[1]}" x2="${c1End[0]}" y2="${c1End[1]}" stroke="#0F766E" stroke-width="3.2" />
        <text x="${c1End[0]}" y="${c1End[1] - 6}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F766E">
          ${lbl1} (${c1Ax ? 'ax' : 'eq'})
        </text>
        ${sub2Html}
      `;
}

export { updateChair, triggerRingFlip, setChairDir };
