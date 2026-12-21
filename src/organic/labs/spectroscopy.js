import { SPEC_SAMPLES } from '../data/spectroscopy.js';

// -------------------------------------------------------------------------
// 4. 분광학 구조 결정 랩 (IR · 1H NMR · 13C NMR / DEPT · EI-MS)
// -------------------------------------------------------------------------

let currentSpecSample = null;
let currentC13Mode = 'broadband';

function initSpectraLab() {
  const sel = document.getElementById('specSampleSelect');
  sel.innerHTML = SPEC_SAMPLES.map((s, i) => `<option value="${s.id}">시료 ${i + 1}: ${s.formula} (IHD = ${s.ihd})</option>`).join('');
  loadSpectrumSample(SPEC_SAMPLES[0].id);
}

function randomUnknownSample() {
  const others = SPEC_SAMPLES.filter((s) => !currentSpecSample || s.id !== currentSpecSample.id);
  const next = others[Math.floor(Math.random() * others.length)];
  document.getElementById('specSampleSelect').value = next.id;
  loadSpectrumSample(next.id);
}

function setC13Mode(mode) {
  currentC13Mode = mode;
  document.querySelectorAll('.c13-mode-btn').forEach((btn) => {
    const active = btn.id === `c13Btn-${mode}`;
    btn.className = active
      ? 'c13-mode-btn px-2 py-1 rounded text-[10px] font-bold bg-teal-700 text-white'
      : 'c13-mode-btn px-2 py-1 rounded text-[10px] font-semibold text-slate-600';
  });
  if (currentSpecSample) renderC13Chart(currentSpecSample);
}

function loadSpectrumSample(id) {
  const sample = SPEC_SAMPLES.find((s) => s.id === id) || SPEC_SAMPLES[0];
  currentSpecSample = sample;
  document.getElementById('specFormula').textContent = sample.formula;
  document.getElementById('specIHD').textContent = sample.ihd;
  document.getElementById('specIHDHint').textContent = sample.ihdHint;
  document.getElementById('msMolWeightBadge').textContent = `M⁺· = ${sample.mw}`;
  document.getElementById('specQuizStatus').textContent = '후보 선택 대기 중';
  document.getElementById('specQuizStatus').className = 'text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-600 border border-slate-200';
  document.getElementById('specExplanationBox').classList.add('hidden');

  renderIRChart(sample);
  renderNMRChart(sample);
  renderC13Chart(sample);
  renderMSChart(sample);

  const shuffled = [...sample.candidates].sort(() => Math.random() - 0.5);
  document.getElementById('specCandidatesGrid').innerHTML = shuffled.map((c) => `
        <button onclick="checkSpectrumGuess('${c.id}')"
          class="p-4 rounded-2xl border-2 border-slate-200 bg-slate-50 hover:border-teal-700 text-left transition space-y-1.5">
          <div class="text-xs font-extrabold text-teal-800">${c.title}</div>
          <div class="font-mono text-sm font-bold text-slate-900">${c.struct}</div>
        </button>
      `).join('');
}

function checkSpectrumGuess(guessId) {
  const s = currentSpecSample;
  const box = document.getElementById('specExplanationBox');
  const status = document.getElementById('specQuizStatus');
  box.classList.remove('hidden');

  if (guessId === s.id) {
    status.textContent = `✅ 정답: ${s.name}`;
    status.className = 'text-xs font-bold px-3 py-1 rounded-full bg-teal-100 text-teal-800';
    box.className = 'p-4 rounded-xl border border-teal-300 bg-teal-50 text-teal-950 text-xs leading-relaxed';
    box.innerHTML = `<strong>🎉 정답입니다! (${s.name})</strong><br/>${s.explanation}`;
  } else {
    status.textContent = '❌ 오답 — 다시 추론해 보세요';
    status.className = 'text-xs font-bold px-3 py-1 rounded-full bg-rose-100 text-rose-800';
    box.className = 'p-4 rounded-xl border border-rose-300 bg-rose-50 text-rose-950 text-xs leading-relaxed';
    box.innerHTML = `<strong>선택하신 후보는 스펙트럼 조건과 일치하지 않습니다.</strong><br/>힌트: ${s.ihdHint}`;
  }
}

