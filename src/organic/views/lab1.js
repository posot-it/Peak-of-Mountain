// 제1실 화면 마크업입니다. main.js가 페이지의 <main id="labMain">에 넣습니다.
export default `
<!-- =================================================================== -->
<!-- LAB 1: 입체화학 & 형태 이성질체 랩                                   -->
<!-- =================================================================== -->
<section id="lab-1" class="lab-section space-y-5">
  <div class="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
    <div>
      <span class="text-[11px] font-mono font-bold uppercase tracking-wider text-teal-700">Lab 01 · Stereochemistry &amp; Conformational Analysis</span>
      <h2 class="text-base sm:text-lg font-extrabold text-slate-900">입체화학 &amp; 형태 이성질체 랩</h2>
    </div>
    <div class="flex flex-wrap gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200">
      <button onclick="switchSubTab(1, 'A')" id="sub1-A" class="sub1-btn px-3 py-1.5 rounded-lg text-xs font-bold bg-teal-700 text-white">1-A. 뉴먼 투영식 &amp; 회전 에너지</button>
      <button onclick="switchSubTab(1, 'B')" id="sub1-B" class="sub1-btn px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600">1-B. 사이클로헥세인 의자 반전</button>
      <button onclick="switchSubTab(1, 'C')" id="sub1-C" class="sub1-btn px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600">1-C. 키랄 중심 R/S 판별기</button>
    </div>
  </div>

  <!-- TAB 1-A: 뉴먼 투영식 -->
  <div id="lab1-panel-A" class="sub1-panel grid grid-cols-1 lg:grid-cols-12 gap-6">
    <div class="lg:col-span-5 space-y-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
      <div>
        <label class="block text-xs font-bold text-slate-500 uppercase mb-1.5">1. 기준 결합 축 분자 (C2–C3 축)</label>
        <select id="newmanMolSelect" onchange="updateNewman()" class="w-full rounded-xl bg-slate-50 border border-slate-300 px-3 py-2.5 text-sm font-semibold text-slate-800 focus:outline-none focus:border-teal-700">
          <option value="butane">뷰테인 (Butane, CH₃–CH₂–CH₂–CH₃)</option>
          <option value="ethane">에테인 (Ethane, CH₃–CH₃)</option>
          <option value="dichloroethane">1,2-다이클로로에테인 (ClCH₂–CH₂Cl)</option>
        </select>
      </div>

      <div class="space-y-2">
        <div class="flex items-center justify-between">
          <label class="text-xs font-bold text-slate-500 uppercase">2. 이면각 (Dihedral Angle, θ)</label>
          <span id="dihedralVal" class="font-mono text-base font-extrabold text-teal-700">180°</span>
        </div>
        <input type="range" id="dihedralSlider" min="0" max="360" step="5" value="180" oninput="updateNewman()" class="w-full" />
        <div class="grid grid-cols-4 gap-1.5 pt-1">
          <button onclick="setDihedral(0)" class="px-2 py-1.5 rounded-lg text-[11px] font-bold bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100">0° 완전가리움</button>
          <button onclick="setDihedral(60)" class="px-2 py-1.5 rounded-lg text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100">60° 고슈</button>
          <button onclick="setDihedral(120)" class="px-2 py-1.5 rounded-lg text-[11px] font-bold bg-orange-50 text-orange-700 border border-orange-200 hover:bg-orange-100">120° 가리움</button>
          <button onclick="setDihedral(180)" class="px-2 py-1.5 rounded-lg text-[11px] font-bold bg-teal-50 text-teal-800 border border-teal-200 hover:bg-teal-100">180° 안티</button>
        </div>
      </div>

      <div class="predict-target p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5 transition-all">
        <div class="flex items-center justify-between">
          <span class="text-xs text-slate-500">현재 입체형태 명칭</span>
          <span id="conformerName" class="text-xs font-bold px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-800">Anti (엇갈린 형태)</span>
        </div>
        <div class="flex items-center justify-between">
          <span class="text-xs text-slate-500">상대 위치 에너지 (ΔE)</span>
          <span id="conformerEnergy" class="font-mono text-sm font-extrabold text-amber-700">0.0 kJ/mol</span>
        </div>
        <div class="flex items-center justify-between">
          <span class="text-xs text-slate-500">무리 종류 (Strain)</span>
          <span id="conformerStrainType" class="text-xs font-bold text-slate-800">없음 (최저 에너지)</span>
        </div>
        <p id="conformerDesc" class="text-xs text-slate-600 leading-relaxed pt-2 border-t border-slate-200"></p>
      </div>
    </div>

    <div class="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center justify-between">
        <div class="w-full flex items-center justify-between mb-1">
          <span class="text-xs font-bold text-slate-600">뉴먼 투영식 (앞 C2 → 뒤 C3)</span>
          <span class="text-[11px] font-mono text-teal-700 font-bold">Front / Rear</span>
        </div>
        <svg id="newmanSvg" viewBox="0 0 300 300" class="w-full max-w-[270px] h-auto chem-svg"></svg>
        <div class="text-[11px] text-slate-500 text-center">붉은 점선 호: 입체 반발(Steric) 및 비틀림 무리 구간</div>
      </div>

      <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
        <div class="flex items-center justify-between mb-1">
          <span class="text-xs font-bold text-slate-600">회전 위치에너지 곡선 (0°–360°)</span>
          <span class="text-[11px] font-mono text-amber-700 font-bold">kJ/mol</span>
        </div>
        <svg id="newmanEnergySvg" viewBox="0 0 320 260" class="w-full h-auto chem-svg"></svg>
        <div class="text-[11px] text-slate-500">실온(298 K) 열에너지로 단일결합 회전 장벽을 자유롭게 넘습니다.</div>
      </div>
    </div>
  </div>

  <!-- TAB 1-B: 사이클로헥세인 의자 반전 -->
  <div id="lab1-panel-B" class="sub1-panel hidden grid-cols-1 lg:grid-cols-12 gap-6">
    <div class="lg:col-span-5 space-y-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
      <div class="flex items-center justify-between">
        <h3 class="text-sm font-bold text-slate-900">치환기 및 입체 배열 설정</h3>
        <button onclick="triggerRingFlip()" class="px-3.5 py-1.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold shadow-sm transition">
          🔄 고리 반전 (Ring Flip)
        </button>
      </div>

      <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
        <div class="flex items-center justify-between">
          <span class="text-xs font-bold text-teal-800">C1 위치 치환기</span>
          <div class="flex gap-1 text-xs">
            <button onclick="setChairDir(1, 'up')" id="c1-up" class="px-2.5 py-0.5 rounded bg-teal-700 text-white font-bold">Up (쐐기)</button>
            <button onclick="setChairDir(1, 'down')" id="c1-down" class="px-2.5 py-0.5 rounded bg-slate-200 text-slate-600 font-semibold">Down (점선)</button>
          </div>
        </div>
        <select id="chairSub1" onchange="updateChair()" class="w-full rounded-lg bg-white border border-slate-300 px-2.5 py-1.5 text-xs font-semibold">
          <option value="tBu">-C(CH₃)₃ (tert-Butyl · A = 22.8 kJ/mol)</option>
          <option value="iPr">-CH(CH₃)₂ (Isopropyl · A = 9.2 kJ/mol)</option>
          <option value="Et">-CH₂CH₃ (Ethyl · A = 7.9 kJ/mol)</option>
          <option value="Me" selected>-CH₃ (Methyl · A = 7.6 kJ/mol)</option>
          <option value="OH">-OH (Hydroxyl · A = 4.2 kJ/mol)</option>
          <option value="Cl">-Cl (Chloro · A = 2.0 kJ/mol)</option>
        </select>
      </div>

      <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
        <div class="flex items-center justify-between">
          <span class="text-xs font-bold text-sky-800">두 번째 치환기 위치</span>
          <select id="chairPos2" onchange="updateChair()" class="rounded-lg bg-white border border-slate-300 px-2 py-0.5 text-xs font-bold">
            <option value="none">없음 (일치환)</option>
            <option value="2">C2 위치 (1,2-이치환)</option>
            <option value="3">C3 위치 (1,3-이치환)</option>
            <option value="4" selected>C4 위치 (1,4-이치환)</option>
          </select>
        </div>
        <div id="chairSub2Controls" class="space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs text-slate-600">배열 방향 (Cis / Trans 결정)</span>
            <div class="flex gap-1 text-xs">
              <button onclick="setChairDir(2, 'up')" id="c2-up" class="px-2.5 py-0.5 rounded bg-sky-700 text-white font-bold">Up (쐐기)</button>
              <button onclick="setChairDir(2, 'down')" id="c2-down" class="px-2.5 py-0.5 rounded bg-slate-200 text-slate-600 font-semibold">Down (점선)</button>
            </div>
          </div>
          <select id="chairSub2" onchange="updateChair()" class="w-full rounded-lg bg-white border border-slate-300 px-2.5 py-1.5 text-xs font-semibold">
            <option value="Me" selected>-CH₃ (Methyl · A = 7.6 kJ/mol)</option>
            <option value="tBu">-C(CH₃)₃ (tert-Butyl · A = 22.8 kJ/mol)</option>
            <option value="Et">-CH₂CH₃ (Ethyl · A = 7.9 kJ/mol)</option>
            <option value="OH">-OH (Hydroxyl · A = 4.2 kJ/mol)</option>
            <option value="Cl">-Cl (Chloro · A = 2.0 kJ/mol)</option>
          </select>
        </div>
      </div>

      <div class="predict-target p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 transition-all">
        <div class="flex justify-between text-xs">
          <span class="text-slate-500">에너지 차이 (ΔG° = G<sub>B</sub> − G<sub>A</sub>)</span>
          <span id="chairDeltaG" class="font-mono font-extrabold text-amber-700">0.0 kJ/mol</span>
        </div>
        <div class="flex justify-between text-xs">
          <span class="text-slate-500">평형 상수 (K<sub>eq</sub> = [B]/[A], 298 K)</span>
          <span id="chairKeq" class="font-mono font-extrabold text-teal-700">1.00</span>
        </div>
        <div class="w-full h-3 rounded-full bg-slate-200 overflow-hidden flex mt-1">
          <div id="chairBarA" class="bg-teal-700 h-full transition-all duration-300" style="width: 50%"></div>
          <div id="chairBarB" class="bg-amber-500 h-full transition-all duration-300" style="width: 50%"></div>
        </div>
        <div class="flex justify-between text-[11px] font-mono font-bold">
          <span id="chairRatioA" class="text-teal-800">형태 A: 50.0%</span>
          <span id="chairRatioB" class="text-amber-700">형태 B: 50.0%</span>
        </div>
        <p id="chairSummary" class="text-xs text-slate-600 pt-1 leading-relaxed"></p>
      </div>
    </div>

    <div class="lg:col-span-7 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
      <div class="flex items-center justify-between mb-3">
        <h3 class="text-sm font-bold text-slate-900">의자형 입체형태 평형 비교 (Chair A ⇌ Chair B)</h3>
        <span id="chairActiveBadge" class="text-xs font-bold px-2.5 py-1 rounded-lg bg-teal-50 text-teal-800 border border-teal-200">현재 활성: 형태 A</span>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-auto">
        <div id="chairCardA" class="p-3 rounded-2xl border-2 border-teal-700 bg-slate-50 transition-all">
          <div class="flex justify-between items-center mb-1">
            <span class="text-xs font-extrabold text-teal-800">의자 형태 A (Chair A)</span>
            <span id="chairStrainA" class="font-mono text-xs font-bold text-slate-700">0.0 kJ/mol</span>
          </div>
          <svg id="chairSvgA" viewBox="0 0 280 230" class="w-full h-auto chem-svg"></svg>
        </div>

        <div id="chairCardB" class="p-3 rounded-2xl border border-slate-200 bg-slate-50 transition-all">
          <div class="flex justify-between items-center mb-1">
            <span class="text-xs font-extrabold text-amber-700">의자 형태 B (Flipped B)</span>
            <span id="chairStrainB" class="font-mono text-xs font-bold text-slate-700">0.0 kJ/mol</span>
          </div>
          <svg id="chairSvgB" viewBox="0 0 280 230" class="w-full h-auto chem-svg"></svg>
        </div>
      </div>

      <div class="mt-4 p-3 rounded-xl bg-teal-50/70 border border-teal-200 text-xs text-slate-700">
        💡 <strong>고리 반전 핵심 원리:</strong> 고리 반전이 일어나면 <strong>Up/Down(쐐기/점선) 방향은 절대 변하지 않고</strong>, 축방향(Axial)과 적도방향(Equatorial)만 서로 맞바뀝니다.
      </div>
    </div>
  </div>

  <!-- TAB 1-C: 키랄 중심 R/S 판별기 -->
  <div id="lab1-panel-C" class="sub1-panel hidden grid-cols-1 lg:grid-cols-12 gap-6">
    <div class="lg:col-span-5 space-y-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
      <div class="flex items-center justify-between">
        <h3 class="text-sm font-bold text-slate-900">CIP 우선순위 &amp; 절대 배열 판별</h3>
        <button onclick="randomRSProblem()" class="px-3 py-1 rounded-lg bg-teal-50 text-teal-800 border border-teal-200 text-xs font-bold hover:bg-teal-100">
          🎲 무한 랜덤 출제
        </button>
      </div>

      <div id="rsScore" class="px-3 py-2 rounded-xl bg-teal-50/60 border border-teal-100 text-[11.5px] text-slate-700"></div>

      <div>
        <label class="block text-xs font-bold text-slate-500 mb-1">연습 화합물 선택</label>
        <select id="rsSelect" onchange="loadRSProblem(parseInt(this.value))" class="w-full rounded-xl bg-slate-50 border border-slate-300 px-3 py-2 text-xs font-semibold"></select>
      </div>

      <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
        <div class="flex items-center justify-between">
          <span class="text-xs font-bold text-slate-800">1단계: 치환기 우선순위 (1 → 4)</span>
          <button onclick="toggleRSPriority()" class="text-[11px] font-bold text-teal-700 underline">우선순위 보기/숨기기</button>
        </div>
        <div id="rsPriorityList" class="space-y-1.5 text-xs hidden text-slate-700"></div>
      </div>

      <div class="space-y-2">
        <span class="block text-xs font-bold text-slate-800">2단계: 이 입체중심의 절대 배열은?</span>
        <div class="grid grid-cols-2 gap-3">
          <button onclick="checkRSAnswer('R')" class="py-3 rounded-xl border-2 border-teal-700/30 bg-teal-50 hover:bg-teal-700 hover:text-white text-teal-900 font-extrabold text-sm transition">
            (R) 배열 (Rectus · 시계)
          </button>
          <button onclick="checkRSAnswer('S')" class="py-3 rounded-xl border-2 border-sky-700/30 bg-sky-50 hover:bg-sky-700 hover:text-white text-sky-900 font-extrabold text-sm transition">
            (S) 배열 (Sinister · 반시계)
          </button>
        </div>
      </div>

      <div id="rsFeedback" class="hidden p-4 rounded-xl border text-xs leading-relaxed"></div>
    </div>

    <div class="lg:col-span-7 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center justify-between">
      <div class="w-full flex items-center justify-between">
        <div>
          <h3 id="rsTitle" class="text-base font-extrabold text-slate-900">2-브로모뷰테인</h3>
          <p id="rsFormula" class="text-xs text-slate-500">분자식: C₄H₉Br</p>
        </div>
        <span id="rsLowestBadge" class="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 border border-slate-200">4순위 위치: 뒤쪽 (점선)</span>
      </div>

      <svg id="rsSvg" viewBox="0 0 380 280" class="w-full max-w-[350px] h-auto chem-svg my-2"></svg>

      <div class="w-full p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
        <strong>판별 핵심 규칙:</strong> 4순위 치환기가 <strong>점선(뒤쪽)</strong>에 있으면 1→2→3 시계 방향이 <strong>(R)</strong>, 반시계 방향이 <strong>(S)</strong>입니다. 만약 4순위가 <strong>쐐기선(앞쪽)</strong>에 나와 있으면 결과를 <strong>반전</strong>하세요!
      </div>
    </div>
  </div>
</section>
`;
