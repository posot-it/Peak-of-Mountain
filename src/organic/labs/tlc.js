import { TLC_COMPOUNDS, TLC_ADDITIVES } from '../data/tlc.js';

// -------------------------------------------------------------------------
// 8-B. TLC 전개 시뮬레이터 (용매 극성 · 첨가제 · Rf · 분리 미션)
// -------------------------------------------------------------------------

const PLATE = { top: 50, base: 310 }; // 용매 최대 전선과 출발선의 y 좌표
let tlcFront = 1; // 0~1, 전개 진행 정도
let tlcAnim = null;

function compound(id) {
  return TLC_COMPOUNDS.find((c) => c.id === id) || TLC_COMPOUNDS[0];
}

// 실리카(정지상)와 용매(이동상) 사이의 분배를 로지스틱 곡선으로 단순화한 모형입니다.
function computeSpot(c, etoacPct, additive) {
  const f = etoacPct / 100;
  const strength = 0.08 + 0.9 * Math.pow(f, 0.6);
  let rf = 1 / (1 + Math.exp(9 * (c.polarity - strength)));
  let tail = 0;
  let state = '정상';
  if (c.kind === 'acid') {
    if (additive === 'acoh') state = '이온화 억제 → 동그란 점';
    else if (additive === 'et3n') { rf *= 0.08; state = '카복실산 염 → 출발선에 고정'; }
    else { rf *= 0.8; tail = 0.18; state = '꼬리 끌림 (tailing)'; }
  } else if (c.kind === 'base') {
    if (additive === 'et3n') state = '실리카 산성 자리 가림 → 동그란 점';
    else if (additive === 'acoh') { rf *= 0.1; state = '암모늄 염 → 출발선에 고정'; }
    else { rf *= 0.85; tail = 0.14; state = '꼬리 끌림 (tailing)'; }
  }
  rf = Math.min(0.97, Math.max(0.01, rf));
  return { rf, tail, state };
}

function initTLCLab() {
  const opts = TLC_COMPOUNDS.map((c) => `<option value="${c.id}">${c.name}</option>`).join('');
  document.getElementById('tlcA').innerHTML = opts;
  document.getElementById('tlcB').innerHTML = opts;
  document.getElementById('tlcA').value = 'acetophenone';
  document.getElementById('tlcB').value = 'benzylalc';
  document.getElementById('tlcAdditive').innerHTML = Object.entries(TLC_ADDITIVES)
    .map(([k, v]) => `<option value="${k}">${v.label}</option>`).join('');
  updateTLC();
}

function updateTLC() {
  const pct = parseInt(document.getElementById('tlcEtoac').value, 10);
  const additive = document.getElementById('tlcAdditive').value;
  const A = compound(document.getElementById('tlcA').value);
  const B = compound(document.getElementById('tlcB').value);
  const sa = computeSpot(A, pct, additive);
  const sb = computeSpot(B, pct, additive);

  document.getElementById('tlcEtoacVal').textContent = `헥세인 ${100 - pct} : EtOAc ${pct}`;
  document.getElementById('tlcAdditiveNote').textContent = TLC_ADDITIVES[additive].note;
  document.getElementById('tlcRfA').textContent = sa.rf.toFixed(2);
  document.getElementById('tlcRfB').textContent = sb.rf.toFixed(2);
  document.getElementById('tlcStateA').textContent = sa.state;
  document.getElementById('tlcStateB').textContent = sb.state;
  document.getElementById('tlcNameA').textContent = A.name;
  document.getElementById('tlcNameB').textContent = B.name;
  const dRf = Math.abs(sa.rf - sb.rf);
  document.getElementById('tlcDeltaRf').textContent = dRf.toFixed(2);

  // 분리 미션: 두 점 모두 Rf 0.15~0.65, ΔRf ≥ 0.10, 꼬리 없음
  const inRange = [sa, sb].every((s) => s.rf >= 0.15 && s.rf <= 0.65);
  const separated = dRf >= 0.1 && A.id !== B.id;
  const clean = sa.tail === 0 && sb.tail === 0;
  const mark = (ok) => (ok ? '✅' : '⬜');
  document.getElementById('tlcMission').innerHTML = `
      <div>${mark(inRange)} 두 점 모두 Rf 0.15 ~ 0.65 (너무 위·아래에 몰리지 않기)</div>
      <div>${mark(separated)} ΔRf ≥ 0.10 (두 점이 확실히 떨어짐)</div>
      <div>${mark(clean)} 꼬리 끌림 없음 (필요하면 첨가제 사용)</div>
      <div class="pt-1.5 mt-1.5 border-t border-slate-200 font-extrabold ${inRange && separated && clean ? 'text-teal-800' : 'text-slate-500'}">
        ${inRange && separated && clean ? '🎉 미션 성공! 이 조건이면 컬럼 크로마토그래피로 분리할 수 있습니다.' : '조건을 바꿔 세 항목을 모두 채워 보세요.'}
      </div>`;

  const lowRf = Math.min(sa.rf, sb.rf);
  document.getElementById('tlcColumnTip').innerHTML = lowRf > 0.01
    ? `컬럼 용리 부피(CV) ≈ 1 / Rf → <strong>${A.name} ${(1 / sa.rf).toFixed(1)} CV</strong>, <strong>${B.name} ${(1 / sb.rf).toFixed(1)} CV</strong>. 컬럼에서는 목표 물질의 TLC Rf가 0.25~0.35가 되도록 이보다 조금 약한(헥세인이 많은) 용매로 시작하면 좋습니다.`
    : '';

  const why = A.id === B.id ? `${A.name}: ${A.why}` : `${A.name}: ${A.why}<br/>${B.name}: ${B.why}`;
  document.getElementById('tlcWhy').innerHTML = why;

  document.getElementById('tlcSvg').innerHTML = drawPlate(A, B, sa, sb, pct);
}

