import { state } from '../state.js';

// -------------------------------------------------------------------------
// 1C: EDTA Complexation & Conditional Formation Constant
// -------------------------------------------------------------------------
function get1CMetalData(metal) {
  const table = {
    'Ca2+': { logKf: 10.65, name: 'Ca²⁺' },
    'Mg2+': { logKf: 8.79, name: 'Mg²⁺' },
    'Zn2+': { logKf: 16.50, name: 'Zn²⁺' },
    'Fe3+': { logKf: 25.10, name: 'Fe³⁺' }
  };
  return table[metal];
}

function calcAlphaY4(pH) {
  const pKas = [0.0, 1.5, 2.0, 2.69, 6.13, 10.37];
  const Kas = pKas.map(p => Math.pow(10, -p));
  const H = Math.pow(10, -pH);
  let denom = Math.pow(H, 6);
  let prodK = 1;
  for (let k = 1; k <= 6; k++) {
    prodK *= Kas[k - 1];
    denom += prodK * Math.pow(H, 6 - k);
  }
  return prodK / denom;
}

function solvePM(metal, pH, vEdta) {
  const { logKf } = get1CMetalData(metal);
  const alphaY = calcAlphaY4(pH);
  const KfPrime = alphaY * Math.pow(10, logKf);
  const Vm = 25.0, Cm = 0.010, Cy = 0.010;
  const Vt = Vm + vEdta;
  const cM = (Cm * Vm) / Vt;
  const cY = (Cy * vEdta) / Vt;

  // Quadratic exact solution: KfPrime * [M]^2 + (1 + KfPrime*(cY - cM))*[M] - cM = 0
  const b = 1 + KfPrime * (cY - cM);
  const disc = Math.sqrt(b * b + 4 * KfPrime * cM);
  const freeM = (2 * cM) / (b + disc);
  return { pM: -Math.log10(Math.max(freeM, 1e-25)), logKfPrime: Math.log10(KfPrime), alphaY };
}

