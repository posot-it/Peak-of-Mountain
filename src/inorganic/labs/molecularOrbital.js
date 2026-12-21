import { MO_SPECIES } from '../data/molecularOrbital.js';

/* ==========================================================================
   제5실: 이원자 분자 오비탈(MO) & s-p 섞임 실험실 (Ch. 5)
========================================================================== */

let moState = { idx: 4, spGap: 11.5 };

function initLab5Buttons() {
  const homoWrap = document.getElementById('moHomoBtns');
  const heteroWrap = document.getElementById('moHeteroBtns');
  homoWrap.innerHTML = MO_SPECIES.map((s, i) => s.cat === 'homo' ? `
        <button onclick="selectMoSpecies(${i})" data-mo-idx="${i}" class="mo-sp-btn py-1.5 px-2 rounded-lg text-xs font-mono-num font-bold border transition ${i === moState.idx ? 'btn-teal border-teal-700' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'}">
          ${s.label}
        </button>
      ` : '').join('');

  heteroWrap.innerHTML = MO_SPECIES.map((s, i) => s.cat === 'hetero' ? `
        <button onclick="selectMoSpecies(${i})" data-mo-idx="${i}" class="mo-sp-btn py-1.5 px-2 rounded-lg text-xs font-mono-num font-bold border transition ${i === moState.idx ? 'btn-teal border-teal-700' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'}">
          ${s.label}
        </button>
      ` : '').join('');
}

function selectMoSpecies(idx) {
  moState.idx = idx;
  moState.spGap = MO_SPECIES[idx].spGap;
  document.getElementById('moSpSlider').value = moState.spGap;
  document.querySelectorAll('.mo-sp-btn').forEach(btn => {
    const active = Number(btn.dataset.moIdx) === idx;
    btn.className = active
      ? 'mo-sp-btn py-1.5 px-2 rounded-lg text-xs font-mono-num font-bold border btn-teal border-teal-700 transition'
      : 'mo-sp-btn py-1.5 px-2 rounded-lg text-xs font-mono-num font-bold border bg-white border-slate-200 text-slate-700 hover:bg-slate-50 transition';
  });
  renderLab5();
}

function updateLab5FromSlider() {
  moState.spGap = Number(document.getElementById('moSpSlider').value);
  renderLab5();
}

