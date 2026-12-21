import { state } from '../state.js';

// -------------------------------------------------------------------------
// 1A: Polyprotic Acid Titration & Fractional Composition (α)
// -------------------------------------------------------------------------
function get1AData(acidKey) {
  if (acidKey === 'H3PO4') return { name: 'H₃PO₄', pKas: [2.15, 7.20, 12.35], labels: ['α₀(H₃PO₄)', 'α₁(H₂PO₄⁻)', 'α₂(HPO₄²⁻)', 'α₃(PO₄³⁻)'] };
  if (acidKey === 'H2CO3') return { name: 'H₂CO₃', pKas: [6.35, 10.33], labels: ['α₀(H₂CO₃)', 'α₁(HCO₃⁻)', 'α₂(CO₃²⁻)'] };
  return { name: 'H₂Gly⁺', pKas: [2.35, 9.78], labels: ['α₀(H₂Gly⁺)', 'α₁(HGly)', 'α₂(Gly⁻)'] };
}

function solvePolyproticPH(acidKey, vb) {
  const { pKas } = get1AData(acidKey);
  const Va = 10.0, Ca = 0.100, Cb = 0.100, Kw = 1e-14;
  const Vt = Va + vb;
  const Ct = (Ca * Va) / Vt;
  const Na = (Cb * vb) / Vt;
  const Kas = pKas.map(p => Math.pow(10, -p));

  // Exact charge balance bisection: [H+] + [Na+] = [OH-] + sum(k * alpha_k * Ct)
  let lo = 0.0, hi = 14.0;
  for (let iter = 0; iter < 48; iter++) {
    const mid = 0.5 * (lo + hi);
    const H = Math.pow(10, -mid);
    const OH = Kw / H;
    let denom = Math.pow(H, Kas.length);
    let num = 0;
    let prodK = 1;
    for (let k = 1; k <= Kas.length; k++) {
      prodK *= Kas[k - 1];
      const term = prodK * Math.pow(H, Kas.length - k);
      denom += term;
      num += k * term;
    }
    const f = (H + Na) - (OH + Ct * (num / denom));
    if (f > 0) lo = mid;
    else hi = mid;
  }
  return 0.5 * (lo + hi);
}

function calcAlphas(acidKey, pH) {
  const { pKas } = get1AData(acidKey);
  const Kas = pKas.map(p => Math.pow(10, -p));
  const H = Math.pow(10, -pH);
  const n = Kas.length;
  const terms = [Math.pow(H, n)];
  let prodK = 1;
  for (let k = 1; k <= n; k++) {
    prodK *= Kas[k - 1];
    terms.push(prodK * Math.pow(H, n - k));
  }
  const sum = terms.reduce((a, b) => a + b, 0);
  return terms.map(t => t / sum);
}

