const CAT_PROCESSES = {
  wilkinson: {
    name: '윌킨슨 촉매 알켄 수소화',
    steps: [
      {
        short: '① 리간드 해리 (활성종)',
        type: '리간드 해리 (Dissociation)',
        os: 'Rh(+1)', osPct: 33, elec: '14 e⁻', elecPct: 77, delta: 'ΔOS = 0, Δe⁻ = -2',
        formula: '[RhCl(PPh₃)₃] (16e⁻) → [RhCl(PPh₃)₂] (14e⁻) + PPh₃',
        desc: '입체 반발이 큰 PPh₃ 리간드 1개가 떨어져 나가 반응성이 매우 높은 14전자 T자형 활성 촉매종이 생성됩니다.'
      },
      {
        short: '② H₂ 산화적 첨가',
        type: '산화적 첨가 (Oxidative Addition)',
        os: 'Rh(+3)', osPct: 100, elec: '16 e⁻', elecPct: 88, delta: 'ΔOS = +2, Δe⁻ = +2',
        formula: '[RhCl(PPh₃)₂] + H₂ → [Rh(H)₂Cl(PPh₃)₂]',
        desc: '수소 분자(H–H)의 σ 결합이 끊어지면서 두 개의 하이드라이드(H⁻) 리간드로 배위하여 로듐의 산화수가 +1에서 +3으로 증가합니다.'
      },
      {
        short: '③ 알켄 배위 & 이동 삽입',
        type: '배위 & 1,2-이동 삽입 (Migratory Insertion)',
        os: 'Rh(+3)', osPct: 100, elec: '16 e⁻', elecPct: 88, delta: 'ΔOS = 0, Δe⁻ = 0',
        formula: '[Rh(H)₂Cl(PPh₃)₂(η²-alkene)] (18e⁻) → [Rh(H)(alkyl)Cl(PPh₃)₂] (16e⁻)',
        desc: '알켄이 π-배위해 18전자가 된 뒤, Rh–H 결합이 알켄 이중결합에 syn 방향으로 이동 삽입되어 알킬 리간드를 형성합니다.'
      },
      {
        short: '④ 알케인 환원적 제거',
        type: '환원적 제거 (Reductive Elimination)',
        os: 'Rh(+1)', osPct: 33, elec: '14 e⁻', elecPct: 77, delta: 'ΔOS = -2, Δe⁻ = -2',
        formula: '[Rh(H)(alkyl)Cl(PPh₃)₂] → [RhCl(PPh₃)₂] + Alkane',
        desc: '알킬기와 나머지 H 리간드가 C–H 결합을 이루며 알케인으로 방출되고, 촉매는 원래의 Rh(+1) 활성종으로 재생됩니다.'
      }
    ]
  },
  monsanto: {
    name: '몬산토 아세트산 공정',
    steps: [
      {
        short: '① CH₃I 산화적 첨가 (RDS)',
        type: '산화적 첨가 (Rate-Determining Step)',
        os: 'Rh(+3)', osPct: 100, elec: '18 e⁻', elecPct: 100, delta: 'ΔOS = +2, Δe⁻ = +2',
        formula: 'cis-[Rh(CO)₂I₂]⁻ (16e⁻) + CH₃I → [Rh(CH₃)(CO)₂I₃]⁻ (18e⁻)',
        desc: '메탄올에서 전환된 CH₃I가 사각평면 Rh(+1) 착물에 친핵성 공격(SN2 유사)으로 산화적 첨가되어 팔면체 Rh(+3) 18전자 중간체가 됩니다.'
      },
      {
        short: '② CO 이동 삽입 (아실 형성)',
        type: '1,1-이동 삽입 (Migratory Insertion)',
        os: 'Rh(+3)', osPct: 100, elec: '16 e⁻', elecPct: 88, delta: 'ΔOS = 0, Δe⁻ = -2',
        formula: '[Rh(CH₃)(CO)₂I₃]⁻ (18e⁻) → [Rh(C(=O)CH₃)(CO)I₃]⁻ (16e⁻)',
        desc: '메틸기(-CH₃)가 인접한 CO 리간드로 이동 삽입되어 아세틸(-COCH₃) 리간드를 형성하며 빈 배위 자리가 생깁니다.'
      },
      {
        short: '③ CO 추가 배위',
        type: '리간드 배위 (Coordination)',
        os: 'Rh(+3)', osPct: 100, elec: '18 e⁻', elecPct: 100, delta: 'ΔOS = 0, Δe⁻ = +2',
        formula: '[Rh(COCH₃)(CO)I₃]⁻ (16e⁻) + CO → [Rh(COCH₃)(CO)₂I₃]⁻ (18e⁻)',
        desc: '외부에서 공급된 일산화탄소(CO)가 빈 배위 자리에 결합하여 다시 포화된 18전자 팔면체 착물을 이룹니다.'
      },
      {
        short: '④ CH₃COI 환원적 제거',
        type: '환원적 제거 (Reductive Elimination)',
        os: 'Rh(+1)', osPct: 33, elec: '16 e⁻', elecPct: 88, delta: 'ΔOS = -2, Δe⁻ = -2',
        formula: '[Rh(COCH₃)(CO)₂I₃]⁻ → cis-[Rh(CO)₂I₂]⁻ + CH₃COI (+ H₂O → CH₃COOH)',
        desc: '아이오딘화 아세틸(CH₃COI)이 환원적 제거되어 가수분해로 아세트산을 생성하고, Rh(+1) 16전자 촉매가 재생됩니다.'
      }
    ]
  },
  hydroformylation: {
    name: '하이드로포밀화 (옥소 공정)',
    steps: [
      {
        short: '① 알켄 배위 (18e⁻)',
        type: '알켄 배위 (Alkene Coordination)',
        os: 'Rh(+1)', osPct: 33, elec: '18 e⁻', elecPct: 100, delta: 'ΔOS = 0, Δe⁻ = +2',
        formula: '[HRh(CO)(PPh₃)₂] (16e⁻) + RCH=CH₂ → [HRh(CO)(PPh₃)₂(η²-alkene)] (18e⁻)',
        desc: '4배위 16전자 로듐 하이드라이드 촉매에 말단 알켄이 배위하여 5배위 18전자 착물을 형성합니다.'
      },
      {
        short: '② 알켄 이동 삽입',
        type: '1,2-이동 삽입 (Migratory Insertion)',
        os: 'Rh(+1)', osPct: 33, elec: '16 e⁻', elecPct: 88, delta: 'ΔOS = 0, Δe⁻ = -2',
        formula: '[HRh(CO)(PPh₃)₂(alkene)] → [RCH₂CH₂Rh(CO)(PPh₃)₂] (16e⁻)',
        desc: '입체 장애가 큰 PPh₃ 리간드 때문에 선형(Linear) 알킬 사슬이 주로 생성됩니다.'
      },
      {
        short: '③ CO 배위 및 아실 삽입',
        type: 'CO 배위 & 1,1-삽입',
        os: 'Rh(+1)', osPct: 33, elec: '16 e⁻', elecPct: 88, delta: 'ΔOS = 0, Δe⁻ = 0',
        formula: '[Alkyl-Rh(CO)₂(PPh₃)₂] (18e⁻) → [Alkyl-C(=O)Rh(CO)(PPh₃)₂] (16e⁻)',
        desc: 'CO가 배위한 뒤 알킬기가 CO로 이동 삽입되어 아실(Acyl) 중간체로 전환됩니다.'
      },
      {
        short: '④ H₂ 첨가 및 알데하이드 제거',
        type: '산화적 첨가 → 환원적 제거',
        os: 'Rh(+1)', osPct: 33, elec: '16 e⁻', elecPct: 88, delta: 'Rh(+1)→(+3)→(+1)',
        formula: '[Acyl-Rh(CO)(PPh₃)₂] + H₂ → [HRh(CO)(PPh₃)₂] + RCH₂CH₂CHO',
        desc: 'H₂가 산화적 첨가된 후 알데하이드(RCH₂CH₂CHO)가 환원적 제거되어 생성되고 촉매가 순환을 마칩니다.'
      }
    ]
  }
};

export {
  CAT_PROCESSES,
};
