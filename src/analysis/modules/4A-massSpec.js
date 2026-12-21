import { state } from '../state.js';

// -------------------------------------------------------------------------
// 4A: Quadrupole Mass Spectrometer Ion Filter
// -------------------------------------------------------------------------
function get4ASpectrum(compound) {
  if (compound === 'toluene') {
    return {
      name: '톨루엔 (C₇H₈)', mIon: 92, base: 91,
      peaks: [
        { mz: 39, int: 18, tag: '' }, { mz: 51, int: 14, tag: '' }, { mz: 65, int: 24, tag: '' },
        { mz: 91, int: 100, tag: 'Base Peak (C₇H₇⁺)' }, { mz: 92, int: 72, tag: 'M⁺• (분자이온)' }
      ]
    };
  }
  if (compound === 'acetone') {
    return {
      name: '아세톤 (C₃H₆O)', mIon: 58, base: 43,
      peaks: [
        { mz: 15, int: 28, tag: 'CH₃⁺' }, { mz: 27, int: 10, tag: '' },
        { mz: 43, int: 100, tag: 'Base Peak (CH₃CO⁺)' }, { mz: 58, int: 34, tag: 'M⁺• (분자이온)' }
      ]
    };
  }
  return {
    name: '벤젠 (C₆H₆)', mIon: 78, base: 78,
    peaks: [
      { mz: 39, int: 15, tag: '' }, { mz: 51, int: 22, tag: '' }, { mz: 52, int: 19, tag: '' },
      { mz: 77, int: 24, tag: 'C₆H₅⁺' }, { mz: 78, int: 100, tag: 'Base & M⁺•' }
    ]
  };
}

