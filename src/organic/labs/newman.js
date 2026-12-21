// -------------------------------------------------------------------------
// 1-A. 뉴먼 투영식 & 회전 위치에너지 엔진
// -------------------------------------------------------------------------
function setDihedral(deg) {
  document.getElementById('dihedralSlider').value = deg;
  updateNewman();
}

function updateNewman() {
  const mol = document.getElementById('newmanMolSelect').value;
  const theta = parseInt(document.getElementById('dihedralSlider').value);
  document.getElementById('dihedralVal').textContent = `${theta}°`;

  const rad = (theta * Math.PI) / 180;
  let energy = 0;
  let name = '';
  let strain = '';
  let desc = '';

  if (mol === 'ethane') {
    energy = 6.0 * (1 + Math.cos(3 * rad));
    const mod = theta % 120;
    if (mod < 15 || mod > 105) {
      name = 'Eclipsed (가리움 형태)';
      strain = '비틀림 무리 (Torsional Strain · 12 kJ/mol)';
      desc = '앞뒤 C–H 결합 전자쌍이 나란히 겹쳐 결합 전자쌍 반발이 최대가 됩니다.';
    } else {
      name = 'Staggered (엇갈린 형태)';
      strain = '없음 (0.0 kJ/mol · 최저 에너지)';
      desc = 'C–H 결합이 60° 간격으로 엇갈려 초공액(σ → σ*) 안정화가 최대입니다.';
    }
  } else if (mol === 'butane') {
    energy = 3.8 + 4.4 * Math.cos(rad) + 5.2 * Math.cos(2 * rad) + 5.6 * Math.cos(3 * rad);
    energy = Math.max(0, energy);
    const norm = theta > 180 ? 360 - theta : theta;
    if (norm < 20) {
      name = 'Syn-Periplanar (완전 가리움)';
      strain = '입체 무리 + 비틀림 무리 (~19 kJ/mol)';
      desc = '부피가 큰 두 메틸기(-CH₃)가 정면으로 충돌하여 회전 장벽의 최고점에 도달합니다.';
    } else if (Math.abs(norm - 60) < 22) {
      name = 'Gauche (고슈 엇갈린 형태)';
      strain = '고슈 입체 무리 (~3.8 kJ/mol)';
      desc = '결합은 엇갈려 있으나 두 메틸기가 60°로 가까워 반데르발스 반발이 존재합니다.';
    } else if (Math.abs(norm - 120) < 22) {
      name = 'Eclipsed (일반 가리움 형태)';
      strain = '비틀림 + H/CH₃ 입체 무리 (~16 kJ/mol)';
      desc = '메틸기와 수소가 서로 가려지는 국소 에너지 극대점입니다.';
    } else {
      name = 'Anti-Periplanar (안티 엇갈린 형태)';
      strain = '없음 (0.0 kJ/mol · 전역 최저점)';
      desc = '두 메틸기가 180° 정반대에 놓여 입체 무리와 비틀림 무리가 모두 없는 가장 안정한 형태입니다.';
    }
  } else {
    // 1,2-dichloroethane
    energy = 4.5 + 3.8 * Math.cos(rad) + 4.8 * Math.cos(2 * rad) + 5.0 * Math.cos(3 * rad);
    energy = Math.max(0, energy);
    const norm = theta > 180 ? 360 - theta : theta;
    name = norm < 25 ? 'Syn 가리움 (쌍극자 반발 최대)' : Math.abs(norm - 60) < 25 ? 'Gauche (극성 용매에서 안정화)' : 'Anti (무극성 기체상 최안정)';
    strain = '쌍극자-쌍극자 반발 + 입체 무리';
    desc = '두 C–Cl 극성 결합의 쌍극자 반발 때문에 Anti가 가장 안정하지만, 극성 용매에서는 분자 쌍극자 모멘트가 큰 Gauche 비율이 증가합니다.';
  }

  document.getElementById('conformerName').textContent = name;
  document.getElementById('conformerEnergy').textContent = `${energy.toFixed(1)} kJ/mol`;
  document.getElementById('conformerStrainType').textContent = strain;
  document.getElementById('conformerDesc').textContent = desc;

  // 뉴먼 SVG 그리기
  const svg = document.getElementById('newmanSvg');
  const cx = 150, cy = 150, r = 56;
  const topGroup = mol === 'ethane' ? 'H' : mol === 'butane' ? 'CH₃' : 'Cl';
  const frontAngles = [-90, 30, 150];
  const rearAngles = [-90 + theta, 30 + theta, 150 + theta];

  let rearHtml = '';
  rearAngles.forEach((ang, idx) => {
    const aRad = (ang * Math.PI) / 180;
    const x1 = cx + r * Math.cos(aRad);
    const y1 = cy + r * Math.sin(aRad);
    const x2 = cx + 106 * Math.cos(aRad);
    const y2 = cy + 106 * Math.sin(aRad);
    const lbl = idx === 0 ? topGroup : 'H';
    const isBulky = idx === 0 && mol !== 'ethane';
    rearHtml += `
          <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#64748B" stroke-width="3" stroke-linecap="round" />
          <text x="${cx + 123 * Math.cos(aRad)}" y="${cy + 123 * Math.sin(aRad) + 4}" text-anchor="middle" font-size="12" font-weight="800" fill="${isBulky ? '#B45309' : '#475569'}">${lbl}</text>
        `;
  });

  let frontHtml = '';
  frontAngles.forEach((ang, idx) => {
    const aRad = (ang * Math.PI) / 180;
    const x2 = cx + 92 * Math.cos(aRad);
    const y2 = cy + 92 * Math.sin(aRad);
    const lbl = idx === 0 ? topGroup : 'H';
    const isBulky = idx === 0 && mol !== 'ethane';
    frontHtml += `
          <line x1="${cx}" y1="${cy}" x2="${x2}" y2="${y2}" stroke="#0F172A" stroke-width="3.5" stroke-linecap="round" />
          <text x="${cx + 110 * Math.cos(aRad)}" y="${cy + 110 * Math.sin(aRad) + 4}" text-anchor="middle" font-size="12.5" font-weight="800" fill="${isBulky ? '#0F766E' : '#0F172A'}">${lbl}</text>
        `;
  });

  const normTheta = theta > 180 ? 360 - theta : theta;
  const stericArc = (mol !== 'ethane' && normTheta <= 70)
    ? `<circle cx="${cx}" cy="${cy - 88}" r="22" fill="rgba(225,29,72,0.12)" stroke="#E11D48" stroke-width="1.5" stroke-dasharray="3,2" />`
    : '';

  svg.innerHTML = `
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="#FFFFFF" stroke="#94A3B8" stroke-width="3" />
        ${rearHtml}
        ${frontHtml}
        <circle cx="${cx}" cy="${cy}" r="5" fill="#0F766E" />
        ${stericArc}
      `;

  // 에너지 곡선 SVG 그리기
  const eSvg = document.getElementById('newmanEnergySvg');
  const padL = 36, padR = 16, topY = 25, botY = 215;
  const w = 320 - padL - padR;
  const h = botY - topY;
  let pts = [];
  for (let d = 0; d <= 360; d += 5) {
    const rD = (d * Math.PI) / 180;
    let eVal = mol === 'ethane'
      ? 6.0 * (1 + Math.cos(3 * rD))
      : Math.max(0, 3.8 + 4.4 * Math.cos(rD) + 5.2 * Math.cos(2 * rD) + 5.6 * Math.cos(3 * rD));
    const px = padL + (d / 360) * w;
    const py = botY - (eVal / 22) * h;
    pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
  }
  const curX = padL + (theta / 360) * w;
  const curY = botY - (energy / 22) * h;

  eSvg.innerHTML = `
        <line x1="${padL}" y1="${topY}" x2="${padL}" y2="${botY}" stroke="#CBD5E1" stroke-width="1.5" />
        <line x1="${padL}" y1="${botY}" x2="${padL + w}" y2="${botY}" stroke="#CBD5E1" stroke-width="1.5" />
        <polyline fill="none" stroke="#0F766E" stroke-width="2.5" points="${pts.join(' ')}" />
        <line x1="${curX}" y1="${topY}" x2="${curX}" y2="${botY}" stroke="#D97706" stroke-width="1.5" stroke-dasharray="3,3" />
        <circle cx="${curX}" cy="${curY}" r="6" fill="#D97706" stroke="#FFFFFF" stroke-width="2" />
        <text x="${padL}" y="${botY + 18}" font-size="9.5" fill="#64748B">0°</text>
        <text x="${padL + w * 0.5}" y="${botY + 18}" text-anchor="middle" font-size="9.5" fill="#64748B">180° (Anti)</text>
        <text x="${padL + w}" y="${botY + 18}" text-anchor="end" font-size="9.5" fill="#64748B">360°</text>
      `;
}

export { updateNewman, setDihedral };
