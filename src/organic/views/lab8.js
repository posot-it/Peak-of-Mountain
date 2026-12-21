// 제8실 화면 마크업입니다. main.js가 페이지의 <main id="labMain">에 넣습니다.
export default `
<!-- =================================================================== -->
<!-- LAB 8: 방향족성 (휘켈 · Frost 원) & TLC 크로마토그래피               -->
<!-- =================================================================== -->
<section id="lab-8" class="lab-section hidden space-y-5">
  <div class="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
    <div>
      <span class="text-[11px] font-mono font-bold uppercase tracking-wider text-teal-700">Lab 08 · Aromaticity (Hückel / Frost) &amp; TLC Separation</span>
      <h2 class="text-base sm:text-lg font-extrabold text-slate-900">방향족성 판별 &amp; TLC 분리 조건 설계 랩</h2>
    </div>
    <div class="flex flex-wrap gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200">
      <button onclick="switchSubTab(8, 'A')" id="sub8-A" class="sub8-btn px-3 py-1.5 rounded-lg text-xs font-bold bg-teal-700 text-white">8-A. 휘켈 4n+2 · Frost 원 판별기</button>
      <button onclick="switchSubTab(8, 'B')" id="sub8-B" class="sub8-btn px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600">8-B. TLC 전개 · Rf 분리 미션</button>
    </div>
  </div>

  <!-- TAB 8-A: 방향족성 판별기 -->
  <div id="lab8-panel-A" class="sub8-panel grid grid-cols-1 lg:grid-cols-12 gap-6">
    <div class="lg:col-span-5 space-y-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
      <div class="flex items-center justify-between">
        <h3 class="text-sm font-bold text-slate-900">4단계 방향족성 판별</h3>
        <button onclick="randomAromatic()" class="px-3 py-1 rounded-lg bg-teal-50 text-teal-800 border border-teal-200 text-xs font-bold hover:bg-teal-100">🎲 다른 분자</button>
      </div>
      <div>
        <label class="block text-xs font-bold text-slate-500 mb-1">판별할 고리 분자</label>
        <select id="aromSelect" onchange="selectAromatic(this.value)" class="w-full rounded-xl bg-slate-50 border border-slate-300 px-3 py-2.5 text-sm font-semibold"></select>
      </div>

      <div class="space-y-2">
        <span class="block text-xs font-bold text-slate-800">먼저 예측하세요: 이 분자는?</span>
        <div class="grid grid-cols-3 gap-2">
          <button onclick="guessAromatic('aromatic')" class="py-2.5 rounded-xl border-2 border-teal-700/30 bg-teal-50 hover:bg-teal-700 hover:text-white text-teal-900 font-extrabold text-xs transition">방향족</button>
          <button onclick="guessAromatic('anti')" class="py-2.5 rounded-xl border-2 border-rose-600/30 bg-rose-50 hover:bg-rose-600 hover:text-white text-rose-900 font-extrabold text-xs transition">반방향족</button>
          <button onclick="guessAromatic('non')" class="py-2.5 rounded-xl border-2 border-slate-400/40 bg-slate-50 hover:bg-slate-600 hover:text-white text-slate-800 font-extrabold text-xs transition">비방향족</button>
        </div>
        <div id="aromScore" class="text-[11.5px] text-slate-600"></div>
      </div>

      <div id="aromFeedback" class="hidden p-3.5 rounded-xl border text-xs leading-relaxed"></div>

      <div id="aromChecklist" class="space-y-2 text-xs predict-target"></div>
    </div>

    <div class="lg:col-span-7 space-y-4">
      <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 id="aromTitle" class="text-base font-extrabold text-slate-900">벤젠</h3>
            <p id="aromRingInfo" class="text-xs text-slate-500">6원자 고리</p>
          </div>
          <span id="aromVerdict" class="text-xs font-extrabold px-2.5 py-1 rounded-full predict-target">판별 결과</span>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
          <div class="rounded-xl bg-slate-50 border border-slate-200 p-2">
            <div class="text-[11px] font-bold text-slate-500 px-1">구조식 · 전자쌍</div>
            <svg id="aromRingSvg" viewBox="0 0 320 300" class="w-full h-auto chem-svg"></svg>
          </div>
          <div class="rounded-xl bg-slate-50 border border-slate-200 p-2">
            <div class="text-[11px] font-bold text-slate-500 px-1">Frost 원 (π 오비탈 에너지 사다리)</div>
            <svg id="frostSvg" viewBox="0 0 320 280" class="w-full h-auto chem-svg"></svg>
          </div>
        </div>
      </div>
      <div class="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 leading-relaxed">
        <strong>판별 순서:</strong> ① 고리형 → ② 모든 고리 원자가 p 오비탈을 냄 → ③ 평면 → ④ π전자 수.
        ①~③을 만족하고 π전자가 <strong>4n+2</strong>면 방향족, <strong>4n</strong>이면 반방향족입니다. ①~③ 중 하나라도 어기면 전자 수와 상관없이 비방향족입니다.
        비공유 전자쌍은 <strong>p 오비탈에 들어가야 할 때만</strong> π전자로 셉니다.
      </div>
    </div>
  </div>

  <!-- TAB 8-B: TLC 전개 시뮬레이터 -->
  <div id="lab8-panel-B" class="sub8-panel hidden grid-cols-1 lg:grid-cols-12 gap-6">
    <div class="lg:col-span-5 space-y-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
      <h3 class="text-sm font-bold text-slate-900">전개 조건 설계 (실리카겔 판)</h3>
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="block text-xs font-bold text-slate-500 mb-1">시료 A</label>
          <select id="tlcA" onchange="updateTLC()" class="w-full rounded-xl bg-slate-50 border border-slate-300 px-2.5 py-2 text-xs font-semibold"></select>
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-500 mb-1">시료 B</label>
          <select id="tlcB" onchange="updateTLC()" class="w-full rounded-xl bg-slate-50 border border-slate-300 px-2.5 py-2 text-xs font-semibold"></select>
        </div>
      </div>
      <div>
        <div class="flex items-center justify-between mb-1">
          <label class="text-xs font-bold text-slate-500">전개 용매 극성 (EtOAc 비율)</label>
          <span id="tlcEtoacVal" class="font-mono text-xs font-extrabold text-teal-700">헥세인 80 : EtOAc 20</span>
        </div>
        <input type="range" id="tlcEtoac" min="0" max="100" step="5" value="20" oninput="updateTLC()" class="w-full" />
        <div class="flex justify-between text-[10px] text-slate-400 mt-0.5"><span>비극성 (헥세인)</span><span>극성 (EtOAc)</span></div>
      </div>
      <div>
        <label class="block text-xs font-bold text-slate-500 mb-1">첨가제</label>
        <select id="tlcAdditive" onchange="updateTLC()" class="w-full rounded-xl bg-slate-50 border border-slate-300 px-2.5 py-2 text-xs font-semibold"></select>
        <p id="tlcAdditiveNote" class="text-[11px] text-slate-500 mt-1 leading-relaxed"></p>
      </div>
      <button onclick="playTLC()" class="w-full py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold transition">▶ 판 전개하기 (용매 올리기)</button>

      <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1.5 predict-target">
        <div class="flex justify-between"><span><span id="tlcNameA" class="font-bold">A</span> Rf</span><span id="tlcRfA" class="font-mono font-extrabold text-teal-800">0.00</span></div>
        <div class="text-[11px] text-slate-500 text-right" id="tlcStateA"></div>
        <div class="flex justify-between"><span><span id="tlcNameB" class="font-bold">B</span> Rf</span><span id="tlcRfB" class="font-mono font-extrabold text-teal-800">0.00</span></div>
        <div class="text-[11px] text-slate-500 text-right" id="tlcStateB"></div>
        <div class="flex justify-between pt-1.5 border-t border-slate-200"><span class="font-bold">ΔRf (분리 정도)</span><span id="tlcDeltaRf" class="font-mono font-extrabold text-amber-700">0.00</span></div>
      </div>
    </div>

    <div class="lg:col-span-7 space-y-4">
      <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <div class="text-[11px] font-bold text-slate-500">TLC 판 (A · 혼합 점적 Co · B)</div>
          <svg id="tlcSvg" viewBox="0 0 300 360" class="w-full max-w-[300px] h-auto chem-svg mx-auto"></svg>
        </div>
        <div class="space-y-3">
          <div class="p-3.5 rounded-xl bg-teal-50 border border-teal-200 text-xs text-teal-950 space-y-1">
            <div class="font-extrabold mb-1">🎯 분리 미션</div>
            <div id="tlcMission"></div>
          </div>
          <div id="tlcColumnTip" class="p-3 rounded-xl bg-sky-50 border border-sky-200 text-xs text-sky-950 leading-relaxed"></div>
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed">
            <div class="font-bold text-slate-900 mb-1">왜 이 위치에 멈출까?</div>
            <div id="tlcWhy"></div>
          </div>
        </div>
      </div>
      <div class="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 leading-relaxed">
        <strong>Rf = (점이 이동한 거리) ÷ (용매 전선까지 거리)</strong>. 실리카겔은 극성 정지상이라 극성이 큰 분자일수록 붙잡혀 Rf가 작습니다.
        용매에 EtOAc를 늘리면 이동상이 극성 분자를 더 잘 끌고 가서 모든 점의 Rf가 커집니다. 가운데 <strong>혼합 점적(Co)</strong> 줄은 두 점이 정말 다른 물질인지 확인하는 대조입니다.
      </div>
    </div>
  </div>
</section>
`;
