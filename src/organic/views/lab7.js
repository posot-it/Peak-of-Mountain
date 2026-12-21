// 제7실 화면 마크업입니다. main.js가 페이지의 <main id="labMain">에 넣습니다.
export default `
<!-- =================================================================== -->
<!-- LAB 7: 산도(pKa · ARIO) 예측 & 공명 구조 반응성 비교기 (구 8번 심화) -->
<!-- =================================================================== -->
<section id="lab-7" class="lab-section hidden space-y-5">
  <div class="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
    <div>
      <span class="text-[11px] font-mono font-bold uppercase tracking-wider text-teal-700">Lab 07 · Acidity (pKa / ARIO) &amp; Resonance Reactivity</span>
      <h2 class="text-base sm:text-lg font-extrabold text-slate-900">산도(pKa) · ARIO 잣대 &amp; 공명 구조 반응성 랩</h2>
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <button onclick="toggleLab7Guide()" id="lab7GuideBtn" class="px-3 py-1.5 rounded-xl border border-teal-700/30 bg-teal-50 text-teal-800 text-xs font-bold hover:bg-teal-100 transition">
        📍 도식 해석 핀: ON
      </button>
      <div class="flex flex-wrap gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200">
        <button onclick="switchSubTab(7, 'A')" id="sub7-A" class="sub7-btn px-3 py-1.5 rounded-lg text-xs font-bold bg-teal-700 text-white">7-A. ARIO pKa 잣대 · 이온화 곡선 · 분액깔때기</button>
        <button onclick="switchSubTab(7, 'B')" id="sub7-B" class="sub7-btn px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600">7-B. 굽은 화살표 공명 &amp; 반응 자리 진단</button>
      </div>
    </div>
  </div>

  <!-- TAB 7-A: ARIO 기반 pKa 비교 & 산-염기 평형 · 분액깔때기 추출 시뮬레이터 -->
  <div id="lab7-panel-A" class="sub7-panel grid grid-cols-1 lg:grid-cols-12 gap-6">
    <div class="lg:col-span-5 space-y-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
      <div>
        <label class="block text-xs font-bold text-slate-500 uppercase mb-1.5">1. 산 A (Acid 1 · 정반응 양성자 주개)</label>
        <select id="pkaAcid1" onchange="updatePkaLab()" class="w-full rounded-xl bg-slate-50 border border-slate-300 px-3 py-2 text-xs font-semibold"></select>
      </div>

      <div>
        <label class="block text-xs font-bold text-slate-500 uppercase mb-1.5">2. 산 B (Acid 2 · 생성물 짝산, B⁻는 염기)</label>
        <select id="pkaAcid2" onchange="updatePkaLab()" class="w-full rounded-xl bg-slate-50 border border-slate-300 px-3 py-2 text-xs font-semibold"></select>
      </div>

      <!-- ARIO 4대 우선순위 클릭 진단 바 -->
      <div class="space-y-1.5">
        <span class="block text-xs font-bold text-slate-500 uppercase">ARIO 4대 짝염기 안정화 규칙 클릭 요약</span>
        <div class="grid grid-cols-4 gap-1.5">
          <button onclick="inspectArioFactor('A')" class="py-1.5 px-2 rounded-lg bg-teal-50 border border-teal-200 text-teal-900 text-xs font-extrabold hover:bg-teal-700 hover:text-white transition">1. Atom</button>
          <button onclick="inspectArioFactor('R')" class="py-1.5 px-2 rounded-lg bg-teal-50 border border-teal-200 text-teal-900 text-xs font-extrabold hover:bg-teal-700 hover:text-white transition">2. Res.</button>
          <button onclick="inspectArioFactor('I')" class="py-1.5 px-2 rounded-lg bg-teal-50 border border-teal-200 text-teal-900 text-xs font-extrabold hover:bg-teal-700 hover:text-white transition">3. Induc.</button>
          <button onclick="inspectArioFactor('O')" class="py-1.5 px-2 rounded-lg bg-teal-50 border border-teal-200 text-teal-900 text-xs font-extrabold hover:bg-teal-700 hover:text-white transition">4. Orbital</button>
        </div>
        <div id="arioFactorBox" class="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[11.5px] text-slate-700">
          <strong>1. Atom (원자):</strong> 같은 주기에서는 전기음성도(C &lt; N &lt; O &lt; F), 같은 족에서는 원자 크기(F &lt; Cl &lt; Br &lt; I)가 클수록 음전하가 안정화됩니다.
        </div>
      </div>

      <!-- pH 슬라이더 & 분액깔때기 추출 시뮬레이터 -->
      <div class="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200 space-y-2">
        <div class="flex items-center justify-between">
          <label class="text-xs font-bold text-amber-900">3. 수용액 pH 조절 (해리 분율 &amp; 추출 층 분리)</label>
          <span id="pkaEnvPhVal" class="font-mono text-xs font-extrabold text-amber-800">pH 7.0</span>
        </div>
        <input type="range" id="pkaEnvPhSlider" min="-2" max="16" step="0.2" value="7.0" oninput="updatePkaLab()" class="w-full" />
        <div class="flex justify-between text-[11px] font-mono font-bold">
          <span id="pkaAlphaHA" class="text-sky-800">중성 산형 [HA]: 0.6%</span>
          <span id="pkaAlphaA" class="text-teal-800">이온 짝염기 [A⁻]: 99.4%</span>
        </div>
        <div id="extractionStatusBox" class="p-2 rounded-lg bg-white border border-amber-200 text-[11.5px] font-semibold text-slate-800">
          🧪 분액깔때기 판정: 이온화(A⁻) 우세 → <strong>물층(Aqueous)으로 추출됨</strong>
        </div>
      </div>

      <div class="predict-target p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 transition-all">
        <div class="flex justify-between text-xs">
          <span class="text-slate-500">더 강한 산 (낮은 pKa)</span>
          <span id="pkaStrongerAcid" class="font-bold text-teal-800">아세트산 (pKa = 4.76)</span>
        </div>
        <div class="flex justify-between text-xs">
          <span class="text-slate-500">평형 상수 (K<sub>eq</sub> = 10<sup>pKa2 − pKa1</sup>)</span>
          <span id="pkaKeqVal" class="font-mono font-extrabold text-amber-800">8.71 × 10¹⁰</span>
        </div>
        <div class="flex justify-between text-xs">
          <span class="text-slate-500">우세 평형 방향</span>
          <span id="pkaEquilDir" class="font-bold text-sky-800">정반응 (약한 산 쪽 우세)</span>
        </div>
        <p id="pkaArioReason" class="text-xs text-slate-600 leading-relaxed pt-2 border-t border-slate-200"></p>
      </div>
    </div>

    <div class="lg:col-span-7 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
      <div class="flex items-center justify-between">
        <h3 class="text-sm sm:text-base font-extrabold text-slate-900">산-염기 평형 도식 · 전역 pKa 잣대 &amp; 해리 분율(α) 곡선</h3>
        <span class="text-xs font-mono text-teal-700 font-bold">pH = pKa 에서 [HA] = [A⁻] = 50%</span>
      </div>
      <div class="bg-slate-50 rounded-2xl border border-slate-200 p-3">
        <svg id="pkaSvg" viewBox="0 0 640 325" class="w-full h-auto chem-svg"></svg>
      </div>

      <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
        <div class="font-extrabold text-slate-900">📖 pKa 잣대 &amp; 해리 분율 곡선 핵심 독해법</div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-slate-700">
          <div class="p-2.5 rounded-lg bg-white border border-slate-200">
            <strong class="text-teal-800">① 평형 방향 판별</strong>
            <p class="mt-1">반응물 산(pKa₁)과 생성물 짝산(pKa₂) 중 <strong>pKa 값이 더 큰(약한 산) 쪽</strong>으로 평형이 이동합니다.</p>
          </div>
          <div class="p-2.5 rounded-lg bg-white border border-slate-200">
            <strong class="text-amber-800">② 50:50 완충 교차점</strong>
            <p class="mt-1">파란 곡선([HA])과 딥틸 곡선([A⁻])이 교차하는 지점이 <strong>pH = pKa</strong>이며 완충 능력이 최대입니다.</p>
          </div>
          <div class="p-2.5 rounded-lg bg-white border border-slate-200">
            <strong class="text-sky-800">③ 산-염기 추출 분리</strong>
            <p class="mt-1">용액 pH가 pKa보다 2 이상 높으면 99% 이상 이온화(A⁻)되어 물층으로 녹아 들어갑니다.</p>
          </div>
        </div>
      </div>

      <details class="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs">
        <summary class="font-bold cursor-pointer text-teal-800">📝 실전 산-염기 &amp; 추출 분리 셀프 체크 퀴즈 (클릭하여 열기)</summary>
        <div class="mt-3 space-y-2">
          <p class="font-semibold text-slate-800">벤조산(pKa 4.2), 페놀(pKa 10.0), 사이클로헥산올(pKa 16.0)이 섞인 에터 용액을 <strong>NaHCO₃ 수용액(짝산 H₂CO₃, pKa 6.4)</strong>으로 추출하면 어떤 물질만 물층으로 이동할까요?</p>
          <div class="flex flex-wrap gap-2">
            <button onclick="checkLab7Quiz('benzoic')" class="px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-teal-700 font-semibold">① 벤조산만 물층 이동</button>
            <button onclick="checkLab7Quiz('both')" class="px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-teal-700 font-semibold">② 벤조산과 페놀 모두 물층 이동</button>
            <button onclick="checkLab7Quiz('none')" class="px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-teal-700 font-semibold">③ 모두 유기층에 잔류</button>
          </div>
          <div id="lab7QuizFeedback" class="hidden p-2.5 rounded-lg mt-2"></div>
        </div>
      </details>
    </div>
  </div>

  <!-- TAB 7-B: 굽은 화살표 공명 & 하이브리드 전하·반응성 비교기 -->
  <div id="lab7-panel-B" class="sub7-panel hidden grid-cols-1 lg:grid-cols-12 gap-6">
    <div class="lg:col-span-4 space-y-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
      <div>
        <label class="block text-xs font-bold text-slate-500 uppercase mb-1.5">1. 공명 하이브리드 분자 선택 (6종)</label>
        <select id="resSelect" onchange="updateResonanceLab()" class="w-full rounded-xl bg-slate-50 border border-slate-300 px-3 py-2.5 text-sm font-semibold"></select>
      </div>

      <div class="flex items-center justify-between p-3 rounded-xl bg-teal-50 border border-teal-200">
        <span class="text-xs font-bold text-teal-900">전자쌍 이동 굽은 화살표 표시</span>
        <button onclick="toggleResArrows()" id="resArrowToggleBtn" class="px-3 py-1 rounded-lg bg-teal-700 text-white text-xs font-bold">ON (표시 중)</button>
      </div>

      <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
        <div class="text-xs font-extrabold text-slate-900">공명 기여도 평가 4대 우선순위</div>
        <ol class="text-xs text-slate-700 space-y-1.5 list-decimal list-inside leading-relaxed">
          <li><strong>옥텟 규칙 충족:</strong> 모든 2주기 원자가 8전자를 채운 구조</li>
          <li><strong>전하 분리 최소화:</strong> 중성 구조 &gt; 쌍성이온(전하 분리) 구조</li>
          <li><strong>음전하 위치:</strong> 전기음성도가 큰 원자(O &gt; N &gt; C)에 음전하</li>
          <li><strong>동등 공명 에너지:</strong> 에너지가 같은 구조가 많을수록 극대 안정화</li>
        </ol>
      </div>
    </div>

    <div class="lg:col-span-8 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h3 id="resTitle" class="text-base font-extrabold text-slate-900">카복실레이트 이온 (R–COO⁻)</h3>
        <span id="resHybridSummary" class="text-xs font-mono font-bold text-teal-700">동등한 2개 공명 구조 (50% : 50%)</span>
      </div>

      <div class="bg-slate-50 rounded-2xl border border-slate-200 p-3">
        <svg id="resDiagramSvg" viewBox="0 0 640 165" class="w-full h-auto chem-svg"></svg>
      </div>

      <!-- 원자 위치별 전자 밀도 & 실제 반응성 인스펙터 -->
      <div class="space-y-1.5">
        <span class="block text-xs font-bold text-slate-500 uppercase">원자 위치별 부분 전하 &amp; 실제 반응성 인스펙터 (클릭하여 진단)</span>
        <div id="resSiteButtons" class="flex flex-wrap gap-2"></div>
        <div id="resSiteInspector" class="p-3 rounded-xl bg-teal-50 border border-teal-200 text-xs text-teal-950 leading-relaxed"></div>
      </div>

      <div id="resCardsContainer" class="grid grid-cols-1 md:grid-cols-3 gap-3"></div>
      <div id="resDetailNote" class="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 leading-relaxed"></div>
    </div>
  </div>
</section>
`;
