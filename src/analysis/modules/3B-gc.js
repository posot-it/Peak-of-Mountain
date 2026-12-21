import { state } from '../state.js';

// -------------------------------------------------------------------------
// 3B: Gas Chromatography (GC) Temperature Programming (Active at t=4.5 min)
// -------------------------------------------------------------------------
function get3BData() {
  const { initTemp, finalTemp, rampRate, flowGas } = state.m3B;
  const alkanes = [
    { name: 'C6', bp: 69, color: '#0F766E' },
    { name: 'C8', bp: 126, color: '#0284C7' },
    { name: 'C10', bp: 174, color: '#2563EB' },
    { name: 'C12', bp: 216, color: '#7C3AED' },
    { name: 'C14', bp: 254, color: '#BE123C' }
  ];

  const peaks = alkanes.map((alk, idx) => {
    // Retention time decreases with higher initial temp, faster ramp, and higher gas flow
    const baseTr = (1.4 + idx * 2.4) * (1.3 / flowGas);
    const tempFactor = Math.max(0.45, 1.25 - (initTemp - 40) * 0.005 - rampRate * 0.016);
    const tr = Math.min(14.2, Math.max(1.1 + idx * 0.85, baseTr * tempFactor));
    const width = rampRate === 0 ? (0.28 + idx * 0.14) : Math.max(0.24, 0.36 - rampRate * 0.004);
    return { ...alk, tr, w: width, h: rampRate === 0 ? (92 - idx * 14) : 86 };
  });
  return peaks;
}

function ovenTempAt(t) {
  const { initTemp, finalTemp, rampRate } = state.m3B;
  return Math.min(finalTemp, initTemp + rampRate * t);
}

