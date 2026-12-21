let sugarAnomer = 'beta';

const SUGAR_DATA = {
  glucose: {
    name: 'D-글루코스',
    fischer: ['C2: 우(OH)', 'C3: 좌(OH)', 'C4: 우(OH)', 'C5: 우(OH · D형)'],
    haworth: ['C2: 아래', 'C3: 위', 'C4: 아래'],
    ratio: 'α 36% : β 64%',
    alphaRot: '+112.2° (평형 +52.7°)',
    betaRot: '+18.7° (평형 +52.7°)',
    note: 'β-D-글루코피라노스는 의자 형태에서 C1, C2, C3, C4의 -OH와 C5의 -CH₂OH 등 5개 부피 큰 치환기가 모두 적도위(Equatorial)에 놓이는 유일한 육탄당으로 열역학적으로 가장 안정합니다(64% 우세).'
  },
  galactose: {
    name: 'D-갈락토스',
    fischer: ['C2: 우(OH)', 'C3: 좌(OH)', 'C4: 좌(OH · C4 에피머)', 'C5: 우(OH · D형)'],
    haworth: ['C2: 아래', 'C3: 위', 'C4: 위 (축방향)'],
    ratio: 'α 32% : β 68%',
    alphaRot: '+150.7° (평형 +80.2°)',
    betaRot: '+52.8° (평형 +80.2°)',
    note: 'D-글루코스의 C4 에피머로, 하워스 고리에서 C4-OH가 위쪽(의자형 축방향)을 향합니다.'
  },
  mannose: {
    name: 'D-만노스',
    fischer: ['C2: 좌(OH · C2 에피머)', 'C3: 좌(OH)', 'C4: 우(OH)', 'C5: 우(OH · D형)'],
    haworth: ['C2: 위 (축방향)', 'C3: 위', 'C4: 아래'],
    ratio: 'α 67% : β 33%',
    alphaRot: '+29.3° (평형 +14.2°)',
    betaRot: '−17.0° (평형 +14.2°)',
    note: 'D-글루코스의 C2 에피머입니다. C2-OH가 위쪽(축방향)에 있어 β-아노머 시 쌍극자 반발이 커지므로 아노머 효과(Anomeric effect)에 의해 α-형태(67%)가 오히려 우세합니다.'
  }
};

function setSugarAnomer(anom) {
  sugarAnomer = anom;
  document.getElementById('anomerAlphaBtn').className = anom === 'alpha'
    ? 'py-2 px-3 rounded-xl text-xs font-bold bg-teal-600 text-white shadow'
    : 'py-2 px-3 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300';
  document.getElementById('anomerBetaBtn').className = anom === 'beta'
    ? 'py-2 px-3 rounded-xl text-xs font-bold bg-teal-600 text-white shadow'
    : 'py-2 px-3 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300';
  updateSugarLab();
}

function updateSugarLab() {
  const key = document.getElementById('sugarSelect').value;
  const sg = SUGAR_DATA[key];
  document.getElementById('sugarEquilRatio').textContent = sg.ratio;
  document.getElementById('sugarRotation').textContent = sugarAnomer === 'alpha' ? sg.alphaRot : sg.betaRot;
  document.getElementById('sugarNote').textContent = sg.note;

  const svg = document.getElementById('sugarSvg');
  const dark = document.documentElement.classList.contains('dark');
  const strokeCol = dark ? '#e2e8f0' : '#1e293b';
  const textCol = dark ? '#f8fafc' : '#0f172a';
  const isBeta = sugarAnomer === 'beta';

  svg.innerHTML = `
        <text x="120" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="${textCol}">1. 사슬형 피셔 투영식</text>
        <line x1="120" y1="48" x2="120" y2="215" stroke="${strokeCol}" stroke-width="2.5" />
        <text x="120" y="42" text-anchor="middle" font-size="12" font-weight="800" fill="#f43f5e">CHO (C1)</text>
        <text x="120" y="78" text-anchor="middle" font-size="10.5" font-weight="700" fill="${textCol}">${sg.fischer[0]}</text>
        <text x="120" y="112" text-anchor="middle" font-size="10.5" font-weight="700" fill="${textCol}">${sg.fischer[1]}</text>
        <text x="120" y="146" text-anchor="middle" font-size="10.5" font-weight="700" fill="${textCol}">${sg.fischer[2]}</text>
        <text x="120" y="180" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0d9488">${sg.fischer[3]}</text>
        <text x="120" y="232" text-anchor="middle" font-size="11.5" font-weight="800" fill="${textCol}">CH₂OH (C6)</text>

        <line x1="225" y1="130" x2="315" y2="130" stroke="#0d9488" stroke-width="3" />
        <polygon points="320,130 308,124 308,136" fill="#0d9488" />
        <text x="270" y="114" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0d9488">피셔 오른쪽 → 아래</text>
        <text x="270" y="148" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0d9488">피셔 왼쪽 → 위</text>

        <text x="485" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="${textCol}">2. 고리형 하워스 투영식 (${isBeta ? 'β' : 'α'}-피라노스)</text>
        <polygon points="445,85 525,85 565,135 525,185 445,185 405,135" fill="none" stroke="${strokeCol}" stroke-width="3" />
        <circle cx="525" cy="85" r="11" fill="${dark ? '#0f172a' : '#ffffff'}" />
        <text x="525" y="89" text-anchor="middle" font-size="12" font-weight="800" fill="#f43f5e">O</text>

        <line x1="445" y1="85" x2="445" y2="48" stroke="#0d9488" stroke-width="3" />
        <text x="445" y="42" text-anchor="middle" font-size="11" font-weight="800" fill="#0d9488">CH₂OH (위)</text>

        <line x1="565" y1="135" x2="565" y2="${isBeta ? 92 : 178}" stroke="#d97706" stroke-width="3.5" />
        <text x="580" y="${isBeta ? 88 : 192}" font-size="12" font-weight="800" fill="#d97706">OH (${isBeta ? 'β · 위' : 'α · 아래'})</text>

        <text x="525" y="212" text-anchor="middle" font-size="10" font-weight="700" fill="${textCol}">${sg.haworth[0]}</text>
        <text x="445" y="212" text-anchor="middle" font-size="10" font-weight="700" fill="${textCol}">${sg.haworth[1]}</text>
        <text x="380" y="138" text-anchor="end" font-size="10" font-weight="700" fill="${textCol}">${sg.haworth[2]}</text>
      `;
}

export { updateSugarLab, setSugarAnomer };
