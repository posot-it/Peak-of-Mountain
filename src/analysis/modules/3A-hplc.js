import { state } from '../state.js';

// -------------------------------------------------------------------------
// 3A: Reversed-Phase HPLC & Van Deemter Broadening (Active at t=4.2 min)
// -------------------------------------------------------------------------
function get3APeaks() {
  const { mode, acn, gradSlope, flowRate, colLength, particleSize } = state.m3A;
  const t0 = (colLength / 60) / flowRate; // min (scaled for clear visual speed)
  const phi = acn / 100;

  // Van Deemter H (in micrometers)
  const A = 1.5 * particleSize;
  const B = 2.4;
  const C = 0.045 * particleSize * particleSize;
  const H = A + B / flowRate + C * flowRate;
  const uOpt = Math.sqrt(B / C);
  const N = Math.max(400, (colLength * 1000) / H);

  let kCaf, kNap;
  if (mode === 'isocratic') {
    kCaf = Math.max(0.3, Math.pow(10, 1.35 - 2.1 * phi));
    kNap = Math.max(0.8, Math.pow(10, 2.35 - 2.6 * phi));
  } else {
    const effFactor = 6.0 / gradSlope;
    kCaf = 1.1 * Math.sqrt(effFactor);
    kNap = 2.4 * Math.sqrt(effFactor);
  }

  const tr0 = t0;
  const tr1 = t0 * (1 + kCaf);
  const tr2 = t0 * (1 + kNap);
  const w1 = (4 * tr1) / Math.sqrt(N);
  const w2 = (4 * tr2) / Math.sqrt(N);
  const Rs = (2 * (tr2 - tr1)) / (w1 + w2);

  return {
    t0, H, A, B, C, uOpt, N, Rs,
    analytes: [
      { name: 'Uracil (t₀)', tr: tr0, w: (4 * tr0) / Math.sqrt(N), h: 65, color: '#64748B' },
      { name: 'Caffeine', tr: tr1, w: w1, h: 92, color: '#0F766E' },
      { name: 'Naphthalene', tr: tr2, w: w2, h: 84, color: '#1D4ED8' }
    ]
  };
}

