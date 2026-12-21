import { currentLabId } from '../lobby.js';

/* ==========================================================================
   제4실: 배위 입체이성질체 3D 회전 비교 & 18전자 규칙 조립기 (Ch. 9 & 13)
========================================================================== */
let isomerMode = 'cis_trans';
let isoRotY = 0.25, isoRotX = 0.2;

function initLab4Drag() {
  const svg = document.getElementById('isomerSvg');
  let dragging = false, lx = 0, ly = 0;
  svg.addEventListener('mousedown', e => { dragging = true; lx = e.clientX; ly = e.clientY; });
  window.addEventListener('mouseup', () => dragging = false);
  window.addEventListener('mousemove', e => {
    if (!dragging || currentLabId !== 4) return;
    isoRotY += (e.clientX - lx) * 0.012;
    isoRotX += (e.clientY - ly) * 0.012;
    lx = e.clientX; ly = e.clientY;
    renderLab4Isomer();
  });
}

function setIsomerPair(mode) {
  isomerMode = mode;
  document.querySelectorAll('.iso-btn').forEach(b => {
    b.className = b.dataset.iso === mode
      ? 'iso-btn px-2.5 py-1 rounded-lg text-xs font-semibold btn-teal'
      : 'iso-btn px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700';
  });
  renderLab4Isomer();
}

function renderOctaModel(cx, cy, ligTypes) {
  const pts = [
    { x: 0, y: -74, z: 0, t: ligTypes[0] },
    { x: 0, y: 74, z: 0, t: ligTypes[1] },
    { x: 74, y: 0, z: 0, t: ligTypes[2] },
    { x: -74, y: 0, z: 0, t: ligTypes[3] },
    { x: 0, y: 0, z: 74, t: ligTypes[4] },
    { x: 0, y: 0, z: -74, t: ligTypes[5] }
  ].map(p => {
    const cosY = Math.cos(isoRotY), sinY = Math.sin(isoRotY);
    const x1 = p.x * cosY - p.z * sinY, z1 = p.x * sinY + p.z * cosY;
    const cosX = Math.cos(isoRotX), sinX = Math.sin(isoRotX);
    const y2 = p.y * cosX - z1 * sinX, z2 = p.y * sinX + z1 * cosX;
    const scale = 270 / (270 - z2);
    return { px: cx + x1 * scale, py: cy + y2 * scale, depth: z2, scale, t: p.t };
  });

  const backPts = pts.filter(p => p.depth < 0).sort((a, b) => a.depth - b.depth);
  const frontPts = pts.filter(p => p.depth >= 0).sort((a, b) => a.depth - b.depth);

  const drawLigand = (p, isFront) => {
    const isB = p.t === 'B';
    const baseR = isB ? 13.5 : 11.5;
    const r = baseR * p.scale;
    return `
          <g opacity="${isFront ? '1' : '0.58'}">
            <line x1="${cx}" y1="${cy}" x2="${p.px}" y2="${p.py}"
              stroke="${isFront ? '#475569' : '#CBD5E1'}"
              stroke-width="${isFront ? '3.4' : '2'}"
              ${isFront ? '' : 'stroke-dasharray="3,2"'} />
            <circle cx="${p.px}" cy="${p.py}" r="${r}"
              fill="${isB ? '#DC2626' : '#0284C7'}"
              stroke="${isFront ? '#0F172A' : '#FFFFFF'}"
              stroke-width="${isFront ? '2' : '1.2'}" />
            <text x="${p.px}" y="${p.py + 3.5}" text-anchor="middle" fill="#FFF" font-size="${Math.max(8.5, 10 * p.scale)}" font-weight="700">${p.t}</text>
            ${isFront && p.depth > 25 ? `<text x="${p.px}" y="${p.py - r - 3}" text-anchor="middle" fill="#0F766E" font-size="8" font-weight="700">앞</text>` : ''}
          </g>
        `;
  };

  let s = '';
  // 1) 뒤쪽 리간드 & 결합 먼저 그리기
  backPts.forEach(p => { s += drawLigand(p, false); });
  // 2) 중심 금속 M 그리기
  s += `<circle cx="${cx}" cy="${cy}" r="16.5" fill="#334155" stroke="#FFF" stroke-width="2" />
            <text x="${cx}" y="${cy + 4}" text-anchor="middle" fill="#FFF" font-size="11" font-weight="700">M</text>`;
  // 3) 앞쪽 리간드 & 결합을 M 위에 덮어 그리기
  frontPts.forEach(p => { s += drawLigand(p, true); });
  return s;
}

