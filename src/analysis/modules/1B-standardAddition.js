import { state } from '../state.js';

// -------------------------------------------------------------------------
// 1B: Standard Addition & Matrix Interference
// -------------------------------------------------------------------------
function render1B() {
  const { matrixFactor, selectedFlask } = state.m1B;
  const trueCx = 2.40; // ppm
  const Vx = 10.0; // mL
  const Cs = 10.0; // ppm standard
  const idealSlope = 18.0; // signal per ppm in pure solvent
  const actualSlope = idealSlope * matrixFactor;

  const vsArr = [0, 1, 2, 3, 4];
  const signals = vsArr.map(vs => {
    const cTotal = (trueCx * Vx + Cs * vs) / 50.0;
    return actualSlope * cTotal;
  });

  const curVs = vsArr[selectedFlask];
  const curSig = signals[selectedFlask];
  const apparentCxExternal = ((signals[0] / idealSlope) * 50.0) / Vx;
  const extrapolatedVs0 = (trueCx * Vx) / Cs; // 2.40 mL

  // Apparatus SVG
  const needleX = 115 + selectedFlask * 82;
  document.getElementById('apparatus-svg-container').innerHTML = `
        <svg viewBox="0 0 800 250">
          <text x="400" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0F172A">
            표준물 첨가법 5개 부피 플라스크 계열 & 자동 시료 주입 검출 시스템
          </text>

          <!-- 5 Volumetric Flasks (Clickable) -->
          <g class="svg-clickable" onclick="inspectPart('flasks')">
            ${vsArr.map((vs, idx) => {
              const fx = 115 + idx * 82;
              const isSel = idx === selectedFlask;
              return `
                <rect x="${fx-24}" y="95" width="48" height="95" rx="8" fill="${isSel ? '#F0FDFA' : '#FFFFFF'}" stroke="${isSel ? '#0F766E' : '#CBD5E1'}" stroke-width="${isSel ? 2.2 : 1.4}"/>
                <rect x="${fx-7}" y="103" width="14" height="24" fill="#E2E8F0"/>
                <circle cx="${fx}" cy="152" r="20" fill="${isSel ? '#99F6E4' : '#E0F2FE'}" stroke="#0F766E" stroke-width="1.2"/>
                <text x="${fx}" y="156" text-anchor="middle" font-size="10" font-weight="700" fill="#0F172A" class="mono">Vs=${vs}</text>
                <text x="${fx}" y="183" text-anchor="middle" font-size="10" font-weight="600" fill="${isSel ? '#0F766E' : '#64748B'}">#${idx+1}</text>
              `;
            }).join('')}
          </g>

          <!-- Autosampler Needle (Clickable) -->
          <g class="svg-clickable" onclick="inspectPart('sampler')">
            <rect x="85" y="54" width="390" height="10" rx="5" fill="#334155"/>
            <rect x="${needleX-12}" y="50" width="24" height="18" rx="4" fill="#0F766E"/>
            <line x1="${needleX}" y1="68" x2="${needleX}" y2="136" stroke="#0F766E" stroke-width="2.2"/>
            <path d="M ${needleX} 54 L 540 54 L 540 105" fill="none" stroke="#0F766E" stroke-width="2" stroke-dasharray="4,3"/>
          </g>

          <!-- Detector Box (Clickable) -->
          <g class="svg-clickable" onclick="inspectPart('detector')">
            <rect x="500" y="105" width="215" height="85" rx="10" fill="#0F172A"/>
            <text x="607" y="128" text-anchor="middle" font-size="10.5" font-weight="600" fill="#94A3B8">DETECTOR SIGNAL (FLASK #${selectedFlask+1})</text>
            <text x="607" y="156" text-anchor="middle" font-size="20" font-weight="700" fill="#34D399" class="mono">${curSig.toFixed(2)} a.u.</text>
            <text x="607" y="177" text-anchor="middle" font-size="10.5" fill="#CBD5E1">매트릭스 감응 계수: ${Math.round(matrixFactor*100)}%</text>
          </g>

          <!-- Bottom Numeric Caption Band -->
          <rect x="135" y="212" width="530" height="24" rx="12" fill="#F1F5F9" stroke="#CBD5E1"/>
          <text x="400" y="228" text-anchor="middle" font-size="11.5" font-weight="600" fill="#334155">
            선택 플라스크 #${selectedFlask+1} (Vs = ${curVs} mL) · 측정 신호 = ${curSig.toFixed(2)} · 외삽 보정 농도 = ${trueCx.toFixed(2)} ppm
          </text>
        </svg>
      `;

  // Metrics
  document.getElementById('metrics-container').innerHTML = `
        <div class="metric-box"><div class="metric-k">플라스크 #${selectedFlask+1} 신호</div><div class="metric-v mono">${curSig.toFixed(2)} a.u.</div></div>
        <div class="metric-box"><div class="metric-k">음의 x절편 (-Vs,0)</div><div class="metric-v mono">-${extrapolatedVs0.toFixed(2)} mL</div></div>
        <div class="metric-box"><div class="metric-k">외부 검정곡선 산출값(오차)</div><div class="metric-v mono" style="color:#BE123C">${apparentCxExternal.toFixed(2)} ppm</div></div>
        <div class="metric-box"><div class="metric-k">표준물 첨가 보정 농도</div><div class="metric-v mono" style="color:#0F766E">${trueCx.toFixed(2)} ppm</div></div>
      `;

  // Calibration Plot SVG (x from -3.5 to +4.5 mL)
  const mapX = v => 75 + ((v + 3.5) / 8.0) * 670;
  const mapY = s => 235 - (s / 24) * 185;
  const xZero = mapX(0);
  const xExtrap = mapX(-extrapolatedVs0);
  const yInt = mapY(signals[0]);
  const xEnd = mapX(4.2);
  const yEnd = mapY(actualSlope * ((trueCx * Vx + Cs * 4.2) / 50.0));
  const yEndIdeal = mapY(idealSlope * ((trueCx * Vx + Cs * 4.2) / 50.0));
  const yZeroIdeal = mapY(idealSlope * ((trueCx * Vx) / 50.0));

  let guideSvg = '';
  if (state.showGuide) {
    guideSvg = `
          <circle cx="${xExtrap}" cy="235" r="6" fill="#FFFBEB" stroke="#B45309" stroke-width="2.2"/>
          <rect x="${xExtrap-56}" y="196" width="112" height="20" rx="5" fill="#FFFBEB" stroke="#F59E0B"/>
          <text x="${xExtrap}" y="210" text-anchor="middle" font-size="10.5" font-weight="700" fill="#B45309">x절편 = -${extrapolatedVs0.toFixed(2)} mL</text>

          <rect x="${xZero+10}" y="${yInt-10}" width="110" height="20" rx="5" fill="#FFFBEB" stroke="#F59E0B"/>
          <text x="${xZero+65}" y="${yInt+4}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#B45309">y절편 (Vs=0 신호)</text>
        `;
  }

  document.getElementById('chart-svg-container').innerHTML = `
        <svg viewBox="0 0 790 278">
          <rect x="75" y="42" width="670" height="193" fill="#FFFFFF" stroke="#CBD5E1"/>
          <text x="410" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#0F172A">표준물 첨가 외삽 검정곡선 (실선: 매트릭스 시료 / 점선: 순수 용매 이상 기울기)</text>
          <text x="410" y="268" text-anchor="middle" font-size="11" fill="#475569">첨가 표준용액 부피 Vs (mL)</text>
          <text x="24" y="138" text-anchor="middle" font-size="11" fill="#475569" transform="rotate(-90,24,138)">검출기 신호 S (a.u.)</text>

          <!-- Vertical y-axis at Vs = 0 -->
          <line x1="${xZero}" y1="42" x2="${xZero}" y2="235" stroke="#475569" stroke-width="1.4"/>
          ${[-3, -2, -1, 0, 1, 2, 3, 4].map(v => {
            const x = mapX(v);
            return `<text x="${x}" y="251" text-anchor="middle" font-size="10" fill="#64748B" class="mono">${v}</text>`;
          }).join('')}
          ${[0, 6, 12, 18, 24].map(s => {
            const y = mapY(s);
            return `<line x1="75" y1="${y}" x2="745" y2="${y}" stroke="#F1F5F9"/><text x="66" y="${y+4}" text-anchor="end" font-size="10" fill="#64748B" class="mono">${s}</text>`;
          }).join('')}

          <!-- Ideal Unsuppressed Calibration Line -->
          <line x1="${xExtrap}" y1="235" x2="${xEnd}" y2="${yEndIdeal}" stroke="#94A3B8" stroke-width="1.6" stroke-dasharray="5,4"/>
          <!-- Extrapolation Dashed Segment -->
          <line x1="${xExtrap}" y1="235" x2="${xZero}" y2="${yInt}" stroke="#0F766E" stroke-width="2.2" stroke-dasharray="5,4"/>
          <!-- Measured Regression Line -->
          <line x1="${xZero}" y1="${yInt}" x2="${xEnd}" y2="${yEnd}" stroke="#0F766E" stroke-width="2.5"/>

          <!-- 5 Flask Data Points -->
          ${vsArr.map((vs, idx) => {
            const cx = mapX(vs);
            const cy = mapY(signals[idx]);
            const isSel = idx === selectedFlask;
            return `<circle cx="${cx}" cy="${cy}" r="${isSel ? 7 : 4.5}" fill="${isSel ? '#B45309' : '#0F766E'}" stroke="#FFFFFF" stroke-width="1.8"/>`;
          }).join('')}
          ${guideSvg}
        </svg>
      `;

  const strip = document.getElementById('guide-summary-strip');
  strip.classList.toggle('hidden', !state.showGuide);
  strip.textContent = `해석 요약: 매트릭스 억제로 기울기가 ${Math.round(matrixFactor*100)}%로 낮아졌지만, 외삽 x절편(-${extrapolatedVs0.toFixed(2)} mL)은 변하지 않아 정확한 농도(${trueCx.toFixed(2)} ppm)를 산출합니다.`;
}

export { render1B };
