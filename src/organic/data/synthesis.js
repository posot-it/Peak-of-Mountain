const ALKENE_REACTIONS = {
  hbr: { reagent: 'HBr', prod: '1-Bromo-1-methylcyclohexane', regio: 'Markovnikov (3° 위치 Br)', stereo: 'Syn + Anti 혼합', enant: '비키랄 단일 생성물', note: '가장 안정한 3차 탄소양이온 중간체를 거쳐 C1에 브로민이 결합합니다.', summary: 'Markovnikov 위치선택성으로 3차 할로젠화 알킬이 생성됩니다.' },
  hbr_roor: { reagent: 'HBr + ROOR', prod: 'trans / cis-1-Bromo-2-methylcyclohexane', regio: 'Anti-Markovnikov (2° 위치 Br)', stereo: '부분입체이성질체 혼합', enant: '라세미 혼합물 쌍', note: '브로민 라디칼이 먼저 C2에 첨가되어 더 안정한 3차 탄소 라디칼을 형성합니다.', summary: '과산화물 라디칼 연쇄 반응으로 Anti-Markovnikov 생성물이 얻어집니다.' },
  h3o: { reagent: 'H₃O⁺ / H₂SO₄', prod: '1-Methylcyclohexanol', regio: 'Markovnikov (3° 위치 OH)', stereo: 'Syn + Anti 혼합', enant: '비키랄 단일 생성물', note: '산 촉매 수화 반응으로 3차 탄소양이온을 거쳐 3차 알코올이 형성됩니다.', summary: '탄소양이온 자리옮김 가능성이 있는 경우 옥시수은화를 선호합니다.' },
  bh3: { reagent: '1) BH₃·THF  2) H₂O₂, OH⁻', prod: 'trans-2-Methylcyclohexanol', regio: 'Anti-Markovnikov (2° 위치 OH)', stereo: '100% Syn 첨가', enant: '라세미 거울상 쌍 (±)', note: '붕소와 수소가 이중결합 같은 면으로 협동 첨가된 뒤 배열 보존 상태로 -OH로 치환됩니다.', summary: 'H와 -OH가 같은 면으로 들어가므로 -CH₃와 -OH는 서로 trans 관계가 됩니다.' },
  hg: { reagent: '1) Hg(OAc)₂, H₂O  2) NaBH₄', prod: '1-Methylcyclohexanol', regio: 'Markovnikov (3° 위치 OH)', stereo: 'Anti 고리 열림 후 환원', enant: '비키랄 단일 생성물', note: '수은이온 고리 중간체를 거치므로 탄소양이온 자리옮김 없이 깔끔한 Markovnikov 알코올을 줍니다.', summary: '자리옮김 없는 표준 Markovnikov 수화법입니다.' },
  br2: { reagent: 'Br₂ / CCl₄', prod: 'trans-1,2-Dibromo-1-methylcyclohexane', regio: '1,2-이할로젠화', stereo: '100% Anti 첨가', enant: '라세미 거울상 쌍 (±)', note: '브로모늄 이온 중간체의 180° 반대편을 Br⁻가 공격하여 두 Br이 trans로 배치됩니다.', summary: '적갈색 Br₂ 용액이 탈색되며 trans-1,2-다이브로모화합물이 생성됩니다.' },
  oso4: { reagent: '1) OsO₄  2) NMO / NaHSO₃', prod: 'cis-1-Methylcyclohexane-1,2-diol', regio: '1,2-다이하이드록시화', stereo: '100% Syn 첨가', enant: '라세미 거울상 쌍 (±)', note: 'OsO₄가 이중결합 한쪽 면에 동시에 두 산소를 결합시켜 cis-1,2-다이올을 만듭니다.', summary: '에폭사이드 가수분해(trans-다이올)와 정반대의 입체화학(cis-다이올)을 줍니다.' },
  mcpba: { reagent: 'mCPBA / CH₂Cl₂', prod: '1-Methyl-1,2-epoxycyclohexane', regio: '에폭사이드 형성', stereo: '100% Syn 협동 첨가', enant: '라세미 거울상 쌍 (±)', note: '과산(mCPBA)이 알켄에 산소 원자 1개를 입체특이적으로 전달합니다.', summary: '산 또는 염기 처리로 고리를 열면 trans-1,2-다이올/알코올 합성 중간체로 활용됩니다.' },
  o3: { reagent: '1) O₃ (-78°C)  2) DMS', prod: '6-Oxoheptanal (사슬형 케토-알데하이드)', regio: 'C=C 이중결합 완전 산화 절단', stereo: '비고리형 사슬 생성물', enant: '비키랄 사슬 분자', note: '고리의 C1=C2 이중결합이 완전히 끊어지며 C1은 케톤, C2는 알데하이드로 바뀝니다.', summary: '환원적 워크업(DMS)으로 알데하이드가 카복실산까지 산화되는 것을 막습니다.' },
  h2: { reagent: 'H₂ / Pd-C', prod: 'Methylcyclohexane', regio: '알케인으로 완전 포화', stereo: 'Syn 첨가', enant: '비키랄 단일 생성물', note: '불균일 촉매 표면에서 수소 원자 2개가 같은 면으로 첨가됩니다.', summary: '이중결합이 단일결합으로 환원되어 메틸사이클로헥세인이 됩니다.' }
};