function render1A() {
  const { acid, volNaOH } = state.m1A;
  const info = get1AData(acid);
  const curPH = solvePolyproticPH(acid, volNaOH);
  const alphas = calcAlphas(acid, curPH);
  const colors = ['#0F766E', '#1D4ED8', '#B45309', '#BE123C'];

  // Indicator solution tint
  let solFill = '#FEF3C7';
  if (curPH < 4.5) solFill = '#FEE2E2';
  else if (curPH < 8.2) solFill = '#ECFDF5';
  else if (curPH < 10.2) solFill = '#E0F2FE';
  else solFill = '#FCE7F3';

  // Apparatus SVG (Strictly separated top y=24, middle y=48..195, bottom y=228)
  const dripY = 104 + ((volNaOH * 17) % 24);
  document.getElementById('apparatus-svg-container').innerHTML = `
        <svg viewBox="0 0 800 250">
          <!-- Top Title Band -->
          <text x="400" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0F172A">
            다양성자 산-염기 적정 장치 모식도 (${info.name} + 0.100 M NaOH)
          </text>

          <!-- Burette (Clickable) -->
          <g class="svg-clickable" onclick="inspectPart('burette')">
            <rect x="255" y="48" width="24" height="54" rx="4" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="1.5"/>
            <rect x="257" y="${54 + (volNaOH/35)*36}" width="20" height="${46 - (volNaOH/35)*36}" fill="#93C5FD"/>
            <polygon points="263,102 271,102 267,114" fill="#1D4ED8"/>
            <circle cx="267" cy="${dripY}" r="3.2" fill="#2563EB"/>
            <rect x="130" y="62" width="114" height="24" rx="6" fill="#FFFFFF" stroke="#CBD5E1"/>
            <text x="187" y="78" text-anchor="middle" font-size="11" font-weight="600" fill="#1E293B">뷰렛 (${volNaOH.toFixed(1)} mL)</text>
          </g>

          <!-- Beaker & Species Dots (Clickable) -->
          <g class="svg-clickable" onclick="inspectPart('beaker')">
            <rect x="220" y="118" width="130" height="76" rx="8" fill="#FFFFFF" stroke="#475569" stroke-width="1.8"/>
            <rect x="222" y="138" width="126" height="54" rx="6" fill="${solFill}"/>
            <rect x="268" y="183" width="34" height="6" rx="3" fill="#64748B"/>
            ${[0,1,2,3,4,5,6,7,8,9].map(i => {
              const cx = 236 + (i % 5) * 23;
              const cy = 152 + Math.floor(i / 5) * 18;
              let acc = 0, cIdx = 0;
              const frac = (i + 0.5) / 10;
              for (let k = 0; k < alphas.length; k++) {
                acc += alphas[k];
                if (frac <= acc) { cIdx = k; break; }
              }
              return `<circle cx="${cx}" cy="${cy}" r="5" fill="${colors[cIdx]}"/>`;
            }).join('')}
            <rect x="86" y="144" width="122" height="24" rx="6" fill="#FFFFFF" stroke="#CBD5E1"/>
            <text x="147" y="160" text-anchor="middle" font-size="11" font-weight="600" fill="#1E293B">반응 비커 (α 분포)</text>
          </g>

          <!-- pH Electrode & Meter (Clickable) -->
          <g class="svg-clickable" onclick="inspectPart('electrode')">
            <rect x="318" y="92" width="10" height="86" rx="4" fill="#E2E8F0" stroke="#0F766E" stroke-width="1.5"/>
            <circle cx="323" cy="178" r="6" fill="#99F6E4" stroke="#0F766E" stroke-width="1.5"/>
            <line x1="323" y1="92" x2="323" y2="74" stroke="#0F766E" stroke-width="1.5"/>
            <line x1="323" y1="74" x2="430" y2="74" stroke="#0F766E" stroke-width="1.5"/>
            <rect x="430" y="54" width="145" height="44" rx="8" fill="#0F172A"/>
            <text x="502" y="72" text-anchor="middle" font-size="10" fill="#94A3B8">DIGITAL pH METER</text>
            <text x="502" y="90" text-anchor="middle" font-size="15" font-weight="700" fill="#34D399" class="mono">pH ${curPH.toFixed(2)}</text>
            <rect x="430" y="114" width="260" height="72" rx="8" fill="#F8FAFC" stroke="#E2E8F0"/>
            ${alphas.map((a, idx) => `
              <circle cx="446" cy="${130 + idx*16}" r="4.5" fill="${colors[idx]}"/>
              <text x="458" y="${134 + idx*16}" font-size="11" font-weight="600" fill="#334155">${info.labels[idx]}: ${(a*100).toFixed(1)}%</text>
            `).join('')}
          </g>

          <!-- Bottom Numeric Caption Band -->
          <rect x="140" y="212" width="520" height="24" rx="12" fill="#F1F5F9" stroke="#CBD5E1"/>
          <text x="400" y="228" text-anchor="middle" font-size="11.5" font-weight="600" fill="#334155">
            적정 부피 ${volNaOH.toFixed(1)} mL · 현재 용액 pH = ${curPH.toFixed(2)} · pKₐ = [${info.pKas.join(', ')}]
          </text>
        </svg>
      `;

  // Metrics
  document.getElementById('metrics-container').innerHTML = `
        <div class="metric-box"><div class="metric-k">현재 용액 pH</div><div class="metric-v mono">${curPH.toFixed(2)}</div></div>
        <div class="metric-box"><div class="metric-k">당량점 위치</div><div class="metric-v mono">${info.pKas.length === 3 ? '10 / 20 / 30 mL' : '10.0 / 20.0 mL'}</div></div>
        ${alphas.map((a, idx) => `
          <div class="metric-box"><div class="metric-k">${info.labels[idx]}</div><div class="metric-v mono" style="color:${colors[idx]}">${(a*100).toFixed(1)}%</div></div>
        `).join('')}
      `;

  // Dual Chart SVG: Left Titration Curve, Right Alpha vs pH
  let titrPts = '';
  for (let v = 0; v <= 35; v += 0.4) {
    const ph = solvePolyproticPH(acid, v);
    const x = 52 + (v / 35) * 310;
    const y = 240 - (ph / 14) * 195;
    titrPts += `${x.toFixed(1)},${y.toFixed(1)} `;
  }
  const curTX = 52 + (volNaOH / 35) * 310;
  const curTY = 240 - (curPH / 14) * 195;

  const alphaPolys = info.labels.map((_, k) => {
    let pts = '';
    for (let p = 0; p <= 14; p += 0.25) {
      const as = calcAlphas(acid, p);
      const x = 445 + (p / 14) * 315;
      const y = 240 - as[k] * 195;
      pts += `${x.toFixed(1)},${y.toFixed(1)} `;
    }
    return `<polyline fill="none" stroke="${colors[k]}" stroke-width="2" points="${pts}"/>`;
  }).join('');
  const curAX = 445 + (curPH / 14) * 315;

  let guideSvg = '';
  if (state.showGuide) {
    const eq1X = 52 + (10 / 35) * 310;
    const eq2X = 52 + (20 / 35) * 310;
    const pka1X = 445 + (info.pKas[0] / 14) * 315;
    guideSvg = `
          <line x1="${eq1X}" y1="45" x2="${eq1X}" y2="240" stroke="#B45309" stroke-dasharray="4,3" stroke-width="1.3"/>
          <rect x="${eq1X-36}" y="26" width="72" height="17" rx="4" fill="#FFFBEB" stroke="#F59E0B"/>
          <text x="${eq1X}" y="38" text-anchor="middle" font-size="10" font-weight="700" fill="#B45309">제1당량점</text>

          <line x1="${eq2X}" y1="45" x2="${eq2X}" y2="240" stroke="#B45309" stroke-dasharray="4,3" stroke-width="1.3"/>
          <rect x="${eq2X-36}" y="26" width="72" height="17" rx="4" fill="#FFFBEB" stroke="#F59E0B"/>
          <text x="${eq2X}" y="38" text-anchor="middle" font-size="10" font-weight="700" fill="#B45309">제2당량점</text>

          <circle cx="${pka1X}" cy="${240 - 0.5*195}" r="5" fill="#FFFBEB" stroke="#B45309" stroke-width="2"/>
          <rect x="${pka1X-42}" y="26" width="84" height="17" rx="4" fill="#FFFBEB" stroke="#F59E0B"/>
          <text x="${pka1X}" y="38" text-anchor="middle" font-size="10" font-weight="700" fill="#B45309">pH=pKₐ₁ (α=0.5)</text>
        `;
  }

  document.getElementById('chart-svg-container').innerHTML = `
        <svg viewBox="0 0 790 278">
          <!-- Left Plot Axes -->
          <rect x="52" y="45" width="310" height="195" fill="#FFFFFF" stroke="#CBD5E1"/>
          <text x="207" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="#0F172A">적정 곡선 (pH vs. V_NaOH)</text>
          <text x="207" y="268" text-anchor="middle" font-size="11" fill="#475569">NaOH 적정액 부피 (mL)</text>
          <text x="18" y="142" text-anchor="middle" font-size="11" fill="#475569" transform="rotate(-90,18,142)">용액 pH</text>
          ${[0, 7, 14].map(v => {
            const y = 240 - (v/14)*195;
            return `<line x1="52" y1="${y}" x2="362" y2="${y}" stroke="#F1F5F9"/><text x="44" y="${y+4}" text-anchor="end" font-size="10" fill="#64748B" class="mono">${v}</text>`;
          }).join('')}
          ${[0, 10, 20, 30].map(v => {
            const x = 52 + (v/35)*310;
            return `<text x="${x}" y="254" text-anchor="middle" font-size="10" fill="#64748B" class="mono">${v}</text>`;
          }).join('')}
          <polyline fill="none" stroke="#0F766E" stroke-width="2.4" points="${titrPts}"/>
          <circle cx="${curTX}" cy="${curTY}" r="5.5" fill="#0F766E" stroke="#FFFFFF" stroke-width="2"/>

          <!-- Right Plot Axes -->
          <rect x="445" y="45" width="315" height="195" fill="#FFFFFF" stroke="#CBD5E1"/>
          <text x="602" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="#0F172A">분율 조성도 (α vs. pH)</text>
          <text x="602" y="268" text-anchor="middle" font-size="11" fill="#475569">용액 pH (0 ~ 14)</text>
          <text x="408" y="142" text-anchor="middle" font-size="11" fill="#475569" transform="rotate(-90,408,142)">분율 α</text>
          ${[0, 0.5, 1.0].map(a => {
            const y = 240 - a*195;
            return `<line x1="445" y1="${y}" x2="760" y2="${y}" stroke="#F1F5F9"/><text x="438" y="${y+4}" text-anchor="end" font-size="10" fill="#64748B" class="mono">${a.toFixed(1)}</text>`;
          }).join('')}
          ${[0, 4, 7, 10, 14].map(p => {
            const x = 445 + (p/14)*315;
            return `<text x="${x}" y="254" text-anchor="middle" font-size="10" fill="#64748B" class="mono">${p}</text>`;
          }).join('')}
          ${alphaPolys}
          <line x1="${curAX}" y1="45" x2="${curAX}" y2="240" stroke="#0F172A" stroke-width="1.5" stroke-dasharray="3,2"/>
          ${guideSvg}
        </svg>
      `;

  const strip = document.getElementById('guide-summary-strip');
  strip.classList.toggle('hidden', !state.showGuide);
  strip.textContent = `해석 요약: 당량점(10 mL, 20 mL)에서 pH가 급격히 도약하며, pH = pKₐ 지점에서 인접 두 화학종의 분율이 α = 0.50으로 교차합니다.`;
}

export { render1A };
