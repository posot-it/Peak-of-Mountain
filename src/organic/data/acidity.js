const ACID_LIBRARY = [
  { id: 'hcl', name: '염산 (HCl)', pka: -7.0, conj: 'Cl⁻', factor: 'Atom', ario: 'Atom (원자 크기): 염소(Cl)는 원자 반지름이 커서 음전하가 넓은 부피에 분산되어 극도로 안정합니다.' },
  { id: 'tfa', name: '트라이플루오로아세트산 (CF₃COOH)', pka: 0.2, conj: 'CF₃COO⁻', factor: 'Resonance + Induction', ario: 'Resonance + Induction: 2개의 동등한 산소 공명 구조에 3개의 강한 전기음성도 플루오린(-I) 효과가 더해졌습니다.' },
  { id: 'acoh', name: '아세트산 (CH₃COOH)', pka: 4.76, conj: 'CH₃COO⁻', factor: 'Resonance', ario: 'Resonance: 짝염기 아세테이트 이온이 2개의 동등한 산소 원자에 음전하를 50:50으로 비편재화합니다.' },
  { id: 'diketone', name: '2,4-펜테인다이온 (β-다이케톤)', pka: 9.0, conj: '[CH₃CO–CH–COCH₃]⁻', factor: 'Resonance (3중 공명)', ario: 'Resonance: 두 카보닐기 사이의 활성 메틸렌 수소가 떨어지면 음전하가 두 개의 산소 원자로 동시에 비편재화되어 물보다 훨씬 강한 산성을 띱니다.' },
  { id: 'phenol', name: '페놀 (C₆H₅OH)', pka: 10.0, conj: 'C₆H₅O⁻', factor: 'Resonance (방향족 고리)', ario: 'Resonance: 페녹사이드 이온의 음전하가 벤젠 고리의 오르토·파라 탄소로 공명 비편재화되어 일반 알코올보다 약 10⁶배 강한 산입니다.' },
  { id: 'thiol', name: '에테인싸이올 (CH₃CH₂SH)', pka: 10.6, conj: 'CH₃CH₂S⁻', factor: 'Atom (원자 반지름)', ario: 'Atom (원자 크기): 같은 16족이지만 황(S, 3주기)은 산소(O, 2주기)보다 원자 반지름이 훨씬 커서 음전하 분산이 유리합니다.' },
  { id: 'h2o', name: '물 (H₂O)', pka: 15.7, conj: 'OH⁻', factor: 'Atom (전기음성도)', ario: 'Atom (전기음성도): 공명 안정화는 없으나 음전하가 전기음성도가 큰 산소 원자 위에 놓입니다.' },
  { id: 'etoh', name: '에탄올 (CH₃CH₂OH)', pka: 16.0, conj: 'CH₃CH₂O⁻', factor: 'Induction', ario: 'Induction: 에틸기의 전자 주개 유도 효과(+I)가 산소 위 음전하를 살짝 불안정화해 물보다 약한 산입니다.' },
  { id: 'acetone_a', name: '아세톤 α-수소 (CH₃COCH₃)', pka: 19.2, conj: 'CH₃COCH₂⁻', factor: 'Resonance (엔올레이트)', ario: 'Resonance: 탄소에서 떨어지지만 엔올레이트 공명 구조를 통해 전기음성도가 큰 산소 원자가 음전하를 분담합니다.' },
  { id: 'acetylene', name: '아세틸렌 (HC≡CH)', pka: 25.0, conj: 'HC≡C⁻', factor: 'Orbital (sp 혼성)', ario: 'Orbital (혼성 오비탈): sp 혼성 오비탈은 s-성격이 50%로 원자핵에 가까워 sp²(33%, pKa 44)나 sp³(25%, pKa 50)보다 훨씬 안정합니다.' },
  { id: 'nh3', name: '암모니아 (NH₃)', pka: 38.0, conj: 'NH₂⁻', factor: 'Atom (전기음성도)', ario: 'Atom (전기음성도): 질소(3.0)는 산소(3.5)보다 전기음성도가 작아 음전하 안정화 능력이 떨어집니다.' },
  { id: 'ethane', name: '에테인 (CH₃CH₃)', pka: 50.0, conj: 'CH₃CH₂⁻', factor: 'Orbital / Atom', ario: 'Orbital / Atom: 전기음성도가 낮은 sp³ 탄소에 국재화된 음전하로 극도로 불안정한 초강염기 짝염기입니다.' }
];

