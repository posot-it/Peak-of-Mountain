// -------------------------------------------------------------------------
// 6. 퍼리사이클릭 반응 & 프론티어 분자 오비탈(FMO · HOMO/LUMO) 랩 (UPGRADED)
// -------------------------------------------------------------------------
let fmoCondition = 'thermal';
let lab6GuidePins = true;
let fmoAnimTimer = null;
let cycloApproach = 'endo';

function toggleLab6Guide() {
  lab6GuidePins = !lab6GuidePins;
  const btn = document.getElementById('lab6GuideBtn');
  btn.textContent = lab6GuidePins ? '📍 도식 해석 핀: ON' : '📍 도식 해석 핀: OFF';
  btn.className = lab6GuidePins
    ? 'px-3 py-1.5 rounded-xl border border-teal-700/30 bg-teal-50 text-teal-800 text-xs font-bold hover:bg-teal-100 transition'
    : 'px-3 py-1.5 rounded-xl border border-slate-300 bg-slate-100 text-slate-500 text-xs font-bold transition';
  updateFMO();
  updateCycloaddition();
  updateSigmatropic();
}

function checkLab6Quiz(ans) {
  const fb = document.getElementById('lab6QuizFeedback');
  fb.classList.remove('hidden');
  if (ans === 'con_cis') {
    fb.className = 'p-2.5 rounded-lg mt-2 bg-teal-50 border border-teal-300 text-teal-950';
    fb.innerHTML = '✅ <strong>정답입니다!</strong> 6π 전자계는 열(Δ)에서 Disrotatory지만, <strong>광화학(hν)</strong>에서는 ψ₄가 HOMO가 되어 <strong>Conrotatory(동방향)</strong>로 회전합니다. 또한 한쪽 바깥, 한쪽 안쪽 메틸 배치(2E, 6Z)에서는 Conrotatory 회전 시 두 메틸기가 같은 면(<strong>cis</strong>)에 놓이게 됩니다!';
  } else {
    fb.className = 'p-2.5 rounded-lg mt-2 bg-rose-50 border border-rose-300 text-rose-950';
    fb.innerHTML = '❌ <strong>다시 생각해 보세요!</strong> 6π 계의 광화학(hν) 조건에서는 ψ₃ → ψ₄로 전자가 들떠 마디가 3개(홀수)가 되므로 <strong>Conrotatory</strong>가 일어나며, 한쪽 바깥·한쪽 안쪽 배치에서는 두 메틸기가 같은 방향(<strong>cis</strong>)을 향하게 됩니다.';
  }
}

function inspectFmoOrbital(k, nAtoms) {
  const nodes = k - 1;
  const isBonding = k <= nAtoms / 2;
  const endSym = nodes % 2 === 0 ? '대칭 (양 말단 같은 위상: + / +)' : '반대칭 (양 말단 반대 위상: + / −)';
  const rotRule = nodes % 2 === 1 ? 'Conrotatory (동방향 회전 필요)' : 'Disrotatory (역방향 회전 필요)';
  document.getElementById('fmoOrbitalInspector').innerHTML =
    `🔍 <strong>ψ<sub>${k}</sub> 오비탈 진단:</strong> 마디(Node) 개수 = <strong>${nodes}개</strong> · 성격 = <strong>${isBonding ? '결합성(π)' : '반결합성(π*)'}</strong> · 말단 대칭성 = <strong>${endSym}</strong> → 이 오비탈이 HOMO라면 <strong>${rotRule}</strong>이 일어납니다.`;
}

function animateFMORotation() {
  if (fmoAnimTimer) clearInterval(fmoAnimTimer);
  const slider = document.getElementById('fmoRotSlider');
  let deg = 0;
  slider.value = 0;
  updateFMO();
  fmoAnimTimer = setInterval(() => {
    deg += 5;
    slider.value = deg;
    updateFMO();
    if (deg >= 90) {
      clearInterval(fmoAnimTimer);
      fmoAnimTimer = null;
    }
  }, 65);
}

