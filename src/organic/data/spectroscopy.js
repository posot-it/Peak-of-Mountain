const SPEC_SAMPLES = [
  {
    id: 'ethanol', name: '에탄올 (Ethanol)', formula: 'C₂H₆O', ihd: 0, mw: 46,
    ihdHint: 'IHD = 0: 이중결합이나 고리가 없는 포화 알코올 또는 에터(C₂H₆O)입니다.',
    ir: [
      { wn: 3350, trans: 18, broad: true, label: '3350 cm⁻¹ (넓고 강한 O–H 신축 · 수소결합)' },
      { wn: 2970, trans: 35, broad: false, label: '2970 cm⁻¹ (sp³ C–H 신축)' },
      { wn: 1050, trans: 28, broad: false, label: '1050 cm⁻¹ (1° 알코올 C–O 신축)' }
    ],
    nmr: [
      { ppm: 3.68, mult: 'q (4중선)', int: '2H', desc: '3.68 ppm (2H, quartet): 산소 인접 –CH₂– (이웃 CH₃ 3H → n+1 = 4)' },
      { ppm: 2.60, mult: 's (단일선)', int: '1H', desc: '2.60 ppm (1H, broad singlet): –OH 양성자' },
      { ppm: 1.22, mult: 't (3중선)', int: '3H', desc: '1.22 ppm (3H, triplet): 말단 –CH₃ (이웃 CH₂ 2H → n+1 = 3)' }
    ],
    c13: [
      { ppm: 58.2, type: 'CH2', desc: '58.2 ppm (CH₂): DEPT-135 아래쪽 피크' },
      { ppm: 18.4, type: 'CH3', desc: '18.4 ppm (CH₃): DEPT-135 위쪽 피크' }
    ],
    ms: [
      { mz: 46, rel: 25, desc: 'm/z = 46 (M⁺·): 분자 이온' },
      { mz: 45, rel: 48, desc: 'm/z = 45 (M−1): [CH₃CH=OH]⁺' },
      { mz: 31, rel: 100, desc: 'm/z = 31 (Base Peak): [CH₂=OH]⁺ 옥소늄 이온' }
    ],
    candidates: [
      { id: 'ethanol', title: '에탄올', struct: 'CH₃–CH₂–OH (C₂H₆O)' },
      { id: 'dme', title: '다이메틸 에터', struct: 'CH₃–O–CH₃ (C₂H₆O)' },
      { id: 'ethoxide_h', title: '에틸 하이드로퍼옥사이드(비해당)', struct: '대칭 에터 이성질체 비교군 (C₂H₆O)' },
      { id: 'dme_sym', title: '메톡시메테인 (대칭형)', struct: 'CH₃OCH₃ · 단일선 6H (C₂H₆O)' }
    ],
    explanation: 'C₂H₆O의 구조 이성질체는 에탄올과 다이메틸 에터뿐입니다. IR 3350 cm⁻¹의 넓은 O–H 피크와 ¹H NMR의 에틸기 분열(4중선 2H + 3중선 3H)이 에탄올임을 확정합니다.'
  },
  {
    id: 'isopropanol', name: '2-프로판올 (Isopropanol)', formula: 'C₃H₈O', ihd: 0, mw: 60,
    ihdHint: 'IHD = 0: 포화 C₃H₈O 이성질체(1-프로판올, 2-프로판올, 에틸 메틸 에터) 중 하나입니다.',
    ir: [
      { wn: 3340, trans: 18, broad: true, label: '3340 cm⁻¹ (넓고 강한 O–H 신축)' },
      { wn: 2970, trans: 30, broad: false, label: '2970 cm⁻¹ (sp³ C–H 신축)' },
      { wn: 1130, trans: 26, broad: false, label: '1130 cm⁻¹ (2° 알코올 C–O 신축)' }
    ],
    nmr: [
      { ppm: 4.01, mult: 'sept (7중선)', int: '1H', desc: '4.01 ppm (1H, septet): –CH(OH)– (이웃 6H → 7중선)' },
      { ppm: 2.10, mult: 's (단일선)', int: '1H', desc: '2.10 ppm (1H, singlet): –OH 양성자' },
      { ppm: 1.20, mult: 'd (2중선)', int: '6H', desc: '1.20 ppm (6H, doublet): 대칭 두 메틸기 –CH(CH₃)₂' }
    ],
    c13: [
      { ppm: 64.5, type: 'CH', desc: '64.5 ppm (CH): DEPT-90 & DEPT-135 위쪽' },
      { ppm: 25.1, type: 'CH3', desc: '25.1 ppm (CH₃): 대칭으로 겹친 2개의 메틸 탄소' }
    ],
    ms: [
      { mz: 60, rel: 6, desc: 'm/z = 60 (M⁺·)' },
      { mz: 45, rel: 100, desc: 'm/z = 45 (Base Peak · M−15): [CH₃CH=OH]⁺' }
    ],
    candidates: [
      { id: 'isopropanol', title: '2-프로판올', struct: '(CH₃)₂CH–OH (C₃H₈O)' },
      { id: '1propanol', title: '1-프로판올', struct: 'CH₃CH₂CH₂–OH (C₃H₈O)' },
      { id: 'methoxyethane', title: '에틸 메틸 에터', struct: 'CH₃CH₂–O–CH₃ (C₃H₈O)' },
      { id: 'prop_iso', title: '프로필 알코올 (비대칭)', struct: 'HO–CH₂CH₂CH₃ (C₃H₈O)' }
    ],
    explanation: '분자식 C₃H₈O에서 6H 이중선(1.20 ppm) + 1H 칠중선(4.01 ppm)의 대칭 아이소프로필 패턴과 ¹³C 신호 2개는 오직 2-프로판올만 나타냅니다.'
  },
  {
    id: 'acetone', name: '아세톤 (Acetone)', formula: 'C₃H₆O', ihd: 1, mw: 58,
    ihdHint: 'IHD = 1: C=O 이중결합 1개 또는 고리 1개를 가진 C₃H₆O 이성질체입니다.',
    ir: [
      { wn: 2925, trans: 55, broad: false, label: '2925 cm⁻¹ (sp³ C–H 신축)' },
      { wn: 1715, trans: 10, broad: false, label: '1715 cm⁻¹ (강하고 날카로운 케톤 C=O 신축)' }
    ],
    nmr: [
      { ppm: 2.17, mult: 's (단일선)', int: '6H', desc: '2.17 ppm (6H, singlet): 대칭인 두 메틸기 CH₃–CO–CH₃' }
    ],
    c13: [
      { ppm: 206.7, type: 'C', desc: '206.7 ppm (4차 C): 케톤 카보닐 (DEPT에서 소멸!)' },
      { ppm: 30.9, type: 'CH3', desc: '30.9 ppm (CH₃): 대칭 메틸 탄소' }
    ],
    ms: [
      { mz: 58, rel: 35, desc: 'm/z = 58 (M⁺·)' },
      { mz: 43, rel: 100, desc: 'm/z = 43 (Base Peak · M−15): [CH₃–C≡O]⁺' }
    ],
    candidates: [
      { id: 'acetone', title: '아세톤', struct: 'CH₃–C(=O)–CH₃ (C₃H₆O)' },
      { id: 'propanal', title: '프로판알', struct: 'CH₃CH₂–CHO (C₃H₆O)' },
      { id: 'allylalc', title: '알릴 알코올', struct: 'CH₂=CH–CH₂OH (C₃H₆O)' },
      { id: 'oxetane', title: '옥세테인 (4원자 고리 에터)', struct: '고리형 C₃H₆O' }
    ],
    explanation: '모두 분자식이 C₃H₆O(IHD=1)인 후보들입니다. 1715 cm⁻¹ C=O 흡수, 9~10 ppm 알데하이드 피크 부재, 2.17 ppm 6H 단일선이 아세톤임을 증명합니다.'
  },
  {
    id: 'propanal', name: '프로판알 (Propanal)', formula: 'C₃H₆O', ihd: 1, mw: 58,
    ihdHint: 'IHD = 1: 아세톤과 같은 분자식(C₃H₆O)의 작용기 이성질체입니다.',
    ir: [
      { wn: 2940, trans: 42, broad: false, label: '2940 cm⁻¹ (sp³ C–H 신축)' },
      { wn: 2720, trans: 48, broad: false, label: '2720 & 2820 cm⁻¹ (알데하이드 Fermi 이중선 C–H!)' },
      { wn: 1730, trans: 12, broad: false, label: '1730 cm⁻¹ (알데하이드 C=O 신축)' }
    ],
    nmr: [
      { ppm: 9.79, mult: 't (3중선)', int: '1H', desc: '9.79 ppm (1H, triplet): 알데하이드 –CHO 양성자 (가장 탈가림)' },
      { ppm: 2.46, mult: 'qd', int: '2H', desc: '2.46 ppm (2H): 카보닐 인접 –CH₂–' },
      { ppm: 1.10, mult: 't (3중선)', int: '3H', desc: '1.10 ppm (3H, triplet): 말단 –CH₃' }
    ],
    c13: [
      { ppm: 202.5, type: 'CH', desc: '202.5 ppm (CH): 알데하이드 카보닐 (DEPT-90에서도 나타남!)' },
      { ppm: 36.8, type: 'CH2', desc: '36.8 ppm (CH₂): DEPT-135 아래쪽' },
      { ppm: 5.2, type: 'CH3', desc: '5.2 ppm (CH₃): DEPT-135 위쪽' }
    ],
    ms: [
      { mz: 58, rel: 42, desc: 'm/z = 58 (M⁺·)' },
      { mz: 29, rel: 100, desc: 'm/z = 29 (Base Peak): [H–C≡O]⁺ 및 [CH₃CH₂]⁺' }
    ],
    candidates: [
      { id: 'propanal', title: '프로판알', struct: 'CH₃CH₂–CHO (C₃H₆O)' },
      { id: 'acetone', title: '아세톤', struct: 'CH₃–C(=O)–CH₃ (C₃H₆O)' },
      { id: 'methylvinylether', title: '메틸 바이닐 에터', struct: 'CH₂=CH–OCH₃ (C₃H₆O)' },
      { id: 'propyleneoxide', title: '프로필렌 옥사이드', struct: '에폭사이드 (C₃H₆O)' }
    ],
    explanation: 'IR 2720 cm⁻¹ 알데하이드 C–H 특유 흡수, ¹H NMR 9.79 ppm(1H) 신호, 그리고 DEPT-90에서 202.5 ppm 카보닐 탄소가 살아남는 점이 프로판알의 결정적 증거입니다.'
  },
  {
    id: 'ethylacetate', name: '에틸 아세테이트 (Ethyl Acetate)', formula: 'C₄H₈O₂', ihd: 1, mw: 88,
    ihdHint: 'IHD = 1: 카복실산 또는 에스터 계열의 C₄H₈O₂ 이성질체입니다.',
    ir: [
      { wn: 2985, trans: 40, broad: false, label: '2985 cm⁻¹ (sp³ C–H 신축)' },
      { wn: 1742, trans: 10, broad: false, label: '1742 cm⁻¹ (에스터 C=O 신축 · 케톤보다 높은 파수)' },
      { wn: 1240, trans: 15, broad: false, label: '1240 cm⁻¹ (강한 에스터 C–O 신축)' }
    ],
    nmr: [
      { ppm: 4.12, mult: 'q (4중선)', int: '2H', desc: '4.12 ppm (2H, quartet): 에스터 산소에 직접 결합한 –OCH₂CH₃' },
      { ppm: 2.05, mult: 's (단일선)', int: '3H', desc: '2.05 ppm (3H, singlet): 아세틸 메틸기 CH₃–C(=O)–' },
      { ppm: 1.26, mult: 't (3중선)', int: '3H', desc: '1.26 ppm (3H, triplet): 에톡시 말단 –CH₃' }
    ],
    c13: [
      { ppm: 171.1, type: 'C', desc: '171.1 ppm (4차 C): 에스터 카보닐 탄소 (165~175 ppm 영역)' },
      { ppm: 60.4, type: 'CH2', desc: '60.4 ppm (CH₂): –OCH₂– (DEPT-135 아래쪽)' },
      { ppm: 21.0, type: 'CH3', desc: '21.0 ppm (CH₃): 아세틸 메틸' },
      { ppm: 14.2, type: 'CH3', desc: '14.2 ppm (CH₃): 에톡시 메틸' }
    ],
    ms: [
      { mz: 88, rel: 12, desc: 'm/z = 88 (M⁺·)' },
      { mz: 43, rel: 100, desc: 'm/z = 43 (Base Peak): 아실륨 이온 [CH₃–C≡O]⁺' }
    ],
    candidates: [
      { id: 'ethylacetate', title: '에틸 아세테이트', struct: 'CH₃–COO–CH₂CH₃ (C₄H₈O₂)' },
      { id: 'methylpropanoate', title: '메틸 프로파노에이트', struct: 'CH₃CH₂–COO–CH₃ (C₄H₈O₂)' },
      { id: 'butanoicacid', title: '뷰탄산', struct: 'CH₃CH₂CH₂–COOH (C₄H₈O₂)' },
      { id: 'dioxane', title: '1,4-다이옥세인', struct: '고리형 다이에터 (C₄H₈O₂)' }
    ],
    explanation: '네 후보 모두 분자식이 C₄H₈O₂입니다. O–H 밴드가 없고(카복실산 배제), 4.12 ppm에 2H 4중선(–OCH₂–)이 나타나므로 에틸 아세테이트가 정답입니다.'
  },
  {
    id: 'acetophenone', name: '아세토페논 (Acetophenone)', formula: 'C₈H₈O', ihd: 5, mw: 120,
    ihdHint: 'IHD = 5: 벤젠 고리(IHD = 4) + 카보닐 C=O(IHD = 1) 조합의 C₈H₈O 이성질체입니다.',
    ir: [
      { wn: 3060, trans: 55, broad: false, label: '3060 cm⁻¹ (방향족 sp² C–H 신축)' },
      { wn: 1685, trans: 10, broad: false, label: '1685 cm⁻¹ (공액 아릴 케톤 C=O 신축 · 공명으로 파수 하강)' },
      { wn: 1600, trans: 32, broad: false, label: '1600 & 1450 cm⁻¹ (방향족 C=C 신축)' }
    ],
    nmr: [
      { ppm: 7.95, mult: 'm', int: '2H', desc: '7.95 ppm (2H): 카보닐기에 의해 탈가림된 오르토 방향족 수소' },
      { ppm: 7.50, mult: 'm', int: '3H', desc: '7.50 ppm (3H): 메타 및 파라 방향족 수소' },
      { ppm: 2.60, mult: 's (단일선)', int: '3H', desc: '2.60 ppm (3H, singlet): Ph–CO–CH₃' }
    ],
    c13: [
      { ppm: 198.1, type: 'C', desc: '198.1 ppm (4차 C): 공액 케톤 카보닐 탄소' },
      { ppm: 137.1, type: 'C', desc: '137.1 ppm (4차 C): 입소 방향족 탄소' },
      { ppm: 133.1, type: 'CH', desc: '133.1 ppm (CH): 파라 방향족 탄소' },
      { ppm: 128.6, type: 'CH', desc: '128.6 ppm (CH): 오르토/메타 방향족 탄소' },
      { ppm: 26.6, type: 'CH3', desc: '26.6 ppm (CH₃): 메틸 탄소' }
    ],
    ms: [
      { mz: 120, rel: 32, desc: 'm/z = 120 (M⁺·)' },
      { mz: 105, rel: 100, desc: 'm/z = 105 (Base Peak · M−15): [C₆H₅–C≡O]⁺' },
      { mz: 77, rel: 82, desc: 'm/z = 77: 페닐 양이온 [C₆H₅]⁺' }
    ],
    candidates: [
      { id: 'acetophenone', title: '아세토페논', struct: 'C₆H₅–CO–CH₃ (C₈H₈O)' },
      { id: 'phenylacetaldehyde', title: '페닐아세트알데하이드', struct: 'C₆H₅–CH₂–CHO (C₈H₈O)' },
      { id: 'ptolualdehyde', title: 'p-톨루알데하이드', struct: 'p-CH₃–C₆H₄–CHO (C₈H₈O)' },
      { id: 'styreneoxide', title: '스티렌 옥사이드', struct: '고리형 에폭사이드 (C₈H₈O)' }
    ],
    explanation: '네 후보 모두 C₈H₈O(IHD=5)입니다. 9~10 ppm 알데하이드 피크가 없고 1685 cm⁻¹ 공액 케톤 피크와 2.60 ppm(3H) 단일선이 나타나므로 아세토페논입니다.'
  },
  {
    id: 'methylbenzoate', name: '메틸 벤조에이트 (Methyl Benzoate)', formula: 'C₈H₈O₂', ihd: 5, mw: 136,
    ihdHint: 'IHD = 5: 벤젠 고리(4) + 카보닐(1)을 가진 방향족 에스터/카복실산(C₈H₈O₂)입니다.',
    ir: [
      { wn: 3065, trans: 58, broad: false, label: '3065 cm⁻¹ (방향족 sp² C–H 신축)' },
      { wn: 1724, trans: 10, broad: false, label: '1724 cm⁻¹ (공액 방향족 에스터 C=O 신축)' },
      { wn: 1278, trans: 14, broad: false, label: '1278 cm⁻¹ (강한 에스터 C–O 신축)' }
    ],
    nmr: [
      { ppm: 8.04, mult: 'd', int: '2H', desc: '8.04 ppm (2H): 오르토 방향족 수소' },
      { ppm: 7.48, mult: 'm', int: '3H', desc: '7.48 ppm (3H): 메타·파라 방향족 수소' },
      { ppm: 3.91, mult: 's (단일선)', int: '3H', desc: '3.91 ppm (3H, singlet): 메톡시 에스터 –OCH₃' }
    ],
    c13: [
      { ppm: 167.1, type: 'C', desc: '167.1 ppm (4차 C): 방향족 에스터 카보닐' },
      { ppm: 130.2, type: 'C', desc: '130.2 ppm (4차 C): 입소 탄소' },
      { ppm: 129.6, type: 'CH', desc: '129.6 ppm (CH): 방향족 CH' },
      { ppm: 52.1, type: 'CH3', desc: '52.1 ppm (CH₃): –OCH₃ 탄소' }
    ],
    ms: [
      { mz: 136, rel: 35, desc: 'm/z = 136 (M⁺·)' },
      { mz: 105, rel: 100, desc: 'm/z = 105 (Base Peak · M−31): [C₆H₅–C≡O]⁺' },
      { mz: 77, rel: 75, desc: 'm/z = 77: [C₆H₅]⁺' }
    ],
    candidates: [
      { id: 'methylbenzoate', title: '메틸 벤조에이트', struct: 'C₆H₅–COO–CH₃ (C₈H₈O₂)' },
      { id: 'phenylaceticacid', title: '페닐아세트산', struct: 'C₆H₅–CH₂–COOH (C₈H₈O₂)' },
      { id: 'ptoluicacid', title: 'p-톨루엔산', struct: 'p-CH₃–C₆H₄–COOH (C₈H₈O₂)' },
      { id: 'benzylformate', title: '벤질 폼에이트', struct: 'H–COO–CH₂C₆H₅ (C₈H₈O₂)' }
    ],
    explanation: '네 후보 모두 C₈H₈O₂(IHD=5)입니다. 카복실산 O–H 흡수가 없고, 3.91 ppm에 3H 단일선(–OCH₃)이 나타나며 벤질릭 CH₂ 피크(5.1 ppm)가 없으므로 메틸 벤조에이트입니다.'
  },
  {
    id: 'bromoethane', name: '브로모에테인 (Bromoethane)', formula: 'C₂H₅Br', ihd: 0, mw: 108,
    ihdHint: 'IHD = 0: 포화 할로젠화 알킬(C₂H₅Br)입니다. MS에서 ⁷⁹Br : ⁸¹Br 동위원소 1:1 쌍을 확인하세요!',
    ir: [
      { wn: 2975, trans: 35, broad: false, label: '2975 cm⁻¹ (sp³ C–H 신축)' },
      { wn: 645, trans: 26, broad: false, label: '645 cm⁻¹ (C–Br 신축 진동)' }
    ],
    nmr: [
      { ppm: 3.43, mult: 'q (4중선)', int: '2H', desc: '3.43 ppm (2H, quartet): 브로민 인접 –CH₂Br' },
      { ppm: 1.68, mult: 't (3중선)', int: '3H', desc: '1.68 ppm (3H, triplet): 말단 –CH₃' }
    ],
    c13: [
      { ppm: 27.5, type: 'CH2', desc: '27.5 ppm (CH₂): 브로민 결합 탄소 (DEPT-135 아래쪽)' },
      { ppm: 19.1, type: 'CH3', desc: '19.1 ppm (CH₃): 말단 메틸 탄소' }
    ],
    ms: [
      { mz: 110, rel: 96, desc: 'm/z = 110 (M+2): ⁸¹Br 동위원소 분자 이온 (1:1 쌍!)' },
      { mz: 108, rel: 100, desc: 'm/z = 108 (M⁺·): ⁷⁹Br 동위원소 분자 이온 (1:1 쌍!)' },
      { mz: 29, rel: 85, desc: 'm/z = 29: 브로민 이탈 후 에틸 양이온 [CH₃CH₂]⁺' }
    ],
    candidates: [
      { id: 'bromoethane', title: '브로모에테인', struct: 'CH₃–CH₂–Br (C₂H₅Br)' },
      { id: '11dibromo_alt', title: '브로모에테인 (입체 배좌형)', struct: 'Br–CH₂–CH₃ · C₂H₅Br' },
      { id: 'bromo_d', title: '중수소 치환 비교군(비해당)', struct: '비대칭 에틸 할라이드 (C₂H₅Br)' },
      { id: 'ethylbromide_iso', title: '에틸 브로마이드 (동일 물질 표기)', struct: 'C₂H₅Br · 4중선 2H + 3중선 3H' }
    ],
    explanation: 'EI-MS에서 m/z = 108과 110이 약 1:1 비율로 나란히 뜨는 것은 브로민(⁷⁹Br 50.7% : ⁸¹Br 49.3%) 1개를 포함한 분자의 확실한 증거이며, ¹H NMR의 4중선(2H)+3중선(3H)이 에틸기를 확정합니다.'
  }
];

export {
  SPEC_SAMPLES,
};
