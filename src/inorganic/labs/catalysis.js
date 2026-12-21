import { CAT_PROCESSES } from '../data/catalysis.js';

/* ==========================================================================
   제7실: 유기금속 촉매 순환 스텝 뷰어 (Ch. 14)
========================================================================== */

let catState = { proc: 'wilkinson', step: 0 };

function selectCatProcess(procKey) {
  catState.proc = procKey;
  catState.step = 0;
  document.querySelectorAll('.cat-proc-btn').forEach(b => {
    b.className = b.dataset.cat === procKey
      ? 'cat-proc-btn text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold btn-teal'
      : 'cat-proc-btn text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200';
  });
  renderLab7();
}

function stepCatCycle(delta) {
  catState.step = (catState.step + delta + 4) % 4;
  renderLab7();
}

function setCatStep(idx) {
  catState.step = idx;
  renderLab7();
}

function renderLab7() {
  const proc = CAT_PROCESSES[catState.proc];
  const st = proc.steps[catState.step];

  document.getElementById('catStepNumBadge').textContent = `Step ${catState.step + 1} / 4`;
  document.getElementById('catOsVal').textContent = st.os;
  document.getElementById('catOsBar').style.width = `${st.osPct}%`;
  document.getElementById('catElecVal').textContent = st.elec;
  document.getElementById('catElecBar').style.width = `${st.elecPct}%`;
  document.getElementById('catReactionType').textContent = `단계 반응: ${st.type}`;
  document.getElementById('catDeltaBadge').textContent = st.delta;
  document.getElementById('catSpeciesFormula').textContent = st.formula;
  document.getElementById('catStepDesc').textContent = st.desc;

  const nodePos = [
    { x: 280, y: 65 },
    { x: 455, y: 180 },
    { x: 280, y: 295 },
    { x: 105, y: 180 }
  ];

  let svg = `
        <circle cx="280" cy="180" r="115" fill="none" stroke="#CBD5E1" stroke-width="3" stroke-dasharray="6,4" />
        <text x="280" y="174" text-anchor="middle" font-size="13" font-weight="700" fill="#0F172A">${proc.name}</text>
        <text x="280" y="194" text-anchor="middle" font-size="11" font-weight="700" fill="#0F766E">${st.os} · ${st.elec}</text>
      `;

  nodePos.forEach((p, idx) => {
    const active = idx === catState.step;
    const stepObj = proc.steps[idx];
    svg += `
          <g onclick="setCatStep(${idx})" style="cursor:pointer;">
            <rect x="${p.x - 86}" y="${p.y - 24}" width="172" height="48" rx="12"
              fill="${active ? '#0F766E' : '#FFFFFF'}"
              stroke="${active ? '#0F766E' : '#CBD5E1'}"
              stroke-width="2" />
            <text x="${p.x}" y="${p.y - 3}" text-anchor="middle" font-size="11" font-weight="700" fill="${active ? '#FFFFFF' : '#0F172A'}">
              ${stepObj.short}
            </text>
            <text x="${p.x}" y="${p.y + 13}" text-anchor="middle" font-size="10" font-weight="600" fill="${active ? '#CCFBF1' : '#64748B'}">
              ${stepObj.os} | ${stepObj.elec}
            </text>
          </g>
        `;
  });

  document.getElementById('catCycleSvg').innerHTML = svg;
}

export { renderLab7, stepCatCycle, selectCatProcess, setCatStep };
