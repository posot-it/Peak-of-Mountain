const RETRO_PUZZLES = [
  {
    title: '1-페닐-1-프로판올 (Ph–CH(OH)–CH₂CH₃)', startMat: '벤젠 (C₆H₆)', targetMat: 'Ph–CH(OH)–CH₂CH₃',
    desc: '방향족 고리에 카보닐기를 도입한 뒤 환원하여 자리옮김 없는 2차 벤질릭 알코올을 합성하세요.',
    synthonHint: '단절 ①: [Ph–CO–CH₂CH₃] + [H⁻] (NaBH₄) / 단절 ② (아실화): 벤젠 + CH₃CH₂COCl / AlCl₃',
    reagents: [
      { id: 'acylation', label: 'CH₃CH₂COCl, AlCl₃ (Friedel-Crafts 아실화)', inter: '프로피오페논 (Ph–CO–CH₂CH₃)' },
      { id: 'grignard_me', label: 'NaBH₄ / MeOH (케톤 환원)', inter: 'Ph–CH(OH)–CH₂CH₃ (최종 생성물 완성)' },
      { id: 'alkylation', label: 'CH₃CH₂CH₂Cl, AlCl₃ (FC 알킬화)', inter: '자리옮김된 아이소프로필벤젠 (오답 경로)' },
      { id: 'kmno4', label: 'KMnO₄, H₂O, Δ (벤질릭 산화)', inter: '벤조산 (Ph–COOH)' }
    ],
    solutionSteps: ['acylation', 'grignard_me'],
    explanation: '1차 할로젠화 프로필의 Friedel-Crafts 알킬화는 탄소양이온 자리옮김을 일으키므로, 먼저 프로피오닐 클로라이드로 아실화한 뒤 NaBH₄로 환원해야 합니다.'
  },
  {
    title: 'p-나이트로벤조산 (p-O₂N–C₆H₄–COOH)', startMat: '벤젠 (C₆H₆)', targetMat: 'p-O₂N–C₆H₄–COOH',
    desc: '벤젠으로부터 두 치환기(-NO₂와 -COOH)가 서로 Para(1,4-) 위치에 놓이도록 치환 순서를 설계하세요.',
    synthonHint: '핵심 전략: -COOH와 -NO₂ 모두 메타 지향성이므로, 먼저 o/p 지향성인 메틸기(-CH₃)를 도입한 뒤 나이트로화하고 마지막에 산화합니다.',
    solutionSteps: ['fc_me', 'nitration', 'kmno4_ox'],
    reagents: [
      { id: 'fc_me', label: 'CH₃Cl, AlCl₃ (Friedel-Crafts 메틸화)', inter: '톨루엔 (Ph–CH₃ · o/p 지향성)' },
      { id: 'nitration', label: 'HNO₃, H₂SO₄ (방향족 나이트로화)', inter: 'p-나이트로톨루엔 (p-O₂N–C₆H₄–CH₃)' },
      { id: 'kmno4_ox', label: 'KMnO₄, OH⁻, Δ → H₃O⁺ (측쇄 산화)', inter: 'p-나이트로벤조산 (목표 분자 완성)' },
      { id: 'fc_ac', label: 'CH₃COCl, AlCl₃ (아실화)', inter: '아세토페논 (메타 지향성)' }
    ],
    explanation: '톨루엔을 먼저 만든 뒤 파라 위치에 나이트로화하고 KMnO₄로 벤질릭 메틸기를 산화하는 것이 정석입니다.'
  },
  {
    title: 'trans-1,2-사이클로헥세인다이올', startMat: '사이클로헥산올', targetMat: 'trans-1,2-Cyclohexanediol',
    desc: '단일 알코올로부터 알켄을 거쳐 두 -OH기가 서로 반대편(trans)에 위치하는 1,2-다이올을 합성하세요.',
    synthonHint: '작용기 변환(FGI): trans-1,2-다이올은 에폭사이드의 산 촉매 고리 열림(Anti 공격)으로부터 얻어지며, 에폭사이드는 알켄에 mCPBA를 처리해 만듭니다.',
    solutionSteps: ['dehyd', 'mcpba', 'epox_open'],
    reagents: [
      { id: 'dehyd', label: 'H₂SO₄, Δ (산 촉매 E1 탈수)', inter: '사이클로헥센 (Alkene)' },
      { id: 'mcpba', label: 'mCPBA / CH₂Cl₂ (에폭시화)', inter: '1,2-에폭시사이클로헥세인' },
      { id: 'epox_open', label: 'H₃O⁺ / H₂O (Anti 고리 열림)', inter: 'trans-1,2-사이클로헥세인다이올 (완성)' },
      { id: 'oso4', label: 'OsO₄, NMO (Syn 다이하이드록시화)', inter: 'cis-1,2-사이클로헥세인다이올 (입체 오답)' }
    ],
    explanation: 'OsO₄는 cis-다이올을 주지만, 알켄을 mCPBA로 에폭시화한 뒤 산 수용액으로 고리를 열면 물 분자가 180° 반대편(Anti)에서 공격하여 trans-1,2-다이올이 생성됩니다.'
  },
  {
    title: 'tert-뷰틸 에틸 에터 ((CH₃)₃C–O–CH₂CH₃)', startMat: 'tert-뷰탄올 + 에탄올', targetMat: '(CH₃)₃C–O–CH₂CH₃',
    desc: '비대칭 에터를 Williamson 에터 합성법으로 제조할 때 E2 제거 부반응을 피하도록 기질과 친핵체 짝을 설계하세요.',
    synthonHint: 'Williamson SN2 규칙: 할로젠화 알킬은 입체 장애가 적은 1차(CH₃CH₂Br)를 쓰고, 알콕사이드 친핵체는 부피가 큰 3차((CH₃)₃CO⁻K⁺)를 사용해야 합니다!',
    solutionSteps: ['make_kotbu', 'sn2_etbr'],
    reagents: [
      { id: 'make_kotbu', label: 'tert-뷰탄올 + K 금속 (입체장애 알콕사이드 제조)', inter: '포타슘 tert-뷰톡사이드 (KOtBu)' },
      { id: 'sn2_etbr', label: 'CH₃CH₂Br (1차 할로젠화 알킬 SN2 공격)', inter: 'tert-뷰틸 에틸 에터 (목표 분자 완성)' },
      { id: 'bad_tbu_br', label: 'NaOEt + (CH₃)₃CBr (3차 할라이드 사용)', inter: '아이소뷰틸렌 기체 (100% E2 제거 실패!)' },
      { id: 'h2so4_ether', label: 'H₂SO₄, 140°C (산 촉매 탈수)', inter: '대칭 에터 + 알켄 혼합물' }
    ],
    explanation: '3차 할로젠화 알킬((CH₃)₃CBr)에 에톡사이드를 쓰면 SN2가 불가능해 100% E2 제거 반응이 일어납니다. 반대로 3차 알콕사이드(KOtBu)가 1차 할라이드를 공격하게 설계해야 합니다.'
  },
  {
    title: '4-하이드록시-4-페닐뷰탄알 (보호기 활용 선택적 환원)', startMat: '4-옥소-4-페닐뷰탄알', targetMat: 'Ph–CH(OH)–CH₂CH₂–CHO',
    desc: '반응성이 더 큰 알데하이드(–CHO)는 보존하고, 반응성이 낮은 케톤(Ph–C=O)만 선택적으로 환원하세요.',
    synthonHint: '보호기 전략: 알데하이드를 에틸렌 글라이콜/H⁺로 고리형 아세탈로 먼저 보호한 뒤, 케톤을 NaBH₄로 환원하고 산 수용액으로 탈보호합니다.',
    solutionSteps: ['acetal_prot', 'nabh4_ketone', 'deprot_h3o'],
    reagents: [
      { id: 'acetal_prot', label: 'HOCH₂CH₂OH, 촉매 H⁺ (알데하이드 선택 보호)', inter: '케토-고리형 아세탈 중간체' },
      { id: 'nabh4_ketone', label: 'NaBH₄ / MeOH (보호 안 된 케톤 환원)', inter: '하이드록시-아세탈 중간체' },
      { id: 'deprot_h3o', label: 'H₃O⁺ / H₂O (아세탈 가수분해 탈보호)', inter: '4-하이드록시-4-페닐뷰탄알 (완성)' },
      { id: 'direct_nabh4', label: 'NaBH₄ / MeOH (보호기 없이 직접 환원)', inter: '1,4-다이올 (알데하이드까지 모두 환원!)' }
    ],
    explanation: '알데하이드는 케톤보다 친핵성 첨가 반응성이 훨씬 크므로, 에틸렌 글라이콜로 알데하이드만 선택적으로 아세탈 보호한 뒤 케톤을 환원해야 합니다.'
  },
  {
    title: 'm-브로모아닐린 (m-Br–C₆H₄–NH₂)', startMat: '벤젠 (C₆H₆)', targetMat: 'm-Br–C₆H₄–NH₂',
    desc: '아닐린(–NH₂)은 강한 o/p 지향성이지만, 메타 위치에 브로민(–Br)이 치환된 m-브로모아닐린을 합성하세요.',
    synthonHint: '역합성 핵심: –NH₂는 –NO₂의 환원으로 얻어집니다. –NO₂가 메타 지향성이므로 나이트로화 → 메타 브로민화 → 나이트로기 환원 순서를 밟으세요!',
    solutionSteps: ['nit_first', 'br_meta', 'red_nh2'],
    reagents: [
      { id: 'nit_first', label: 'HNO₃, H₂SO₄ (나이트로기 먼저 도입)', inter: '나이트로벤젠 (Ph–NO₂ · 메타 지향성)' },
      { id: 'br_meta', label: 'Br₂, FeBr₃ (메타 위치 선택적 브로민화)', inter: 'm-브로모나이트로벤젠' },
      { id: 'red_nh2', label: '1) Fe, HCl  2) NaOH (나이트로기 → 아민 환원)', inter: 'm-브로모아닐린 (목표 분자 완성)' },
      { id: 'br_first', label: 'Br₂, FeBr₃ 먼저 처리', inter: '브로모벤젠 (o/p 지향성으로 오답 경로)' }
    ],
    explanation: '목표 분자에서는 아미노기(o/p 지향성)와 브로민이 서로 메타 관계에 있으므로, 환원 전 상태인 메타 지향성 나이트로기(–NO₂) 단계에서 브로민화를 먼저 진행해야 합니다.'
  },
  {
    title: '펜탄산 (CH₃CH₂CH₂CH₂–COOH · 탄소 1개 증탄)', startMat: '1-브로모뷰테인 (C₄H₉Br)', targetMat: 'CH₃CH₂CH₂CH₂–COOH',
    desc: '1-브로모뷰테인으로부터 탄소 사슬을 정확히 1개 늘려 펜탄산(5탄소 카복실산)을 합성하세요.',
    synthonHint: '1-탄소 증탄법: ① Grignard 시약(RMgBr) 제조 후 드라이아이스(CO₂) 첨가 및 산 처리, 또는 ② NaCN SN2 치환 후 나이트릴 가수분해!',
    solutionSteps: ['sn2_cn', 'hydro_cn'],
    reagents: [
      { id: 'sn2_cn', label: 'NaCN / DMSO (1° 할라이드 SN2 시아노화)', inter: '펜테인나이트릴 (CH₃CH₂CH₂CH₂–C≡N)' },
      { id: 'hydro_cn', label: 'H₃O⁺, H₂O, Δ (나이트릴 완전 가수분해)', inter: '펜탄산 (CH₃CH₂CH₂CH₂–COOH 완성)' },
      { id: 'koh_e2', label: 'KOtBu, Δ (E2 제거 반응)', inter: '1-뷰텐 (탄소 수 증가 없음)' },
      { id: 'nabh4_br', label: 'NaBH₄ / MeOH', inter: '반응 없음 (할로젠화 알킬에 부적합)' }
    ],
    explanation: '1차 할로젠화 알킬에 NaCN을 극성 비양성자성 용매(DMSO)에서 처리하면 SN2 반응으로 탄소가 1개 늘어난 나이트릴이 되고, 산 가수분해로 카복실산이 완성됩니다.'
  },
  {
    title: '2-메틸-1-페닐프로펜 (위티그 올레핀화)', startMat: '브로모벤젠 + 2-프로판올', targetMat: 'Ph–CH=C(CH₃)₂',
    desc: '이중결합 자리옮김 이성질체 혼합물 없이 정확한 위치에 삼치환 알켄(C=C)을 합성하세요.',
    synthonHint: 'Wittig 단절(C=C 절단): 벤즈알데하이드(Ph–CHO) + 아이소프로필리덴 인 일라이드(Ph₃P=C(CH₃)₂)로 100% 위치 선택적 올레핀화!',
    solutionSteps: ['ox_acetone', 'wittig_rxn'],
    reagents: [
      { id: 'ox_acetone', label: 'PCC / CH₂Cl₂ (2-프로판올 → 아세톤 산화)', inter: '아세톤 ((CH₃)₂C=O)' },
      { id: 'wittig_rxn', label: 'Ph₃P=CH–Ph (벤질리덴 인 일라이드 첨가)', inter: '2-메틸-1-페닐프로펜 (100% 단일 위치 알켄 완성)' },
      { id: 'h2so4_mix', label: '진한 H₂SO₄ 가열 (산 촉매 탈수)', inter: '자리옮김된 알켄 혼합물 생성 (부반응)' },
      { id: 'h2_pd', label: 'H₂ / Pd-C (촉매 수소화)', inter: '아이소뷰틸벤젠 (포화 알케인)' }
    ],
    explanation: '알코올의 산 촉매 탈수는 Zaitsev 규칙과 자리옮김으로 여러 알켄 이성질체를 만들지만, Wittig 반응은 카보닐 산소 자리에만 100% 정확하게 C=C 결합을 심습니다.'
  },
  {
    title: '뷰타논 (CH₃–CO–CH₂CH₃ · 말단 알카인 수화)', startMat: '아세틸렌 (HC≡CH)', targetMat: 'CH₃–CO–CH₂CH₃',
    desc: '가장 작은 알카인인 아세틸렌으로부터 사슬을 연장한 뒤 Markovnikov 수화를 거쳐 케톤을 만드세요.',
    synthonHint: '알카인 아세틸라이드 알킬화: ① NaNH₂로 탈양성자화 후 CH₃CH₂Br과 SN2 반응하여 1-뷰타인을 만들고, ② HgSO₄/H₂SO₄/H₂O로 수화합니다.',
    solutionSteps: ['alkynide_et', 'hg_hydrate'],
    reagents: [
      { id: 'alkynide_et', label: '1) NaNH₂ / NH₃(l)  2) CH₃CH₂Br (사슬 연장)', inter: '1-뷰타인 (HC≡C–CH₂CH₃)' },
      { id: 'hg_hydrate', label: 'HgSO₄, H₂SO₄, H₂O (Markovnikov 수화)', inter: '뷰타논 (엔올 토토머화 거쳐 완성)' },
      { id: 'bh3_alkyne', label: '1) R₂BH  2) H₂O₂, OH⁻ (수소화붕소 첨가-산화)', inter: '뷰탄알 (알데하이드 생성 · 오답)' },
      { id: 'lindlar', label: 'H₂ / Lindlar 촉매', inter: '1-뷰텐 (알켄 환원)' }
    ],
    explanation: '말단 알카인(1-뷰타인)에 HgSO₄/H₂SO₄/H₂O를 처리하면 Markovnikov 위치에 OH가 첨가되어 엔올을 거쳐 메틸 케톤(뷰타논)이 생성됩니다.'
  },
  {
    title: '에틸 2-메틸-3-옥소뷰타노에이트 (클라이젠 + 알킬화)', startMat: '에틸 아세테이트 (CH₃COOEt)', targetMat: 'CH₃–CO–CH(CH₃)–COOEt',
    desc: '에틸 아세테이트 2분자를 축합한 뒤 두 카보닐 사이의 활성 메틸렌 탄소에 메틸기를 도입하세요.',
    synthonHint: 'Claisen 축합 후 α-알킬화: ① NaOEt/EtOH로 아세토아세트산 에스터를 만든 뒤, ② NaOEt로 엔올레이트를 만들고 CH₃I와 SN2 반응시킵니다.',
    solutionSteps: ['claisen_self', 'alpha_me'],
    reagents: [
      { id: 'claisen_self', label: '1) NaOEt / EtOH  2) H₃O⁺ (Claisen 자기 축합)', inter: '에틸 아세토아세테이트 (pKa ≈ 11)' },
      { id: 'alpha_me', label: '1) NaOEt / EtOH  2) CH₃I (활성 메틸렌 알킬화)', inter: '에틸 2-메틸-3-옥소뷰타노에이트 (완성)' },
      { id: 'decarbox', label: 'H₃O⁺, H₂O, Δ (가수분해 및 탈카복실화)', inter: '2-뷰타논 (에스터기가 사라짐)' },
      { id: 'lialh4_all', label: '1) LiAlH₄  2) H₃O⁺', inter: '1,3-뷰테인다이올 (과환원)' }
    ],
    explanation: 'β-케토 에스터의 두 카보닐 사이 수소는 pKa ≈ 11로 산성이 매우 강하므로 온화한 NaOEt로도 100% 엔올레이트가 형성되어 CH₃I와 깔끔하게 알킬화됩니다.'
  }
];

export {
  RETRO_PUZZLES,
};
