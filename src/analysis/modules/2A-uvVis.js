import { state } from '../state.js';

// -------------------------------------------------------------------------
// 2A: UV-Vis Spectrophotometer & Beer-Lambert Deviation
// -------------------------------------------------------------------------
function wlToColor(wl) {
  if (wl < 440) return '#7C3AED';
  if (wl < 490) return '#2563EB';
  if (wl < 550) return '#059669';
  if (wl < 590) return '#D97706';
  if (wl < 630) return '#EA580C';
  return '#DC2626';
}

function calcObservedAbs(conc, eps, slitWidth) {
  const b = 1.0;
  const aIdeal = eps * b * conc;
  // Polychromatic deviation factor: wider slit introduces off-peak wavelength with lower eps2 = 0.22 * eps
  const polyFrac = Math.min(0.45, Math.max(0, (slitWidth - 0.5) * 0.036));
  if (polyFrac <= 0.001) return { aIdeal, aObs: aIdeal };
  const eps2 = 0.20 * eps;
  const t1 = Math.pow(10, -eps * b * conc);
  const t2 = Math.pow(10, -eps2 * b * conc);
  const tObs = (1 - polyFrac) * t1 + polyFrac * t2;
  const aObs = -Math.log10(Math.max(tObs, 1e-6));
  return { aIdeal, aObs };
}