const RESONANCE_CASES = [
  {
    title: '카복실레이트 이온 (R–COO⁻)',
    summary: '동등한 2개 공명 구조 (50% : 50%)',
    leftParts: [
      { x: 56, text: 'R–', col: '#0F172A' },
      { x: 78, text: 'C', col: '#0F172A' },
      { x: 104, text: '(=O)', col: '#0369A1' },
      { x: 130, text: '–', col: '#0F172A' },
      { x: 156, text: ':O:⁻', col: '#E11D48' }
    ],
    rightStruct: 'R–C(:O:⁻)=O',
    hybridStruct: 'R–C(···O⁻½)₂',
    arrowsSvg: `
          <path d="M 154 96 Q 142 74 130 96" fill="none" stroke="#E11D48" stroke-width="2.2" marker-end="url(#resRedArrow)" />
          <path d="M 110 96 Q 102 76 93 96" fill="none" stroke="#E11D48" stroke-width="2.2" marker-end="url(#resRedArrow)" />
        `,
    arrowNote: '오른쪽 산소(:O:⁻) 비공유 전자쌍 → C–O π 결합 형성, 동시에 기존 C=O π 전자쌍 → 위쪽 산소로 이동',
    sites: [
      { name: '두 산소 원자 (O1, O2)', charge: '각각 −0.50 (동등 음전하)', role: '양성자(H⁺) 및 친전자체 공격 지점. 두 산소가 완전히 대칭이므로 단일 생성물을 줍니다.' },
      { name: '카보닐 탄소 (C1)', charge: '+0.42 (부분 양전하 δ⁺)', role: '공명 안정화 때문에 일반 케톤/에스터보다 친전자성이 크게 낮아져 Grignard/NaBH₄ 공격을 거의 받지 않습니다.' }
    ],
    structures: [
      { rank: '주공명 기여체 I (50%)', formula: 'R–C(=O)–O⁻', badge: '동등 안정 · 50%', weight: 50, desc: '모든 원자 옥텟 충족, 전기음성도 큰 산소 위 음전하.' },
      { rank: '주공명 기여체 II (50%)', formula: 'R–C(–O⁻)=O', badge: '동등 안정 · 50%', weight: 50, desc: '기여체 I과 에너지가 완전히 동일한 거울상 공명 구조로 공명 안정화가 극대화됩니다.' },
      { rank: '실제 공명 하이브리드', formula: 'R–C(···O)₂⁻½', badge: 'C–O 결합차수 1.5', weight: 100, desc: '두 C–O 결합 길이가 1.26 Å로 완전히 동일합니다.' }
    ],
    note: '동등한 에너지를 갖는 공명 기여체들이 존재할 때 공명 안정화 에너지가 가장 크게 나타납니다.'
  },
  {
    title: '아미드 (Amide · R–CONH₂)',
    summary: '중성 구조(Major ~65%) + 쌍성이온(Minor ~35%)',
    leftParts: [
      { x: 54, text: 'R–', col: '#0F172A' },
      { x: 76, text: 'C', col: '#0F172A' },
      { x: 102, text: '(=O)', col: '#0369A1' },
      { x: 128, text: '–', col: '#0F172A' },
      { x: 155, text: ':NH₂', col: '#0F766E' }
    ],
    rightStruct: 'R–C(:O:⁻)=N⁺H₂',
    hybridStruct: 'R–C(Oδ⁻)···(Nδ⁺H₂)',
    arrowsSvg: `
          <path d="M 150 96 Q 139 75 128 96" fill="none" stroke="#E11D48" stroke-width="2.2" marker-end="url(#resRedArrow)" />
          <path d="M 108 96 Q 100 76 92 96" fill="none" stroke="#E11D48" stroke-width="2.2" marker-end="url(#resRedArrow)" />
        `,
    arrowNote: '질소(:NH₂)의 비공유 전자쌍 → C–N π 결합 형성, 동시에 C=O π 전자쌍 → 산소(O)로 이동',
    sites: [
      { name: '카보닐 산소 (O)', charge: '−0.55 (부분 음전하 δ⁻)', role: '아미드의 가장 염기성이 큰 부위! 산 촉매 반응 시 질소(N)가 아니라 산소(O)가 먼저 양성자화됩니다.' },
      { name: '아미드 질소 (N)', charge: '+0.35 (부분 양전하 δ⁺)', role: '비공유 전자쌍이 카보닐과 공명하여 일반 아민보다 염기성·친핵성이 현저히 낮고 sp² 평면 구조를 가집니다.' }
    ],
    structures: [
      { rank: '주공명 기여체 (Major · ~65%)', formula: 'R–C(=O)–NH₂', badge: '전하 분리 없음 · 65%', weight: 65, desc: '모든 원자 옥텟 충족 + 형식 전하가 0인 중성 구조로 가장 크게 기여합니다.' },
      { rank: '부공명 기여체 (Minor · ~35%)', formula: 'R–C(–O⁻)=N⁺H₂', badge: '옥텟 충족 · 35%', weight: 35, desc: '전하 분리가 있으나 모든 원자가 옥텟을 만족하므로 매우 중요한 기여체입니다.' },
      { rank: '불안정 기여체 (극미량)', formula: 'R–C⁺(–O⁻)–NH₂', badge: '옥텟 불만족 · <1%', weight: 2, desc: '중심 탄소가 6전자만 가져 에너지가 매우 높습니다.' }
    ],
    note: '두 번째 기여체(C=N⁺)의 비중이 상당하기 때문에 아미드 C–N 결합은 회전 장벽(~80 kJ/mol)을 가진 평면 구조를 이룹니다.'
  },
  {
    title: '엔올레이트 이온 (Enolate)',
    summary: '옥시음이온(Major ~75%) vs 탄소음이온(Minor ~25%)',
    leftParts: [
      { x: 52, text: 'R–', col: '#0F172A' },
      { x: 74, text: 'C', col: '#0F172A' },
      { x: 104, text: '(:O:⁻)', col: '#E11D48' },
      { x: 132, text: '=', col: '#0369A1' },
      { x: 156, text: 'CH₂', col: '#0F172A' }
    ],
    rightStruct: 'R–C(=O)–:CH₂⁻',
    hybridStruct: '[Oδ⁻···C···Cδ⁻H₂]',
    arrowsSvg: `
          <path d="M 102 96 Q 94 76 86 96" fill="none" stroke="#E11D48" stroke-width="2.2" marker-end="url(#resRedArrow)" />
          <path d="M 132 96 Q 143 75 154 96" fill="none" stroke="#E11D48" stroke-width="2.2" marker-end="url(#resRedArrow)" />
        `,
    arrowNote: '산소(:O:⁻) 비공유 전자쌍 → C=O 이중결합 복원, 동시에 C=C π 전자쌍 → α-탄소(CH₂)로 이동',
    sites: [
      { name: 'α-탄소 (Cα)', charge: '−0.35 (무른 친핵체 · Soft)', role: '할로젠화 알킬(SN2 알킬화) 및 카보닐(알돌 반응)과 새로운 C–C 결합을 형성하는 주된 반응 지점입니다.' },
      { name: '엔올레이트 산소 (O)', charge: '−0.65 (굳은 친핵체 · Hard)', role: '전체 음전하 밀도는 더 크며, 실릴 클로라이드(TMSCl)와 반응 시 O-실릴화(실릴 엔올 에터)를 일으킵니다.' }
    ],
    structures: [
      { rank: '주공명 기여체 (Major · ~75%)', formula: 'R–C(–O⁻)=CH₂', badge: '산소 위 음전하 · 75%', weight: 75, desc: '음전하가 탄소(2.5)보다 전기음성도가 큰 산소(3.5)에 놓여 더 안정합니다.' },
      { rank: '부공명 기여체 (Minor · ~25%)', formula: 'R–C(=O)–⁻CH₂', badge: '탄소 반응점 · 25%', weight: 25, desc: '기여도는 작지만 실제 알킬화·알돌 반응에서는 무른 친핵체인 탄소가 공격합니다.' },
      { rank: '공명 하이브리드', formula: '[O···C···CH₂]⁻', badge: '양자리 친핵체', weight: 100, desc: '산소와 α-탄소 모두 부분 음전하(δ⁻)를 공유합니다.' }
    ],
    note: '기여도가 가장 큰 구조(산소 음전하)가 분자의 전체 안정성을 결정하고, 부공명 구조(탄소 음전하)가 C–C 결합 형성 반응성을 설명합니다.'
  },
  {
    title: '페녹사이드 이온 (Phenoxide · C₆H₅O⁻)',
    summary: '산소 음전하(Major) + 오르토/파라 고리 비편재화',
    leftParts: [
      { x: 76, text: 'C₆H₅', col: '#0F172A' },
      { x: 112, text: '–', col: '#0F172A' },
      { x: 144, text: ':O:⁻', col: '#E11D48' }
    ],
    rightStruct: 'O=C₆H₅⁻ (o/p 음전하)',
    hybridStruct: 'δ⁻O–C₆H₅(o,p δ⁻)',
    arrowsSvg: `
          <path d="M 142 96 Q 128 73 114 96" fill="none" stroke="#E11D48" stroke-width="2.2" marker-end="url(#resRedArrow)" />
          <path d="M 96 96 Q 84 75 72 96" fill="none" stroke="#E11D48" stroke-width="2.2" marker-end="url(#resRedArrow)" />
        `,
    arrowNote: '페놀 산소(:O:⁻)의 비공유 전자쌍 → C–O π 결합 유입, 고리 π 전자쌍 → 오르토(C2, C6)·파라(C4) 탄소로 이동',
    sites: [
      { name: '오르토 · 파라 탄소 (C2, C4, C6)', charge: '각각 −0.18 (부분 음전하 δ⁻)', role: '전자 밀도가 높아 친전자성 방향족 치환(Br₂, NO₂⁺, CO₂ Kolbe-Schmitt 반응)이 매우 빠르게 일어납니다.' },
      { name: '메타 탄소 (C3, C5)', charge: '≈ 0.00 (공명 도달 불가)', role: '공명 구조상 음전하가 전혀 놓이지 않으므로 메타 위치 친전자성 치환은 거의 일어나지 않습니다.' }
    ],
    structures: [
      { rank: '주공명 기여체 (Major · ~60%)', formula: 'Ph–O⁻', badge: '방향족성 유지 · 60%', weight: 60, desc: '벤젠 고리의 방향족 6π 전자계가 보존되고 음전하가 산소에 있어 가장 안정합니다.' },
      { rank: '오르토/파라 기여체 (3개 합 ~40%)', formula: 'O=C₆H₅⁻ (C2, C4, C6)', badge: '고리 전하 분산 · 40%', weight: 40, desc: '음전하가 3개 탄소로 퍼져 페놀의 산도(pKa 10.0)를 크게 높입니다.' },
      { rank: '메타 위치 기여체', formula: '불가능 (0%)', badge: '공명 도달 불가 · 0%', weight: 0, desc: '굽은 화살표 전자 이동으로 메타 위치(C3, C5)에는 음전하가 놓일 수 없습니다.' }
    ],
    note: '페녹사이드의 공명 안정화 덕분에 페놀(pKa 10)은 NaOH 수용액에 녹지만, 일반 사이클로헥산올(pKa 16)은 NaOH에 녹지 않아 두 화합물을 쉽게 분리할 수 있습니다.'
  },
  {
    title: '알릴 탄소양이온 (Allyl Cation · CH₂=CH–CH₂⁺)',
    summary: '동등한 2개 공명 구조 (양 말단 탄소 +½ 전하)',
    leftParts: [
      { x: 62, text: 'CH₂', col: '#0F172A' },
      { x: 86, text: '=', col: '#0369A1' },
      { x: 108, text: 'CH', col: '#0F172A' },
      { x: 128, text: '–', col: '#0F172A' },
      { x: 154, text: 'C⁺H₂', col: '#B45309' }
    ],
    rightStruct: '⁺CH₂–CH=CH₂',
    hybridStruct: '[H₂Cδ⁺···CH···Cδ⁺H₂]',
    arrowsSvg: `
          <path d="M 86 96 Q 107 70 128 96" fill="none" stroke="#E11D48" stroke-width="2.3" marker-end="url(#resRedArrow)" />
        `,
    arrowNote: 'C1=C2 π 결합 전자쌍 1쌍이 인접한 C2–C3 빈 p-오비탈 방향으로 이동하여 이중결합 위치가 전환됨',
    sites: [
      { name: '양 말단 탄소 (C1, C3)', charge: '각각 +0.50 (부분 양전하 δ⁺)', role: '친핵체(Nu⁻)가 공격할 수 있는 두 자리입니다. 비대칭 알릴 양이온에서는 더 치환된 알켄을 주는 쪽이 주생성물이 됩니다.' },
      { name: '가운데 탄소 (C2)', charge: '≈ 0.00 (공명 양전하 없음)', role: '공명 구조상 형식 양전하가 절대 놓이지 않으므로 친핵체는 C2를 공격하지 않습니다.' }
    ],
    structures: [
      { rank: '공명 기여체 I (50%)', formula: 'CH₂=CH–CH₂⁺', badge: '동등 안정 · 50%', weight: 50, desc: '오른쪽 말단 탄소가 6전자 카르보양이온(sp²) 형태입니다.' },
      { rank: '공명 기여체 II (50%)', formula: '⁺CH₂–CH=CH₂', badge: '동등 안정 · 50%', weight: 50, desc: '왼쪽 말단 탄소로 양전하가 비편재화되어 1차 양이온임에도 3차 양이온급 안정성을 갖습니다.' },
      { rank: '공명 하이브리드', formula: '[H₂C···CH···CH₂]⁺', badge: 'C1·C3 친전자성 중심', weight: 100, desc: '양전하가 C1과 C3에만 50:50으로 분산됩니다.' }
    ],
    note: '알릴 및 벤질 탄소양이온의 공명 안정화 때문에 1차 알릴/벤질 할라이드도 SN1 가용매 분해 반응을 매우 빠르게 일으킵니다.'
  },
  {
    title: '공액 엔온 (α,β-불포화 카보닐 · CH₂=CH–CH=O)',
    summary: '중성 구조(Major) + β-탄소 양전하 기여체(Michael 수용체)',
    leftParts: [
      { x: 56, text: 'CH₂', col: '#0F172A' },
      { x: 80, text: '=', col: '#0369A1' },
      { x: 102, text: 'CH', col: '#0F172A' },
      { x: 122, text: '–', col: '#0F172A' },
      { x: 152, text: 'CH=O', col: '#0F766E' }
    ],
    rightStruct: '⁺CH₂–CH=CH–O⁻',
    hybridStruct: '[δ⁺CH₂···CH=CH–Oδ⁻]',
    arrowsSvg: `
          <path d="M 80 96 Q 101 72 122 96" fill="none" stroke="#E11D48" stroke-width="2.2" marker-end="url(#resRedArrow)" />
          <path d="M 152 96 Q 162 76 172 96" fill="none" stroke="#E11D48" stroke-width="2.2" marker-end="url(#resRedArrow)" />
        `,
    arrowNote: 'C=C π 결합 전자쌍 → 중앙 C–C 결합으로 이동, 동시에 카보닐 C=O π 전자쌍 → 산소(O)로 이동',
    sites: [
      { name: 'β-탄소 (C4 · 말단 탄소)', charge: '+0.28 (무른 친전자성 중심)', role: '길먼 시약(R₂CuLi), 엔올레이트(Michael 첨가) 등 무른 친핵체가 1,4-공액 첨가를 일으키는 자리입니다.' },
      { name: '카보닐 탄소 (C2)', charge: '+0.45 (굳은 친전자성 중심)', role: 'Grignard 시약(RMgBr)이나 LiAlH₄ 같은 강하고 굳은 친핵체가 1,2-직접 첨가를 일으키는 자리입니다.' }
    ],
    structures: [
      { rank: '주공명 기여체 (Major · ~75%)', formula: 'CH₂=CH–CH=O', badge: '전하 분리 없음 · 75%', weight: 75, desc: '모든 원자가 옥텟을 만족하는 중성 공액 엔온 구조입니다.' },
      { rank: 'β-양전하 기여체 (Minor · ~20%)', formula: '⁺CH₂–CH=CH–O⁻', badge: '1,4-첨가 반응점 · 20%', weight: 20, desc: '산소가 음전하를 띠고 β-탄소가 양전하를 띠어 1,4-공액 첨가(Michael 반응)의 원인이 됩니다.' },
      { rank: '카보닐 분극 기여체 (~5%)', formula: 'CH₂=CH–C⁺H–O⁻', badge: '1,2-첨가 반응점 · 5%', weight: 5, desc: '카보닐 탄소의 직접 친핵성 첨가 반응성을 설명합니다.' }
    ],
    note: '공액 엔온은 카보닐 탄소(1,2-자리)와 β-탄소(1,4-자리) 두 곳에 모두 부분 양전하(δ⁺)를 띠므로 친핵체의 성질에 따라 반응 위치가 달라집니다.'
  }
];

export {
  ACID_LIBRARY,
  RESONANCE_CASES,
};