function drawSpot(x, c, s, front) {
  const frontY = PLATE.base - (PLATE.base - PLATE.top) * front;
  const y = PLATE.base - (PLATE.base - frontY) * s.rf;
  const tailLen = (PLATE.base - frontY) * s.tail;
  let svg = '';
  if (tailLen > 1) {
    svg += `<rect x="${x - 9}" y="${y}" width="18" height="${tailLen}" rx="8" fill="${c.color}" opacity="0.28" />`;
  }
  svg += `<ellipse cx="${x}" cy="${y}" rx="11" ry="${tailLen > 1 ? 8 : 6.5}" fill="${c.color}" opacity="0.85" />`;
  return svg;
}

function drawPlate(A, B, sa, sb, pct) {
  const front = tlcFront;
  const frontY = PLATE.base - (PLATE.base - PLATE.top) * front;
  const lanes = [
    { x: 95, label: 'A', spots: [[A, sa]] },
    { x: 150, label: 'Co', spots: [[A, sa], [B, sb]] },
    { x: 205, label: 'B', spots: [[B, sb]] },
  ];
  let svg = `
      <rect x="45" y="20" width="210" height="330" rx="6" fill="#F7FEE7" stroke="#94A3B8" stroke-width="1.5" />
      <rect x="46" y="${frontY}" width="208" height="${PLATE.base + 30 - frontY}" fill="#DBEAFE" opacity="0.35" />
      <rect x="30" y="325" width="240" height="30" rx="4" fill="#BFDBFE" opacity="0.7" />
      <text x="150" y="345" text-anchor="middle" font-size="10" fill="#1E3A8A">전개 용매 (헥세인 ${100 - pct} : EtOAc ${pct})</text>
      <line x1="50" y1="${PLATE.base}" x2="250" y2="${PLATE.base}" stroke="#475569" stroke-width="1" stroke-dasharray="3,3" />
      <text x="262" y="${PLATE.base + 4}" font-size="9.5" fill="#475569">출발선</text>
      <line x1="50" y1="${frontY}" x2="250" y2="${frontY}" stroke="#2563EB" stroke-width="1.4" />
      <text x="262" y="${frontY + 4}" font-size="9.5" fill="#2563EB">용매 전선</text>`;
  lanes.forEach((lane) => {
    svg += `<text x="${lane.x}" y="${PLATE.base + 14}" text-anchor="middle" font-size="10" font-weight="800" fill="#334155">${lane.label}</text>`;
    lane.spots.forEach(([c, s]) => { svg += drawSpot(lane.x, c, s, front); });
  });
  if (front >= 0.999) {
    // Rf 눈금 (전선을 1.0으로)
    for (let r = 0; r <= 10; r += 2) {
      const y = PLATE.base - (PLATE.base - PLATE.top) * (r / 10);
      svg += `<text x="38" y="${y + 3}" text-anchor="end" font-size="9" fill="#64748B">${(r / 10).toFixed(1)}</text>`;
    }
    svg += '<text x="14" y="185" font-size="9.5" fill="#64748B" transform="rotate(-90 14 185)">Rf</text>';
  }
  return svg;
}

function playTLC() {
  if (tlcAnim) cancelAnimationFrame(tlcAnim);
  const start = performance.now();
  const dur = 1800;
  const step = (now) => {
    tlcFront = Math.min(1, (now - start) / dur);
    updateTLC();
    if (tlcFront < 1) tlcAnim = requestAnimationFrame(step);
    else tlcAnim = null;
  };
  tlcAnim = requestAnimationFrame(step);
}

export {
  initTLCLab,
  updateTLC,
  playTLC,
};