function renderLab5() {
  const sp = MO_SPECIES[moState.idx];
  const gap = moState.spGap;
  const mixed = gap < 15.0;

  document.getElementById('moSpGapLabel').textContent = `${gap.toFixed(1)} eV (${mixed ? '섞임 큼' : '섞임 작음'})`;
  document.getElementById('moOrderBadge').textContent = mixed ? 'π₂p < σ₂p (N₂형 역전)' : 'σ₂p < π₂p (O₂형 정상)';

  const pi2pY = 188;
  const sigma2pY = Math.round(145 + (gap - 5) * 3.8);

  const moLevels = [
    { id: 's2s', name: 'σ₂s', y: 332, deg: 1, bond: true },
    { id: 's2s_star', name: 'σ*₂s', y: 278, deg: 1, bond: false },
    ...(mixed
      ? [
          { id: 'pi2p', name: 'π₂p', y: pi2pY, deg: 2, bond: true },
          { id: 's2p', name: 'σ₂p', y: sigma2pY, deg: 1, bond: true }
        ]
      : [
          { id: 's2p', name: 'σ₂p', y: sigma2pY, deg: 1, bond: true },
          { id: 'pi2p', name: 'π₂p', y: pi2pY, deg: 2, bond: true }
        ]),
    { id: 'pi2p_star', name: 'π*₂p', y: 105, deg: 2, bond: false },
    { id: 's2p_star', name: 'σ*₂p', y: 52, deg: 1, bond: false }
  ];

  let rem = sp.valElec;
  let bondingE = 0, antibondingE = 0, unpaired = 0;
  let homoIdx = -1, lumoIdx = -1;
  const configParts = [];

  moLevels.forEach((lv, idx) => {
    const cap = lv.deg * 2;
    const fill = Math.min(cap, rem);
    rem -= fill;
    lv.fill = fill;
    if (fill > 0) {
      homoIdx = idx;
      if (lv.bond) bondingE += fill;
      else antibondingE += fill;
      const up = fill <= lv.deg ? fill : (cap - fill);
      unpaired += up;
      configParts.push(`(${lv.name})${fill}`);
    } else if (lumoIdx === -1) {
      lumoIdx = idx;
    }
  });

  const bo = ((bondingE - antibondingE) / 2).toFixed(1);
  document.getElementById('moBoVal').textContent = bo;
  document.getElementById('moUnpairedVal').textContent = `${unpaired}개`;
  document.getElementById('moMagVal').textContent = unpaired > 0 ? '상자성' : '반자성';
  document.getElementById('moConfigStr').textContent = `전자 배치: ${configParts.join(' ')}`;
  document.getElementById('moExplain').textContent = sp.desc;

  const leftShift = sp.hetero ? -14 : 0;
  const rightShift = sp.hetero ? 18 : 0;
  const leftLabel = sp.hetero ? sp.leftAtom : sp.label.replace('₂', '');
  const rightLabel = sp.hetero ? sp.rightAtom : sp.label.replace('₂', '');

  let svg = `
        <line x1="36" y1="22" x2="36" y2="365" stroke="#64748B" stroke-width="1.5" />
        <text x="44" y="32" font-size="11" font-weight="700" fill="#475569">E</text>

        <text x="105" y="26" text-anchor="middle" font-size="12" font-weight="700" fill="#0284C7">AO (${leftLabel})</text>
        <text x="290" y="26" text-anchor="middle" font-size="12" font-weight="700" fill="#0F766E">MO (${sp.label})</text>
        <text x="475" y="26" text-anchor="middle" font-size="12" font-weight="700" fill="#D97706">AO (${rightLabel})</text>

        <line x1="70" y1="${145 + leftShift}" x2="140" y2="${145 + leftShift}" stroke="#0284C7" stroke-width="2" />
        <text x="105" y="${138 + leftShift}" text-anchor="middle" font-size="10" font-weight="700" fill="#0284C7">2p</text>
        <line x1="70" y1="${305 + leftShift}" x2="140" y2="${305 + leftShift}" stroke="#0284C7" stroke-width="2" />
        <text x="105" y="${320 + leftShift}" text-anchor="middle" font-size="10" font-weight="700" fill="#0284C7">2s</text>

        <line x1="440" y1="${145 + rightShift}" x2="510" y2="${145 + rightShift}" stroke="#D97706" stroke-width="2" />
        <text x="475" y="${138 + rightShift}" text-anchor="middle" font-size="10" font-weight="700" fill="#D97706">2p</text>
        <line x1="440" y1="${305 + rightShift}" x2="510" y2="${305 + rightShift}" stroke="#D97706" stroke-width="2" />
        <text x="475" y="${320 + rightShift}" text-anchor="middle" font-size="10" font-weight="700" fill="#D97706">2s</text>
      `;

  moLevels.forEach((lv, idx) => {
    const is2s = lv.id.includes('2s');
    const lAnchorY = is2s ? (305 + leftShift) : (145 + leftShift);
    const rAnchorY = is2s ? (305 + rightShift) : (145 + rightShift);

    const slots = lv.deg === 1 ? [290] : [252, 328];
    const leftEdge = slots[0] - 24;
    const rightEdge = slots[slots.length - 1] + 24;

    svg += `
          <line x1="140" y1="${lAnchorY}" x2="${leftEdge}" y2="${lv.y}" stroke="#CBD5E1" stroke-dasharray="3,3" />
          <line x1="440" y1="${rAnchorY}" x2="${rightEdge}" y2="${lv.y}" stroke="#CBD5E1" stroke-dasharray="3,3" />
        `;

    slots.forEach((sx, sIdx) => {
      svg += `<line x1="${sx - 22}" y1="${lv.y}" x2="${sx + 22}" y2="${lv.y}" stroke="#0F172A" stroke-width="2.5" />`;
      const hasUp = lv.deg === 1 ? lv.fill >= 1 : (sIdx === 0 ? lv.fill >= 1 : lv.fill >= 2);
      const hasDown = lv.deg === 1 ? lv.fill >= 2 : (sIdx === 0 ? lv.fill >= 3 : lv.fill >= 4);
      if (hasUp) svg += `<text x="${sx - 7}" y="${lv.y - 4}" text-anchor="middle" font-size="14" font-weight="700" fill="#0F766E">↑</text>`;
      if (hasDown) svg += `<text x="${sx + 7}" y="${lv.y - 4}" text-anchor="middle" font-size="14" font-weight="700" fill="#DC2626">↓</text>`;
    });

    svg += `<text x="${rightEdge + 8}" y="${lv.y + 4}" font-size="11" font-weight="700" fill="#334155">${lv.name}</text>`;

    if (idx === homoIdx) {
      svg += `<rect x="${leftEdge - 48}" y="${lv.y - 9}" width="42" height="16" rx="4" fill="#0F766E" />
                  <text x="${leftEdge - 27}" y="${lv.y + 3}" text-anchor="middle" font-size="9" font-weight="700" fill="#FFF">HOMO</text>`;
    }
    if (idx === lumoIdx) {
      svg += `<rect x="${leftEdge - 48}" y="${lv.y - 9}" width="42" height="16" rx="4" fill="#0284C7" />
                  <text x="${leftEdge - 27}" y="${lv.y + 3}" text-anchor="middle" font-size="9" font-weight="700" fill="#FFF">LUMO</text>`;
    }
  });

  document.getElementById('moSvg').innerHTML = svg;

  let rLeft = 22, rRight = 22;
  if (sp.hetero && sp.bias === 'left') {
    rLeft = 32; rRight = 14;
    document.getElementById('moLobeDesc').textContent = `${sp.label}의 HOMO는 에너지 준위가 더 가까운 ${sp.leftAtom} 원자 쪽 오비탈 기여도가 커서 전자 밀도가 ${sp.leftAtom} 쪽으로 쏠립니다.`;
  } else if (sp.hetero && sp.bias === 'right') {
    rLeft = 12; rRight = 32;
    document.getElementById('moLobeDesc').textContent = `${sp.label}에서는 전기음성도가 매우 큰 ${sp.rightAtom} 원자 쪽에 전자 밀도가 집중됩니다.`;
  } else {
    document.getElementById('moLobeDesc').textContent = `동핵 이원자 분자(${sp.label})는 양쪽 원자의 에너지 준위가 같아 오비탈 로브 크기가 완벽히 대칭입니다.`;
  }

  document.getElementById('moLobeSvg').innerHTML = `
        <ellipse cx="82" cy="43" rx="${rLeft}" ry="${rLeft * 0.72}" fill="#0F766E" fill-opacity="0.28" stroke="#0F766E" stroke-width="2" />
        <ellipse cx="158" cy="43" rx="${rRight}" ry="${rRight * 0.72}" fill="#0284C7" fill-opacity="0.28" stroke="#0284C7" stroke-width="2" />
        <circle cx="88" cy="43" r="5" fill="#0F172A" />
        <circle cx="152" cy="43" r="5" fill="#0F172A" />
        <text x="88" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#0F172A">${leftLabel}</text>
        <text x="152" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#0F172A">${rightLabel}</text>
      `;
}

export { renderLab5, initLab5Buttons, updateLab5FromSlider, selectMoSpecies };
