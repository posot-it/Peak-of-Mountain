import { AROMATIC_MOLECULES, VERDICT_LABEL } from '../data/aromaticity.js';

// -------------------------------------------------------------------------
// 8-A. 방향족성 판별기 (휘켈 4n+2 규칙 & Frost 원 도식)
// -------------------------------------------------------------------------

let currentAromId = AROMATIC_MOLECULES[0].id;
let aromRevealed = false;
const aromStats = { tried: 0, solved: 0 };

function currentMol() {
  return AROMATIC_MOLECULES.find((m) => m.id === currentAromId) || AROMATIC_MOLECULES[0];
}

function initAromaticityLab() {
  const sel = document.getElementById('aromSelect');
  sel.innerHTML = AROMATIC_MOLECULES.map((m) => `<option value="${m.id}">${m.name}</option>`).join('');
  selectAromatic(AROMATIC_MOLECULES[0].id);
}

function selectAromatic(id) {
  currentAromId = id;
  aromRevealed = false;
  document.getElementById('aromSelect').value = id;
  document.getElementById('aromFeedback').classList.add('hidden');
  renderAromatic();
}

function randomAromatic() {
  const others = AROMATIC_MOLECULES.filter((m) => m.id !== currentAromId);
  selectAromatic(others[Math.floor(Math.random() * others.length)].id);
}

function guessAromatic(choice) {
  const m = currentMol();
  const fb = document.getElementById('aromFeedback');
  if (!aromRevealed) {
    aromStats.tried += 1;
    if (choice === m.verdict) aromStats.solved += 1;
  }
  aromRevealed = true;
  fb.classList.remove('hidden');
  const right = choice === m.verdict;
  fb.className = right
    ? 'p-3.5 rounded-xl border border-teal-300 bg-teal-50 text-teal-950 text-xs leading-relaxed'
    : 'p-3.5 rounded-xl border border-rose-300 bg-rose-50 text-rose-950 text-xs leading-relaxed';
  fb.innerHTML = `${right ? '✅ <strong>정답입니다!</strong>' : `❌ <strong>정답은 ${VERDICT_LABEL[m.verdict].text}입니다.</strong>`}<br/>${m.note}`;
  renderAromatic();
}

function checkItem(ok, label, detail, show) {
  const icon = !show ? '❔' : ok ? '✅' : '❌';
  const cls = !show ? 'border-slate-200 bg-white' : ok ? 'border-teal-200 bg-teal-50/60' : 'border-rose-200 bg-rose-50/70';
  return `<div class="p-2.5 rounded-xl border ${cls} flex items-start gap-2">
      <span class="text-sm leading-none">${icon}</span>
      <div><div class="font-bold text-slate-800">${label}</div><div class="text-slate-600 mt-0.5">${show ? detail : '예측 버튼을 누르면 공개됩니다.'}</div></div>
    </div>`;
}

function renderAromatic() {
  const m = currentMol();
  const show = aromRevealed;
  const n = (m.pi - 2) / 4;
  const huckel = Number.isInteger(n) && n >= 0;
  const fourN = m.pi % 4 === 0;

  document.getElementById('aromTitle').textContent = m.name;
  document.getElementById('aromRingInfo').textContent = `${m.ring}원자 고리`;
  document.getElementById('aromScore').innerHTML =
    `판별 정답 <strong class="text-teal-800">${aromStats.solved}</strong> / ${aromStats.tried}`;

  document.getElementById('aromChecklist').innerHTML = [
    checkItem(m.cyclic, '① 고리형인가?', '고리 둘레로 p 오비탈이 이어질 수 있는 고리 구조입니다.', show),
    checkItem(m.conjugated, '② 고리의 모든 원자가 p 오비탈을 내놓는가? (완전 공액)',
      m.conjugated ? '모든 고리 원자가 sp²(또는 비공유 전자쌍·빈 p 오비탈)로 π계에 참여합니다.' : 'sp³ 원자가 있어 고리 둘레의 공액이 끊깁니다.', show),
    checkItem(m.planar, '③ 평면인가?',
      m.planar ? 'p 오비탈이 나란히 겹칠 수 있는 평면 구조입니다.' : '평면이 아니어서 p 오비탈이 고리 둘레로 겹치지 못합니다.', show),
    checkItem(huckel, `④ π전자 수 = ${show ? m.pi : '?'}개 → 4n+2인가?`,
      huckel ? `4n+2에서 n = ${n} 이므로 휘켈 규칙을 만족합니다.` : fourN ? `4n(n = ${m.pi / 4})이라 ①~③을 모두 만족하면 반방향족입니다.` : '4n+2도 4n도 아닙니다.', show),
  ].join('');

  const badge = document.getElementById('aromVerdict');
  const v = VERDICT_LABEL[m.verdict];
  badge.textContent = show ? v.text : '판별 결과: 먼저 예측해 보세요';
  badge.className = `text-xs font-extrabold px-2.5 py-1 rounded-full ${show ? v.cls : 'bg-slate-100 text-slate-500 border border-slate-200'}`;

  document.getElementById('aromRingSvg').innerHTML = drawRing(m);
  document.getElementById('frostSvg').innerHTML = drawFrost(m, show);
}

