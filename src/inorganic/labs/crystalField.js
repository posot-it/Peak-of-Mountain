import { currentLabId } from '../lobby.js';

/* ==========================================================================
   제2실: 결정장 이론과 얀-텔러 효과 · 3D d-오비탈 뷰어 (Ch. 10)
========================================================================== */
let cftState = { geom: 'Oh', dCount: 6, spin: 'high', orb: 'dz2', rotX: 0.35, rotY: 0.45 };

function initLab2Drag() {
  const svg = document.getElementById('cft3dOrbSvg');
  let dragging = false, lx = 0, ly = 0;
  svg.addEventListener('mousedown', e => { dragging = true; lx = e.clientX; ly = e.clientY; });
  window.addEventListener('mouseup', () => dragging = false);
  window.addEventListener('mousemove', e => {
    if (!dragging || currentLabId !== 2) return;
    cftState.rotY += (e.clientX - lx) * 0.015;
    cftState.rotX += (e.clientY - ly) * 0.015;
    lx = e.clientX; ly = e.clientY;
    renderCft3dOrbital();
  });
}

function applyCftPreset(key) {
  const map = {
    Cu_d9: { geom: 'JT_elong', d: 9, spin: 'high', orb: 'dz2' },
    Cr_d4: { geom: 'JT_elong', d: 4, spin: 'high', orb: 'dz2' },
    Co_d7: { geom: 'JT_elong', d: 7, spin: 'low', orb: 'dz2' },
    Fe_d5: { geom: 'Oh', d: 5, spin: 'high', orb: 'dx2y2' },
    Pt_d8: { geom: 'D4h', d: 8, spin: 'low', orb: 'dx2y2' }
  }[key];
  document.getElementById('cftDCount').value = map.d;
  cftState.spin = map.spin;
  selectCftOrbital(map.orb);
  setCftSpin(map.spin);
  setCftGeom(map.geom);
}

function selectCftOrbital(orb) {
  cftState.orb = orb;
  document.querySelectorAll('.cft-orb-btn').forEach(b => {
    b.className = b.dataset.orb === orb
      ? 'cft-orb-btn px-2 py-1 rounded-md text-[11px] font-mono-num font-bold btn-teal'
      : 'cft-orb-btn px-2 py-1 rounded-md text-[11px] font-mono-num font-bold bg-white border border-slate-200 text-slate-700';
  });
  const notes = {
    dz2: 'd_z² 오비탈은 ±z 축 방향 리간드(L_z)와 정면 반발하므로 z-축 신장(r_ax > r_eq) 시 에너지가 크게 안정화됩니다.',
    dx2y2: 'd_x²-y² 오비탈은 xy 평면의 ±x, ±y 축 리간드(L_eq)와 정면 충돌하여 가장 높은 에너지를 가집니다.',
    dxy: 'd_xy 로브는 x축과 y축 사이(45°)를 향하므로 축 위 리간드를 피해 t₂g 준위에 놓입니다.',
    dxz: 'd_xz 로브는 xz 평면의 축 사이를 향하며, z-축 신장 시 d_xy보다 에너지가 낮아집니다.',
    dyz: 'd_yz 로브는 yz 평면의 축 사이를 향하며 d_xz와 축퇴(이중 축퇴 e_g)를 이룹니다.'
  };
  document.getElementById('cftOrbitalNote').textContent = notes[orb];
  renderCft3dOrbital();
}

function setCftGeom(g) {
  cftState.geom = g;
  document.querySelectorAll('.cft-geom-btn').forEach(btn => {
    btn.className = btn.dataset.cftGeom === g
      ? 'cft-geom-btn px-2.5 py-2 rounded-lg text-xs font-semibold btn-teal'
      : 'cft-geom-btn px-2.5 py-2 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700';
  });
  updateLab2();
  renderCft3dOrbital();
}

function setCftSpin(s) {
  cftState.spin = s;
  document.getElementById('cftHighBtn').className = s === 'high'
    ? 'px-2.5 py-1 rounded-md text-xs font-semibold bg-white text-teal-800 shadow-sm'
    : 'px-2.5 py-1 rounded-md text-xs font-semibold text-slate-600';
  document.getElementById('cftLowBtn').className = s === 'low'
    ? 'px-2.5 py-1 rounded-md text-xs font-semibold bg-white text-teal-800 shadow-sm'
    : 'px-2.5 py-1 rounded-md text-xs font-semibold text-slate-600';
  updateLab2();
}

