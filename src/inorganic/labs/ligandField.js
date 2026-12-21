import { LFT_LIGANDS } from '../data/ligandField.js';

/* ==========================================================================
   제3실: 리간드장 π-상호작용, 스펙트럼 & 용액의 색 (Ch. 10–11)
========================================================================== */

const LFT_METALS = {
  Ti3: { sym: 'Ti', chg: '3+', d: 'd¹', term: '²D', allowed: true, eps: 5, note: 'd¹ 배치는 바닥 ²T₂g → 들뜬 ²Eg 전이가 스핀 허용(ΔS = 0)이며 단일 흡수 띠를 나타냅니다.' },
  Cr3: { sym: 'Cr', chg: '3+', d: 'd³', term: '⁴F', allowed: true, eps: 15, note: 'd³ 배치는 바닥 ⁴A₂g에서 출발하는 3개의 스핀 허용 d-d 전이 띠를 보입니다.' },
  Mn2: { sym: 'Mn', chg: '2+', d: '고스핀 d⁵', term: '⁶S', allowed: false, eps: 0.03, note: '고스핀 d⁵([Mn(H₂O)₆]²⁺)는 모든 오비탈에 홀전자가 1개씩 있어 전이 시 스핀이 뒤집혀야 하므로 스핀 금지(ΔS ≠ 0)입니다! 몰흡광계수(ε)가 매우 작아 아주 연한 분홍색을 띱니다.' },
  Cu2: { sym: 'Cu', chg: '2+', d: 'd⁹', term: '²D', allowed: true, eps: 12, note: 'd⁹ 배치는 얀-텔러 뒤틀림으로 인해 넓고 비대칭적인 흡수 띠를 나타내며 청색~청록색 용액을 만듭니다.' }
};

let lftIdx = 3;
let lftMetalKey = 'Ti3';

function selectLftMetal(mKey) {
  lftMetalKey = mKey;
  document.querySelectorAll('.lft-metal-btn').forEach(b => {
    b.className = b.dataset.lmetal === mKey
      ? 'lft-metal-btn px-2.5 py-1.5 rounded-lg text-xs font-semibold btn-teal'
      : 'lft-metal-btn px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700';
  });
  renderLab3();
}