function renderLab4Isomer() {
  let svg = '';
  let desc = '';
  if (isomerMode === 'cis_trans') {
    desc = 'MA₄B₂ 팔면체 착물에서 두 B 리간드가 90° 인접한 배치가 cis(쌍극자 모멘트 μ ≠ 0), 180° 마주보는 배치가 trans(μ = 0)입니다.';
    svg = `
          <text x="135" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0F766E">cis-[MA₄B₂] (90° 인접)</text>
          ${renderOctaModel(135, 150, ['B', 'A', 'B', 'A', 'A', 'A'])}
          <line x1="270" y1="25" x2="270" y2="265" stroke="#CBD5E1" stroke-dasharray="4,4" />
          <text x="405" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0284C7">trans-[MA₄B₂] (180° 대칭)</text>
          ${renderOctaModel(405, 150, ['B', 'B', 'A', 'A', 'A', 'A'])}
        `;
  } else if (isomerMode === 'fac_mer') {
    desc = 'MA₃B₃ 팔면체 착물에서 같은 리간드 3개가 팔면체의 한 삼각형 면을 차지하면 fac(안면), 중심 금속을 지나는 자오선 평면에 놓이면 mer(자오선)입니다.';
    svg = `
          <text x="135" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0F766E">fac-[MA₃B₃] (삼각형 면 점유)</text>
          ${renderOctaModel(135, 150, ['B', 'A', 'B', 'A', 'B', 'A'])}
          <line x1="270" y1="25" x2="270" y2="265" stroke="#CBD5E1" stroke-dasharray="4,4" />
          <text x="405" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0284C7">mer-[MA₃B₃] (자오선 평면)</text>
          ${renderOctaModel(405, 150, ['B', 'B', 'B', 'A', 'A', 'A'])}
        `;
  } else {
    desc = '[M(en)₃]ⁿ⁺ 트리스(킬레이트) 착물은 3날 프로펠러 형태의 거울상 이성질체 쌍을 이룹니다. C₃ 축을 따라 내려다볼 때 고리가 오른쪽(시계)으로 감기면 Δ, 왼쪽(반시계)으로 감기면 Λ 배열입니다.';
    svg = `
          <text x="135" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0F766E">Δ-[M(en)₃]ⁿ⁺ (오른손 나선)</text>
          <circle cx="135" cy="150" r="20" fill="#475569" /><text x="135" y="155" text-anchor="middle" fill="#FFF" font-size="11" font-weight="700">M</text>
          <path d="M 135 80 C 185 80, 200 120, 185 150" fill="none" stroke="#0F766E" stroke-width="5" stroke-linecap="round" />
          <path d="M 195 185 C 170 225, 130 220, 110 195" fill="none" stroke="#0284C7" stroke-width="5" stroke-linecap="round" />
          <path d="M 75 185 C 60 140, 85 105, 115 95" fill="none" stroke="#D97706" stroke-width="5" stroke-linecap="round" />
          <text x="135" y="255" text-anchor="middle" font-size="11" fill="#475569">거울면 (σ)</text>

          <line x1="270" y1="30" x2="270" y2="260" stroke="#94A3B8" stroke-width="2" stroke-dasharray="5,4" />

          <text x="405" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#7C3AED">Λ-[M(en)₃]ⁿ⁺ (왼손 나선)</text>
          <circle cx="405" cy="150" r="20" fill="#475569" /><text x="405" y="155" text-anchor="middle" fill="#FFF" font-size="11" font-weight="700">M</text>
          <path d="M 405 80 C 355 80, 340 120, 355 150" fill="none" stroke="#0F766E" stroke-width="5" stroke-linecap="round" />
          <path d="M 345 185 C 370 225, 410 220, 430 195" fill="none" stroke="#0284C7" stroke-width="5" stroke-linecap="round" />
          <path d="M 465 185 C 480 140, 455 105, 425 95" fill="none" stroke="#D97706" stroke-width="5" stroke-linecap="round" />
          <text x="405" y="255" text-anchor="middle" font-size="11" fill="#475569">겹쳐지지 않는 거울상</text>
        `;
  }
  document.getElementById('isomerSvg').innerHTML = svg;
  document.getElementById('isomerDesc').textContent = desc;
}