const EAS_GROUPS = {
  oh:    { act: '강한 활성화기', dir: 'Ortho / Para 지향성', elec: '공명 주개(+R) >> 유발(-I)', o: 50, m: 0, p: 50, fcFail: false, desc: '산소 비공유 전자쌍의 강한 공명 전자 공여로 아레늄 이온 중간체가 극도로 안정화됩니다.' },
  nh2:   { act: '강한 활성화기', dir: 'Ortho / Para 지향성', elec: '공명 주개(+R) >> 유발(-I)', o: 51, m: 2, p: 47, fcFail: true, desc: '질소의 강한 공명 공여로 매우 반응성이 높으나, 루이스 산(AlCl₃)과 산-염기 착물을 형성해 Friedel-Crafts 반응이 실패합니다.' },
  och3:  { act: '강한 활성화기', dir: 'Ortho / Para 지향성', elec: '공명 주개(+R) >> 유발(-I)', o: 31, m: 2, p: 67, fcFail: false, desc: '메톡시기의 입체 장애로 인해 오르토보다 파라 생성물이 우세하게 얻어집니다.' },
  ch3:   { act: '약한 활성화기', dir: 'Ortho / Para 지향성', elec: '유발 주개(+I) & 초공액', o: 63, m: 3, p: 34, fcFail: false, desc: '알킬기의 초공액 안정화로 벤젠보다 약 25배 빠르게 반응하며 오르토/파라 치환체를 줍니다.' },
  cl:    { act: '약한 비활성화기', dir: 'Ortho / Para 지향성 (예외!)', elec: '유발 흡인(-I) > 공명 주개(+R)', o: 35, m: 1, p: 64, fcFail: false, desc: '전기음성도 유발 효과(-I) 때문에 반응 속도는 느리지만, 고립전자쌍 공명 덕분에 오르토/파라 지향성을 띱니다.' },
  br:    { act: '약한 비활성화기', dir: 'Ortho / Para 지향성 (예외!)', elec: '유발 흡인(-I) > 공명 주개(+R)', o: 38, m: 1, p: 61, fcFail: false, desc: '할로젠 치환기는 유일하게 비활성화기이면서 오르토/파라 지향성인 예외 그룹입니다.' },
  coch3: { act: '중간 비활성화기', dir: 'Meta 지향성', elec: '공명 흡인(-R) & 유발(-I)', o: 19, m: 79, p: 2, fcFail: true, desc: '카보닐 탄소가 양전하(δ⁺)를 띠어 고리 전자를 끌어당기므로 메타 위치 치환이 우세합니다.' },
  cn:    { act: '강한 비활성화기', dir: 'Meta 지향성', elec: '공명 흡인(-R) & 유발(-I)', o: 17, m: 81, p: 2, fcFail: true, desc: '나이트릴기의 강한 전자 흡인으로 고리가 비활성화되며 Friedel-Crafts 반응이 진행되지 않습니다.' },
  so3h:  { act: '강한 비활성화기', dir: 'Meta 지향성', elec: '공명 흡인(-R) & 유발(-I)', o: 21, m: 72, p: 7, fcFail: true, desc: '설폰산기는 강한 메타 지향성 비활성화기입니다.' },
  no2:   { act: '강한 비활성화기', dir: 'Meta 지향성', elec: '강한 공명(-R) & 유발(-I)', o: 6, m: 93, p: 1, fcFail: true, desc: '나이트로벤젠은 벤젠보다 10만 배 이상 느리게 반응하며 90% 이상 메타 이성질체를 생성합니다.' }
};

export {
  ALKENE_REACTIONS,
  EAS_GROUPS,
};