function renderLab3() {
  const grid = document.getElementById('lftLigandGrid');
  grid.innerHTML = LFT_LIGANDS.map((lig, i) => `
        <button onclick="selectLft(${i})" class="px-2.5 py-2 rounded-xl text-xs font-mono-num font-bold border transition ${i === lftIdx ? 'btn-teal border-teal-700' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'}">
          ${lig.label}
        </button>
      `).join('');

  const lig = LFT_LIGANDS[lftIdx];
  const met = LFT_METALS[lftMetalKey];

  document.getElementById('lftTermBadge').textContent = `바닥 항기호: ${met.term} (${met.allowed ? '스핀 허용 ΔS=0' : '스핀 금지 ΔS≠0'})`;
  document.getElementById('lftComplexName').textContent = `[${met.sym}(${lig.label})₆]${met.chg} (${met.d})`;
  document.getElementById('lftPiType').textContent = lig.type;
  document.getElementById('lftDeltaVal').textContent = `${lig.deltaCm.toLocaleString()} cm⁻¹ (${Math.round(lig.deltaCm * 0.01196)} kJ/mol)`;
  document.getElementById('lftLambdaVal').textContent = `${lig.lambda} nm (${lig.absColor})`;
  document.getElementById('lftColorName').textContent = met.allowed ? lig.solName : `극히 연한 담홍색 / 거의 무색 (ε ≈ ${met.eps})`;
  document.getElementById('lftCuvetteLiquid').style.backgroundColor = met.allowed ? lig.solColor : '#FCE7F3';
  document.getElementById('lftExplain').textContent = `${lig.desc} ${met.note}`;

  const egY = 76;
  const baseT2gY = 175;
  const newT2gY = baseT2gY + lig.shift;

  // 모의 UV-Vis 피크 위치 (400~700nm 매핑)
  const clampedLam = Math.max(400, Math.min(700, lig.lambda));
  const peakX = 85 + ((clampedLam - 400) / 300) * 400;
  const peakH = met.allowed ? 52 : 8; // 스핀 금지면 피크가 매우 낮음

  const svg = `
        <line x1="45" y1="20" x2="45" y2="245" stroke="#64748B" stroke-width="1.5" />
        <text x="54" y="30" font-size="11" font-weight="700" fill="#475569">에너지 (E)</text>

        <text x="145" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#64748B">σ-상호작용만 고려</text>
        <line x1="105" y1="${egY}" x2="185" y2="${egY}" stroke="#94A3B8" stroke-width="2.5" />
        <text x="145" y="${egY - 7}" text-anchor="middle" font-size="11" fill="#475569">e_g*</text>
        <line x1="105" y1="${baseT2gY}" x2="185" y2="${baseT2gY}" stroke="#94A3B8" stroke-width="2.5" />
        <text x="145" y="${baseT2gY + 15}" text-anchor="middle" font-size="11" fill="#475569">t₂g (비결합)</text>

        <text x="315" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#0F766E">π-상호작용 반영 (${lig.label})</text>
        <line x1="275" y1="${egY}" x2="355" y2="${egY}" stroke="#0F172A" stroke-width="2.5" />
        <text x="315" y="${egY - 7}" text-anchor="middle" font-size="11" font-weight="700" fill="#0F172A">e_g*</text>

        <line x1="185" y1="${baseT2gY}" x2="275" y2="${newT2gY}" stroke="#0F766E" stroke-dasharray="4,3" stroke-width="1.5" />
        <line x1="275" y1="${newT2gY}" x2="355" y2="${newT2gY}" stroke="#0F766E" stroke-width="3" />
        <text x="315" y="${newT2gY + 15}" text-anchor="middle" font-size="11" font-weight="700" fill="#0F766E">
          ${lig.shift < 0 ? 't₂g* (상승 → Δₒ 감소)' : (lig.shift > 0 ? 't₂g (안정화 → Δₒ 증가)' : 't₂g (변화 없음)')}
        </text>

        <line x1="395" y1="${egY}" x2="395" y2="${newT2gY}" stroke="#DC2626" stroke-width="2" />
        <text x="406" y="${(egY + newT2gY) / 2 + 4}" font-size="11" font-weight="700" fill="#DC2626">Δₒ = ${lig.deltaCm.toLocaleString()} cm⁻¹</text>

        <!-- 모의 UV-Vis 흡수 곡선 -->
        <line x1="85" y1="312" x2="485" y2="312" stroke="#94A3B8" stroke-width="1.2" />
        <path d="M 85 312 L ${Math.max(85, peakX - 55)} 312 Q ${peakX} ${312 - peakH * 2} ${Math.min(485, peakX + 55)} 312 L 485 312"
          fill="#0F766E" fill-opacity="0.18" stroke="#0F766E" stroke-width="2" />
        <text x="${peakX}" y="${305 - peakH}" text-anchor="middle" font-size="10" font-weight="700" fill="#0F766E">
          ${met.allowed ? `λ_max ≈ ${lig.lambda} nm` : '스핀 금지 (흡수 매우 약함)'}
        </text>

        <!-- 400-700 nm 가시광선 스펙트럼 바 -->
        <defs>
          <linearGradient id="visSpec" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#7C3AED" />
            <stop offset="25%" stop-color="#2563EB" />
            <stop offset="50%" stop-color="#10B981" />
            <stop offset="75%" stop-color="#EAB308" />
            <stop offset="100%" stop-color="#DC2626" />
          </linearGradient>
        </defs>
        <rect x="85" y="318" width="400" height="14" rx="7" fill="url(#visSpec)" />
        <text x="85" y="346" font-size="10" fill="#64748B">400 nm (보라 · 고에너지)</text>
        <text x="485" y="346" text-anchor="end" font-size="10" fill="#64748B">700 nm (빨강 · 저에너지)</text>
      `;
  document.getElementById('lftSvg').innerHTML = svg;
}

function selectLft(idx) {
  lftIdx = idx;
  renderLab3();
}

export { renderLab3, selectLftMetal, selectLft };
