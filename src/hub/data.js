/* ==========================================================================
   4대 화학 전공 실험실 데이터 & 기본 라우팅 경로
   (중·고등과학 가상 실험실 항목 제외 완료)
========================================================================== */
const DEFAULT_LAB_ROUTES = {
  physical: './Physics-chemical/',
  analytical: './Analysis-chemical/',
  organic: './Organic-chemical/',
  inorganic: './Inorganic-chemical/'
};

const CHEM_MAJORS = [
  {
    id: 'physical',
    code: '전공 01',
    en: 'Physical Chem',
    cat: 'theory',
    title: '물리화학 전공 실험실',
    subtitle: '카르노 순환(P–V / T–S), 실제 기체 반데르발스 보정, 양자 상자·조화진동자 및 네른스트·타펠 전기화학',
    tags: ['카르노 열기관', '실제 기체', '양자역학', '전기화학'],
    modules: [
      '1A. 카르노 열기관 P–V 및 T–S 순환 다이어그램',
      '1B. 실제 기체 반데르발스(vdW) 상태방정식 & 압축인자(Z)',
      '3A. 1차원 상자 속 입자 파동함수 및 확률밀도',
      '3B. 양자 조화 진동자 및 터널링 효과',
      '4A. 네른스트 식과 전지 기전력(ΔG, K_eq)',
      '4B. 버틀러-볼머 식과 타펠(Tafel) 도시'
    ]
  },
  {
    id: 'analytical',
    code: '전공 02',
    en: 'Analytical Chem',
    cat: 'experiment',
    title: '분석화학 전공 실험실',
    subtitle: '산·염기 다양성자 적정 곡선, 완충 용액 설계, 분광광도법(Beer-Lambert) 및 HPLC 크로마토그래피',
    tags: ['적정·완충계', '분광광도법', 'HPLC 분리', '정량 분석'],
    modules: [
      '다양성자 산·염기 적정 곡선 및 당량점·지시약 분석',
      '핸더슨-하셀발흐 완충 용량(Buffer Capacity) 시뮬레이터',
      'UV-Vis 흡광도 검정곡선 및 Beer-Lambert 법칙 검증',
      '역상 HPLC 이동상 조성·유속에 따른 머무름 시간 및 분리능(Rs)'
    ]
  },
  {
    id: 'organic',
    code: '전공 03',
    en: 'Organic Chem',
    cat: 'experiment',
    title: '유기화학 전공 실험실',
    subtitle: '뉴먼 투영식·의자 반전 입체화학, SN1/SN2/E1/E2 경쟁 메커니즘, 작용기 합성 로드맵 및 IR·¹H NMR 판독',
    tags: ['입체화학', 'SN1/SN2/E1/E2', '합성 로드맵', 'IR · ¹H NMR'],
    modules: [
      '뉴먼 투영식 이면각 회전 에너지 곡선 & 사이클로헥세인 의자 반전',
      '치환·제거 반응(SN2 / E2 / SN1 / E1) 경쟁 비율 & 반응 좌표 에너지 도표',
      '알켄 첨가 · 벤젠 EAS 지향성 · 카보닐 축합 반응 탐색기',
      'IR 흡수 피크 및 ¹H NMR 화학적 이동·다중선 구조 결정 랩',
      '휘켈 4n+2 방향족성 판별(Frost 원) & TLC 용매·Rf 분리 조건 설계'
    ]
  },
  {
    id: 'inorganic',
    code: '전공 04',
    en: 'Inorganic Chem',
    cat: 'theory',
    title: '무기화학 전공 실험실',
    subtitle: '분자 대칭·점군 판별, 결정장·리간드장(CFT/LFT), MO s-p 섞임, Pt(II) 트랜스 효과 및 유기금속 촉매 순환',
    tags: ['대칭·점군', 'CFT · LFT', 'MO 다이어그램', '촉매 순환'],
    modules: [
      '제1~2실: 3D 분자 대칭 조작·점군 판별 및 결정장(CFT)·얀-텔러 갈라짐',
      '제3~4실: 리간드장 π-상호작용·용액 보색 및 배위 입체이성질체·18전자 규칙',
      '제5~6실: 이원자 분자 오비탈(MO) s-p 섞임 및 Pt(II) 트랜스 효과 합성 퍼즐',
      '제7~8실: 윌킨슨·몬산토 유기금속 촉매 순환 및 고체 결정 격자·띠 이론'
    ]
  }
];

export {
  DEFAULT_LAB_ROUTES,
  CHEM_MAJORS,
};