function render1C() {
  const { metal, bufferPH, volEDTA } = state.m1C;
  const mInfo = get1CMetalData(metal);
  const res = solvePM(metal, bufferPH, volEDTA);
  const isEndpointReached = volEDTA >= 25.0 && res.logKfPrime >= 5.5;
  const solColor = isEndpointReached ? '#DBEAFE' : '#FCE7F3';
  const indLabel = isEndpointReached ? '유리 지시약 (하늘색)' : 'M-지시약 착물 (포도주색)';

  document.getElementById('apparatus-svg-container').innerHTML = `
        <svg viewBox="0 0 800 250">
          <text x="400" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0F172A">
            EDTA 킬레이트 착물 적정 장치 (${mInfo.name} + 0.010 M EDTA, 완충액 pH ${bufferPH.toFixed(1)})
          </text>

          <!-- EDTA Burette -->
          <g class="svg-clickable" onclick="inspectPart('burette')">
            <rect x="245" y="48" width="24" height="54" rx="4" fill="#F0FDFA" stroke="#0F766E" stroke-width="1.5"/>
            <rect x="247" y="${54 + (volEDTA/40)*36}" width="20" height="${46 - (volEDTA/40)*36}" fill="#5EEAD4"/>
            <polygon points="253,102 261,102 257,114" fill="#0F766E"/>
            <rect x="105" y="62" width="128" height="24" rx="6" fill="#FFFFFF" stroke="#CBD5E1"/>
            <text x="169" y="78" text-anchor="middle" font-size="11" font-weight="600" fill="#1E293B">EDTA 뷰렛 (${volEDTA.toFixed(1)} mL)</text>
          </g>

          <!-- Buffered Beaker -->
          <g class="svg-clickable" onclick="inspectPart('beaker')">
            <rect x="210" y="118" width="140" height="76" rx="8" fill="#FFFFFF" stroke="#475569" stroke-width="1.8"/>
            <rect x="212" y="138" width="136" height="54" rx="6" fill="${solColor}"/>
            <text x="280" y="168" text-anchor="middle" font-size="11" font-weight="700" fill="#1E293B">${indLabel}</text>
            <rect x="85" y="144" width="114" height="24" rx="6" fill="#FFFFFF" stroke="#CBD5E1"/>
            <text x="142" y="160" text-anchor="middle" font-size="11" font-weight="600" fill="#1E293B">완충액 pH ${bufferPH.toFixed(1)}</text>
          </g>

          <!-- pM Sensor & Conditional Kf Readout -->
          <g class="svg-clickable" onclick="inspectPart('pmsensor')">
            <rect x="320" y="92" width="10" height="86" rx="4" fill="#E2E8F0" stroke="#1D4ED8" stroke-width="1.5"/>
            <line x1="325" y1="92" x2="325" y2="74" stroke="#1D4ED8" stroke-width="1.5"/>
            <line x1="325" y1="74" x2="430" y2="74" stroke="#1D4ED8" stroke-width="1.5"/>
            <rect x="430" y="54" width="265" height="132" rx="10" fill="#0F172A"/>
            <text x="562" y="78" text-anchor="middle" font-size="10.5" fill="#94A3B8">CONDITIONAL FORMATION & pM</text>
            <text x="562" y="106" text-anchor="middle" font-size="18" font-weight="700" fill="#34D399" class="mono">pM = ${res.pM.toFixed(2)}</text>
            <text x="562" y="134" text-anchor="middle" font-size="12" fill="#E2E8F0" class="mono">α(Y⁴⁻) = ${res.alphaY.toExponential(2)}</text>
            <text x="562" y="156" text-anchor="middle" font-size="12" fill="#FDE68A" class="mono">log K'f = ${res.logKfPrime.toFixed(2)} (log Kf=${mInfo.logKf})</text>
            <text x="562" y="176" text-anchor="middle" font-size="10.5" fill="${res.logKfPrime >= 6 ? '#6EE7B7' : '#FDA4AF'}">
              ${res.logKfPrime >= 6 ? '정량 적정 가능 (K\'f ≥ 10⁶)' : '적정 불가 영역 (K\'f < 10⁶)'}
            </text>
          </g>

          <rect x="135" y="212" width="530" height="24" rx="12" fill="#F1F5F9" stroke="#CBD5E1"/>
          <text x="400" y="228" text-anchor="middle" font-size="11.5" font-weight="600" fill="#334155">
            금속 ${mInfo.name} · 완충 pH ${bufferPH.toFixed(1)} · α(Y⁴⁻) = ${res.alphaY.toExponential(1)} · log K'f = ${res.logKfPrime.toFixed(2)}
          </text>
        </svg>
      `;

  document.getElementById('metrics-container').innerHTML = `
        <div class="metric-box"><div class="metric-k">현재 pM (-log[Mⁿ⁺])</div><div class="metric-v mono">${res.pM.toFixed(2)}</div></div>
        <div class="metric-box"><div class="metric-k">유효 분율 α(Y⁴⁻)</div><div class="metric-v mono">${res.alphaY.toExponential(2)}</div></div>
        <div class="metric-box"><div class="metric-k">조건부 형성상수 log K'f</div><div class="metric-v mono">${res.logKfPrime.toFixed(2)}</div></div>
        <div class="metric-box"><div class="metric-k">당량점 부피</div><div class="metric-v mono">25.0 mL</div></div>
      `;

  // Titration Curve SVG (Compare current pH vs Reference pH 11)
  let curPts = '', refPts = '';
  for (let v = 0; v <= 40; v += 0.5) {
    const pm1 = solvePM(metal, bufferPH, v).pM;
    const pmRef = solvePM(metal, 11.0, v).pM;
    const x = 68 + (v / 40) * 675;
    const y1 = 235 - (Math.min(pm1, 22) / 22) * 190;
    const y2 = 235 - (Math.min(pmRef, 22) / 22) * 190;
    curPts += `${x.toFixed(1)},${y1.toFixed(1)} `;
    refPts += `${x.toFixed(1)},${y2.toFixed(1)} `;
  }
  const curX = 68 + (volEDTA / 40) * 675;
  const curY = 235 - (Math.min(res.pM, 22) / 22) * 190;
  const eqX = 68 + (25 / 40) * 675;

  let guideSvg = '';
  if (state.showGuide) {
    guideSvg = `
          <line x1="${eqX}" y1="45" x2="${eqX}" y2="235" stroke="#B45309" stroke-dasharray="4,3" stroke-width="1.5"/>
          <rect x="${eqX-55}" y="25" width="110" height="18" rx="5" fill="#FFFBEB" stroke="#F59E0B"/>
          <text x="${eqX}" y="38" text-anchor="middle" font-size="10.5" font-weight="700" fill="#B45309">당량점 (25.0 mL)</text>
        `;
  }

  document.getElementById('chart-svg-container').innerHTML = `
        <svg viewBox="0 0 790 278">
          <rect x="68" y="45" width="675" height="190" fill="#FFFFFF" stroke="#CBD5E1"/>
          <text x="405" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="#0F172A">EDTA 적정 곡선 (실선: 현재 pH ${bufferPH.toFixed(1)} / 점선: 강염기 기준 pH 11.0)</text>
          <text x="405" y="268" text-anchor="middle" font-size="11" fill="#475569">0.010 M EDTA 적정액 부피 (mL)</text>
          <text x="24" y="140" text-anchor="middle" font-size="11" fill="#475569" transform="rotate(-90,24,140)">pM (-log[Mⁿ⁺])</text>
          ${[0, 5, 10, 15, 20].map(pm => {
            const y = 235 - (pm/22)*190;
            return `<line x1="68" y1="${y}" x2="743" y2="${y}" stroke="#F1F5F9"/><text x="60" y="${y+4}" text-anchor="end" font-size="10" fill="#64748B" class="mono">${pm}</text>`;
          }).join('')}
          ${[0, 10, 20, 25, 30, 40].map(v => {
            const x = 68 + (v/40)*675;
            return `<text x="${x}" y="251" text-anchor="middle" font-size="10" fill="#64748B" class="mono">${v}</text>`;
          }).join('')}
          <polyline fill="none" stroke="#94A3B8" stroke-width="1.6" stroke-dasharray="5,4" points="${refPts}"/>
          <polyline fill="none" stroke="#0F766E" stroke-width="2.5" points="${curPts}"/>
          <circle cx="${curX}" cy="${curY}" r="5.5" fill="#0F766E" stroke="#FFFFFF" stroke-width="2"/>
          ${guideSvg}
        </svg>
      `;

  const strip = document.getElementById('guide-summary-strip');
  strip.classList.toggle('hidden', !state.showGuide);
  strip.textContent = `해석 요약: 현재 pH ${bufferPH.toFixed(1)}에서 log K'f = ${res.logKfPrime.toFixed(2)}이며, 산성 조건으로 갈수록 α(Y⁴⁻)가 감소해 당량점 도약 폭이 줄어듭니다.`;
}

export { render1C };
