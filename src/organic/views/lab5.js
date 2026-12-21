// 제5실 화면 마크업입니다. main.js가 페이지의 <main id="labMain">에 넣습니다.
export default `
<!-- =================================================================== -->
<!-- LAB 5: 다단계 역합성 퍼즐 (Retrosynthesis & Multi-Step Synthesis)    -->
<!-- =================================================================== -->
<section id="lab-5" class="lab-section hidden space-y-5">
  <div class="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
    <div>
      <span class="text-[11px] font-mono font-bold uppercase tracking-wider text-teal-700">Lab 05 · Retrosynthetic Analysis &amp; Synthesis</span>
      <h2 class="text-base sm:text-lg font-extrabold text-slate-900">다단계 역합성(Retrosynthesis) 단절 분석 &amp; 시약 조립 퍼즐</h2>
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <select id="retroTargetSelect" onchange="loadRetroPuzzle(parseInt(this.value))" class="rounded-xl bg-slate-50 border border-slate-300 px-3 py-2 text-xs font-bold"></select>
      <button onclick="toggleRetroHint()" class="px-3 py-2 rounded-xl bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold hover:bg-amber-100">
        💡 합성 등가체(Synthon) 힌트
      </button>
    </div>
  </div>

  <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
    <div class="lg:col-span-5 space-y-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
      <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
        <div class="flex items-center justify-between">
          <span class="text-[11px] font-mono text-teal-700 font-bold">TARGET MOLECULE (TM)</span>
          <span id="retroStepBadge" class="text-[11px] font-mono px-2 py-0.5 rounded bg-teal-100 text-teal-800 font-bold">2단계 합성</span>
        </div>
        <h3 id="retroTitle" class="text-base font-extrabold text-slate-900">목표 분자</h3>
        <p id="retroDesc" class="text-xs text-slate-600 leading-relaxed"></p>
      </div>

      <div id="retroHintBox" class="hidden p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-1.5"></div>

      <div class="space-y-2">
        <div class="flex items-center justify-between">
          <span class="text-xs font-bold text-slate-500 uppercase">순방향 시약 조립 (출발 물질 → TM)</span>
          <button onclick="resetRetroSteps()" class="text-[11px] font-bold text-rose-600 hover:underline">↺ 초기화</button>
        </div>
        <div id="retroReagentPool" class="grid grid-cols-1 gap-2"></div>
      </div>

      <div id="retroResultBox" class="hidden p-4 rounded-xl border text-xs leading-relaxed"></div>
    </div>

    <div class="lg:col-span-7 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between space-y-4">
      <div class="flex items-center justify-between">
        <h3 class="text-sm font-extrabold text-slate-900">역합성 단절(⇒) 및 순방향 합성 로드맵</h3>
        <span class="text-[11px] font-mono text-slate-500">⇒ : Retrosynthetic Arrow</span>
      </div>

      <div class="bg-slate-50 rounded-2xl border border-slate-200 p-3">
        <svg id="retroSvg" viewBox="0 0 640 260" class="w-full h-auto chem-svg"></svg>
      </div>

      <div class="space-y-2">
        <div class="text-xs font-bold text-slate-500">현재 조립된 합성 경로 (클릭 시 해당 단계 이후 취소)</div>
        <div id="retroTimeline" class="flex flex-wrap items-center gap-2 min-h-[48px] p-3 rounded-xl bg-slate-50 border border-slate-200"></div>
      </div>
    </div>
  </div>
</section>
`;
