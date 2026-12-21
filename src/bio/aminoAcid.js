const AA_DATA = {
  ala: { name: '알라닌 (Ala)', pk1: 2.34, pk2: 9.69, pkr: null, pi: 6.02, type: 'neutral' },
  asp: { name: '아스파르트산 (Asp)', pk1: 1.88, pk2: 9.60, pkr: 3.65, pi: 2.77, type: 'acidic' },
  glu: { name: '글루탐산 (Glu)', pk1: 2.19, pk2: 9.67, pkr: 4.25, pi: 3.22, type: 'acidic' },
  lys: { name: '라이신 (Lys)', pk1: 2.18, pk2: 8.95, pkr: 10.53, pi: 9.74, type: 'basic' },
  his: { name: '히스티딘 (His)', pk1: 1.82, pk2: 9.17, pkr: 6.00, pi: 7.59, type: 'basic' }
};

function updateAminoAcid() {
  const key = document.getElementById('aaSelect').value;
  const ph = parseFloat(document.getElementById('aaPhSlider').value);
  const aa = AA_DATA[key];
  document.getElementById('aaPhDisplay').textContent = `pH ${ph.toFixed(1)}`;
  document.getElementById('aaPiVal').textContent = `pI = ${aa.pi.toFixed(2)}`;

  const qNterm = 1 / (1 + Math.pow(10, ph - aa.pk2));
  const qCterm = -1 / (1 + Math.pow(10, aa.pk1 - ph));
  let qSide = 0;
  if (aa.type === 'acidic') qSide = -1 / (1 + Math.pow(10, aa.pkr - ph));
  if (aa.type === 'basic') qSide = 1 / (1 + Math.pow(10, ph - aa.pkr));

  const netQ = qNterm + qCterm + qSide;
  const qRounded = Math.abs(netQ) < 0.08 ? '0.00 (쌍성이온 · Zwitterion)' : `${netQ > 0 ? '+' : ''}${netQ.toFixed(2)}`;
  const mig = Math.abs(netQ) < 0.08 ? '정지 (pH ≈ pI, 전기영동 정지)' : netQ > 0 ? '음극(−) 쪽으로 이동 (양이온 우세)' : '양극(+) 쪽으로 이동 (음이온 우세)';

  document.getElementById('aaNetCharge').textContent = qRounded;
  document.getElementById('aaMigration').textContent = mig;

  const svg = document.getElementById('aaSvg');
  const dark = document.documentElement.classList.contains('dark');
  const textCol = dark ? '#f1f5f9' : '#0f172a';
  const strokeCol = dark ? '#475569' : '#cbd5e1';

  const nLabel = ph < aa.pk2 ? 'H₃N⁺–' : 'H₂N–';
  const cLabel = ph > aa.pk1 ? '–COO⁻' : '–COOH';

  svg.innerHTML = `
        <text x="320" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="${textCol}">1. ${aa.name} 현재 이온화 형태 (pH ${ph.toFixed(1)})</text>
        <rect x="115" y="38" width="410" height="58" rx="14" fill="${dark ? '#0f172a' : '#ffffff'}" stroke="#0d9488" stroke-width="2" />
        <text x="320" y="72" text-anchor="middle" font-size="15" font-weight="800" fill="#0d9488">${nLabel}CH(R)${cLabel}   [순전하: ${netQ >= 0 ? '+' : ''}${netQ.toFixed(2)}]</text>

        <line x1="30" y1="114" x2="610" y2="114" stroke="${strokeCol}" stroke-dasharray="4,4" />
        <text x="320" y="136" text-anchor="middle" font-size="11.5" font-weight="800" fill="${textCol}">2. 펩타이드 결합(아미드) 공명 구조 &amp; 평면성 (ω = 180° trans)</text>

        <rect x="45" y="150" width="235" height="78" rx="14" fill="${dark ? '#0f172a' : '#ffffff'}" stroke="${strokeCol}" stroke-width="1.8" />
        <text x="162" y="178" text-anchor="middle" font-size="12.5" font-weight="800" fill="${textCol}">–C(=O)–NH– (중성 기여체 · 60%)</text>
        <text x="162" y="206" text-anchor="middle" font-size="10.5" fill="#94a3b8">질소 비공유 전자쌍 비편재화</text>

        <text x="320" y="194" text-anchor="middle" font-size="18" font-weight="800" fill="#d97706">↔</text>

        <rect x="360" y="150" width="235" height="78" rx="14" fill="${dark ? '#0f172a' : '#ffffff'}" stroke="#d97706" stroke-width="1.8" />
        <text x="477" y="178" text-anchor="middle" font-size="12.5" font-weight="800" fill="#d97706">–C(–O⁻)=N⁺H– (이중결합 · 40%)</text>
        <text x="477" y="206" text-anchor="middle" font-size="10.5" fill="#94a3b8">C–N 회전 장벽 (~80 kJ/mol) → 6원자 평면 고정</text>
      `;
}

export { updateAminoAcid };
