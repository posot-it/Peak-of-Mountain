import { state } from '../state.js';

// -------------------------------------------------------------------------
// 2B: FT-IR Michelson Interferometer
// -------------------------------------------------------------------------
function get2BPeaks(sample) {
  if (sample === 'OH') return [{ wn: 3350, w: 180, depth: 0.68, label: 'O-H 신축 (넓음)' }, { wn: 2940, w: 65, depth: 0.48, label: 'C-H 신축' }, { wn: 1050, w: 55, depth: 0.55, label: 'C-O 신축' }];
  if (sample === 'CO') return [{ wn: 2960, w: 60, depth: 0.42, label: 'C-H 신축' }, { wn: 1715, w: 32, depth: 0.82, label: 'C=O 카보닐 (강함)' }, { wn: 1220, w: 48, depth: 0.44, label: 'C-C-O 굽힘' }];
  return [{ wn: 2925, w: 55, depth: 0.78, label: 'C-H 비대칭 신축' }, { wn: 2855, w: 50, depth: 0.65, label: 'C-H 대칭 신축' }, { wn: 1460, w: 38, depth: 0.45, label: 'CH₂ 가위 진동' }];
}

function render2B() {
  const { sample, delta } = state.m2B;
  const peaks = get2BPeaks(sample);
  const mirrorOffset = delta * 900; // visual px shift
  const mirrorY = 58 - mirrorOffset;

  document.getElementById('apparatus-svg-container').innerHTML = `
        <svg viewBox="0 0 800 250">
          <text x="400" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0F172A">
            FT-IR 마이컬슨 간섭계 광학 배치 (광로차 δ = ${delta.toFixed(3)} cm)
          </text>

          <!-- IR Source -->
          <g class="svg-clickable" onclick="inspectPart('source')">
            <rect x="75" y="112" width="68" height="36" rx="8" fill="#FEF3C7" stroke="#D97706" stroke-width="1.8"/>
            <text x="109" y="134" text-anchor="middle" font-size="11" font-weight="700" fill="#92400E">IR 광원</text>
            <line x1="143" y1="130" x2="290" y2="130" stroke="#DC2626" stroke-width="2.5"/>
          </g>

          <!-- Beam Splitter -->
          <g class="svg-clickable" onclick="inspectPart('beamsplitter')">
            <line x1="272" y1="148" x2="308" y2="112" stroke="#0F766E" stroke-width="4"/>
            <text x="242" y="168" font-size="10.5" font-weight="600" fill="#0F766E">KBr 광분할기</text>
          </g>

          <!-- Fixed & Moving Mirrors -->
          <g class="svg-clickable" onclick="inspectPart('mirrors')">
            <!-- Moving Mirror (Top) -->
            <line x1="290" y1="130" x2="290" y2="${mirrorY}" stroke="#DC2626" stroke-width="2"/>
            <rect x="266" y="${mirrorY-8}" width="48" height="8" rx="2" fill="#1D4ED8"/>
            <text x="355" y="64" font-size="10.5" font-weight="600" fill="#1D4ED8">이동거울 (δ=${delta.toFixed(3)})</text>

            <!-- Fixed Mirror (Right) -->
            <line x1="290" y1="130" x2="415" y2="130" stroke="#DC2626" stroke-width="2"/>
            <rect x="415" y="108" width="8" height="44" rx="2" fill="#334155"/>
            <text x="432" y="134" font-size="10.5" font-weight="600" fill="#334155">고정거울</text>
          </g>

          <!-- Sample Cell & DTGS Detector -->
          <g class="svg-clickable" onclick="inspectPart('detector')">
            <line x1="290" y1="130" x2="290" y2="188" stroke="#DC2626" stroke-width="2.5"/>
            <rect x="262" y="162" width="56" height="22" rx="4" fill="#F0FDFA" stroke="#0F766E" stroke-width="1.4"/>
            <text x="220" y="177" text-anchor="end" font-size="10.5" font-weight="600" fill="#0F766E">시료 셀</text>

            <rect x="515" y="92" width="210" height="84" rx="10" fill="#0F172A"/>
            <text x="620" y="114" text-anchor="middle" font-size="10" fill="#94A3B8">DTGS DETECTOR & FFT</text>
            <text x="620" y="138" text-anchor="middle" font-size="13" font-weight="700" fill="#34D399">
              ${Math.abs(delta) < 0.0015 ? 'ZPD Centerburst 최대 보강!' : '다파장 간섭 변조 기록 중'}
            </text>
            <text x="620" y="160" text-anchor="middle" font-size="11" fill="#CBD5E1">대표 흡수: ${peaks[0].label}</text>
          </g>

          <rect x="135" y="212" width="530" height="24" rx="12" fill="#F1F5F9" stroke="#CBD5E1"/>
          <text x="400" y="228" text-anchor="middle" font-size="11.5" font-weight="600" fill="#334155">
            거울 광로차 δ = ${delta.toFixed(3)} cm · 주흡수 띠: ${peaks.map(p => p.wn + ' cm⁻¹').join(', ')}
          </text>
        </svg>
      `;

  document.getElementById('metrics-container').innerHTML = `
        <div class="metric-box"><div class="metric-k">거울 광로차 (δ)</div><div class="metric-v mono">${delta.toFixed(3)} cm</div></div>
        <div class="metric-box"><div class="metric-k">간섭 상태</div><div class="metric-v">${Math.abs(delta)<0.0015?'Centerburst (보강)':'위상 변조 중'}</div></div>
        <div class="metric-box"><div class="metric-k">핵심 흡수 파수</div><div class="metric-v mono">${peaks[0].wn} / ${peaks[1].wn} cm⁻¹</div></div>
        <div class="metric-box"><div class="metric-k">스펙트럼 범위</div><div class="metric-v mono">4000 → 500 cm⁻¹</div></div>
      `;

  // Left Chart: Interferogram I(δ), Right Chart: FT-IR Spectrum (%T vs cm-1)
  let intPts = '';
  for (let d = -0.025; d <= 0.025; d += 0.0005) {
    const env = Math.exp(-Math.abs(d) * 160);
    const sig = env * (0.65 * Math.cos(2 * Math.PI * 1715 * d) + 0.35 * Math.cos(2 * Math.PI * 2950 * d));
    const x = 52 + ((d + 0.025) / 0.05) * 310;
    const y = 155 - sig * 92;
    intPts += `${x.toFixed(1)},${y.toFixed(1)} `;
  }
  const curDX = 52 + ((delta + 0.025) / 0.05) * 310;

  let specPts = '';
  for (let wn = 4000; wn >= 500; wn -= 15) {
    let abs = 0.03;
    peaks.forEach(pk => {
      abs += pk.depth * Math.exp(-Math.pow((wn - pk.wn) / pk.w, 2));
    });
    const trans = Math.max(8, 100 * Math.pow(10, -abs));
    const x = 445 + ((4000 - wn) / 3500) * 315;
    const y = 240 - (trans / 105) * 195;
    specPts += `${x.toFixed(1)},${y.toFixed(1)} `;
  }

  let guideSvg = '';
  if (state.showGuide) {
    const zpdX = 52 + 155;
    const pkX = 445 + ((4000 - peaks[1].wn) / 3500) * 315;
    guideSvg = `
          <rect x="${zpdX-45}" y="25" width="90" height="17" rx="4" fill="#FFFBEB" stroke="#F59E0B"/>
          <text x="${zpdX}" y="37" text-anchor="middle" font-size="10" font-weight="700" fill="#B45309">Centerburst (δ=0)</text>
          <rect x="${pkX-46}" y="25" width="92" height="17" rx="4" fill="#FFFBEB" stroke="#F59E0B"/>
          <text x="${pkX}" y="37" text-anchor="middle" font-size="10" font-weight="700" fill="#B45309">${peaks[1].wn} cm⁻¹ 흡수</text>
        `;
  }

  document.getElementById('chart-svg-container').innerHTML = `
        <svg viewBox="0 0 790 278">
          <rect x="52" y="45" width="310" height="195" fill="#FFFFFF" stroke="#CBD5E1"/>
          <text x="207" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="#0F172A">인터페로그램 I(δ) (광로차 영역)</text>
          <text x="207" y="268" text-anchor="middle" font-size="11" fill="#475569">거울 광로차 δ (cm)</text>
          <polyline fill="none" stroke="#1D4ED8" stroke-width="1.8" points="${intPts}"/>
          <line x1="${curDX}" y1="45" x2="${curDX}" y2="240" stroke="#B45309" stroke-width="1.6" stroke-dasharray="3,2"/>

          <rect x="445" y="45" width="315" height="195" fill="#FFFFFF" stroke="#CBD5E1"/>
          <text x="602" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="#0F172A">FT-IR 투과율 스펙트럼 (%T vs. cm⁻¹)</text>
          <text x="602" y="268" text-anchor="middle" font-size="11" fill="#475569">파수 Wavenumber (4000 → 500 cm⁻¹)</text>
          ${[4000, 3000, 2000, 1000, 500].map(wn => {
            const x = 445 + ((4000 - wn)/3500)*315;
            return `<text x="${x}" y="254" text-anchor="middle" font-size="9.5" fill="#64748B" class="mono">${wn}</text>`;
          }).join('')}
          <polyline fill="none" stroke="#0F766E" stroke-width="2.2" points="${specPts}"/>
          ${guideSvg}
        </svg>
      `;

  const strip = document.getElementById('guide-summary-strip');
  strip.classList.toggle('hidden', !state.showGuide);
  strip.textContent = `해석 요약: δ = 0에서 최대 보강 간섭(Centerburst)이 발생하며, 푸리에 변환 후 ${peaks[0].wn} 및 ${peaks[1].wn} cm⁻¹에서 고유 진동 흡수 골이 나타납니다.`;
}

export { render2B };
