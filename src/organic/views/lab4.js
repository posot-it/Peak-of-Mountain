// 제4실 화면 마크업입니다. main.js가 페이지의 <main id="labMain">에 넣습니다.
export default `
<!-- =================================================================== -->
<!-- LAB 4: 분광학 구조 결정 랩 (IR · 1H/13C NMR · DEPT · EI-MS)         -->
<!-- =================================================================== -->
<section id="lab-4" class="lab-section hidden space-y-5">
  <div class="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
    <div>
      <span class="text-[11px] font-mono font-bold uppercase tracking-wider text-teal-700">Lab 04 · Structure Determination (IR · NMR · MS)</span>
      <h2 class="text-base sm:text-lg font-extrabold text-slate-900">분광학 구조 결정 랩: IR · ¹H/¹³C NMR · DEPT &amp; MS</h2>
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <select id="specSampleSelect" onchange="loadSpectrumSample(this.value)" class="rounded-xl bg-slate-50 border border-slate-300 px-3 py-2 text-xs font-bold"></select>
      <button onclick="randomUnknownSample()" class="px-3.5 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold shadow-sm transition">
        🕵️ 미지 시료 랜덤 출제
      </button>
    </div>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
    <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
      <div class="text-xs text-slate-500">분자식 (Molecular Formula)</div>
      <div id="specFormula" class="font-mono text-2xl font-extrabold text-teal-700 mt-1">C₂H₆O</div>
    </div>
    <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
      <div class="text-xs text-slate-500">불포화도 (IHD)</div>
      <div id="specIHD" class="font-mono text-2xl font-extrabold text-slate-900 mt-1">0</div>
    </div>
    <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm md:col-span-2">
      <div class="text-xs text-slate-500">불포화도 구조적 해석</div>
      <div id="specIHDHint" class="text-xs sm:text-sm font-semibold mt-1.5 text-slate-700"></div>
    </div>
  </div>

  <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
    <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
      <div class="flex items-center justify-between">
        <div>
          <h3 class="text-sm font-extrabold text-slate-900">1. 적외선 스펙트럼 (IR · 4000–500 cm⁻¹)</h3>
          <p class="text-[11px] text-slate-500">피크를 클릭하거나 마우스를 올려 진동 모드를 확인하세요.</p>
        </div>
        <span class="text-[11px] font-mono px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200 font-bold">% Transmittance</span>
      </div>
      <div class="bg-slate-50 rounded-xl border border-slate-200 p-2">
        <svg id="irSvg" viewBox="0 0 540 220" class="w-full h-auto chem-svg"></svg>
      </div>
      <div id="irTooltipBox" class="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-900">
        피크 위에 마우스를 올리거나 클릭하면 파수(cm⁻¹)별 작용기 신축 진동이 표시됩니다.
      </div>
    </div>

    <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
      <div class="flex items-center justify-between">
        <div>
          <h3 class="text-sm font-extrabold text-slate-900">2. ¹H NMR 스펙트럼 (0 – 12 ppm, CDCl₃)</h3>
          <p class="text-[11px] text-slate-500">피크를 클릭하면 적분비와 n+1 분열 패턴을 분석합니다.</p>
        </div>
        <span class="text-[11px] font-mono px-2 py-0.5 rounded bg-sky-50 text-sky-700 border border-sky-200 font-bold">Chemical Shift (δ)</span>
      </div>
      <div class="bg-slate-50 rounded-xl border border-slate-200 p-2">
        <svg id="nmrSvg" viewBox="0 0 540 220" class="w-full h-auto chem-svg"></svg>
      </div>
      <div id="nmrZoomBox" class="p-3 rounded-xl bg-sky-50 border border-sky-200 text-xs text-sky-900">
        ¹H NMR 피크를 클릭하면 적분비, 다중도, n+1 이웃 수소 해설이 표시됩니다.
      </div>
    </div>
  </div>

  <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
    <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 class="text-sm font-extrabold text-slate-900">3. ¹³C NMR &amp; DEPT 스펙트럼 (0 – 220 ppm)</h3>
          <p class="text-[11px] text-slate-500">DEPT 모드를 전환해 C, CH, CH₂, CH₃ 차수를 판별하세요.</p>
        </div>
        <div class="flex items-center gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200">
          <button onclick="setC13Mode('broadband')" id="c13Btn-broadband" class="c13-mode-btn px-2 py-1 rounded text-[10px] font-bold bg-teal-700 text-white">¹³C 전체</button>
          <button onclick="setC13Mode('dept90')" id="c13Btn-dept90" class="c13-mode-btn px-2 py-1 rounded text-[10px] font-semibold text-slate-600">DEPT-90 (CH)</button>
          <button onclick="setC13Mode('dept135')" id="c13Btn-dept135" class="c13-mode-btn px-2 py-1 rounded text-[10px] font-semibold text-slate-600">DEPT-135 (±)</button>
        </div>
      </div>
      <div class="bg-slate-50 rounded-xl border border-slate-200 p-2">
        <svg id="c13Svg" viewBox="0 0 540 220" class="w-full h-auto chem-svg"></svg>
      </div>
      <div id="c13DetailBox" class="p-3 rounded-xl bg-teal-50 border border-teal-200 text-xs text-teal-900">
        탄소 피크를 클릭하면 화학적 이동(δ ppm)과 DEPT 탄소 차수 판별법이 표시됩니다.
      </div>
    </div>

    <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
      <div class="flex items-center justify-between">
        <div>
          <h3 class="text-sm font-extrabold text-slate-900">4. 질량 스펙트럼 (EI-MS · 70 eV, m/z)</h3>
          <p class="text-[11px] text-slate-500">분자 이온(M⁺·) 및 기준 피크(Base Peak)를 클릭하세요.</p>
        </div>
        <span id="msMolWeightBadge" class="text-[11px] font-mono px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 font-bold">M⁺· = 46</span>
      </div>
      <div class="bg-slate-50 rounded-xl border border-slate-200 p-2">
        <svg id="msSvg" viewBox="0 0 540 220" class="w-full h-auto chem-svg"></svg>
      </div>
      <div id="msDetailBox" class="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
        질량 피크를 클릭하면 m/z 값에 해당하는 이온 화학식과 결합 절단 경로가 표시됩니다.
      </div>
    </div>
  </div>

  <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div>
        <h3 class="text-base font-extrabold text-slate-900">구조 추론 퀴즈: 위 4종 스펙트럼에 해당하는 미지 시료는?</h3>
        <p class="text-xs text-slate-500">분자식, 불포화도, IR 밴드, NMR 분열 및 DEPT 위상, MS 조각 이온을 종합해 선택하세요.</p>
      </div>
      <span id="specQuizStatus" class="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-600 border border-slate-200">후보 선택 대기 중</span>
    </div>
    <div id="specCandidatesGrid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"></div>
    <div id="specExplanationBox" class="hidden p-4 rounded-xl border text-xs leading-relaxed"></div>
  </div>
</section>
`;