function updateLab2() {
  const d = Number(document.getElementById('cftDCount').value);
  cftState.dCount = d;
  document.getElementById('cftDCountVal').textContent = `d${d}`;

  const g = cftState.geom;
  const isLow = cftState.spin === 'low' && g !== 'Td';
  document.getElementById('cftConfigLabel').textContent = `d${d} · ${g === 'Td' ? '사면체 (약한 장)' : (isLow ? '저스핀' : '고스핀')}`;

  let levels = [];
  let cfseText = '';
  let unpaired = 0;
  let explain = '';

  if (g === 'Oh') {
    levels = [
      { name: 'dz²', y: 82, x: 340 },
      { name: 'dx²-y²', y: 82, x: 430 },
      { name: 'dxy', y: 205, x: 305 },
      { name: 'dxz', y: 205, x: 385 },
      { name: 'dyz', y: 205, x: 465 }
    ];
    let t2g = 0, eg = 0;
    if (isLow) { t2g = Math.min(d, 6); eg = Math.max(0, d - 6); }
    else {
      if (d <= 3) { t2g = d; eg = 0; }
      else if (d <= 5) { t2g = 3; eg = d - 3; }
      else if (d <= 8) { t2g = 3 + (d - 5); eg = 2; }
      else { t2g = 6; eg = d - 6; }
    }
    const cfse = (-0.4 * t2g + 0.6 * eg).toFixed(2);
    cfseText = `${cfse} Δₒ`;
    unpaired = (t2g <= 3 ? t2g : 6 - t2g) + (eg <= 2 ? eg : 4 - eg);
    const jtStrong = (eg === 1 || eg === 3);
    const jtWeak = (t2g === 1 || t2g === 2 || t2g === 4 || t2g === 5);
    explain = jtStrong
      ? `e_g 궤도함수(${eg}개 전자)가 비대칭 점유되어 강한 얀-텔러(Jahn-Teller) 뒤틀림이 발생합니다! (예: Cu²⁺ d⁹, 고스핀 Cr²⁺ d⁴)`
      : (jtWeak ? `t₂g 궤도함수(${t2g}개 전자)가 비대칭 점유되어 약한 얀-텔러 뒤틀림이 가능합니다.` : `t₂g(${t2g})와 e_g(${eg})가 대칭 점유되어 얀-텔러 뒤틀림이 없는 정팔면체입니다.`);
  } else if (g === 'Td') {
    levels = [
      { name: 'dxy', y: 105, x: 305 },
      { name: 'dxz', y: 105, x: 385 },
      { name: 'dyz', y: 105, x: 465 },
      { name: 'dz²', y: 192, x: 340 },
      { name: 'dx²-y²', y: 192, x: 430 }
    ];
    let eCount = d <= 2 ? d : (d <= 5 ? 2 : (d <= 7 ? 2 + (d - 5) : 4));
    let t2Count = d - eCount;
    const cfse = (-0.6 * eCount + 0.4 * t2Count).toFixed(2);
    cfseText = `${cfse} Δ_t`;
    unpaired = (eCount <= 2 ? eCount : 4 - eCount) + (t2Count <= 3 ? t2Count : 6 - t2Count);
    explain = `사면체 장에서는 t₂가 e보다 높고 Δ_t ≈ (4/9)Δₒ로 작아 거의 항상 고스핀 착물을 형성합니다.`;
  } else if (g === 'JT_elong') {
    levels = [
      { name: 'dx²-y²', y: 60, x: 390 },
      { name: 'dz²', y: 112, x: 390 },
      { name: 'dxy', y: 185, x: 390 },
      { name: 'dxz', y: 225, x: 345 },
      { name: 'dyz', y: 225, x: 435 }
    ];
    cfseText = `CFSE + ΔE_JT`;
    unpaired = d <= 5 ? d : 10 - d;
    explain = `z-축 신장(r_ax > r_eq): z 성분을 갖는 dz², dxz, dyz가 안정화되어 d⁹·고스핀 d⁴·저스핀 d⁷에서 추가 안정화 에너지(ΔE_JT)를 얻습니다.`;
  } else if (g === 'JT_comp') {
    levels = [
      { name: 'dz²', y: 60, x: 390 },
      { name: 'dx²-y²', y: 112, x: 390 },
      { name: 'dxz', y: 185, x: 345 },
      { name: 'dyz', y: 185, x: 435 },
      { name: 'dxy', y: 225, x: 390 }
    ];
    cfseText = `CFSE + ΔE_JT`;
    unpaired = d <= 5 ? d : 10 - d;
    explain = `z-축 압축(r_ax < r_eq): ±z 방향 리간드가 가까워져 dz²가 dx²-y²보다 높아지고, xy 평면의 dxy가 가장 낮아집니다.`;
  } else {
    levels = [
      { name: 'dx²-y²', y: 48, x: 390 },
      { name: 'dxy', y: 132, x: 390 },
      { name: 'dz²', y: 188, x: 390 },
      { name: 'dxz', y: 230, x: 345 },
      { name: 'dyz', y: 230, x: 435 }
    ];
    cfseText = `D₄ₕ 저스핀`;
    unpaired = d === 8 ? 0 : (d <= 5 ? d : 10 - d);
    explain = `사각평면(D₄ₕ)에서는 dx²-y²가 매우 높아져 d⁸ 금속 이온(Pt²⁺, Pd²⁺, Ni²⁺ 강한 장)이 반자성 저스핀 착물을 만듭니다.`;
  }

  const mu = Math.sqrt(unpaired * (unpaired + 2)).toFixed(2);
  document.getElementById('cftCfseVal').textContent = cfseText;
  document.getElementById('cftUnpairedVal').textContent = `${unpaired}개`;
  document.getElementById('cftMuVal').textContent = `${mu} BM`;
  document.getElementById('cftExplain').textContent = explain;

  let svg = `
        <line x1="45" y1="24" x2="45" y2="270" stroke="#64748B" stroke-width="1.5" />
        <polygon points="45,18 40,28 50,28" fill="#64748B" />
        <text x="54" y="30" font-size="11" font-weight="700" fill="#475569">에너지 (E)</text>

        <line x1="75" y1="152" x2="520" y2="152" stroke="#CBD5E1" stroke-dasharray="4,4" />
        <line x1="85" y1="152" x2="210" y2="152" stroke="#0F766E" stroke-width="2.5" />
        <text x="147" y="140" text-anchor="middle" font-size="11" font-weight="700" fill="#0F766E">구형 대칭장 (5개 축퇴)</text>
      `;

  const sortedIdx = levels.map((lv, i) => ({ ...lv, i })).sort((a, b) => b.y - a.y);
  const occ = new Array(5).fill(0);
  if (isLow || g === 'D4h') {
    let rem = d;
    for (const item of sortedIdx) {
      const add = Math.min(2, rem);
      occ[item.i] = add;
      rem -= add;
    }
  } else {
    let rem = d;
    const groups = [];
    sortedIdx.forEach(item => {
      const last = groups[groups.length - 1];
      if (last && Math.abs(last[0].y - item.y) < 5) last.push(item);
      else groups.push([item]);
    });
    for (const grp of groups) {
      for (const item of grp) { if (rem > 0) { occ[item.i]++; rem--; } }
      for (const item of grp) { if (rem > 0) { occ[item.i]++; rem--; } }
    }
  }

  levels.forEach((lv, i) => {
    svg += `
          <line x1="210" y1="152" x2="${lv.x - 28}" y2="${lv.y}" stroke="#CBD5E1" stroke-width="1" stroke-dasharray="3,3" />
          <line x1="${lv.x - 28}" y1="${lv.y}" x2="${lv.x + 28}" y2="${lv.y}" stroke="#0F172A" stroke-width="2.5" />
          <text x="${lv.x}" y="${lv.y + 15}" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">${lv.name}</text>
        `;
    if (occ[i] >= 1) svg += `<text x="${lv.x - 10}" y="${lv.y - 5}" text-anchor="middle" font-size="14" font-weight="700" fill="#0F766E">↑</text>`;
    if (occ[i] >= 2) svg += `<text x="${lv.x + 10}" y="${lv.y - 5}" text-anchor="middle" font-size="14" font-weight="700" fill="#DC2626">↓</text>`;
  });

  document.getElementById('cftSvg').innerHTML = svg;
}