function setFMOCondition(cond) {
  fmoCondition = cond;
  document.getElementById('fmoCondThermal').className = cond === 'thermal'
    ? 'py-2.5 px-3 rounded-xl font-bold text-xs bg-rose-600 text-white shadow-sm transition'
    : 'py-2.5 px-3 rounded-xl font-bold text-xs bg-slate-100 text-slate-700 border border-slate-200 transition';
  document.getElementById('fmoCondPhoto').className = cond === 'photo'
    ? 'py-2.5 px-3 rounded-xl font-bold text-xs bg-amber-600 text-white shadow-sm transition'
    : 'py-2.5 px-3 rounded-xl font-bold text-xs bg-slate-100 text-slate-700 border border-slate-200 transition';
  updateFMO();
}

function updateFMO() {
  const piSys = document.getElementById('fmoPiSystem').value;
  const subst = document.getElementById('fmoSubstConfig').value;
  const rotDeg = parseInt(document.getElementById('fmoRotSlider').value);
  document.getElementById('fmoRotAngleText').textContent = `${rotDeg}°`;

  const nAtoms = piSys === '4pi' ? 4 : piSys === '6pi' ? 6 : 8;
  const baseHomoIdx = nAtoms / 2;
  const activeIdx = fmoCondition === 'thermal' ? baseHomoIdx : baseHomoIdx + 1;
  const nodes = activeIdx - 1;

  const isConrotatory = nodes % 2 === 1;
  const rotText = isConrotatory ? 'Conrotatory (동방향 회전 · ↻ ↻)' : 'Disrotatory (역방향 회전 · ↻ ↺)';
  const stereoProd = subst === 'EE'
    ? (isConrotatory ? 'trans-다이메틸 고리 (반대 면)' : 'cis-다이메틸 고리 (같은 면)')
    : (isConrotatory ? 'cis-다이메틸 고리 (같은 면)' : 'trans-다이메틸 고리 (반대 면)');

  document.getElementById('fmoActiveOrbital').textContent = `ψ${activeIdx} (마디 ${nodes}개)`;
  document.getElementById('fmoRotationMode').textContent = rotText;
  document.getElementById('fmoProductStereo').textContent = stereoProd;
  document.getElementById('fmoExplanation').textContent =
    `${piSys.replace('pi', 'π')} 전자계의 ${fmoCondition === 'thermal' ? '열 조건(Δ)' : '광화학(hν)'} 활성 HOMO는 ψ${activeIdx}입니다. 파란색(+) 로브끼리 안쪽에서 정면 보강 겹침을 이루려면 ${rotText}이 일어나야 하며, (2E,${subst === 'EE' ? '4E' : '4Z'}) 출발 물질로부터 ${stereoProd}가 100% 입체특이적으로 형성됩니다.`;

  renderFMOElectroSvg(nAtoms, activeIdx, isConrotatory, stereoProd, rotDeg, subst);
}

