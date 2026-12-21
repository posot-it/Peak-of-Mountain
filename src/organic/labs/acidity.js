import { ACID_LIBRARY, RESONANCE_CASES } from '../data/acidity.js';

// -------------------------------------------------------------------------
// 7. 산도(pKa · ARIO) 예측 & 공명 구조 반응성 비교기 (UPGRADED · 구 8번)
// -------------------------------------------------------------------------

let lab7GuidePins = true;

function toggleLab7Guide() {
  lab7GuidePins = !lab7GuidePins;
  const btn = document.getElementById('lab7GuideBtn');
  btn.textContent = lab7GuidePins ? '📍 도식 해석 핀: ON' : '📍 도식 해석 핀: OFF';
  btn.className = lab7GuidePins
    ? 'px-3 py-1.5 rounded-xl border border-teal-700/30 bg-teal-50 text-teal-800 text-xs font-bold hover:bg-teal-100 transition'
    : 'px-3 py-1.5 rounded-xl border border-slate-300 bg-slate-100 text-slate-500 text-xs font-bold transition';
  updatePkaLab();
  updateResonanceLab();
}

function inspectArioFactor(code) {
  const texts = {
    A: '<strong>1. Atom (원자):</strong> 같은 주기에서는 전기음성도(C &lt; N &lt; O &lt; F), 같은 족에서는 원자 크기(F &lt; Cl &lt; Br &lt; I)가 클수록 음전하가 안정화됩니다.',
    R: '<strong>2. Resonance (공명):</strong> 짝염기의 음전하가 여러 원자(특히 전기음성도가 큰 산소)로 공명 비편재화될수록 pKa가 크게 낮아집니다.',
    I: '<strong>3. Induction (유발 효과):</strong> 인접한 전기음성도 치환기(–F, –Cl, –CF₃)가 σ 결합을 통해 전자 밀도를 끌어당기면 짝염기가 안정화됩니다.',
    O: '<strong>4. Orbital (혼성 오비탈):</strong> s-성격 비율이 높을수록(sp 50% &gt; sp² 33% &gt; sp³ 25%) 비공유 전자쌍이 원자핵에 가까워져 안정화됩니다.'
  };
  document.getElementById('arioFactorBox').innerHTML = texts[code];
}

function checkLab7Quiz(ans) {
  const fb = document.getElementById('lab7QuizFeedback');
  fb.classList.remove('hidden');
  if (ans === 'benzoic') {
    fb.className = 'p-2.5 rounded-lg mt-2 bg-teal-50 border border-teal-300 text-teal-950';
    fb.innerHTML = '✅ <strong>정답입니다!</strong> 탄산수소나트륨(NaHCO₃, 짝산 H₂CO₃ pKa = 6.4)은 pKa가 6.4보다 작은 <strong>벤조산(pKa 4.2)</strong>만 탈양성자화하여 수용성 염(PhCOO⁻Na⁺)으로 바꿉니다. 페놀(pKa 10.0)을 추출하려면 더 강한 염기인 NaOH(짝산 H₂O, pKa 15.7)를 써야 합니다.';
  } else {
    fb.className = 'p-2.5 rounded-lg mt-2 bg-rose-50 border border-rose-300 text-rose-950';
    fb.innerHTML = '❌ <strong>다시 확인해 보세요!</strong> 산-염기 추출에서는 추출 염기의 짝산 pKa(H₂CO₃ = 6.4)보다 <strong>더 낮은 pKa</strong>를 가진 산(벤조산 pKa 4.2)만 반응하여 물층으로 이동합니다.';
  }
}

function initPkaLab() {
  const s1 = document.getElementById('pkaAcid1');
  const s2 = document.getElementById('pkaAcid2');
  const opts = ACID_LIBRARY.map((a, i) => `<option value="${i}">${a.name} (pKa = ${a.pka})</option>`).join('');
  s1.innerHTML = opts;
  s2.innerHTML = opts;
  s1.value = 2; // 아세트산 (4.76)
  s2.value = 6; // 물 (15.7)
  updatePkaLab();
}