function render3A() {
  const { mode, acn, gradSlope, flowRate, colLength, particleSize, time } = state.m3A;
  const sim = get3APeaks();

  // Apparatus SVG with migrating & broadening sample bands inside C18 column
  document.getElementById('apparatus-svg-container').innerHTML = `
        <svg viewBox="0 0 800 250">
          <text x="400" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0F172A">
            역상 HPLC 시스템 및 C18 컬럼 내부 시료 밴드 분리 (경과 시간 t = ${time.toFixed(1)} min)
          </text>

          <!-- Mobile Phase Reservoir -->
          <g class="svg-clickable" onmousedown="inspectPart('reservoir')" onclick="inspectPart('reservoir')">
            <rect x="48" y="76" width="66" height="86" rx="8" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="1.6"/>
            <rect x="50" y="102" width="62" height="58" rx="6" fill="#BFDBFE"/>
            <text x="81" y="135" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1E3A8A">이동상</text>
            <text x="81" y="177" text-anchor="middle" font-size="10" fill="#475569">${mode==='isocratic'?acn+'% ACN':'기울기 용리'}</text>
          </g>

          <!-- Pump & Injector -->
          <g class="svg-clickable" onmousedown="inspectPart('pump')" onmousedown="inspectPart('pump')" onclick="inspectPart('pump')">
            <line x1="114" y1="120" x2="145" y2="120" stroke="#475569" stroke-width="2"/>
            <rect x="145" y="96" width="62" height="48" rx="8" fill="#F8FAFC" stroke="#334155" stroke-width="1.6"/>
            <text x="176" y="124" text-anchor="middle" font-size="11" font-weight="700" fill="#0F172A">고압 펌프</text>
            <line x1="207" y1="120" x2="245" y2="120" stroke="#475569" stroke-width="2"/>
          </g>

          <!-- C18 Packed Column Cross-section with Migrating Sample Bands -->
          <g class="svg-clickable" onmousedown="inspectPart('column')" onclick="inspectPart('column')">
            <rect x="245" y="88" width="360" height="64" rx="10" fill="#F8FAFC" stroke="#0F766E" stroke-width="2"/>
            <!-- Silica packing texture dots -->
            ${Array.from({length: 28}).map((_, i) => `
              <circle cx="${262 + (i%14)*25}" cy="${104 + Math.floor(i/14)*32}" r="4" fill="#E2E8F0"/>
            `).join('')}
            <!-- Migrating Sample Bands -->
            ${sim.analytes.map(an => {
              const frac = time / an.tr;
              if (frac < 0 || frac > 1.08) return '';
              const bx = 255 + Math.min(1, frac) * 340;
              const bw = Math.max(10, Math.min(44, 8 + frac * (2800 / Math.sqrt(sim.N))));
              return `
                <rect x="${bx - bw/2}" y="92" width="${bw}" height="56" rx="5" fill="${an.color}" opacity="0.78"/>
                <text x="${bx}" y="78" text-anchor="middle" font-size="10" font-weight="700" fill="${an.color}">${an.name.split(' ')[0]}</text>
              `;
            }).join('')}
            <text x="425" y="172" text-anchor="middle" font-size="11" font-weight="600" fill="#0F766E">
              C18 역상 충전 컬럼 (L = ${colLength} mm, d_p = ${particleSize.toFixed(1)} μm)
            </text>
          </g>

          <!-- UV Detector -->
          <g class="svg-clickable" onmousedown="inspectPart('detector')" onclick="inspectPart('detector')">
            <line x1="605" y1="120" x2="635" y2="120" stroke="#475569" stroke-width="2"/>
            <rect x="635" y="88" width="122" height="64" rx="10" fill="#0F172A"/>
            <text x="696" y="112" text-anchor="middle" font-size="10" fill="#94A3B8">UV DETECTOR</text>
            <text x="696" y="133" text-anchor="middle" font-size="13" font-weight="700" fill="#34D399" class="mono">Rs = ${sim.Rs.toFixed(2)}</text>
          </g>

          <rect x="135" y="212" width="530" height="24" rx="12" fill="#F1F5F9" stroke="#CBD5E1"/>
          <text x="400" y="228" text-anchor="middle" font-size="11.5" font-weight="600" fill="#334155">
            이론단수 N = ${Math.round(sim.N).toLocaleString()} · 이론단 높이 H = ${sim.H.toFixed(1)} μm · 분리능 Rs = ${sim.Rs.toFixed(2)}
          </text>
        </svg>
      `;

  document.getElementById('metrics-container').innerHTML = `
        <div class="metric-box"><div class="metric-k">분리능 (Rs, Caf/Nap)</div><div class="metric-v mono" style="color:${sim.Rs>=1.5?'#0F766E':'#BE123C'}">${sim.Rs.toFixed(2)}</div></div>
        <div class="metric-box"><div class="metric-k">이론단수 (N = L/H)</div><div class="metric-v mono">${Math.round(sim.N).toLocaleString()}</div></div>
        <div class="metric-box"><div class="metric-k">이론단 높이 (H)</div><div class="metric-v mono">${sim.H.toFixed(1)} μm</div></div>
        <div class="metric-box"><div class="metric-k">최적 선속도 (u_opt)</div><div class="metric-v mono">${sim.uOpt.toFixed(2)} mm/s</div></div>
      `;

  // Left Chart: Chromatogram, Right Chart: Van Deemter Curve with A, B/u, C*u dashed curves
  let chromPts = '';
  for (let t = 0; t <= 14; t += 0.08) {
    let sig = 0;
    sim.analytes.forEach(an => {
      const sigma = an.w / 4;
      sig += an.h * Math.exp(-0.5 * Math.pow((t - an.tr) / sigma, 2));
    });
    const x = 48 + (t / 14) * 320;
    const y = 240 - (Math.min(sig, 105) / 105) * 192;
    chromPts += `${x.toFixed(1)},${y.toFixed(1)} `;
  }
  const curTX = 48 + (Math.min(time, 14) / 14) * 320;

  // Van Deemter Plot (u from 0.25 to 3.6 mm/s)
  let vdTotal = '', vdA = '', vdB = '', vdC = '';
  const maxH = 80;
  for (let u = 0.25; u <= 3.6; u += 0.08) {
    const hA = sim.A;
    const hB = sim.B / u;
    const hC = sim.C * u;
    const hTot = hA + hB + hC;
    const x = 445 + ((u - 0.25) / 3.35) * 315;
    vdTotal += `${x.toFixed(1)},${(240 - (Math.min(hTot, maxH)/maxH)*192).toFixed(1)} `;
    vdA += `${x.toFixed(1)},${(240 - (Math.min(hA, maxH)/maxH)*192).toFixed(1)} `;
    vdB += `${x.toFixed(1)},${(240 - (Math.min(hB, maxH)/maxH)*192).toFixed(1)} `;
    vdC += `${x.toFixed(1)},${(240 - (Math.min(hC, maxH)/maxH)*192).toFixed(1)} `;
  }
  const curUX = 445 + ((flowRate - 0.25) / 3.35) * 315;
  const curUY = 240 - (Math.min(sim.H, maxH) / maxH) * 192;
  const optUX = 445 + ((Math.min(3.6, Math.max(0.25, sim.uOpt)) - 0.25) / 3.35) * 315;

  let guideSvg = '';
  if (state.showGuide) {
    guideSvg = `
          <line x1="${optUX}" y1="48" x2="${optUX}" y2="240" stroke="#B45309" stroke-dasharray="4,3" stroke-width="1.4"/>
          <rect x="${optUX-46}" y="25" width="92" height="17" rx="4" fill="#FFFBEB" stroke="#F59E0B"/>
          <text x="${optUX}" y="37" text-anchor="middle" font-size="10" font-weight="700" fill="#B45309">최적 u_opt=${sim.uOpt.toFixed(2)}</text>
          <text x="748" y="64" text-anchor="end" font-size="9.5" fill="#64748B">--- A / B/u / C·u</text>
        `;
  }

  document.getElementById('chart-svg-container').innerHTML = `
        <svg viewBox="0 0 790 278">
          <!-- Left Chromatogram -->
          <rect x="48" y="48" width="320" height="192" fill="#FFFFFF" stroke="#CBD5E1"/>
          <text x="208" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="#0F172A">HPLC 크로마토그램 (시간 t = ${time.toFixed(1)} min)</text>
          <text x="208" y="268" text-anchor="middle" font-size="11" fill="#475569">용리 시간 t (min)</text>
          ${[0, 3, 6, 9, 12].map(t => {
            const x = 48 + (t/14)*320;
            return `<text x="${x}" y="254" text-anchor="middle" font-size="9.5" fill="#64748B" class="mono">${t}</text>`;
          }).join('')}
          <polyline fill="none" stroke="#0F766E" stroke-width="2.2" points="${chromPts}"/>
          <line x1="${curTX}" y1="48" x2="${curTX}" y2="240" stroke="#B45309" stroke-width="1.6"/>

          <!-- Right Van Deemter Plot -->
          <rect x="445" y="48" width="315" height="192" fill="#FFFFFF" stroke="#CBD5E1"/>
          <text x="602" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="#0F172A">Van Deemter 곡선 (H = A + B/u + C·u)</text>
          <text x="602" y="268" text-anchor="middle" font-size="11" fill="#475569">이동상 선속도 u (mm/s)</text>
          ${[0.5, 1.5, 2.5, 3.5].map(u => {
            const x = 445 + ((u-0.25)/3.35)*315;
            return `<text x="${x}" y="254" text-anchor="middle" font-size="9.5" fill="#64748B" class="mono">${u.toFixed(1)}</text>`;
          }).join('')}
          <polyline fill="none" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="3,3" points="${vdA}"/>
          <polyline fill="none" stroke="#2563EB" stroke-width="1.2" stroke-dasharray="4,3" points="${vdB}"/>
          <polyline fill="none" stroke="#D97706" stroke-width="1.2" stroke-dasharray="4,3" points="${vdC}"/>
          <polyline fill="none" stroke="#0F766E" stroke-width="2.5" points="${vdTotal}"/>
          <circle cx="${curUX}" cy="${curUY}" r="5.5" fill="#0F766E" stroke="#FFFFFF" stroke-width="2"/>
          ${guideSvg}
        </svg>
      `;

  const strip = document.getElementById('guide-summary-strip');
  strip.classList.toggle('hidden', !state.showGuide);
  strip.textContent = `해석 요약: 유속 u = ${sim.uOpt.toFixed(2)} mm/s 부근에서 H가 최소(N 최대)가 되며, 입자 크기(d_p)를 줄이면 A항과 C항이 낮아져 고속 분리가 유리해집니다.`;
}

export { render3A };