function renderFMOElectroSvg(nAtoms, activeIdx, isConrotatory, stereoProd, rotDeg, subst) {
  const svg = document.getElementById('fmoElectroSvg');
  let ladderHtml = `<text x="102" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#0F172A">π 분자 오비탈 준위</text>`;
  for (let k = nAtoms; k >= 1; k--) {
    const y = 46 + (nAtoms - k) * (190 / nAtoms);
    const isActive = k === activeIdx;
    const barCol = isActive ? '#0F766E' : '#CBD5E1';
    let electrons = '';
    if (fmoCondition === 'thermal') {
      if (k <= nAtoms / 2) electrons = '↑↓';
    } else {
      if (k < nAtoms / 2) electrons = '↑↓';
      else if (k === nAtoms / 2 || k === nAtoms / 2 + 1) electrons = '↑';
    }
    ladderHtml += `
          <g class="cursor-pointer" onclick="inspectFmoOrbital(${k}, ${nAtoms})">
            <rect x="20" y="${y - 12}" width="165" height="22" fill="transparent" />
            <line x1="25" y1="${y}" x2="108" y2="${y}" stroke="${barCol}" stroke-width="${isActive ? 3.5 : 2}" />
            <text x="66" y="${y - 4}" text-anchor="middle" font-size="11" font-weight="800" fill="#B45309">${electrons}</text>
            <text x="116" y="${y + 4}" font-size="10" font-weight="800" fill="${isActive ? '#0F766E' : '#64748B'}">ψ${k}${isActive ? ' (HOMO)' : ''}</text>
          </g>
        `;
  }

  const nodes = activeIdx - 1;
  const rightTopSign = nodes % 2 === 0 ? 1 : -1;
  const leftAngle = rotDeg;
  const rightAngle = isConrotatory ? rotDeg : -rotDeg;

  const leftMeOutward = true;
  const rightMeOutward = subst === 'EE';
  const rad = (rotDeg * Math.PI) / 180;
  const leftMeDy = -Math.sin(rad) * 32;
  const rightMeDy = isConrotatory
    ? (rightMeOutward ? Math.sin(rad) * 32 : -Math.sin(rad) * 32)
    : (rightMeOutward ? -Math.sin(rad) * 32 : Math.sin(rad) * 32);

  const drawRotatingLobe = (cx, cy, topSign, angleDeg, label, meOutward, meDy) => {
    const topFill = topSign > 0 ? '#0369A1' : '#E11D48';
    const botFill = topSign > 0 ? '#E11D48' : '#0369A1';
    const isLeftSide = cx < 350;
    const meX = meOutward ? (isLeftSide ? cx - 34 : cx + 34) : (isLeftSide ? cx + 26 : cx - 26);
    const meY = cy + meDy;
    const meTag = meDy < -12 ? '▲Up' : meDy > 12 ? '┆Down' : '평면';
    const anchor = isLeftSide ? 'end' : 'start';
    const textX = meOutward ? (isLeftSide ? meX - 4 : meX + 4) : meX;
    const innerAnchor = meOutward ? anchor : 'middle';

    return `
          <g transform="translate(${cx}, ${cy}) rotate(${angleDeg})">
            <ellipse cx="0" cy="-23" rx="12" ry="21" fill="${topFill}" fill-opacity="0.88" />
            <ellipse cx="0" cy="23" rx="12" ry="21" fill="${botFill}" fill-opacity="0.88" />
            <text x="0" y="-20" text-anchor="middle" font-size="10.5" font-weight="800" fill="#FFFFFF">${topSign > 0 ? '+' : '−'}</text>
            <text x="0" y="27" text-anchor="middle" font-size="10.5" font-weight="800" fill="#FFFFFF">${topSign > 0 ? '−' : '+'}</text>
          </g>
          <line x1="${cx}" y1="${cy}" x2="${meX}" y2="${meY}" stroke="#0F766E" stroke-width="2.8" />
          <text x="${textX}" y="${meY + (meDy <= 0 ? -7 : 14)}" text-anchor="${innerAnchor}" font-size="9.5" font-weight="800" fill="#0F766E">CH₃(${meTag})</text>
          <circle cx="${cx}" cy="${cy}" r="4.5" fill="#0F172A" />
          <text x="${cx}" y="${cy + 68}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0F172A">${label}</text>
        `;
  };

  const bondOverlapGlow = rotDeg >= 60
    ? `<ellipse cx="352" cy="136" rx="30" ry="15" fill="rgba(3, 105, 161, 0.16)" stroke="#0369A1" stroke-width="2" stroke-dasharray="3,3" />
           <text x="352" y="64" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369A1">동일 위상(+/+) 보강 σ 결합!</text>`
    : `<text x="352" y="64" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0F766E">${isConrotatory ? '↻ &amp; ↻ (Conrotatory)' : '↻ &amp; ↺ (Disrotatory)'}</text>`;

  const guideOverlay = lab6GuidePins
    ? `<rect x="204" y="246" width="444" height="24" rx="7" fill="#F0FDFA" stroke="#0F766E" stroke-width="1.2" />
           <text x="426" y="262" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0F766E">📌 ψ${activeIdx} 마디 ${nodes}개(${nodes % 2 === 1 ? '홀수→반대위상' : '짝수→동일위상'}) → ${isConrotatory ? '동방향' : '역방향'} 회전</text>`
    : '';

  svg.innerHTML = `
        ${ladderHtml}
        <line x1="194" y1="18" x2="194" y2="275" stroke="#CBD5E1" stroke-dasharray="4,4" />
        <text x="426" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#0F172A">활성 HOMO (ψ${activeIdx}) 실시간 회전 (${rotDeg}°)</text>

        ${bondOverlapGlow}
        ${drawRotatingLobe(292, 136, 1, leftAngle, 'C1 말단', leftMeOutward, leftMeDy)}
        ${drawRotatingLobe(412, 136, rightTopSign, rightAngle, `C${nAtoms} 말단`, rightMeOutward, rightMeDy)}

        <rect x="506" y="88" width="142" height="94" rx="14" fill="#FFFFFF" stroke="#0F766E" stroke-width="2" />
        <text x="577" y="112" text-anchor="middle" font-size="10" font-weight="700" fill="#0F766E">최종 고리 입체화학</text>
        <text x="577" y="136" text-anchor="middle" font-size="11" font-weight="800" fill="#0F172A">${stereoProd.split('(')[0]}</text>
        <text x="577" y="158" text-anchor="middle" font-size="9.5" fill="#64748B">${stereoProd.includes('trans') ? '위(Up) + 아래(Down)' : '위(Up) + 위(Up)'}</text>
        ${guideOverlay}
      `;
}