// 고리 구조식: 원자 0번이 맨 위, 시계 방향으로 번호를 붙입니다.
function drawRing(m) {
  const cx = 160, cy = 150;
  const R = m.ring <= 6 ? 78 : m.ring <= 8 ? 92 : m.ring <= 10 ? 100 : 112;
  const pts = Array.from({ length: m.ring }, (_, i) => {
    // 4원자 고리만 정사각형으로 보이게 45° 돌립니다.
    const a = -Math.PI / 2 + (m.ring === 4 ? Math.PI / 4 : 0) + (2 * Math.PI * i) / m.ring;
    return { x: cx + R * Math.cos(a), y: cy + R * Math.sin(a), a };
  });
  let svg = '';
  for (let i = 0; i < m.ring; i += 1) {
    const p = pts[i], q = pts[(i + 1) % m.ring];
    svg += `<line x1="${p.x}" y1="${p.y}" x2="${q.x}" y2="${q.y}" stroke="#0F172A" stroke-width="2.4" />`;
    if (m.doubles.includes(i)) {
      // 고리 안쪽으로 평행한 두 번째 선
      const inset = 0.82;
      const shrink = 0.18;
      const ix1 = cx + (p.x - cx) * inset, iy1 = cy + (p.y - cy) * inset;
      const ix2 = cx + (q.x - cx) * inset, iy2 = cy + (q.y - cy) * inset;
      const sx1 = ix1 + (ix2 - ix1) * shrink, sy1 = iy1 + (iy2 - iy1) * shrink;
      const sx2 = ix2 - (ix2 - ix1) * shrink, sy2 = iy2 - (iy2 - iy1) * shrink;
      svg += `<line x1="${sx1}" y1="${sy1}" x2="${sx2}" y2="${sy2}" stroke="#0F766E" stroke-width="2.4" />`;
    }
  }
  pts.forEach((p, i) => {
    const label = m.atoms[i];
    if (label) {
      svg += `<circle cx="${p.x}" cy="${p.y}" r="15" fill="#FFFFFF" />`;
      svg += `<text x="${p.x}" y="${p.y + 5}" text-anchor="middle" font-size="14" font-weight="800" fill="${label.startsWith('CH') ? '#B45309' : '#1D4ED8'}">${label}</text>`;
    }
    const ox = Math.cos(p.a), oy = Math.sin(p.a);
    if (m.charge && m.charge.at === i) {
      const x = p.x + ox * 24 + 12, y = p.y + oy * 24;
      svg += `<circle cx="${x}" cy="${y}" r="9" fill="#FFFFFF" stroke="${m.charge.sign === '+' ? '#E11D48' : '#2563EB'}" stroke-width="1.6" />`;
      svg += `<text x="${x}" y="${y + 4.5}" text-anchor="middle" font-size="13" font-weight="800" fill="${m.charge.sign === '+' ? '#E11D48' : '#2563EB'}">${m.charge.sign}</text>`;
    }
    const pair = (dx, color) => {
      const x = p.x + ox * 26 + dx, y = p.y + oy * 26;
      return `<circle cx="${x - 4}" cy="${y}" r="2.6" fill="${color}" /><circle cx="${x + 4}" cy="${y}" r="2.6" fill="${color}" />`;
    };
    if ((m.lonePairIn || []).includes(i)) svg += pair(-14, '#0F766E');
    if ((m.lonePairOut || []).includes(i)) svg += pair((m.lonePairIn || []).includes(i) ? 14 : 0, '#94A3B8');
  });
  if (!m.planar) {
    svg += `<text x="${cx}" y="${cy + 5}" text-anchor="middle" font-size="12" font-weight="800" fill="#B45309">⚠ 실제로는 비평면</text>`;
  }
  svg += `<text x="10" y="292" font-size="10.5" fill="#0F766E">●● π계에 들어가는 전자쌍</text>`;
  svg += `<text x="170" y="292" font-size="10.5" fill="#94A3B8">●● 평면 방향 전자쌍 (π 아님)</text>`;
  return svg;
}