function updatePkaLab() {
  const a1 = ACID_LIBRARY[parseInt(document.getElementById('pkaAcid1').value)];
  const a2 = ACID_LIBRARY[parseInt(document.getElementById('pkaAcid2').value)];
  const envPh = parseFloat(document.getElementById('pkaEnvPhSlider').value);
  document.getElementById('pkaEnvPhVal').textContent = `pH ${envPh.toFixed(1)}`;

  const ratioAtoHA = Math.pow(10, envPh - a1.pka);
  const fracA = (ratioAtoHA / (1 + ratioAtoHA)) * 100;
  const fracHA = 100 - fracA;
  document.getElementById('pkaAlphaHA').textContent = `중성 산형 [HA]: ${fracHA.toFixed(1)}%`;
  document.getElementById('pkaAlphaA').textContent = `이온 짝염기 [A⁻]: ${fracA.toFixed(1)}%`;

  const extBox = document.getElementById('extractionStatusBox');
  if (fracA >= 75) {
    extBox.innerHTML = `🧪 분액깔때기 판정 (pH ${envPh.toFixed(1)}): 짝염기 이온([A⁻] ${fracA.toFixed(0)}%) 우세 → <strong>아래쪽 물층(Aqueous)으로 추출됨</strong>`;
  } else if (fracHA >= 75) {
    extBox.innerHTML = `🧪 분액깔때기 판정 (pH ${envPh.toFixed(1)}): 비이온 중성형([HA] ${fracHA.toFixed(0)}%) 우세 → <strong>위쪽 유기층(Ether)에 잔류함</strong>`;
  } else {
    extBox.innerHTML = `🧪 분액깔때기 판정 (pH ${envPh.toFixed(1)}): 완충 영역(HA ≈ A⁻) → <strong>물층과 유기층에 양분됨</strong>`;
  }

  const deltaPka = a2.pka - a1.pka;
  const keq = Math.pow(10, deltaPka);
  const stronger = a1.pka < a2.pka ? `${a1.name} (pKa ${a1.pka})` : a1.pka > a2.pka ? `${a2.name} (pKa ${a2.pka})` : '동일한 산도 (Keq = 1)';
  document.getElementById('pkaStrongerAcid').textContent = stronger;
  document.getElementById('pkaKeqVal').textContent = keq >= 1e4 || keq <= 1e-4 ? keq.toExponential(2) : keq.toFixed(2);
  document.getElementById('pkaEquilDir').textContent = deltaPka > 0.2 ? '정반응 우세 (→ 약한 산 생성)' : deltaPka < -0.2 ? '역반응 우세 (← 강한 산 쪽 불리)' : '평형 (Keq ≈ 1)';
  document.getElementById('pkaArioReason').textContent = `[핵심 ARIO 인자: ${a1.pka <= a2.pka ? a1.factor : a2.factor}] ${a1.pka <= a2.pka ? a1.ario : a2.ario}`;

  const padL = 55, padR = 25, topY = 185, botY = 285;
  const plotW = 640 - padL - padR;
  const plotH = botY - topY;
  const phToX = (p) => padL + ((p + 2) / 18) * plotW;

  let ptsHA = [], ptsA = [];
  for (let p = -2; p <= 16; p += 0.3) {
    const r = Math.pow(10, p - a1.pka);
    const fA = r / (1 + r);
    const fHA = 1 - fA;
    ptsHA.push(`${phToX(p).toFixed(1)},${(botY - fHA * plotH).toFixed(1)}`);
    ptsA.push(`${phToX(p).toFixed(1)},${(botY - fA * plotH).toFixed(1)}`);
  }
  const curPhX = phToX(envPh);
  const pkaX = Math.min(Math.max(phToX(a1.pka), padL), padL + plotW);

  const rulerX = (pk) => 55 + ((Math.min(Math.max(pk, -10), 55) + 10) / 65) * 530;
  const rx1 = rulerX(a1.pka);
  const rx2 = rulerX(a2.pka);

  document.getElementById('pkaSvg').innerHTML = `
        <rect x="20" y="10" width="245" height="70" rx="14" fill="#FFFFFF" stroke="${a1.pka < a2.pka ? '#E11D48' : '#0F766E'}" stroke-width="2" />
        <text x="142" y="29" text-anchor="middle" font-size="10" font-weight="700" fill="#64748B">반응물 (산 A + 염기 B⁻)</text>
        <text x="142" y="49" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">${a1.name.split('(')[0]} + ${a2.conj}</text>
        <text x="142" y="68" text-anchor="middle" font-size="10.5" font-weight="800" fill="#B45309">pKa(A) = ${a1.pka}</text>

        <text x="320" y="52" text-anchor="middle" font-size="22" font-weight="800" fill="#0F766E">${deltaPka > 0 ? '⇌ (→)' : '⇌ (←)'}</text>

        <rect x="375" y="10" width="245" height="70" rx="14" fill="#FFFFFF" stroke="${a2.pka > a1.pka ? '#0F766E' : '#E11D48'}" stroke-width="2" />
        <text x="497" y="29" text-anchor="middle" font-size="10" font-weight="700" fill="#64748B">생성물 (짝염기 A⁻ + 짝산 B)</text>
        <text x="497" y="49" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">${a1.conj} + ${a2.name.split('(')[0]}</text>
        <text x="497" y="68" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369A1">pKa(B) = ${a2.pka}</text>

        <text x="320" y="102" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0F172A">유기화학 전역 pKa 스펙트럼 잣대 (강산 ← −10 ~ +55 → 초약산)</text>
        <line x1="55" y1="124" x2="585" y2="124" stroke="#CBD5E1" stroke-width="4" stroke-linecap="round" />
        <circle cx="${rx1}" cy="124" r="6" fill="#D97706" stroke="#FFFFFF" stroke-width="1.5" />
        <text x="${rx1}" y="114" text-anchor="middle" font-size="9.5" font-weight="800" fill="#B45309">산A (${a1.pka})</text>
        <circle cx="${rx2}" cy="124" r="6" fill="#0369A1" stroke="#FFFFFF" stroke-width="1.5" />
        <text x="${rx2}" y="140" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0369A1">산B (${a2.pka})</text>

        <text x="320" y="166" text-anchor="middle" font-size="11" font-weight="800" fill="#0F172A">산 A (${a1.name.split('(')[0]})의 pH별 이온화 분율 곡선 (교차점 = pKa ${a1.pka})</text>
        <line x1="${padL}" y1="${topY}" x2="${padL}" y2="${botY}" stroke="#94A3B8" stroke-width="1.5" />
        <line x1="${padL}" y1="${botY}" x2="${padL + plotW}" y2="${botY}" stroke="#94A3B8" stroke-width="1.5" />
        <text x="${padL - 8}" y="${topY + 6}" text-anchor="end" font-size="9" fill="#64748B">100%</text>
        <text x="${padL - 8}" y="${topY + plotH / 2 + 3}" text-anchor="end" font-size="9" fill="#64748B">50%</text>
        <text x="${padL - 8}" y="${botY}" text-anchor="end" font-size="9" fill="#64748B">0%</text>

        <polyline fill="none" stroke="#0369A1" stroke-width="2.5" points="${ptsHA.join(' ')}" />
        <polyline fill="none" stroke="#0F766E" stroke-width="2.5" points="${ptsA.join(' ')}" />

        <circle cx="${pkaX}" cy="${topY + plotH / 2}" r="5" fill="#D97706" />
        ${lab7GuidePins ? `<text x="${pkaX}" y="${topY + plotH / 2 - 9}" text-anchor="middle" font-size="9.5" font-weight="800" fill="#B45309">📍 50:50 교차 (pKa ${a1.pka})</text>` : ''}
        <line x1="${curPhX}" y1="${topY}" x2="${curPhX}" y2="${botY}" stroke="#E11D48" stroke-width="2" stroke-dasharray="4,3" />
        <text x="${curPhX}" y="${botY + 16}" text-anchor="middle" font-size="10" font-weight="800" fill="#E11D48">현재 pH ${envPh.toFixed(1)}</text>
        <text x="580" y="${topY + 14}" text-anchor="end" font-size="9.5" font-weight="800" fill="#0369A1">— [HA] (중성 산형)</text>
        <text x="580" y="${topY + 28}" text-anchor="end" font-size="9.5" font-weight="800" fill="#0F766E">— [A⁻] (이온 짝염기)</text>
      `;
}

