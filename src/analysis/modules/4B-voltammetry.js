import { state } from '../state.js';

// -------------------------------------------------------------------------
// 4B: Cyclic Voltammetry (CV) & Electrode Diffusion Layer
// -------------------------------------------------------------------------
function get4BData() {
  const { scanRate, e0, k0Mode, progress } = state.m4B;
  const sqrtV = Math.sqrt(scanRate / 100);
  const peakSep = k0Mode === 'reversible' ? 0.059 : (0.145 + 0.03 * sqrtV);
  const epa = e0 + peakSep / 2;
  const epc = e0 - peakSep / 2;
  const ipa = 42.0 * sqrtV * (k0Mode === 'reversible' ? 1.0 : 0.84);
  const ipc = -ipa;

  // Triangular wave potential from -0.10 V to +0.65 V and back to -0.10 V
  const eStart = -0.10, eSwitch = 0.65;
  const evalPotential = p => p <= 0.5 ? (eStart + (p * 2) * (eSwitch - eStart)) : (eSwitch - ((p - 0.5) * 2) * (eSwitch - eStart));

  // Randles-Sevcik shaped voltammogram generator
  const evalCurrent = (E, isForward) => {
    if (isForward) {
      const z = (E - e0) / (k0Mode === 'reversible' ? 0.035 : 0.065);
      if (z < -4) return 0.5;
      const peakShape = 1.65 / (Math.exp(-z) + 0.55 * Math.exp(0.42 * z));
      return peakShape * ipa;
    } else {
      const z = (e0 - E) / (k0Mode === 'reversible' ? 0.035 : 0.065);
      if (z < -4) return 1.5;
      const peakShape = 1.65 / (Math.exp(-z) + 0.55 * Math.exp(0.42 * z));
      return -peakShape * ipa + 4.0 * sqrtV;
    }
  };

  const curE = evalPotential(progress);
  const curI = evalCurrent(curE, progress <= 0.5);
  return { epa, epc, peakSep, ipa, ipc, curE, curI, evalPotential, evalCurrent };
}