function renderIRChart(sample) {
  const padL = 36, padR = 14, topY = 18, botY = 185;
  const w = 540 - padL - padR;
  const h = botY - topY;
  let pts = [];

  // 4000 ~ 500 cm-1 구간을 10 cm-1 간격으로 연속 스캔하여 실제 FT-IR 투과율 곡선 생성
  for (let wn = 4000; wn >= 500; wn -= 10) {
    let trans = 94 - (wn < 1500 ? ((1500 - wn) / 1000) * 6 : 0);
    // 지문 영역(1450~600 cm-1) 미세 진동 잔물결 추가
    if (wn < 1450 && wn > 600) {
      trans -= Math.abs(Math.sin(wn * 0.045) * Math.cos(wn * 0.019)) * 9;
    }
    sample.ir.forEach((pk) => {
      const sigma = pk.broad ? 145 : 26;
      const depth = 94 - pk.trans;
      const gauss = depth * Math.exp(-Math.pow(wn - pk.wn, 2) / (2 * sigma * sigma));
      trans -= gauss;
    });
    trans = Math.max(6, Math.min(98, trans));
    const x = padL + ((4000 - wn) / 3500) * w;
    const y = topY + ((100 - trans) / 100) * h;
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }

  const peaksHtml = sample.ir.map((pk) => {
    const x = padL + ((4000 - pk.wn) / 3500) * w;
    const y = topY + ((100 - pk.trans) / 100) * h;
    const safeLbl = pk.label.replace(/'/g, "\\'");
    return `
          <circle cx="${x}" cy="${y}" r="5.5" fill="#E11D48" class="cursor-pointer"
            onmouseover="document.getElementById('irTooltipBox').textContent='${safeLbl}'"
            onclick="document.getElementById('irTooltipBox').textContent='${safeLbl}'" />
          <text x="${x}" y="${Math.min(y + 16, botY - 4)}" text-anchor="middle" font-size="9.5" font-weight="800" fill="#E11D48">${pk.wn}</text>
        `;
  }).join('');

  document.getElementById('irSvg').innerHTML = `
        <rect x="${padL + ((4000 - 1500) / 3500) * w}" y="${topY}" width="${((1500 - 500) / 3500) * w}" height="${h}" fill="rgba(148,163,184,0.08)" />
        <line x1="${padL}" y1="${topY}" x2="${padL}" y2="${botY}" stroke="#94A3B8" stroke-width="1.5" />
        <line x1="${padL}" y1="${botY}" x2="${padL + w}" y2="${botY}" stroke="#94A3B8" stroke-width="1.5" />
        <polyline fill="none" stroke="#E11D48" stroke-width="2.1" points="${pts.join(' ')}" />
        ${peaksHtml}
        <text x="${padL + ((4000 - 1000) / 3500) * w}" y="${topY + 13}" text-anchor="middle" font-size="8.5" fill="#94A3B8">지문 영역 (Fingerprint)</text>
        <text x="${padL}" y="${botY + 18}" font-size="9.5" fill="#64748B">4000</text>
        <text x="${padL + w * 0.28}" y="${botY + 18}" font-size="9.5" fill="#64748B">3000</text>
        <text x="${padL + w * 0.57}" y="${botY + 18}" font-size="9.5" fill="#64748B">2000</text>
        <text x="${padL + w * 0.85}" y="${botY + 18}" font-size="9.5" fill="#64748B">1000 cm⁻¹</text>
      `;
}

function renderNMRChart(sample) {
  const padL = 25, padR = 25, botY = 185, w = 540 - padL - padR;
  let peaksHtml = '';
  sample.nmr.forEach((pk) => {
    const x = padL + ((12 - pk.ppm) / 12) * w;
    const h = 48 + (parseInt(pk.int) || 1) * 16;
    const y = botY - h;
    const safeDesc = pk.desc.replace(/'/g, "\\'");
    peaksHtml += `
          <line x1="${x}" y1="${botY}" x2="${x}" y2="${y}" stroke="#0369A1" stroke-width="3.5" class="cursor-pointer"
            onclick="document.getElementById('nmrZoomBox').textContent='${safeDesc}'" />
          <circle cx="${x}" cy="${y}" r="5" fill="#0369A1" class="cursor-pointer"
            onclick="document.getElementById('nmrZoomBox').textContent='${safeDesc}'" />
          <text x="${x}" y="${y - 8}" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0369A1">${pk.ppm} (${pk.int})</text>
        `;
  });

  document.getElementById('nmrSvg').innerHTML = `
        <line x1="${padL}" y1="${botY}" x2="${padL + w}" y2="${botY}" stroke="#94A3B8" stroke-width="1.5" />
        ${peaksHtml}
        <text x="${padL}" y="${botY + 18}" font-size="9.5" fill="#64748B">12 ppm</text>
        <text x="${padL + w * 0.5}" y="${botY + 18}" font-size="9.5" fill="#64748B">6</text>
        <text x="${padL + w}" y="${botY + 18}" text-anchor="end" font-size="9.5" fill="#64748B">0 ppm (TMS)</text>
      `;
}

function renderC13Chart(sample) {
  const padL = 25, padR = 25, w = 540 - padL - padR;
  const baseY = currentC13Mode === 'dept135' ? 110 : 185;
  let peaksHtml = '';
  sample.c13.forEach((pk) => {
    if (currentC13Mode === 'dept90' && pk.type !== 'CH') return;
    if (currentC13Mode === 'dept135' && pk.type === 'C') return;
    const x = padL + ((220 - pk.ppm) / 220) * w;
    const dir = currentC13Mode === 'dept135' && pk.type === 'CH2' ? 1 : -1;
    const y2 = baseY + dir * 65;
    const col = dir === 1 ? '#E11D48' : '#0F766E';
    const safeDesc = pk.desc.replace(/'/g, "\\'");
    peaksHtml += `
          <line x1="${x}" y1="${baseY}" x2="${x}" y2="${y2}" stroke="${col}" stroke-width="3.5" class="cursor-pointer"
            onclick="document.getElementById('c13DetailBox').textContent='${safeDesc}'" />
          <circle cx="${x}" cy="${y2}" r="4.5" fill="${col}" class="cursor-pointer"
            onclick="document.getElementById('c13DetailBox').textContent='${safeDesc}'" />
          <text x="${x}" y="${y2 + (dir === 1 ? 14 : -7)}" text-anchor="middle" font-size="9.5" font-weight="800" fill="${col}">
            ${pk.ppm} (${pk.type})
          </text>
        `;
  });

  document.getElementById('c13Svg').innerHTML = `
        <line x1="${padL}" y1="${baseY}" x2="${padL + w}" y2="${baseY}" stroke="#94A3B8" stroke-width="1.5" />
        ${peaksHtml}
        <text x="${padL}" y="206" font-size="9.5" fill="#64748B">220 ppm</text>
        <text x="${padL + w * 0.5}" y="206" text-anchor="middle" font-size="9.5" fill="#64748B">110 ppm</text>
        <text x="${padL + w}" y="206" text-anchor="end" font-size="9.5" fill="#64748B">0 ppm</text>
      `;
}

function renderMSChart(sample) {
  const padL = 35, padR = 20, topY = 20, botY = 185, w = 540 - padL - padR;
  const maxMz = Math.max(140, sample.mw + 15);
  let barsHtml = '';
  sample.ms.forEach((pk) => {
    const x = padL + (pk.mz / maxMz) * w;
    const h = (pk.rel / 100) * (botY - topY);
    const y = botY - h;
    const col = pk.rel === 100 ? '#B45309' : '#0369A1';
    const safeDesc = pk.desc.replace(/'/g, "\\'");
    barsHtml += `
          <line x1="${x}" y1="${botY}" x2="${x}" y2="${y}" stroke="${col}" stroke-width="5" class="cursor-pointer"
            onclick="document.getElementById('msDetailBox').textContent='${safeDesc}'" />
          <text x="${x}" y="${y - 7}" text-anchor="middle" font-size="9.5" font-weight="800" fill="${col}">m/z ${pk.mz}</text>
        `;
  });

  document.getElementById('msSvg').innerHTML = `
        <line x1="${padL}" y1="${topY}" x2="${padL}" y2="${botY}" stroke="#94A3B8" stroke-width="1.5" />
        <line x1="${padL}" y1="${botY}" x2="${padL + w}" y2="${botY}" stroke="#94A3B8" stroke-width="1.5" />
        ${barsHtml}
        <text x="${padL}" y="${botY + 18}" font-size="9.5" fill="#64748B">0</text>
        <text x="${padL + w}" y="${botY + 18}" text-anchor="end" font-size="9.5" fill="#64748B">m/z ${maxMz}</text>
      `;
}

export {
  initSpectraLab,
  loadSpectrumSample,
  randomUnknownSample,
  setC13Mode,
  checkSpectrumGuess,
};