function render4A() {
  const { targetMZ, uvRatio, compound } = state.m4A;
  const spec = get4ASpectrum(compound);
  const transmission = Math.max(15, Math.round(115 - uvRatio * 85)); // higher U/V -> lower transmission
  const matchedPeak = spec.peaks.find(p => Math.abs(p.mz - targetMZ) <= (uvRatio < 0.65 ? 2 : 0));

  // Resonant path & crashing paths inside Quadrupole rods
  let resPath = '';
  for (let x = 230; x <= 575; x += 5) {
    const y = 122 + 12 * Math.sin((x - 230) * 0.09);
    resPath += `${x === 230 ? 'M' : 'L'} ${x} ${y.toFixed(1)} `;
  }

  document.getElementById('apparatus-svg-container').innerHTML = `
        <svg viewBox="0 0 800 250">
          <text x="400" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0F172A">
            사중극자(Quadrupole) 질량분석기 이온 궤적 필터링 (설정 m/z = ${targetMZ}, U/V 비율 = ${Math.round(uvRatio*100)}%)
          </text>

          <!-- EI Ion Source -->
          <g class="svg-clickable" onclick="inspectPart('ionsource')">
            <rect x="62" y="84" width="125" height="76" rx="10" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="1.6"/>
            <text x="124" y="114" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1E3A8A">EI 이온화원</text>
            <text x="124" y="134" text-anchor="middle" font-size="10.5" fill="#3B82F6">70 eV 전자 충격</text>
            <line x1="187" y1="122" x2="230" y2="122" stroke="#0F766E" stroke-width="2"/>
          </g>

          <!-- 4 Quadrupole Rods -->
          <g class="svg-clickable" onclick="inspectPart('quadrupole')">
            <rect x="230" y="70" width="345" height="18" rx="9" fill="#CBD5E1" stroke="#475569" stroke-width="1.4"/>
            <rect x="230" y="156" width="345" height="18" rx="9" fill="#CBD5E1" stroke="#475569" stroke-width="1.4"/>
            <text x="402" y="83" text-anchor="middle" font-size="10" font-weight="700" fill="#0F172A">+ (U + V cos ωt)</text>
            <text x="402" y="169" text-anchor="middle" font-size="10" font-weight="700" fill="#0F172A">- (U + V cos ωt)</text>

            <!-- Resonant Ion Trajectory (Passes through) -->
            <path d="${resPath}" fill="none" stroke="#0F766E" stroke-width="2.6"/>
            <circle cx="575" cy="122" r="5" fill="#0F766E"/>

            <!-- Unstable Lighter Ion (Crashes up) -->
            <path d="M 230 122 Q 310 108 365 88" fill="none" stroke="#DC2626" stroke-width="1.6" stroke-dasharray="4,3"/>
            <text x="372" y="102" font-size="9.5" font-weight="600" fill="#DC2626">저질량 이온 충돌 소멸</text>

            <!-- Unstable Heavier Ion (Crashes down) -->
            <path d="M 230 122 Q 330 135 415 156" fill="none" stroke="#D97706" stroke-width="1.6" stroke-dasharray="4,3"/>
            <text x="422" y="148" font-size="9.5" font-weight="600" fill="#B45309">고질량 이온 충돌 소멸</text>
          </g>

          <!-- Electron Multiplier Detector -->
          <g class="svg-clickable" onclick="inspectPart('em')">
            <rect x="605" y="84" width="142" height="76" rx="10" fill="#0F172A"/>
            <text x="676" y="108" text-anchor="middle" font-size="10" fill="#94A3B8">ELECTRON MULTIPLIER</text>
            <text x="676" y="131" text-anchor="middle" font-size="14" font-weight="700" fill="${matchedPeak ? '#34D399' : '#94A3B8'}" class="mono">
              ${matchedPeak ? '신호: ' + Math.round(matchedPeak.int * (transmission/100)) + '%' : '이온 미검출 (0%)'}
            </text>
            <text x="676" y="149" text-anchor="middle" font-size="10" fill="#CBD5E1">이온 투과율: ${transmission}%</text>
          </g>

          <rect x="135" y="212" width="530" height="24" rx="12" fill="#F1F5F9" stroke="#CBD5E1"/>
          <text x="400" y="228" text-anchor="middle" font-size="11.5" font-weight="600" fill="#334155">
            시료: ${spec.name} · 공명 설정 m/z = ${targetMZ} · 분자이온 M⁺• = ${spec.mIon} · 기준 피크 = ${spec.base}
          </text>
        </svg>
      `;

  document.getElementById('metrics-container').innerHTML = `
        <div class="metric-box"><div class="metric-k">설정 공명 m/z</div><div class="metric-v mono">${targetMZ}</div></div>
        <div class="metric-box"><div class="metric-k">이온 투과율 (감도)</div><div class="metric-v mono">${transmission}%</div></div>
        <div class="metric-box"><div class="metric-k">기준 피크 (Base Peak)</div><div class="metric-v mono">m/z ${spec.base} (100%)</div></div>
        <div class="metric-box"><div class="metric-k">분자 이온 (M⁺•)</div><div class="metric-v mono">m/z ${spec.mIon}</div></div>
      `;

  // Mass Spectrum Stick Plot SVG
  const barWidth = uvRatio < 0.65 ? 11 : 4.5;
  let guideSvg = '';
  if (state.showGuide) {
    const bpX = 68 + (spec.base / 110) * 675;
    const mX = 68 + (spec.mIon / 110) * 675;
    guideSvg = `
          <rect x="${bpX-52}" y="25" width="104" height="17" rx="4" fill="#FFFBEB" stroke="#F59E0B"/>
          <text x="${bpX}" y="37" text-anchor="middle" font-size="10" font-weight="700" fill="#B45309">기준 피크 (100%)</text>
          ${spec.mIon !== spec.base ? `
            <rect x="${mX-38}" y="72" width="76" height="17" rx="4" fill="#FFFBEB" stroke="#F59E0B"/>
            <text x="${mX}" y="84" text-anchor="middle" font-size="10" font-weight="700" fill="#B45309">분자이온 M⁺•</text>
          ` : ''}
        `;
  }

  document.getElementById('chart-svg-container').innerHTML = `
        <svg viewBox="0 0 790 278">
          <rect x="68" y="45" width="675" height="190" fill="#FFFFFF" stroke="#CBD5E1"/>
          <text x="405" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="#0F172A">${spec.name} 전자 이온화 질량 스펙트럼 (% 상대 세기 vs. m/z)</text>
          <text x="405" y="268" text-anchor="middle" font-size="11" fill="#475569">질량 대 전하비 (m/z)</text>
          <text x="24" y="140" text-anchor="middle" font-size="11" fill="#475569" transform="rotate(-90,24,140)">상대 세기 (%)</text>
          ${[0, 25, 50, 75, 100].map(v => {
            const y = 235 - (v/100)*185;
            return `<line x1="68" y1="${y}" x2="743" y2="${y}" stroke="#F1F5F9"/><text x="60" y="${y+4}" text-anchor="end" font-size="10" fill="#64748B" class="mono">${v}</text>`;
          }).join('')}
          ${[20, 40, 60, 80, 100].map(mz => {
            const x = 68 + (mz/110)*675;
            return `<text x="${x}" y="251" text-anchor="middle" font-size="10" fill="#64748B" class="mono">${mz}</text>`;
          }).join('')}

          <!-- Selected m/z Window Highlight -->
          <rect x="${68 + (targetMZ/110)*675 - barWidth}" y="45" width="${barWidth*2}" height="190" fill="#FEF3C7" opacity="0.7"/>

          ${spec.peaks.map(pk => {
            const x = 68 + (pk.mz / 110) * 675;
            const h = (pk.int / 100) * 185;
            const isTarget = Math.abs(pk.mz - targetMZ) <= 1;
            return `
              <rect x="${x - barWidth/2}" y="${235 - h}" width="${barWidth}" height="${h}" fill="${isTarget ? '#B45309' : '#0F766E'}"/>
              <text x="${x}" y="${229 - h}" text-anchor="middle" font-size="10" font-weight="700" fill="#0F172A" class="mono">${pk.mz}</text>
            `;
          }).join('')}
          ${guideSvg}
        </svg>
      `;

  const strip = document.getElementById('guide-summary-strip');
  strip.classList.toggle('hidden', !state.showGuide);
  strip.textContent = `해석 요약: U/V 비율을 높이면 피크 폭이 날카로워져 분해능이 향상되지만, 안정 궤적 창이 좁아져 이온 투과율(${transmission}%)은 감소합니다.`;
}

export { render4A };