function render2A() {
  const { wavelength, slitWidth, conc, eps } = state.m2A;
  const beamCol = wlToColor(wavelength);
  const { aIdeal, aObs } = calcObservedAbs(conc, eps, slitWidth);
  const transPct = Math.pow(10, -aObs) * 100;
  const slitGap = Math.max(4, Math.min(22, slitWidth * 1.8));
  const exitBeamStroke = Math.max(1.5, 6.5 * (transPct / 100));

  document.getElementById('apparatus-svg-container').innerHTML = `
        <svg viewBox="0 0 800 250">
          <text x="400" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0F172A">
            단일 빔 UV-Vis 분광광도계 광학 경로 (λ = ${wavelength} nm, 슬릿 폭 = ${slitWidth.toFixed(1)} nm)
          </text>

          <!-- Light Source -->
          <g class="svg-clickable" onclick="inspectPart('lamp')">
            <circle cx="95" cy="122" r="24" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
            <circle cx="95" cy="122" r="10" fill="#F59E0B"/>
            <text x="95" y="164" text-anchor="middle" font-size="11" font-weight="600" fill="#1E293B">연속 광원 (P₀)</text>
            <line x1="119" y1="122" x2="215" y2="122" stroke="#F59E0B" stroke-width="4"/>
          </g>

          <!-- Diffraction Grating -->
          <g class="svg-clickable" onclick="inspectPart('grating')">
            <rect x="215" y="92" width="16" height="60" rx="3" fill="#334155" transform="rotate(-18, 223, 122)"/>
            <text x="223" y="172" text-anchor="middle" font-size="11" font-weight="600" fill="#1E293B">회절격자</text>
            <!-- Dispersed Rainbow Fan -->
            <line x1="228" y1="122" x2="345" y2="96" stroke="#7C3AED" stroke-width="2" opacity="0.5"/>
            <line x1="228" y1="122" x2="345" y2="108" stroke="#2563EB" stroke-width="2" opacity="0.5"/>
            <line x1="228" y1="122" x2="345" y2="122" stroke="${beamCol}" stroke-width="4.5"/>
            <line x1="228" y1="122" x2="345" y2="136" stroke="#D97706" stroke-width="2" opacity="0.5"/>
            <line x1="228" y1="122" x2="345" y2="148" stroke="#DC2626" stroke-width="2" opacity="0.5"/>
          </g>

          <!-- Variable Exit Slit -->
          <g class="svg-clickable" onclick="inspectPart('slit')">
            <rect x="345" y="78" width="10" height="${44 - slitGap/2}" fill="#0F172A"/>
            <rect x="345" y="${122 + slitGap/2}" width="10" height="${44 - slitGap/2}" fill="#0F172A"/>
            <text x="350" y="182" text-anchor="middle" font-size="11" font-weight="600" fill="#1E293B">출구 슬릿</text>
            <line x1="355" y1="122" x2="445" y2="122" stroke="${beamCol}" stroke-width="${Math.max(2.5, slitGap*0.4)}"/>
          </g>

          <!-- Sample Cuvette -->
          <g class="svg-clickable" onclick="inspectPart('cuvette')">
            <rect x="445" y="86" width="56" height="72" rx="5" fill="#F0FDFA" stroke="#0F766E" stroke-width="2"/>
            <rect x="447" y="96" width="52" height="60" fill="${beamCol}" opacity="${Math.min(0.75, 0.1 + conc*0.55)}"/>
            <text x="473" y="176" text-anchor="middle" font-size="11" font-weight="600" fill="#1E293B">큐벳 (b=1cm)</text>
            <!-- Attenuated Exit Beam -->
            <line x1="501" y1="122" x2="590" y2="122" stroke="${beamCol}" stroke-width="${exitBeamStroke}"/>
          </g>

          <!-- PMT Detector -->
          <g class="svg-clickable" onclick="inspectPart('detector')">
            <rect x="590" y="88" width="135" height="68" rx="10" fill="#0F172A"/>
            <text x="657" y="110" text-anchor="middle" font-size="10" fill="#94A3B8">PMT DETECTOR</text>
            <text x="657" y="131" text-anchor="middle" font-size="15" font-weight="700" fill="#34D399" class="mono">A = ${aObs.toFixed(3)}</text>
            <text x="657" y="147" text-anchor="middle" font-size="10.5" fill="#CBD5E1" class="mono">%T = ${transPct.toFixed(1)}%</text>
          </g>

          <rect x="135" y="212" width="530" height="24" rx="12" fill="#F1F5F9" stroke="#CBD5E1"/>
          <text x="400" y="228" text-anchor="middle" font-size="11.5" font-weight="600" fill="#334155">
            농도 c = ${conc.toFixed(2)} mM · 이론 흡광도 A_ideal = ${aIdeal.toFixed(3)} · 실측 흡광도 A_obs = ${aObs.toFixed(3)}
          </text>
        </svg>
      `;

  document.getElementById('metrics-container').innerHTML = `
        <div class="metric-box"><div class="metric-k">실측 흡광도 (A_obs)</div><div class="metric-v mono">${aObs.toFixed(3)}</div></div>
        <div class="metric-box"><div class="metric-k">이론 흡광도 (εbc)</div><div class="metric-v mono">${aIdeal.toFixed(3)}</div></div>
        <div class="metric-box"><div class="metric-k">투광도 (%T = P/P₀)</div><div class="metric-v mono">${transPct.toFixed(1)}%</div></div>
        <div class="metric-box"><div class="metric-k">음의 편차 오차율</div><div class="metric-v mono" style="color:${(aIdeal-aObs)>0.05?'#BE123C':'#0F766E'}">-${(((aIdeal-aObs)/Math.max(aIdeal,0.001))*100).toFixed(1)}%</div></div>
      `;

  // Beer-Lambert Plot SVG (c from 0 to 1.2 mM)
  let idealPts = '', obsPts = '';
  for (let c = 0; c <= 1.2; c += 0.04) {
    const { aIdeal: ai, aObs: ao } = calcObservedAbs(c, eps, slitWidth);
    const x = 68 + (c / 1.2) * 675;
    const yi = 235 - (Math.min(ai, 3.2) / 3.2) * 190;
    const yo = 235 - (Math.min(ao, 3.2) / 3.2) * 190;
    idealPts += `${x.toFixed(1)},${yi.toFixed(1)} `;
    obsPts += `${x.toFixed(1)},${yo.toFixed(1)} `;
  }
  const curX = 68 + (conc / 1.2) * 675;
  const curY = 235 - (Math.min(aObs, 3.2) / 3.2) * 190;

  let guideSvg = '';
  if (state.showGuide) {
    const devX = 68 + (0.95 / 1.2) * 675;
    const devR = calcObservedAbs(0.95, eps, slitWidth);
    const devY = 235 - (Math.min(devR.aObs, 3.2) / 3.2) * 190;
    guideSvg = `
          <circle cx="${devX}" cy="${devY}" r="6" fill="#FFFBEB" stroke="#B45309" stroke-width="2"/>
          <rect x="${devX-75}" y="${devY+12}" width="150" height="19" rx="5" fill="#FFFBEB" stroke="#F59E0B"/>
          <text x="${devX}" y="${devY+25}" text-anchor="middle" font-size="10" font-weight="700" fill="#B45309">다색광·미광 음의 편차 구간</text>
        `;
  }

  document.getElementById('chart-svg-container').innerHTML = `
        <svg viewBox="0 0 790 278">
          <rect x="68" y="45" width="675" height="190" fill="#FFFFFF" stroke="#CBD5E1"/>
          <text x="405" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="#0F172A">Beer-Lambert 검정곡선 (실선: 실측 흡광도 / 점선: 이상적 단색광 직선)</text>
          <text x="405" y="268" text-anchor="middle" font-size="11" fill="#475569">시료 몰농도 c (mM)</text>
          <text x="24" y="140" text-anchor="middle" font-size="11" fill="#475569" transform="rotate(-90,24,140)">흡광도 A</text>
          ${[0, 1.0, 2.0, 3.0].map(a => {
            const y = 235 - (a/3.2)*190;
            return `<line x1="68" y1="${y}" x2="743" y2="${y}" stroke="#F1F5F9"/><text x="60" y="${y+4}" text-anchor="end" font-size="10" fill="#64748B" class="mono">${a.toFixed(1)}</text>`;
          }).join('')}
          ${[0, 0.3, 0.6, 0.9, 1.2].map(c => {
            const x = 68 + (c/1.2)*675;
            return `<text x="${x}" y="251" text-anchor="middle" font-size="10" fill="#64748B" class="mono">${c.toFixed(1)}</text>`;
          }).join('')}
          <polyline fill="none" stroke="#94A3B8" stroke-width="1.8" stroke-dasharray="5,4" points="${idealPts}"/>
          <polyline fill="none" stroke="#0F766E" stroke-width="2.5" points="${obsPts}"/>
          <circle cx="${curX}" cy="${curY}" r="5.5" fill="#0F766E" stroke="#FFFFFF" stroke-width="2"/>
          ${guideSvg}
        </svg>
      `;

  const strip = document.getElementById('guide-summary-strip');
  strip.classList.toggle('hidden', !state.showGuide);
  strip.textContent = `해석 요약: 슬릿 폭(${slitWidth.toFixed(1)} nm)이 넓을수록 고농도에서 점선(εbc) 대비 아래쪽으로 휘어지는 음의 편차가 커집니다.`;
}

export { render2A };