function renderCft3dOrbital() {
  const proj = (x, y, z) => {
    const cy = Math.cos(cftState.rotY), sy = Math.sin(cftState.rotY);
    const x1 = x * cy - z * sy, z1 = x * sy + z * cy;
    const cx = Math.cos(cftState.rotX), sx = Math.sin(cftState.rotX);
    const y2 = y * cx - z1 * sx;
    return { px: 105 + x1, py: 78 + y2 };
  };

  const g = cftState.geom;
  const zDist = g === 'JT_elong' ? 62 : (g === 'JT_comp' ? 34 : 48);
  const eqDist = 48;

  const xP = proj(58, 0, 0), xN = proj(-58, 0, 0);
  const yP = proj(0, 0, 58), yN = proj(0, 0, -58);
  const zP = proj(0, -64, 0), zN = proj(0, 64, 0);

  let svg = `
        <line x1="${xN.px}" y1="${xN.py}" x2="${xP.px}" y2="${xP.py}" stroke="#CBD5E1" stroke-width="1" />
        <line x1="${yN.px}" y1="${yN.py}" x2="${yP.px}" y2="${yP.py}" stroke="#CBD5E1" stroke-width="1" />
        <line x1="${zN.px}" y1="${zN.py}" x2="${zP.px}" y2="${zP.py}" stroke="#CBD5E1" stroke-width="1" />
        <text x="${zP.px + 5}" y="${zP.py + 3}" font-size="9" font-weight="700" fill="#64748B">z</text>
        <text x="${xP.px + 4}" y="${xP.py + 3}" font-size="9" font-weight="700" fill="#64748B">x</text>
      `;

  // d-오비탈 로브 좌표
  const orb = cftState.orb;
  let lobes = [];
  if (orb === 'dz2') {
    lobes = [
      { x: 0, y: -26, z: 0, r: 15, phase: '+' },
      { x: 0, y: 26, z: 0, r: 15, phase: '+' },
      { x: 18, y: 0, z: 0, r: 8, phase: '-' },
      { x: -18, y: 0, z: 0, r: 8, phase: '-' }
    ];
  } else if (orb === 'dx2y2') {
    lobes = [
      { x: 26, y: 0, z: 0, r: 14, phase: '+' },
      { x: -26, y: 0, z: 0, r: 14, phase: '+' },
      { x: 0, y: 0, z: 26, r: 14, phase: '-' },
      { x: 0, y: 0, z: -26, r: 14, phase: '-' }
    ];
  } else if (orb === 'dxy') {
    lobes = [
      { x: 20, y: 0, z: 20, r: 13, phase: '+' },
      { x: -20, y: 0, z: -20, r: 13, phase: '+' },
      { x: 20, y: 0, z: -20, r: 13, phase: '-' },
      { x: -20, y: 0, z: 20, r: 13, phase: '-' }
    ];
  } else if (orb === 'dxz') {
    lobes = [
      { x: 20, y: -20, z: 0, r: 13, phase: '+' },
      { x: -20, y: 20, z: 0, r: 13, phase: '+' },
      { x: 20, y: 20, z: 0, r: 13, phase: '-' },
      { x: -20, y: -20, z: 0, r: 13, phase: '-' }
    ];
  } else {
    lobes = [
      { x: 0, y: -20, z: 20, r: 13, phase: '+' },
      { x: 0, y: 20, z: -20, r: 13, phase: '+' },
      { x: 0, y: 20, z: 20, r: 13, phase: '-' },
      { x: 0, y: -20, z: -20, r: 13, phase: '-' }
    ];
  }

  lobes.forEach(lb => {
    const p = proj(lb.x, lb.y, lb.z);
    const col = lb.phase === '+' ? '#0F766E' : '#0284C7';
    svg += `<circle cx="${p.px}" cy="${p.py}" r="${lb.r}" fill="${col}" fill-opacity="0.32" stroke="${col}" stroke-width="1.5" />`;
  });

  // 리간드 위치
  let ligands = [];
  if (g === 'Td') {
    ligands = [
      { x: 30, y: -30, z: 30, lbl: 'L' },
      { x: -30, y: -30, z: -30, lbl: 'L' },
      { x: 30, y: 30, z: -30, lbl: 'L' },
      { x: -30, y: 30, z: 30, lbl: 'L' }
    ];
  } else {
    ligands = [
      { x: eqDist, y: 0, z: 0, lbl: 'L_eq' },
      { x: -eqDist, y: 0, z: 0, lbl: 'L_eq' },
      { x: 0, y: 0, z: eqDist, lbl: 'L_eq' },
      { x: 0, y: 0, z: -eqDist, lbl: 'L_eq' }
    ];
    if (g !== 'D4h') {
      ligands.push({ x: 0, y: -zDist, z: 0, lbl: 'L_z' }, { x: 0, y: zDist, z: 0, lbl: 'L_z' });
    }
  }

  ligands.forEach(lg => {
    const p = proj(lg.x, lg.y, lg.z);
    const isZ = lg.lbl === 'L_z';
    svg += `
          <circle cx="${p.px}" cy="${p.py}" r="6.5" fill="${isZ ? '#DC2626' : '#D97706'}" stroke="#FFF" stroke-width="1" />
          <text x="${p.px + 8}" y="${p.py + 3}" font-size="8" font-weight="700" fill="${isZ ? '#DC2626' : '#B45309'}">${lg.lbl}</text>
        `;
  });

  svg += `<circle cx="105" cy="78" r="6" fill="#0F172A" />`;
  document.getElementById('cft3dOrbSvg').innerHTML = svg;
}

export {
  updateLab2,
  renderCft3dOrbital,
  initLab2Drag,
  selectCftOrbital,
  applyCftPreset,
  setCftGeom,
  setCftSpin,
};