function render4B() {
  const { scanRate, e0, k0Mode, progress } = state.m4B;
  const cv = get4BData();
  const oxFracAtSurface = 1 / (1 + Math.exp(-(cv.curE - e0) / 0.03)); // Nernst surface ratio [Ox]/[Total]

  document.getElementById('apparatus-svg-container').innerHTML = `
        <svg viewBox="0 0 800 250">
          <text x="400" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0F172A">
            3전극 순환전압전류법(CV) 셀 및 전극 계면 확산층 농도 기울기 (E = ${cv.curE.toFixed(2)} V)
          </text>

          <!-- Potentiostat -->
          <g class="svg-clickable" onclick="inspectPart('potentiostat')">
            <rect x="46" y="76" width="136" height="86" rx="10" fill="#0F172A"/>
            <text x="114" y="102" text-anchor="middle" font-size="10" fill="#94A3B8">POTENTIOSTAT</text>
            <text x="114" y="124" text-anchor="middle" font-size="14" font-weight="700" fill="#34D399" class="mono">E = ${cv.curE.toFixed(2)} V</text>
            <text x="114" y="144" text-anchor="middle" font-size="12" fill="#FBBF24" class="mono">i = ${cv.curI.toFixed(1)} μA</text>
          </g>

          <!-- 3-Electrode Cell -->
          <g class="svg-clickable" onclick="inspectPart('cell')">
            <rect x="215" y="74" width="185" height="114" rx="10" fill="#F0FDFA" stroke="#0F766E" stroke-width="1.8"/>
            <rect x="217" y="104" width="181" height="82" rx="8" fill="#CCFBF1"/>
            <!-- RE, WE, CE -->
            <rect x="245" y="64" width="12" height="82" rx="3" fill="#94A3B8"/>
            <text x="251" y="164" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">RE</text>

            <rect x="301" y="64" width="14" height="90" rx="3" fill="#0F766E"/>
            <text x="308" y="172" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0F766E">WE</text>

            <rect x="358" y="64" width="12" height="82" rx="3" fill="#334155"/>
            <text x="364" y="164" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">CE</text>
          </g>

          <!-- Zoomed Diffusion Layer Concentration Profile -->
          <g class="svg-clickable" onclick="inspectPart('diffusion')">
            <rect x="430" y="56" width="320" height="132" rx="10" fill="#FFFFFF" stroke="#CBD5E1"/>
            <text x="590" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#0F172A">전극 계면 확산층 농도 분포 ([Red] vs [Ox])</text>
            <!-- Electrode Wall -->
            <rect x="452" y="88" width="14" height="84" fill="#0F766E"/>
            <text x="459" y="183" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0F766E">WE</text>
            <!-- Axes -->
            <line x1="466" y1="172" x2="730" y2="172" stroke="#94A3B8"/>
            <!-- [Red] Profile (Bulk = 100%, Surface = 1 - oxFracAtSurface) -->
            <path d="M 466 ${172 - (1-oxFracAtSurface)*76} Q 540 96 725 96" fill="none" stroke="#1D4ED8" stroke-width="2.2"/>
            <!-- [Ox] Profile (Bulk = 0%, Surface = oxFracAtSurface) -->
            <path d="M 466 ${172 - oxFracAtSurface*76} Q 540 172 725 172" fill="none" stroke="#DC2626" stroke-width="2.2" stroke-dasharray="4,3"/>
            <text x="724" y="91" text-anchor="end" font-size="9.5" font-weight="700" fill="#1D4ED8">[Red] 환원종</text>
            <text x="724" y="165" text-anchor="end" font-size="9.5" font-weight="700" fill="#DC2626">[Ox] 산화종</text>
          </g>

          <rect x="135" y="212" width="530" height="24" rx="12" fill="#F1F5F9" stroke="#CBD5E1"/>
          <text x="400" y="228" text-anchor="middle" font-size="11.5" font-weight="600" fill="#334155">
            주사 속도 v = ${scanRate} mV/s · ΔEp = ${Math.round(cv.peakSep*1000)} mV · 형식 전위 E°' = ${e0.toFixed(2)} V
          </text>
        </svg>
      `;

  document.getElementById('metrics-container').innerHTML = `
        <div class="metric-box"><div class="metric-k">산화 봉우리 전류 (i_pa)</div><div class="metric-v mono">${cv.ipa.toFixed(1)} μA</div></div>
        <div class="metric-box"><div class="metric-k">환원 봉우리 전류 (i_pc)</div><div class="metric-v mono">${cv.ipc.toFixed(1)} μA</div></div>
        <div class="metric-box"><div class="metric-k">봉우리 전위차 (ΔEp)</div><div class="metric-v mono">${Math.round(cv.peakSep*1000)} mV</div></div>
        <div class="metric-box"><div class="metric-k">계산된 E°'</div><div class="metric-v mono">${((cv.epa+cv.epc)/2).toFixed(2)} V</div></div>
      `;

  // Duck-Shaped Cyclic Voltammogram SVG (E from -0.10 to +0.65 V)
  const mapX = e => 72 + ((e + 0.10) / 0.75) * 665;
  const mapY = i => 142 - (i / 105) * 92;

  let fwdPts = '', revPts = '';
  for (let p = 0; p <= 0.5; p += 0.01) {
    const e = cv.evalPotential(p);
    const i = cv.evalCurrent(e, true);
    fwdPts += `${mapX(e).toFixed(1)},${mapY(i).toFixed(1)} `;
  }
  for (let p = 0.5; p <= 1.0; p += 0.01) {
    const e = cv.evalPotential(p);
    const i = cv.evalCurrent(e, false);
    revPts += `${mapX(e).toFixed(1)},${mapY(i).toFixed(1)} `;
  }

  const curX = mapX(cv.curE);
  const curY = mapY(cv.curI);

  let guideSvg = '';
  if (state.showGuide) {
    const xE0 = mapX(e0);
    const xPa = mapX(cv.epa);
    const yPa = mapY(cv.ipa);
    const xPc = mapX(cv.epc);
    const yPc = mapY(cv.ipc);
    guideSvg = `
          <line x1="${xE0}" y1="45" x2="${xE0}" y2="238" stroke="#B45309" stroke-dasharray="4,3" stroke-width="1.4"/>
          <rect x="${xE0-42}" y="25" width="84" height="17" rx="4" fill="#FFFBEB" stroke="#F59E0B"/>
          <text x="${xE0}" y="37" text-anchor="middle" font-size="10" font-weight="700" fill="#B45309">E°' = ${e0.toFixed(2)} V</text>

          <circle cx="${xPa}" cy="${yPa}" r="5" fill="#FFFBEB" stroke="#B45309" stroke-width="2"/>
          <text x="${xPa+8}" y="${yPa-4}" font-size="10" font-weight="700" fill="#B45309">i_pa (산화 피크)</text>

          <circle cx="${xPc}" cy="${yPc}" r="5" fill="#FFFBEB" stroke="#B45309" stroke-width="2"/>
          <text x="${xPc-8}" y="${yPc+13}" text-anchor="end" font-size="10" font-weight="700" fill="#B45309">i_pc (환원 피크)</text>
        `;
  }

  document.getElementById('chart-svg-container').innerHTML = `
        <svg viewBox="0 0 790 278">
          <rect x="72" y="45" width="665" height="193" fill="#FFFFFF" stroke="#CBD5E1"/>
          <text x="404" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="#0F172A">순환전압전류곡선 (Cyclic Voltammogram: 전류 i vs. 인가 전위 E)</text>
          <text x="404" y="268" text-anchor="middle" font-size="11" fill="#475569">인가 전위 E (V vs. Ag/AgCl)</text>
          <text x="24" y="142" text-anchor="middle" font-size="11" fill="#475569" transform="rotate(-90,24,142)">전류 i (μA)</text>

          <!-- Zero Current Baseline -->
          <line x1="72" y1="142" x2="737" y2="142" stroke="#CBD5E1" stroke-width="1.2"/>
          ${[-80, -40, 0, 40, 80].map(iv => {
            const y = mapY(iv);
            return `<text x="64" y="${y+4}" text-anchor="end" font-size="10" fill="#64748B" class="mono">${iv}</text>`;
          }).join('')}
          ${[0.0, 0.2, 0.4, 0.6].map(ev => {
            const x = mapX(ev);
            return `<text x="${x}" y="253" text-anchor="middle" font-size="10" fill="#64748B" class="mono">${ev.toFixed(1)}</text>`;
          }).join('')}

          <polyline fill="none" stroke="#0F766E" stroke-width="2.5" points="${fwdPts}"/>
          <polyline fill="none" stroke="#1D4ED8" stroke-width="2.5" points="${revPts}"/>
          <circle cx="${curX}" cy="${curY}" r="6" fill="#B45309" stroke="#FFFFFF" stroke-width="2"/>
          ${guideSvg}
        </svg>
      `;

  const strip = document.getElementById('guide-summary-strip');
  strip.classList.toggle('hidden', !state.showGuide);
  strip.textContent = `해석 요약: 산화(E_pa=${cv.epa.toFixed(2)}V)와 환원(E_pc=${cv.epc.toFixed(2)}V) 봉우리의 중간값에서 형식 전위 E°'를 얻으며, 피크 전류는 √v에 비례합니다.`;
}

export { render4B };