// Frost 원: 원 안에 꼭짓점이 아래로 가게 정다각형을 그리면 꼭짓점 높이가 π 오비탈 에너지입니다.
function drawFrost(m, show) {
  const cx = 160, cy = 128, R = 92;
  const usable = m.conjugated && m.planar;
  const levels = [];
  for (let k = 0; k < m.ring; k += 1) {
    const t = (2 * Math.PI * k) / m.ring;
    levels.push({ x: cx + R * Math.sin(t), y: cy + R * Math.cos(t) });
  }
  // 같은 높이(겹친 오비탈)끼리 묶어서 아래(낮은 에너지)부터 채웁니다.
  const groups = [];
  levels.forEach((l) => {
    const g = groups.find((gg) => Math.abs(gg.y - l.y) < 0.5);
    if (g) g.xs.push(l.x); else groups.push({ y: l.y, xs: [l.x] });
  });
  groups.sort((a, b) => b.y - a.y);
  let electrons = m.pi;
  groups.forEach((g) => {
    g.xs.sort((a, b) => a - b);
    g.fill = g.xs.map(() => 0);
    for (let pass = 0; pass < 2; pass += 1) {
      for (let j = 0; j < g.fill.length && electrons > 0; j += 1) {
        g.fill[j] += 1;
        electrons -= 1;
      }
    }
  });

  // 꼭짓점을 원 둘레 순서로 이어 다각형을 만듭니다.
  const order = [...levels].sort((a, b) => Math.atan2(a.y - cy, a.x - cx) - Math.atan2(b.y - cy, b.x - cx));
  let svg = `<g opacity="${usable ? 1 : 0.35}">`;
  svg += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="4,4" />`;
  svg += `<polygon points="${order.map((o) => `${o.x},${o.y}`).join(' ')}" fill="#F0FDFA" stroke="#0F766E" stroke-width="1.6" />`;
  svg += `<line x1="30" y1="${cy}" x2="290" y2="${cy}" stroke="#94A3B8" stroke-width="1" stroke-dasharray="3,3" />`;
  svg += `<text x="296" y="${cy + 4}" font-size="10" fill="#64748B">α</text>`;
  svg += `<text x="20" y="${cy - R + 8}" font-size="10" fill="#E11D48">반결합</text>`;
  svg += `<text x="20" y="${cy + R}" font-size="10" fill="#0F766E">결합</text>`;
  groups.forEach((g) => {
    g.xs.forEach((x, j) => {
      svg += `<line x1="${x - 15}" y1="${g.y}" x2="${x + 15}" y2="${g.y}" stroke="#0F172A" stroke-width="2.8" />`;
      if (show && usable && g.fill[j] > 0) {
        const e = g.fill[j];
        svg += `<rect x="${x - 12}" y="${g.y - 21}" width="24" height="18" rx="4" fill="#FFFFFF" opacity="0.9" />`;
        svg += `<text x="${e >= 2 ? x - 5 : x}" y="${g.y - 7}" text-anchor="middle" font-size="15" font-weight="800" fill="${e === 1 ? '#E11D48' : '#0F766E'}">↑</text>`;
        if (e >= 2) svg += `<text x="${x + 5}" y="${g.y - 7}" text-anchor="middle" font-size="15" font-weight="800" fill="#0F766E">↓</text>`;
      }
    });
  });
  svg += '</g>';

  let caption;
  if (!usable) caption = ['공액이 끊기거나 평면이 아니라', 'Frost 도식을 쓸 수 없습니다.'];
  else if (!show) caption = ['예측 버튼을 누르면', 'π전자가 채워집니다.'];
  else if (m.verdict === 'aromatic') caption = ['결합성 오비탈이 짝지은 전자로 꽉 참', '→ 안정 (방향족)'];
  else caption = ['겹친 오비탈에 짝 없는 전자(빨강)가 남음', '→ 불안정 (반방향족)'];
  const color = !usable ? '#B45309' : m.verdict === 'anti' && show ? '#E11D48' : '#0F172A';
  svg += `<text x="${cx}" y="258" text-anchor="middle" font-size="11" font-weight="700" fill="${color}">${caption[0]}</text>`;
  svg += `<text x="${cx}" y="274" text-anchor="middle" font-size="11" font-weight="700" fill="${color}">${caption[1]}</text>`;
  return svg;
}

export {
  initAromaticityLab,
  selectAromatic,
  randomAromatic,
  guessAromatic,
};