function setCycloApproach(mode) {
  cycloApproach = mode;
  document.getElementById('cycloEndoBtn').className = mode === 'endo'
    ? 'py-2 px-2.5 rounded-xl text-xs font-bold bg-teal-700 text-white shadow-sm'
    : 'py-2 px-2.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200';
  document.getElementById('cycloExoBtn').className = mode === 'exo'
    ? 'py-2 px-2.5 rounded-xl text-xs font-bold bg-amber-600 text-white shadow-sm'
    : 'py-2 px-2.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200';
  updateCycloaddition();
}

function updateCycloaddition() {
  const val = document.getElementById('cycloTypeSelect').value;
  const substEff = document.getElementById('cycloSubstEffect').value;
  document.getElementById('dielsSubstControl').style.display = val === '42_thermal' ? 'block' : 'none';

  const badge = document.getElementById('cycloStatusBadge');
  const pair = document.getElementById('cycloPairText');
  const rateEl = document.getElementById('cycloRateText');
  const rat = document.getElementById('cycloRationale');
  const endoBadge = document.getElementById('cycloEndoBadge');
  const svg = document.getElementById('fmoCycloSvg');

  if (val === '42_thermal') {
    badge.textContent = 'Suprafacial 대칭 허용 (Allowed)';
    badge.className = 'font-extrabold px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-800';
    endoBadge.textContent = cycloApproach === 'endo'
      ? 'Endo 접근: C2/C3 이차 궤도 겹침 안정화 (주생성물)'
      : 'Exo 접근: 이차 궤도 겹침 없음 (부생성물)';

    let gapPx = 56;
    if (substEff === 'normal') {
      pair.textContent = 'HOMO(EDG 다이엔) ↑ ↔ LUMO(EWG 친다이엔체) ↓';
      rateEl.textContent = '매우 빠름 (ΔE 대폭 축소)';
      rat.textContent = `다이엔의 전자 주개(-OMe)는 HOMO를 높이고 친다이엔체의 전자 흡인기(-CHO)는 LUMO를 낮춰 ΔE가 좁아집니다. 현재 선택된 ${cycloApproach === 'endo' ? 'Endo 배향은 카보닐 π* 오비탈과 다이엔 C2–C3 로브 사이의 추가적인 이차 궤도 겹침 덕분에 전이상태 에너지가 더 낮습니다.' : 'Exo 배향은 입체 장애는 적지만 이차 궤도 겹침 안정화가 없어 속도론적 주생성물이 되지 못합니다.'}`;
      gapPx = 34;
    } else if (substEff === 'inverse') {
      pair.textContent = 'LUMO(EWG 다이엔) ↓ ↔ HOMO(EDG 친다이엔체) ↑';
      rateEl.textContent = '빠름 (역전자요구 ΔE 축소)';
      rat.textContent = '전자 부족 다이엔의 낮은 LUMO와 전자 풍부 알켄의 높은 HOMO가 상호작용하는 역전자요구 Diels-Alder 반응입니다.';
      gapPx = 38;
    } else {
      pair.textContent = 'HOMO(다이엔 · ψ₂) ↔ LUMO(친다이엔체 · π₂*)';
      rateEl.textContent = '느림 (고온·고압 필요 · ΔE 큼)';
      rat.textContent = '치환기가 없는 에텐과 1,3-뷰타다이엔은 HOMO–LUMO 에너지 간격(ΔE)이 커서 200 °C 이상의 높은 온도와 압력이 필요합니다.';
      gapPx = 76;
    }

    const secondaryOverlapSvg = cycloApproach === 'endo'
      ? `<line x1="445" y1="115" x2="445" y2="165" stroke="#B45309" stroke-width="2.5" stroke-dasharray="2,2" />
             <text x="445" y="144" text-anchor="middle" font-size="9.5" font-weight="800" fill="#B45309">이차 궤도 겹침 (+ΔE‡ 안정화)</text>`
      : `<text x="445" y="144" text-anchor="middle" font-size="9.5" font-weight="700" fill="#64748B">Exo: EWG 바깥쪽 위치 (이차 겹침 없음)</text>`;

    svg.innerHTML = `
          <text x="115" y="24" text-anchor="middle" font-size="11" font-weight="800" fill="#0F172A">HOMO–LUMO 에너지 간격 (ΔE)</text>
          <line x1="30" y1="65" x2="100" y2="65" stroke="#94A3B8" stroke-width="2" />
          <text x="65" y="58" text-anchor="middle" font-size="9.5" fill="#64748B">다이엔 LUMO</text>

          <line x1="30" y1="${135 - gapPx / 2}" x2="100" y2="${135 - gapPx / 2}" stroke="#0369A1" stroke-width="3.5" />
          <text x="65" y="${127 - gapPx / 2}" text-anchor="middle" font-size="10" font-weight="800" fill="#0369A1">다이엔 HOMO</text>

          <line x1="130" y1="${135 + gapPx / 2}" x2="200" y2="${135 + gapPx / 2}" stroke="#0F766E" stroke-width="3.5" />
          <text x="165" y="${149 + gapPx / 2}" text-anchor="middle" font-size="10" font-weight="800" fill="#0F766E">친다이엔체 LUMO</text>

          <line x1="130" y1="225" x2="200" y2="225" stroke="#94A3B8" stroke-width="2" />
          <text x="165" y="240" text-anchor="middle" font-size="9.5" fill="#64748B">친다이엔체 HOMO</text>

          <line x1="115" y1="${135 - gapPx / 2}" x2="115" y2="${135 + gapPx / 2}" stroke="#B45309" stroke-width="2.5" stroke-dasharray="3,2" />
          <text x="115" y="139" text-anchor="middle" font-size="10.5" font-weight="800" fill="#B45309">ΔE</text>

          <line x1="225" y1="20" x2="225" y2="255" stroke="#CBD5E1" stroke-dasharray="4,4" />
          <text x="445" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F766E">[4+2] 열 조건 (Δ): 양쪽 말단 위상 일치 (${cycloApproach.toUpperCase()})</text>
          <rect x="255" y="55" width="380" height="65" rx="14" fill="#F0F9FF" stroke="#0369A1" stroke-width="1.5" />
          <text x="445" y="75" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369A1">공액 다이엔 HOMO (ψ₂): C1(+) — C2(+) — C3(−) — C4(−)</text>
          <text x="315" y="106" text-anchor="middle" font-size="14" font-weight="800" fill="#0369A1">[ + ]</text>
          <text x="575" y="106" text-anchor="middle" font-size="14" font-weight="800" fill="#E11D48">[ − ]</text>

          <line x1="315" y1="115" x2="315" y2="165" stroke="#0F766E" stroke-width="3" stroke-dasharray="4,3" />
          <line x1="575" y1="115" x2="575" y2="165" stroke="#0F766E" stroke-width="3" stroke-dasharray="4,3" />
          ${secondaryOverlapSvg}

          <rect x="255" y="168" width="380" height="68" rx="14" fill="#F0FDFA" stroke="#0F766E" stroke-width="1.5" />
          <text x="315" y="194" text-anchor="middle" font-size="14" font-weight="800" fill="#0369A1">[ + ]</text>
          <text x="575" y="194" text-anchor="middle" font-size="14" font-weight="800" fill="#E11D48">[ − ]</text>
          <text x="445" y="222" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0F766E">친다이엔체 LUMO (π₂*): C1(+) — C2(−) (보강 겹침 2쌍 형성)</text>
        `;
  } else if (val === '22_thermal') {
    badge.textContent = 'Suprafacial 대칭 금지 (Forbidden)';
    badge.className = 'font-extrabold px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800';
    endoBadge.textContent = '열 [2+2]: 한쪽 말단 위상 반대 → 진행 불가';
    pair.textContent = 'HOMO(알켄 · π₁) ↔ LUMO(알켄 · π₂*)';
    rateEl.textContent = '진행 불가 (대칭 금지)';
    rat.textContent = '바닥상태 알켄 HOMO(π₁)는 양 말단이 같은 위상(+ / +)인 반면, 다른 알켄의 LUMO(π₂*)는 반대 위상(+ / −)이므로 한쪽은 보강 겹침, 반대쪽은 상쇄 반결합 겹침이 발생해 열 반응이 금지됩니다.';
    svg.innerHTML = `
          <text x="330" y="28" text-anchor="middle" font-size="12" font-weight="800" fill="#E11D48">[2+2] 열 조건 (Δ): HOMO(π₁) + LUMO(π₂*) → 우측 위상 불일치 (대칭 금지!)</text>
          <rect x="95" y="55" width="470" height="75" rx="14" fill="#F0F9FF" stroke="#0369A1" stroke-width="1.5" />
          <text x="330" y="78" text-anchor="middle" font-size="11" font-weight="800" fill="#0369A1">알켄 1 바닥상태 HOMO (π₁): C1(+) — C2(+)</text>
          <text x="195" y="114" text-anchor="middle" font-size="14" font-weight="800" fill="#0369A1">[ + ]</text>
          <text x="465" y="114" text-anchor="middle" font-size="14" font-weight="800" fill="#0369A1">[ + ]</text>

          <line x1="195" y1="122" x2="195" y2="165" stroke="#0F766E" stroke-width="3" />
          <line x1="465" y1="122" x2="465" y2="165" stroke="#E11D48" stroke-width="3" stroke-dasharray="3,3" />
          <text x="520" y="148" font-size="11" font-weight="800" fill="#E11D48">상쇄 충돌!</text>

          <rect x="95" y="168" width="470" height="75" rx="14" fill="#FFF1F2" stroke="#E11D48" stroke-width="1.5" />
          <text x="195" y="194" text-anchor="middle" font-size="14" font-weight="800" fill="#0369A1">[ + ]</text>
          <text x="465" y="194" text-anchor="middle" font-size="14" font-weight="800" fill="#E11D48">[ − ]</text>
          <text x="330" y="226" text-anchor="middle" font-size="11" font-weight="800" fill="#E11D48">알켄 2 LUMO (π₂*): C1(+) — C2(−)</text>
        `;
  } else {
    badge.textContent = 'Suprafacial 대칭 허용 (Allowed)';
    badge.className = 'font-extrabold px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-800';
    endoBadge.textContent = '광화학 [2+2]: 들뜬 HOMO*(π₂*) 위상 일치';
    pair.textContent = '들뜬 HOMO*(π₂*) ↔ 바닥상태 LUMO(π₂*)';
    rateEl.textContent = '빠름 (UV 광조사 시 허용)';
    rat.textContent = '자외선(hν)을 흡수해 전자가 π₂*로 들뜨면, 들뜬 알켄의 새로운 HOMO*(π₂*)와 바닥상태 알켄의 LUMO(π₂*) 모두 (+ / −) 위상을 가져 사이클로뷰테인 고리 형성이 대칭 허용됩니다.';
    svg.innerHTML = `
          <text x="330" y="28" text-anchor="middle" font-size="12" font-weight="800" fill="#0F766E">[2+2] 광화학 조건 (hν): 들뜬 HOMO*(π₂*) + LUMO(π₂*) → 양쪽 위상 일치 (허용!)</text>
          <rect x="95" y="55" width="470" height="75" rx="14" fill="#FFFBEB" stroke="#D97706" stroke-width="1.5" />
          <text x="330" y="78" text-anchor="middle" font-size="11" font-weight="800" fill="#B45309">광여기 알켄 1 HOMO* (π₂*): C1(+) — C2(−)</text>
          <text x="195" y="114" text-anchor="middle" font-size="14" font-weight="800" fill="#0369A1">[ + ]</text>
          <text x="465" y="114" text-anchor="middle" font-size="14" font-weight="800" fill="#E11D48">[ − ]</text>

          <line x1="195" y1="122" x2="195" y2="165" stroke="#0F766E" stroke-width="3" stroke-dasharray="4,3" />
          <line x1="465" y1="122" x2="465" y2="165" stroke="#0F766E" stroke-width="3" stroke-dasharray="4,3" />

          <rect x="95" y="168" width="470" height="75" rx="14" fill="#F0FDFA" stroke="#0F766E" stroke-width="1.5" />
          <text x="195" y="194" text-anchor="middle" font-size="14" font-weight="800" fill="#0369A1">[ + ]</text>
          <text x="465" y="194" text-anchor="middle" font-size="14" font-weight="800" fill="#E11D48">[ − ]</text>
          <text x="330" y="226" text-anchor="middle" font-size="11" font-weight="800" fill="#0F766E">바닥상태 알켄 2 LUMO (π₂*): C1(+) — C2(−) → 사이클로뷰테인 형성</text>
        `;
  }
}