// 18전자 규칙 조립기 상태
let customE18Ligands = [
  { name: 'CO', neutE: 2, ionE: 2, chg: 0 },
  { name: 'CO', neutE: 2, ionE: 2, chg: 0 },
  { name: 'CO', neutE: 2, ionE: 2, chg: 0 },
  { name: 'CO', neutE: 2, ionE: 2, chg: 0 },
  { name: 'CO', neutE: 2, ionE: 2, chg: 0 }
];

const E18_PRESET_LIST = [
  { label: '[Fe(CO)₅]', metal: 'Fe:8', chg: 0, ligs: Array(5).fill({ name: 'CO', neutE: 2, ionE: 2, chg: 0 }) },
  { label: '[Fe(η⁵-Cp)₂]', metal: 'Fe:8', chg: 0, ligs: Array(2).fill({ name: 'η⁵-Cp', neutE: 5, ionE: 6, chg: -1 }) },
  { label: '[Mn(CO)₅Br]', metal: 'Mn:7', chg: 0, ligs: [...Array(5).fill({ name: 'CO', neutE: 2, ionE: 2, chg: 0 }), { name: 'Cl', neutE: 1, ionE: 2, chg: -1 }] },
  { label: '[RhCl(PPh₃)₃]', metal: 'Rh:9', chg: 0, ligs: [{ name: 'Cl', neutE: 1, ionE: 2, chg: -1 }, ...Array(3).fill({ name: 'PPh₃', neutE: 2, ionE: 2, chg: 0 })] },
  { label: '[Cr(η⁶-C₆H₆)₂]', metal: 'Cr:6', chg: 0, ligs: Array(2).fill({ name: 'η⁶-C₆H₆', neutE: 6, ionE: 6, chg: 0 }) },
  { label: '[Co(CO)₃(NO)]', metal: 'Co:9', chg: 0, ligs: [...Array(3).fill({ name: 'CO', neutE: 2, ionE: 2, chg: 0 }), { name: 'NO(선형)', neutE: 3, ionE: 2, chg: 1 }] }
];

function renderLab4E18Presets() {
  document.getElementById('e18Presets').innerHTML = E18_PRESET_LIST.map((p, i) => `
        <button onclick="applyE18Preset(${i})" class="px-2 py-1.5 rounded-lg text-[11px] font-mono-num font-semibold border border-slate-200 bg-white text-slate-700 hover:bg-teal-50 hover:border-teal-300 transition">
          ${p.label}
        </button>
      `).join('');
}

function applyE18Preset(idx) {
  const p = E18_PRESET_LIST[idx];
  document.getElementById('e18MetalSelect').value = p.metal;
  document.getElementById('e18ChargeSelect').value = String(p.chg);
  customE18Ligands = p.ligs.map(x => ({ ...x }));
  recalcCustomE18();
}

function addE18Ligand(name, neutE, ionE, chg) {
  if (customE18Ligands.length >= 9) return;
  customE18Ligands.push({ name, neutE, ionE, chg });
  recalcCustomE18();
}

function removeE18Ligand(idx) {
  customE18Ligands.splice(idx, 1);
  recalcCustomE18();
}

function clearE18Ligands() {
  customE18Ligands = [];
  recalcCustomE18();
}

