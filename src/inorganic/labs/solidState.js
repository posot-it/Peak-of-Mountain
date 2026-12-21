/* ==========================================================================
   제8실: 고체 결정 격자 & 띠 이론 탐색기 (Ch. 7)
========================================================================== */
let latType = 'FCC';

function setLab8Mode(mode) {
  const isLat = mode === 'lattice';
  document.getElementById('lab8LatticeView').classList.toggle('hidden', !isLat);
  document.getElementById('lab8BandView').classList.toggle('hidden', isLat);
  document.getElementById('lab8BandView').classList.toggle('grid', !isLat);

  document.getElementById('lab8TabLattice').className = isLat
    ? 'px-4 py-2 rounded-xl text-xs font-semibold btn-teal transition'
    : 'px-4 py-2 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition';
  document.getElementById('lab8TabBand').className = !isLat
    ? 'px-4 py-2 rounded-xl text-xs font-semibold btn-teal transition'
    : 'px-4 py-2 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition';
}

function setLatticeType(t) {
  latType = t;
  document.querySelectorAll('.lat-btn').forEach(b => {
    b.className = b.dataset.lat === t
      ? 'lat-btn px-3 py-2 rounded-xl text-xs font-semibold btn-teal'
      : 'lat-btn px-3 py-2 rounded-xl text-xs font-semibold bg-slate-100 text-slate-700';
  });
  renderLab8Lattice();
}

function renderLab8Lattice() {
  const showHoles = document.getElementById('latticeHoleToggle').checked;
  const meta = {
    SC: { cn: '6', apf: '52.4%', stack: 'AAAA (단순 적층)', z: '1개/단위세포' },
    BCC: { cn: '8', apf: '68.0%', stack: 'ABAB (비조밀)', z: '2개/단위세포' },
    FCC: { cn: '12', apf: '74.0%', stack: 'ABCABC (CCP)', z: '4개/단위세포 (Oₕ 4, T_d 8)' },
    HCP: { cn: '12', apf: '74.0%', stack: 'ABAB (육방 조밀)', z: '2개/단위세포 (Oₕ 2, T_d 4)' }
  }[latType];

  document.getElementById('latCnVal').textContent = meta.cn;
  document.getElementById('latApfVal').textContent = meta.apf;
  document.getElementById('latStackVal').textContent = meta.stack;

  const f = [[95, 115], [225, 115], [225, 245], [95, 245]];
  const b = [[145, 75], [275, 75], [275, 205], [145, 205]];

  let svg = `
        <text x="185" y="28" text-anchor="middle" font-size="12" font-weight="700" fill="#0F172A">${latType} 단위세포 (${meta.z})</text>
        <polygon points="${b.map(p => p.join(',')).join(' ')}" fill="none" stroke="#CBD5E1" stroke-width="1.5" />
        ${[0,1,2,3].map(i => `<line x1="${f[i][0]}" y1="${f[i][1]}" x2="${b[i][0]}" y2="${b[i][1]}" stroke="#CBD5E1" stroke-width="1.5" />`).join('')}
        <polygon points="${f.map(p => p.join(',')).join(' ')}" fill="none" stroke="#64748B" stroke-width="2" />
      `;

  [...b, ...f].forEach(([x, y]) => {
    svg += `<circle cx="${x}" cy="${y}" r="11" fill="#0F766E" stroke="#FFF" stroke-width="1.5" />`;
  });

  if (latType === 'BCC') {
    svg += `<circle cx="185" cy="160" r="14" fill="#D97706" stroke="#FFF" stroke-width="2" />
                <text x="185" y="164" text-anchor="middle" font-size="10" font-weight="700" fill="#FFF">체심</text>`;
  }
  if (latType === 'FCC' || latType === 'HCP') {
    const faces = [
      [160, 180], [210, 140], [185, 95], [185, 225], [120, 160], [250, 160]
    ];
    faces.forEach(([x, y]) => {
      svg += `<circle cx="${x}" cy="${y}" r="10" fill="#0284C7" stroke="#FFF" stroke-width="1.5" />`;
    });
    if (showHoles) {
      svg += `
            <rect x="177" y="152" width="16" height="16" rx="3" fill="#DC2626" />
            <text x="185" y="286" text-anchor="middle" font-size="11" font-weight="700" fill="#DC2626">■ 팔면체(Oₕ) 구멍 (체심 및 12개 모서리 중앙)</text>
          `;
    }
  }

  svg += `
        <line x1="320" y1="30" x2="320" y2="290" stroke="#E2E8F0" stroke-width="1.5" />
        <text x="435" y="28" text-anchor="middle" font-size="12" font-weight="700" fill="#0F172A">조밀 쌓기 층 배열 비교</text>

        <rect x="350" y="60" width="170" height="32" rx="8" fill="#CCFBF1" stroke="#0F766E" />
        <text x="435" y="80" text-anchor="middle" font-size="11" font-weight="700" fill="#0F766E">A 층 (기준 육각 배열)</text>

        <rect x="350" y="110" width="170" height="32" rx="8" fill="#E0F2FE" stroke="#0284C7" />
        <text x="435" y="130" text-anchor="middle" font-size="11" font-weight="700" fill="#0284C7">B 층 (A층 오목한 홈 점유)</text>

        <rect x="350" y="160" width="170" height="32" rx="8" fill="${latType === 'HCP' ? '#CCFBF1' : '#FEF3C7'}" stroke="${latType === 'HCP' ? '#0F766E' : '#D97706'}" />
        <text x="435" y="180" text-anchor="middle" font-size="11" font-weight="700" fill="${latType === 'HCP' ? '#0F766E' : '#B45309'}">
          ${latType === 'HCP' ? 'A 층 반복 → ABAB (HCP)' : 'C 층 (새로운 홈) → ABCABC (CCP)'}
        </text>
        <text x="435" y="225" text-anchor="middle" font-size="11" fill="#475569">원자 N개당 Oₕ 구멍 = N개, T_d 구멍 = 2N개</text>
      `;

  document.getElementById('latticeSvg').innerHTML = svg;
}

