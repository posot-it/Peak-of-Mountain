// 제6실 화면 마크업입니다. main.js가 페이지의 <main id="labMain">에 넣습니다.
export default `
<!-- =================================================================== -->
<!-- LAB 6: 퍼리사이클릭 반응 & 프론티어 분자 오비탈(FMO · HOMO/LUMO) 랩 -->
<!-- =================================================================== -->
<section id="lab-6" class="lab-section hidden space-y-5">
  <div class="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
    <div>
      <span class="text-[11px] font-mono font-bold uppercase tracking-wider text-teal-700">Lab 06 · Pericyclic Reactions &amp; Frontier Molecular Orbitals</span>
      <h2 class="text-base sm:text-lg font-extrabold text-slate-900">퍼리사이클릭 반응 &amp; 프론티어 분자 오비탈(FMO) 랩</h2>
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <button onclick="toggleLab6Guide()" id="lab6GuideBtn" class="px-3 py-1.5 rounded-xl border border-teal-700/30 bg-teal-50 text-teal-800 text-xs font-bold hover:bg-teal-100 transition">
        📍 도식 해석 핀: ON
      </button>
      <div class="flex flex-wrap gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200">
        <button onclick="switchSubTab(6, 'A')" id="sub6-A" class="sub6-btn px-3 py-1.5 rounded-lg text-xs font-bold bg-teal-700 text-white">6-A. 전자고리화 오비탈 회전</button>
        <button onclick="switchSubTab(6, 'B')" id="sub6-B" class="sub6-btn px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600">6-B. [4+2] vs [2+2] &amp; Endo/Exo</button>
        <button onclick="switchSubTab(6, 'C')" id="sub6-C" class="sub6-btn px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600">6-C. [3,3]-시그마트로피 의자 TS</button>
      </div>
    </div>
  </div>

  <!-- TAB 6-A: 전자고리화 반응 & 실시간 말단 p-오비탈 회전 -->
  <div id="lab6-panel-A" class="sub6-panel grid grid-cols-1 lg:grid-cols-12 gap-6">
    <div class="lg:col-span-4 space-y-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
      <div>
        <label class="block text-xs font-bold text-slate-500 uppercase mb-1.5">1. 공액 폴리엔 π 전자 수 선택</label>
        <select id="fmoPiSystem" onchange="updateFMO()" class="w-full rounded-xl bg-slate-50 border border-slate-300 px-3 py-2.5 text-sm font-semibold">
          <option value="4pi" selected>4π 전자계 (1,3-뷰타다이엔 ⇌ 사이클로뷰텐)</option>
          <option value="6pi">6π 전자계 (1,3,5-헥사트라이엔 ⇌ 1,3-사이클로헥사다이엔)</option>
          <option value="8pi">8π 전자계 (1,3,5,7-옥타테트라엔 ⇌ 1,3,5-사이클로옥타트라이엔)</option>
        </select>
      </div>

      <div>
        <label class="block text-xs font-bold text-slate-500 uppercase mb-1.5">2. 활성화 조건 (Activation Condition)</label>
        <div class="grid grid-cols-2 gap-2">
          <button onclick="setFMOCondition('thermal')" id="fmoCondThermal" class="py-2.5 px-3 rounded-xl font-bold text-xs bg-rose-600 text-white shadow-sm transition">
            🔥 열 조건 (Δ · 바닥상태)
          </button>
          <button onclick="setFMOCondition('photo')" id="fmoCondPhoto" class="py-2.5 px-3 rounded-xl font-bold text-xs bg-slate-100 text-slate-700 border border-slate-200 transition">
            ☀️ 광화학 (hν · 들뜬상태)
          </button>
        </div>
      </div>

      <div>
        <label class="block text-xs font-bold text-slate-500 uppercase mb-1.5">3. 말단 치환기(–CH₃) 입체 배치</label>
        <select id="fmoSubstConfig" onchange="updateFMO()" class="w-full rounded-xl bg-slate-50 border border-slate-300 px-3 py-2 text-xs font-semibold">
          <option value="EE" selected>(2E, 4E)-다이메틸 폴리엔 (양쪽 바깥쪽 배치)</option>
          <option value="EZ">(2E, 4Z)-다이메틸 폴리엔 (한쪽 바깥 · 한쪽 안쪽)</option>
        </select>
      </div>

      <div class="p-3.5 rounded-xl bg-teal-50/70 border border-teal-200 space-y-2">
        <div class="flex items-center justify-between">
          <label class="text-xs font-bold text-teal-900">4. 고리 닫힘 회전 진행도 (0° → 90°)</label>
          <div class="flex items-center gap-2">
            <span id="fmoRotAngleText" class="font-mono text-xs font-extrabold text-teal-800">45°</span>
            <button onclick="animateFMORotation()" class="px-2.5 py-0.5 rounded bg-teal-700 hover:bg-teal-800 text-white text-[11px] font-bold">▶ 회전</button>
          </div>
        </div>
        <input type="range" id="fmoRotSlider" min="0" max="90" step="5" value="45" oninput="updateFMO()" class="w-full" />
        <div class="flex justify-between text-[10px] text-slate-500 font-mono">
          <span>0° (열린 폴리엔)</span>
          <span>45° (전이상태)</span>
          <span>90° (σ 결합 완성)</span>
        </div>
      </div>

      <div class="predict-target p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 transition-all">
        <div class="flex items-center justify-between text-xs">
          <span class="text-slate-500">활성 HOMO 오비탈</span>
          <span id="fmoActiveOrbital" class="font-mono font-bold text-teal-800">ψ₂ (마디 1개)</span>
        </div>
        <div class="flex items-center justify-between text-xs">
          <span class="text-slate-500">대칭 허용 회전 방식</span>
          <span id="fmoRotationMode" class="font-extrabold text-amber-800">Conrotatory (동방향)</span>
        </div>
        <div class="flex items-center justify-between text-xs">
          <span class="text-slate-500">생성물 입체이성질체</span>
          <span id="fmoProductStereo" class="font-bold text-sky-800">trans-이치환 고리</span>
        </div>
        <p id="fmoExplanation" class="text-xs text-slate-600 leading-relaxed pt-2 border-t border-slate-200"></p>
      </div>
    </div>

    <div class="lg:col-span-8 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h3 class="text-sm sm:text-base font-extrabold text-slate-900">π 분자 오비탈 에너지 사다리(클릭 진단) &amp; 말단 p-오비탈 회전</h3>
        <span class="text-xs font-mono text-teal-700 font-bold">파랑(+) · 빨강(−) 동일 위상 겹침 = σ 결합</span>
      </div>

      <div class="bg-slate-50 rounded-2xl border border-slate-200 p-3">
        <svg id="fmoElectroSvg" viewBox="0 0 660 295" class="w-full h-auto chem-svg"></svg>
      </div>

      <div id="fmoOrbitalInspector" class="p-3 rounded-xl bg-teal-50 border border-teal-200 text-xs text-teal-900">
        💡 왼쪽 에너지 사다리의 오비탈 선(ψ₁ ~ ψₙ)을 클릭하면 마디(Node) 개수와 양 말단 위상 대칭성을 진단합니다.
      </div>

      <!-- 핵심 독해법 3단계 카드 -->
      <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
        <div class="font-extrabold text-slate-900">📖 Woodward-Hoffmann 전자고리화 도식 핵심 독해법</div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-slate-700">
          <div class="p-2.5 rounded-lg bg-white border border-slate-200">
            <strong class="text-teal-800">① 말단 위상(+, −) 확인</strong>
            <p class="mt-1 leading-relaxed">HOMO(ψ<sub>k</sub>)의 마디 수(k−1)가 <strong>홀수</strong>면 양 끝 위상이 반대, <strong>짝수</strong>면 양 끝 위상이 같습니다.</p>
          </div>
          <div class="p-2.5 rounded-lg bg-white border border-slate-200">
            <strong class="text-amber-800">② 보강 겹침 회전 결정</strong>
            <p class="mt-1 leading-relaxed">파란(+) 로브끼리 안쪽에서 만나려면 위상이 반대일 때 <strong>Conrotatory(동방향)</strong>, 같을 때 <strong>Disrotatory(역방향)</strong>로 돕니다.</p>
          </div>
          <div class="p-2.5 rounded-lg bg-white border border-slate-200">
            <strong class="text-sky-800">③ 메틸기 방향 추적</strong>
            <p class="mt-1 leading-relaxed">회전 후 두 CH₃가 모두 ▲(Up) 또는 모두 ┆(Down)이면 <strong>cis</strong>, 서로 엇갈리면 <strong>trans</strong> 고리가 됩니다.</p>
          </div>
        </div>
      </div>

      <!-- 실전 개념 셀프 체크 퀴즈 -->
      <details class="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs">
        <summary class="font-bold cursor-pointer text-teal-800">📝 실전 개념 셀프 체크 퀴즈 (클릭하여 열기)</summary>
        <div class="mt-3 space-y-2">
          <p class="font-semibold text-slate-800">(2E, 4Z, 6Z)-옥타트라이엔(6π 전자계 · 한쪽 바깥, 한쪽 안쪽 메틸 배치)을 <strong>광화학(hν) 조건</strong>에서 고리화하면 어떤 회전 방식과 생성물이 얻어질까요?</p>
          <div class="flex flex-wrap gap-2">
            <button onclick="checkLab6Quiz('con_trans')" class="px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-teal-700 font-semibold">① Conrotatory → trans-이성질체</button>
            <button onclick="checkLab6Quiz('dis_cis')" class="px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-teal-700 font-semibold">② Disrotatory → cis-이성질체</button>
            <button onclick="checkLab6Quiz('con_cis')" class="px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-teal-700 font-semibold">③ Conrotatory → cis-이성질체</button>
          </div>
          <div id="lab6QuizFeedback" class="hidden p-2.5 rounded-lg mt-2"></div>
        </div>
      </details>
    </div>
  </div>

  <!-- TAB 6-B: 고리화 첨가 [4+2] vs [2+2] FMO 겹침 & Endo/Exo -->
  <div id="lab6-panel-B" class="sub6-panel hidden grid-cols-1 lg:grid-cols-12 gap-6">
    <div class="lg:col-span-4 space-y-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
      <div>
        <label class="block text-xs font-bold text-slate-500 uppercase mb-1.5">1. 고리화 첨가 반응 유형 선택</label>
        <select id="cycloTypeSelect" onchange="updateCycloaddition()" class="w-full rounded-xl bg-slate-50 border border-slate-300 px-3 py-2.5 text-sm font-semibold">
          <option value="42_thermal" selected>[4+2] Diels-Alder · 열 조건 (Δ)</option>
          <option value="22_thermal">[2+2] 알켄 이합체화 · 열 조건 (Δ)</option>
          <option value="22_photo">[2+2] 알켄 이합체화 · 광화학 (hν)</option>
        </select>
      </div>

      <div id="dielsSubstControl" class="space-y-3">
        <div>
          <label class="block text-xs font-bold text-slate-500 uppercase mb-1.5">2. 치환기 전자 효과 (HOMO–LUMO 간격)</label>
          <select id="cycloSubstEffect" onchange="updateCycloaddition()" class="w-full rounded-xl bg-slate-50 border border-slate-300 px-3 py-2 text-xs font-semibold">
            <option value="unsub">비치환 기본 반응 (1,3-뷰타다이엔 + 에텐 · 느림)</option>
            <option value="normal" selected>정상 전자요구: EDG 다이엔(-OMe) + EWG 친다이엔체(-CHO)</option>
            <option value="inverse">역전자요구: EWG 다이엔 + EDG 친다이엔체</option>
          </select>
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-500 uppercase mb-1.5">3. 접근 입체 배향 (Endo vs Exo 선택성)</label>
          <div class="grid grid-cols-2 gap-2">
            <button onclick="setCycloApproach('endo')" id="cycloEndoBtn" class="py-2 px-2.5 rounded-xl text-xs font-bold bg-teal-700 text-white shadow-sm">
              Endo 접근 (주생성물)
            </button>
            <button onclick="setCycloApproach('exo')" id="cycloExoBtn" class="py-2 px-2.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200">
              Exo 접근 (부생성물)
            </button>
          </div>
        </div>
      </div>

      <div class="predict-target p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5 transition-all">
        <div class="flex items-center justify-between text-xs">
          <span class="text-slate-500">대칭 허용 여부</span>
          <span id="cycloStatusBadge" class="font-extrabold px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-800">Suprafacial 대칭 허용</span>
        </div>
        <div class="flex items-center justify-between text-xs">
          <span class="text-slate-500">지배 오비탈 상호작용</span>
          <span id="cycloPairText" class="font-mono font-bold text-sky-800">HOMO(다이엔) ↔ LUMO(친다이엔체)</span>
        </div>
        <div class="flex items-center justify-between text-xs">
          <span class="text-slate-500">상대 반응 속도</span>
          <span id="cycloRateText" class="font-mono font-bold text-amber-800">매우 빠름 (ΔE 축소)</span>
        </div>
        <p id="cycloRationale" class="text-xs text-slate-600 leading-relaxed pt-2 border-t border-slate-200"></p>
      </div>
    </div>

    <div class="lg:col-span-8 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h3 class="text-sm sm:text-base font-extrabold text-slate-900">프론티어 오비탈 간격(ΔE) &amp; Suprafacial · Endo 위상 정합성</h3>
        <span id="cycloEndoBadge" class="text-xs font-mono text-teal-700 font-bold">Endo: C2/C3 이차 궤도 겹침 안정화</span>
      </div>
      <div class="bg-slate-50 rounded-2xl border border-slate-200 p-3">
        <svg id="fmoCycloSvg" viewBox="0 0 660 275" class="w-full h-auto chem-svg"></svg>
      </div>
      <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
        <div class="font-extrabold text-slate-900">📖 고리화 첨가 FMO 도식 핵심 독해법</div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-slate-700">
          <div class="p-2.5 rounded-lg bg-white border border-slate-200">
            <strong class="text-amber-800">① 세로축 에너지 간격(ΔE)</strong>
            <p class="mt-1">EDG는 HOMO를 밀어 올리고 EWG는 LUMO를 끌어내려 ΔE가 좁아질수록 반응 속도가 수천 배 빨라집니다.</p>
          </div>
          <div class="p-2.5 rounded-lg bg-white border border-slate-200">
            <strong class="text-sky-800">② 양 말단 위상 일치</strong>
            <p class="mt-1">두 반응물의 양쪽 끝 오비탈 부호가 동시에 같아야 Suprafacial(같은 면) 고리화가 대칭 허용됩니다.</p>
          </div>
          <div class="p-2.5 rounded-lg bg-white border border-slate-200">
            <strong class="text-teal-800">③ Endo 이차 궤도 겹침</strong>
            <p class="mt-1">친다이엔체의 카보닐 π* 오비탈이 다이엔의 C2–C3 로브 아래로 포개져 전이상태 에너지를 낮춥니다.</p>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- TAB 6-C: [3,3]-시그마트로피 자리옮김 (Cope & Claisen) -->
  <div id="lab6-panel-C" class="sub6-panel hidden grid-cols-1 lg:grid-cols-12 gap-6">
    <div class="lg:col-span-4 space-y-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
      <div>
        <label class="block text-xs font-bold text-slate-500 uppercase mb-1.5">1. [3,3]-시그마트로피 자리옮김 선택</label>
        <select id="sigmaTypeSelect" onchange="updateSigmatropic()" class="w-full rounded-xl bg-slate-50 border border-slate-300 px-3 py-2.5 text-sm font-semibold">
          <option value="claisen" selected>클라이젠 자리옮김 (Claisen · 알릴 바이닐 에터)</option>
          <option value="aromatic_claisen">방향족 클라이젠 자리옮김 (알릴 페닐 에터 → o-알릴페놀)</option>
          <option value="cope">코프 자리옮김 (Cope · 1,5-다이엔)</option>
          <option value="oxy_cope">옥시-코프 자리옮김 (Oxy-Cope · 3-하이드록시-1,5-다이엔)</option>
        </select>
      </div>

      <div>
        <label class="block text-xs font-bold text-slate-500 uppercase mb-1.5">2. 의자형 전이상태(Chair TS) 치환기 위치</label>
        <select id="sigmaSubstPos" onchange="updateSigmatropic()" class="w-full rounded-xl bg-slate-50 border border-slate-300 px-3 py-2 text-xs font-semibold">
          <option value="eq" selected>적도위 배치 (Equatorial TS · 입체 반발 최소 → (E)-알켄)</option>
          <option value="ax">축방향 배치 (Axial TS · 1,3-이축 반발 → (Z)-알켄 부생성물)</option>
        </select>
      </div>

      <div class="predict-target p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5 transition-all">
        <div class="flex justify-between text-xs">
          <span class="text-slate-500">전이 상태 기하구조</span>
          <span class="font-bold text-teal-800">6원자 의자형 (6π 전자)</span>
        </div>
        <div class="flex justify-between text-xs">
          <span class="text-slate-500">입체선택성 결과</span>
          <span id="sigmaStereoRes" class="font-bold text-sky-800">(E)-알켄 압도적 우세</span>
        </div>
        <div class="flex justify-between text-xs">
          <span class="text-slate-500">열역학적 구동력</span>
          <span id="sigmaDrive" class="font-bold text-amber-800">강한 C=O 카보닐 형성</span>
        </div>
        <p id="sigmaDesc" class="text-xs text-slate-600 leading-relaxed pt-2 border-t border-slate-200"></p>
      </div>
    </div>

    <div class="lg:col-span-8 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
      <div class="flex items-center justify-between">
        <h3 class="text-sm sm:text-base font-extrabold text-slate-900">[3,3]-시그마트로피 의자형 전이상태(Chair TS) &amp; 번호 매기기</h3>
        <span class="text-xs font-mono text-teal-700 font-bold">1–1′ 결합 절단 + 3–3′ 신결합 동시 형성</span>
      </div>
      <div class="bg-slate-50 rounded-2xl border border-slate-200 p-3">
        <svg id="fmoSigmaSvg" viewBox="0 0 660 255" class="w-full h-auto chem-svg"></svg>
      </div>
      <div class="p-3.5 rounded-xl bg-teal-50 border border-teal-200 text-xs text-teal-900">
        <strong>📖 의자형 전이상태 독해 핵심:</strong> 시그마 결합을 양쪽 기준점(1, 1′)으로 번호를 매길 때 3번과 3′번 원자 사이에 새 결합이 생기므로 <strong>[3,3]-자리옮김</strong>이라 부릅니다. 부피가 큰 R기는 의자 형태에서 입체 반발이 적은 <strong>적도위(Equatorial)</strong>를 선호하므로 생성물 알켄의 <strong>(E)-입체화학</strong>이 우세하게 얻어집니다.
      </div>
    </div>
  </div>
</section>
`;