function updateSigmatropic() {
  const val = document.getElementById('sigmaTypeSelect').value;
  const pos = document.getElementById('sigmaSubstPos').value;
  const info = {
    claisen: {
      drive: '강한 C=O 카보닐 결합 형성 (발열 · 비가역)',
      desc: '알릴 바이닐 에터를 가열하면 6원자 의자형 전이상태를 거쳐 1–1′(O–C) 결합이 끊어지고 3–3′(C–C) 새 결합이 형성되어 γ,δ-불포화 카보닐 화합물이 생성됩니다.',
      react: '알릴 바이닐 에터 (O1–C1′=C2′)',
      prod: 'γ,δ-불포화 알데하이드/케톤 (C=O + C=C)'
    },
    aromatic_claisen: {
      drive: '카보닐 형성 + 엔올화를 통한 방향족성 회복',
      desc: '알릴 페닐 에터가 [3,3]-자리옮김을 일으켜 사이클로헥사다이엔온 중간체를 만든 뒤, 즉시 방향족성을 회복하며 오르토-알릴페놀이 됩니다.',
      react: '알릴 페닐 에터 (Ph–O–CH₂CH=CH₂)',
      prod: 'o-알릴페놀 (오르토 자리 알릴기 반전 도입)'
    },
    cope: {
      drive: '더 많이 치환된 안정한 내부 알켄 형성',
      desc: '1,5-다이엔의 C3–C4(1–1′) 단일결합이 끊어지고 C1–C6(3–3′) 사이에 새로운 σ 결합이 형성되는 탄소 골격 전용 [3,3]-자리옮김입니다.',
      react: '치환된 1,5-다이엔',
      prod: '열역학적으로 더 안정한 1,5-다이엔'
    },
    oxy_cope: {
      drive: '엔올 → 케톤 호변이성질화 (반응 속도 10¹⁰배 가속)',
      desc: '1,5-다이엔의 C3 위치에 –OH가 있으면 자리옮김 직후 생성된 엔올이 즉시 안정한 δ,ε-불포화 케톤으로 토토머화하여 정반응이 완결됩니다.',
      react: '3-하이드록시-1,5-다이엔',
      prod: 'δ,ε-불포화 케톤 (Oxy-Cope 생성물)'
    }
  }[val];

  document.getElementById('sigmaDrive').textContent = info.drive;
  document.getElementById('sigmaDesc').textContent = info.desc;
  document.getElementById('sigmaStereoRes').textContent = pos === 'eq' ? '(E)-알켄 압도적 우세 (적도위 TS)' : '(Z)-알켄 (축방향 입체 반발 불리)';

  const rPosSvg = pos === 'eq'
    ? `<line x1="375" y1="110" x2="404" y2="96" stroke="#B45309" stroke-width="2.5" />
           <text x="407" y="93" font-size="10.5" font-weight="800" fill="#B45309">R (eq · 안정)</text>`
    : `<line x1="375" y1="110" x2="375" y2="76" stroke="#E11D48" stroke-width="2.5" />
           <text x="375" y="71" text-anchor="middle" font-size="10.5" font-weight="800" fill="#E11D48">R (ax · 반발)</text>`;

  document.getElementById('fmoSigmaSvg').innerHTML = `
        <rect x="18" y="65" width="180" height="110" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2" />
        <text x="108" y="92" text-anchor="middle" font-size="10" font-weight="700" fill="#64748B">출발 기질 (1,5-계)</text>
        <text x="108" y="126" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">${info.react}</text>

        <text x="216" y="126" text-anchor="middle" font-size="18" font-weight="800" fill="#0F766E">→</text>

        <rect x="234" y="34" width="192" height="172" rx="16" fill="#F0FDFA" stroke="#0F766E" stroke-width="2" stroke-dasharray="4,3" />
        <text x="330" y="55" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0F766E">[6원자 의자형 전이상태]</text>
        <polygon points="278,118 320,96 375,110 365,152 312,162 268,144" fill="none" stroke="#0F766E" stroke-width="2.5" stroke-dasharray="4,2" />
        <text x="272" y="114" font-size="9.5" font-weight="800" fill="#0369A1">1</text>
        <text x="320" y="89" font-size="9.5" font-weight="800" fill="#0369A1">2</text>
        <text x="382" y="124" font-size="9.5" font-weight="800" fill="#0F766E">3</text>
        <text x="372" y="162" font-size="9.5" font-weight="800" fill="#0F766E">3′</text>
        <text x="312" y="174" font-size="9.5" font-weight="800" fill="#E11D48">2′</text>
        <text x="256" y="150" font-size="9.5" font-weight="800" fill="#E11D48">1′</text>
        ${rPosSvg}
        <text x="330" y="195" text-anchor="middle" font-size="9.5" font-weight="700" fill="#B45309">1–1′ 절단 · 3–3′ 신결합 형성</text>

        <text x="444" y="126" text-anchor="middle" font-size="18" font-weight="800" fill="#0F766E">→</text>

        <rect x="462" y="65" width="180" height="110" rx="14" fill="#FFFFFF" stroke="#0F766E" stroke-width="2.2" />
        <text x="552" y="92" text-anchor="middle" font-size="10" font-weight="700" fill="#0F766E">자리옮김 생성물</text>
        <text x="552" y="126" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">${info.prod}</text>
      `;
}

export {
  updateFMO,
  updateCycloaddition,
  updateSigmatropic,
  toggleLab6Guide,
  setFMOCondition,
  animateFMORotation,
  checkLab6Quiz,
  setCycloApproach,
  inspectFmoOrbital,
};