function recalcCustomE18() {
  const [mSym, mGroupStr] = document.getElementById('e18MetalSelect').value.split(':');
  const mGroup = Number(mGroupStr);
  const totalChg = Number(document.getElementById('e18ChargeSelect').value);

  // 활성 리간드 칩 표시
  document.getElementById('e18ActiveLigands').innerHTML = customE18Ligands.length === 0
    ? '<span class="text-[11px] text-slate-400">위 버튼을 눌러 리간드를 추가하세요.</span>'
    : customE18Ligands.map((l, idx) => `
            <span onclick="removeE18Ligand(${idx})" title="클릭하여 제거" class="cursor-pointer px-2 py-0.5 rounded-md bg-teal-100 text-teal-900 font-mono-num text-[11px] font-semibold hover:bg-rose-100 hover:text-rose-800">
              ${l.name} ×
            </span>
          `).join('');

  // 중성법 계산
  const ligNeutSum = customE18Ligands.reduce((s, l) => s + l.neutE, 0);
  const totalNeut = mGroup + ligNeutSum - totalChg;

  // 이온법 계산
  const ligChgSum = customE18Ligands.reduce((s, l) => s + l.chg, 0);
  const metalOs = totalChg - ligChgSum;
  const metalD = mGroup - metalOs;
  const ligIonSum = customE18Ligands.reduce((s, l) => s + l.ionE, 0);
  const totalIon = metalD + ligIonSum;

  // 화학식 요약
  const counts = {};
  customE18Ligands.forEach(l => { counts[l.name] = (counts[l.name] || 0) + 1; });
  const ligStr = Object.entries(counts).map(([k, v]) => v > 1 ? `(${k})${v}` : `(${k})`).join('');
  const chgStr = totalChg === 0 ? '' : (totalChg > 0 ? (totalChg === 1 ? '⁺' : `${totalChg}⁺`) : (totalChg === -1 ? '⁻' : `${Math.abs(totalChg)}⁻`));
  document.getElementById('e18Formula').textContent = `[${mSym}${ligStr}]${chgStr}`;

  const badge = document.getElementById('e18TotalBadge');
  badge.textContent = `총 ${totalNeut} e⁻ (${totalNeut === 18 ? '18전자 규칙 만족' : (totalNeut === 16 ? '16전자 착물' : '비-18전자')})`;
  badge.className = `font-mono-num text-xs font-bold px-2.5 py-1 rounded-lg text-white ${totalNeut === 18 ? 'bg-teal-700' : (totalNeut === 16 ? 'bg-sky-700' : 'bg-amber-600')}`;

  document.getElementById('e18NeutralBreakdown').textContent =
    `${mSym}(${mGroup}) + 리간드(${ligNeutSum}) - 전하(${totalChg}) = ${totalNeut} e⁻`;
  document.getElementById('e18IonicBreakdown').textContent =
    `${mSym}(${metalOs >= 0 ? '+' + metalOs : metalOs}, d${metalD}) + 리간드(${ligIonSum}) = ${totalIon} e⁻`;

  document.getElementById('e18Note').textContent =
    totalNeut === 18
      ? '중성 리간드법과 이온법 모두 동일하게 18전자를 산출하며, 모든 결합성·비결합성 오비탈이 채워진 안정한 배위 포화 상태입니다.'
      : (totalNeut === 16
          ? 'd⁸ 사각평면 착물(예: Rh(I), Pt(II))은 16전자에서 안정하며 빈 배위 자리가 있어 촉매 반응에 활발히 참여합니다.'
          : '18전자 규칙에서 벗어난 전자 수입니다. 이합체(M–M 결합 형성)나 다른 리간드 추가를 통해 18전자를 맞춰보세요.');
}

export {
  renderLab4Isomer,
  renderLab4E18Presets,
  recalcCustomE18,
  initLab4Drag,
  setIsomerPair,
  clearE18Ligands,
  addE18Ligand,
  applyE18Preset,
  removeE18Ligand,
};