function render3B() {
  const { initTemp, finalTemp, rampRate, flowGas, time } = state.m3B;
  const peaks = get3BData();
  const curTemp = ovenTempAt(time);
  const ovenHeatRatio = Math.min(1, Math.max(0, (curTemp - 40) / 260));
  const ovenFill = `rgb(${Math.round(239 + ovenHeatRatio*16)}, ${Math.round(246 - ovenHeatRatio*60)}, ${Math.round(255 - ovenHeatRatio*75)})`;

  document.getElementById('apparatus-svg-container').innerHTML = `
        <svg viewBox="0 0 800 250">
          <text x="400" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0F172A">
            기체 크로마토그래피 (GC) 승온 오븐 & 모세관 컬럼 분리 (t = ${time.toFixed(1)} min, 오븐 ${Math.round(curTemp)}°C)
          </text>

          <!-- Carrier Gas -->
          <g class="svg-clickable" onmousedown="inspectPart('gas')" onclick="inspectPart('gas')">
            <rect x="46" y="76" width="54" height="86" rx="16" fill="#F1F5F9" stroke="#475569" stroke-width="1.6"/>
            <text x="73" y="123" text-anchor="middle" font-size="11" font-weight="700" fill="#0F172A">He 가스</text>
            <text x="73" y="177" text-anchor="middle" font-size="10" fill="#475569">${flowGas.toFixed(1)} mL/m</text>
          </g>

          <!-- Heated Injector -->
          <g class="svg-clickable" onmousedown="inspectPart('injector')" onclick="inspectPart('injector')">
            <line x1="100" y1="120" x2="132" y2="120" stroke="#475569" stroke-width="2"/>
            <rect x="132" y="94" width="66" height="52" rx="8" fill="#FEF3C7" stroke="#D97706" stroke-width="1.6"/>
            <text x="165" y="118" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400E">기화 주입구</text>
            <text x="165" y="134" text-anchor="middle" font-size="10" fill="#B45309">250°C</text>
          </g>

          <!-- Temperature-Programmed Oven & Capillary Coil -->
          <g class="svg-clickable" onmousedown="inspectPart('oven')" onclick="inspectPart('oven')">
            <rect x="224" y="64" width="380" height="114" rx="12" fill="${ovenFill}" stroke="#EA580C" stroke-width="2"/>
            <line x1="198" y1="120" x2="238" y2="120" stroke="#475569" stroke-width="2"/>
            <line x1="590" y1="120" x2="635" y2="120" stroke="#475569" stroke-width="2"/>
            <!-- Capillary Coil Path -->
            <rect x="240" y="96" width="348" height="46" rx="23" fill="#FFFFFF" stroke="#64748B" stroke-width="1.8"/>
            <text x="414" y="83" text-anchor="middle" font-size="11" font-weight="700" fill="#9A3412">
              프로그래밍 오븐: 현재 ${Math.round(curTemp)}°C (${rampRate === 0 ? '등온 분석' : '+' + rampRate + '°C/min 승온'})
            </text>

            <!-- Migrating n-Alkane Bands inside Column -->
            ${peaks.map(pk => {
              const frac = time / pk.tr;
              if (frac < 0 || frac > 1.06) return '';
              const bx = 252 + Math.min(1, frac) * 324;
              return `
                <circle cx="${bx}" cy="119" r="9.5" fill="${pk.color}"/>
                <text x="${bx}" y="159" text-anchor="middle" font-size="10" font-weight="700" fill="${pk.color}">${pk.name}</text>
              `;
            }).join('')}
          </g>

          <!-- FID Detector -->
          <g class="svg-clickable" onmousedown="inspectPart('fid')" onclick="inspectPart('fid')">
            <rect x="635" y="88" width="120" height="64" rx="10" fill="#0F172A"/>
            <text x="695" y="112" text-anchor="middle" font-size="10" fill="#94A3B8">FID DETECTOR</text>
            <text x="695" y="133" text-anchor="middle" font-size="13" font-weight="700" fill="#FBBF24">H₂/Air 불꽃</text>
          </g>

          <rect x="135" y="212" width="530" height="24" rx="12" fill="#F1F5F9" stroke="#CBD5E1"/>
          <text x="400" y="228" text-anchor="middle" font-size="11.5" font-weight="600" fill="#334155">
            오븐 프로그램: ${initTemp}°C → ${finalTemp}°C (${rampRate}°C/min) · 현재 온도 ${Math.round(curTemp)}°C
          </text>
        </svg>
      `;

  document.getElementById('metrics-container').innerHTML = `
        <div class="metric-box"><div class="metric-k">현재 오븐 온도</div><div class="metric-v mono">${Math.round(curTemp)} °C</div></div>
        <div class="metric-box"><div class="metric-k">승온 속도</div><div class="metric-v mono">${rampRate} °C/min</div></div>
        <div class="metric-box"><div class="metric-k">C6 / C14 용리 시간</div><div class="metric-v mono">${peaks[0].tr.toFixed(1)} / ${peaks[4].tr.toFixed(1)} min</div></div>
        <div class="metric-box"><div class="metric-k">운반 기체 유량</div><div class="metric-v mono">${flowGas.toFixed(1)} mL/min</div></div>
      `;

  // GC Chromatogram + Overlaid Dashed Oven Temperature Line
  let chromPts = '', tempPts = '';
  for (let t = 0; t <= 15; t += 0.08) {
    let sig = 0;
    peaks.forEach(pk => {
      const sigma = pk.w / 3.8;
      sig += pk.h * Math.exp(-0.5 * Math.pow((t - pk.tr) / sigma, 2));
    });
    const x = 68 + (t / 15) * 665;
    const y = 235 - (Math.min(sig, 105) / 105) * 188;
    chromPts += `${x.toFixed(1)},${y.toFixed(1)} `;

    const temp = ovenTempAt(t);
    const yt = 235 - ((temp - 30) / 280) * 188;
    tempPts += `${x.toFixed(1)},${yt.toFixed(1)} `;
  }
  const curX = 68 + (Math.min(time, 15) / 15) * 665;

  let guideSvg = '';
  if (state.showGuide) {
    guideSvg = peaks.map(pk => {
      const px = 68 + (pk.tr / 15) * 665;
      return `<text x="${px}" y="38" text-anchor="middle" font-size="10" font-weight="700" fill="${pk.color}">${pk.name}</text>`;
    }).join('');
  }

  document.getElementById('chart-svg-container').innerHTML = `
        <svg viewBox="0 0 790 278">
          <rect x="68" y="47" width="665" height="188" fill="#FFFFFF" stroke="#CBD5E1"/>
          <text x="400" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="#0F172A">GC 크로마토그램 (실선: FID 신호 / 주황 점선: 오븐 온도 프로그램)</text>
          <text x="400" y="268" text-anchor="middle" font-size="11" fill="#475569">용리 시간 t (min)</text>
          <text x="24" y="140" text-anchor="middle" font-size="11" fill="#475569" transform="rotate(-90,24,140)">FID 신호 (pA)</text>
          <text x="768" y="140" text-anchor="middle" font-size="11" fill="#EA580C" transform="rotate(90,768,140)">오븐 온도 (°C)</text>

          ${[0, 3, 6, 9, 12, 15].map(t => {
            const x = 68 + (t/15)*665;
            return `<text x="${x}" y="251" text-anchor="middle" font-size="10" fill="#64748B" class="mono">${t}</text>`;
          }).join('')}
          ${[50, 150, 250].map(tp => {
            const y = 235 - ((tp-30)/280)*188;
            return `<text x="740" y="${y+4}" font-size="9.5" fill="#EA580C" class="mono">${tp}°</text>`;
          }).join('')}

          <polyline fill="none" stroke="#EA580C" stroke-width="1.8" stroke-dasharray="5,4" points="${tempPts}"/>
          <polyline fill="none" stroke="#0F766E" stroke-width="2.3" points="${chromPts}"/>
          <line x1="${curX}" y1="47" x2="${curX}" y2="235" stroke="#0F172A" stroke-width="1.5"/>
          ${guideSvg}
        </svg>
      `;

  const strip = document.getElementById('guide-summary-strip');
  strip.classList.toggle('hidden', !state.showGuide);
  strip.textContent = `해석 요약: 점선(오븐 온도)이 상승함에 따라 고비점 성분(C12, C14)의 증기압이 증가하여 봉우리 퍼짐 없이 고른 간격으로 용리됩니다.`;
}

export { render3B };