let bandPreset = 'intrinsic';

function setBandPreset(p) {
  bandPreset = p;
  document.querySelectorAll('.band-btn').forEach(b => {
    b.className = b.dataset.band === p
      ? 'band-btn px-2.5 py-2 rounded-lg text-xs font-semibold btn-teal'
      : 'band-btn px-2.5 py-2 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700';
  });
  const egMap = { metal: 0.0, intrinsic: 1.1, ntype: 1.1, ptype: 1.1, insulator: 5.5 };
  document.getElementById('bandEgSlider').value = egMap[p];
  updateLab8Band();
}

function updateLab8Band() {
  const eg = Number(document.getElementById('bandEgSlider').value);
  const temp = Number(document.getElementById('bandTempSlider').value);
  document.getElementById('bandEgLabel').textContent = `${eg.toFixed(1)} eV`;
  document.getElementById('bandTempLabel').textContent = `${temp} K`;

  let badge = '진성 반도체', carrier = '전자(e⁻) = 양공(h⁺)', trend = '지수적 증가 (σ ↑)', explain = '';
  if (eg === 0 || bandPreset === 'metal') {
    badge = '금속 (도체)';
    carrier = '자유 전자 (부분 채움 띠)';
    trend = '온도 상승 시 감소 (격자 산란 ↑)';
    explain = '원자가 띠와 전도 띠가 겹쳐(E_g = 0) 페르미 준위(E_F) 부근에 빈 상태가 연속으로 존재합니다. 온도가 오르면 격자 진동(포논) 산란이 커져 전도도가 감소합니다.';
  } else if (bandPreset === 'ntype') {
    badge = 'n형 반도체 (15족 P 도핑)';
    carrier = '다수 운반자: 전자(e⁻)';
    trend = '낮은 에너지로 쉽게 전도띠 들뜸';
    explain = '전도띠 바로 아래(ΔE ≈ 0.05 eV)에 주개 준위(Donor Level)가 형성되어 페르미 준위(E_F)가 위쪽으로 이동합니다. 상온에서도 많은 전자가 전도띠로 들뜹니다.';
  } else if (bandPreset === 'ptype') {
    badge = 'p형 반도체 (13족 B 도핑)';
    carrier = '다수 운반자: 양공(h⁺)';
    trend = '원자가 띠의 양공 이동으로 전도';
    explain = '원자가 띠 바로 위(ΔE ≈ 0.05 eV)에 받개 준위(Acceptor Level)가 형성되어 페르미 준위(E_F)가 아래쪽으로 이동합니다. 원자가 띠 전자가 받개 준위로 올라가며 양공을 남깁니다.';
  } else if (eg >= 4.0 || bandPreset === 'insulator') {
    badge = '부도체 (큰 띠 간격)';
    carrier = '운반자 거의 없음';
    trend = '상온 전도도 극히 낮음';
    explain = `띠 간격 E_g = ${eg.toFixed(1)} eV가 열에너지(k_B T ≈ 0.026 eV)에 비해 너무 커서 전자가 전도 띠로 거의 넘어갈 수 없습니다.`;
  } else {
    badge = '진성 반도체';
    carrier = '전자(e⁻) = 양공(h⁺)';
    trend = '온도 상승 시 지수적 증가 (σ ↑)';
    explain = `페르미 준위(E_F)가 띠 간격의 정중앙에 위치하며, 온도 T가 높아질수록 exp(-E_g / 2k_B T)에 비례해 전도 띠로 들뜨는 전자와 원자가 띠 양공 수가 급증합니다.`;
  }

  document.getElementById('bandTypeBadge').textContent = badge;
  document.getElementById('bandCarrierVal').textContent = carrier;
  document.getElementById('bandCondTrendVal').textContent = trend;
  document.getElementById('bandExplain').textContent = explain;

  const gapPx = Math.min(130, Math.round(eg * 22));
  const vbTop = 165 + Math.round(gapPx / 2);
  const cbBottom = 165 - Math.round(gapPx / 2);
  let efY = 165;
  if (bandPreset === 'ntype') efY = cbBottom + 12;
  if (bandPreset === 'ptype') efY = vbTop - 12;

  const excitedCount = eg === 0 ? 8 : Math.min(8, Math.max(0, Math.round((temp / 150) / Math.max(0.4, eg))));

  let svg = `
        <line x1="60" y1="25" x2="60" y2="295" stroke="#64748B" stroke-width="1.5" />
        <text x="68" y="34" font-size="11" font-weight="700" fill="#475569">에너지 (E)</text>

        <rect x="130" y="45" width="240" height="${Math.max(25, cbBottom - 45)}" rx="8" fill="#E0F2FE" stroke="#0284C7" stroke-width="2" />
        <text x="250" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#0369A1">전도 띠 (Conduction Band)</text>

        <rect x="130" y="${vbTop}" width="240" height="${285 - vbTop}" rx="8" fill="#0F766E" fill-opacity="0.22" stroke="#0F766E" stroke-width="2" />
        <text x="250" y="${Math.min(272, vbTop + 26)}" text-anchor="middle" font-size="12" font-weight="700" fill="#0F766E">원자가 띠 (Valence Band · 전자 점유)</text>
      `;

  if (gapPx > 6) {
    svg += `
          <line x1="395" y1="${cbBottom}" x2="395" y2="${vbTop}" stroke="#DC2626" stroke-width="2" />
          <text x="405" y="${(cbBottom + vbTop) / 2 + 4}" font-size="11" font-weight="700" fill="#DC2626">E_g = ${eg.toFixed(1)} eV</text>
        `;
  }

  if (bandPreset === 'ntype') {
    svg += `
          <line x1="145" y1="${cbBottom + 18}" x2="355" y2="${cbBottom + 18}" stroke="#D97706" stroke-width="2" stroke-dasharray="5,3" />
          <text x="250" y="${cbBottom + 14}" text-anchor="middle" font-size="10" font-weight="700" fill="#B45309">주개 준위 (Donor Level)</text>
        `;
  }
  if (bandPreset === 'ptype') {
    svg += `
          <line x1="145" y1="${vbTop - 18}" x2="355" y2="${vbTop - 18}" stroke="#7C3AED" stroke-width="2" stroke-dasharray="5,3" />
          <text x="250" y="${vbTop - 22}" text-anchor="middle" font-size="10" font-weight="700" fill="#6D28D9">받개 준위 (Acceptor Level)</text>
        `;
  }

  svg += `
        <line x1="115" y1="${efY}" x2="385" y2="${efY}" stroke="#0F172A" stroke-width="1.8" stroke-dasharray="6,3" />
        <text x="110" y="${efY + 4}" text-anchor="end" font-size="11" font-weight="700" fill="#0F172A">E_F</text>
      `;

  for (let i = 0; i < excitedCount; i++) {
    const cx = 155 + i * 26;
    svg += `
          <circle cx="${cx}" cy="${cbBottom - 12}" r="4.5" fill="#DC2626" />
          <circle cx="${cx}" cy="${vbTop + 12}" r="4.5" fill="#FFFFFF" stroke="#0F766E" stroke-width="1.5" />
        `;
  }

  document.getElementById('bandSvg').innerHTML = svg;
}

export {
  renderLab8Lattice,
  updateLab8Band,
  setLab8Mode,
  setLatticeType,
  setBandPreset,
};