let showResArrows = true;

function initResonanceLab() {
  const sel = document.getElementById('resSelect');
  sel.innerHTML = RESONANCE_CASES.map((c, i) => `<option value="${i}">${i + 1}. ${c.title}</option>`).join('');
  updateResonanceLab();
}

function toggleResArrows() {
  showResArrows = !showResArrows;
  const btn = document.getElementById('resArrowToggleBtn');
  btn.textContent = showResArrows ? 'ON (표시 중)' : 'OFF (숨김)';
  btn.className = showResArrows
    ? 'px-3 py-1 rounded-lg bg-teal-700 text-white text-xs font-bold'
    : 'px-3 py-1 rounded-lg bg-slate-200 text-slate-600 text-xs font-bold';
  updateResonanceLab();
}

function inspectResSite(siteIdx) {
  const item = RESONANCE_CASES[parseInt(document.getElementById('resSelect').value)];
  const site = item.sites[siteIdx];
  document.getElementById('resSiteInspector').innerHTML =
    `🔍 <strong>${site.name}</strong> · 부분 전하: <span class="font-mono font-bold text-teal-800">${site.charge}</span><br/>${site.role}`;
}

function updateResonanceLab() {
  const idx = parseInt(document.getElementById('resSelect').value);
  const item = RESONANCE_CASES[idx];
  document.getElementById('resTitle').textContent = item.title;
  document.getElementById('resHybridSummary').textContent = item.summary;
  document.getElementById('resDetailNote').innerHTML = `<strong>핵심 원리 요약:</strong> ${item.note}`;

  const leftTextHtml = item.leftParts
    .map((p) => `<text x="${p.x}" y="112" text-anchor="middle" font-size="13" font-weight="800" fill="${p.col}">${p.text}</text>`)
    .join('');

  document.getElementById('resDiagramSvg').innerHTML = `
        <defs>
          <marker id="resRedArrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#E11D48" />
          </marker>
        </defs>

        <!-- 왼쪽: 공명 기여체 I + 굽은 화살표 -->
        <rect x="18" y="20" width="195" height="122" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2" />
        <text x="115" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="#64748B">공명 기여체 I (전자 이동)</text>
        ${showResArrows ? item.arrowsSvg : ''}
        ${leftTextHtml}

        <text x="231" y="88" text-anchor="middle" font-size="22" font-weight="800" fill="#0F766E">↔</text>

        <!-- 가운데: 공명 기여체 II -->
        <rect x="249" y="20" width="176" height="122" rx="14" fill="#FFFFFF" stroke="#0369A1" stroke-width="2" />
        <text x="337" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="#0369A1">공명 기여체 II</text>
        <text x="337" y="96" text-anchor="middle" font-size="13" font-weight="800" fill="#0F172A">${item.rightStruct}</text>

        <text x="442" y="88" text-anchor="middle" font-size="20" font-weight="800" fill="#B45309">≡</text>

        <!-- 오른쪽: 실제 공명 하이브리드 -->
        <rect x="459" y="20" width="163" height="122" rx="14" fill="#F0FDFA" stroke="#0F766E" stroke-width="2.2" />
        <text x="540" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="#0F766E">실제 공명 하이브리드</text>
        <text x="540" y="96" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0F766E">${item.hybridStruct}</text>

        <text x="320" y="162" text-anchor="middle" font-size="10.5" font-weight="700" fill="#E11D48">${showResArrows ? '↪ ' + item.arrowNote : '굽은 화살표 표시가 꺼져 있습니다.'}</text>
      `;

  document.getElementById('resSiteButtons').innerHTML = item.sites
    .map((s, sIdx) => `
          <button onclick="inspectResSite(${sIdx})"
            class="px-3 py-1.5 rounded-lg bg-teal-50 border border-teal-200 hover:bg-teal-700 hover:text-white text-teal-900 text-xs font-bold transition">
            📍 ${s.name}
          </button>
        `).join('');
  inspectResSite(0);

  document.getElementById('resCardsContainer').innerHTML = item.structures.map((st) => `
        <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
          <div class="flex items-center justify-between gap-1">
            <span class="text-[11px] font-extrabold text-teal-800">${st.rank}</span>
            <span class="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700">${st.badge}</span>
          </div>
          <div class="font-mono text-xs font-extrabold text-slate-900">${st.formula}</div>
          <p class="text-[11.5px] text-slate-600 leading-relaxed">${st.desc}</p>
        </div>
      `).join('');
}

export {
  initPkaLab,
  initResonanceLab,
  toggleLab7Guide,
  updatePkaLab,
  inspectArioFactor,
  checkLab7Quiz,
  updateResonanceLab,
  toggleResArrows,
  inspectResSite,
};
