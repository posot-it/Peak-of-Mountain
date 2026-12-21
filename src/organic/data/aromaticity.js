// 8-A. 방향족성 판별 분자 목록
// atoms: 고리 원자 표시 (기본 C는 빈 문자열), doubles: i번 원자와 i+1번 원자 사이가 이중결합인 i 목록
// charge: { at, sign } 고리 원자에 붙는 전하, lonePairIn: π계에 들어가는 비공유 전자쌍을 가진 원자 번호
// lonePairOut: 고리 평면에 있어 π전자로 세지 않는 비공유 전자쌍을 가진 원자 번호
// verdict: 'aromatic' | 'anti' | 'non'
const AROMATIC_MOLECULES = [
  {
    id: 'benzene', name: '벤젠 (Benzene)', ring: 6, atoms: ['', '', '', '', '', ''], doubles: [0, 2, 4],
    cyclic: true, planar: true, conjugated: true, pi: 6, verdict: 'aromatic',
    note: '6개 탄소가 모두 sp²이고 평면 고리 위에 π전자 6개(4n+2, n=1)가 퍼져 있습니다. 가장 대표적인 방향족 분자입니다.',
  },
  {
    id: 'cyclobutadiene', name: '사이클로뷰타다이엔 (Cyclobutadiene)', ring: 4, atoms: ['', '', '', ''], doubles: [0, 2],
    cyclic: true, planar: true, conjugated: true, pi: 4, verdict: 'anti',
    note: '평면·완전 공액 고리인데 π전자가 4개(4n, n=1)입니다. 겹친 두 비결합 오비탈에 전자가 하나씩 들어가 매우 불안정한 반방향족이며, −78 °C 이하에서만 잠깐 존재합니다.',
  },
  {
    id: 'cot', name: '사이클로옥타테트라엔 (COT)', ring: 8, atoms: ['', '', '', '', '', '', '', ''], doubles: [0, 2, 4, 6],
    cyclic: true, planar: false, conjugated: true, pi: 8, verdict: 'non',
    note: 'π전자 8개(4n)라 평면이면 반방향족이 됩니다. 그래서 분자가 스스로 욕조(tub) 모양으로 접혀 공액을 끊고 비방향족이 됩니다. 이중결합이 일반 알켄처럼 반응합니다.',
  },
  {
    id: 'cp_anion', name: '사이클로펜타다이엔일 음이온 (C₅H₅⁻)', ring: 5, atoms: ['', '', '', '', ''], doubles: [1, 3],
    charge: { at: 0, sign: '−' }, lonePairIn: [0],
    cyclic: true, planar: true, conjugated: true, pi: 6, verdict: 'aromatic',
    note: '음전하가 있는 탄소의 비공유 전자쌍이 p 오비탈에 들어가 π전자가 6개가 됩니다. 그래서 사이클로펜타다이엔(pKa ≈ 16)은 탄화수소인데도 이례적으로 산성이 강합니다.',
  },
  {
    id: 'cp_cation', name: '사이클로펜타다이엔일 양이온 (C₅H₅⁺)', ring: 5, atoms: ['', '', '', '', ''], doubles: [1, 3],
    charge: { at: 0, sign: '+' },
    cyclic: true, planar: true, conjugated: true, pi: 4, verdict: 'anti',
    note: '양전하 탄소는 빈 p 오비탈을 가져 공액은 끊기지 않지만 π전자가 4개(4n)입니다. 반방향족이라 만들기가 매우 어렵습니다.',
  },
  {
    id: 'cp', name: '사이클로펜타다이엔 (C₅H₆)', ring: 5, atoms: ['CH₂', '', '', '', ''], doubles: [1, 3],
    cyclic: true, planar: true, conjugated: false, pi: 4, verdict: 'non',
    note: 'CH₂ 탄소가 sp³라 p 오비탈이 없어 고리 둘레의 공액이 끊깁니다. 전자 수를 세기 전에 이미 비방향족입니다.',
  },
  {
    id: 'tropylium', name: '트로필륨 양이온 (C₇H₇⁺)', ring: 7, atoms: ['', '', '', '', '', '', ''], doubles: [1, 3, 5],
    charge: { at: 0, sign: '+' },
    cyclic: true, planar: true, conjugated: true, pi: 6, verdict: 'aromatic',
    note: '7개 탄소에 π전자 6개가 고르게 퍼진 방향족 양이온입니다. 그래서 트로필륨 브로민화물은 물에 녹는 이온성 염처럼 행동합니다.',
  },
  {
    id: 'cyclopropenyl', name: '사이클로프로펜일 양이온 (C₃H₃⁺)', ring: 3, atoms: ['', '', ''], doubles: [1],
    charge: { at: 0, sign: '+' },
    cyclic: true, planar: true, conjugated: true, pi: 2, verdict: 'aromatic',
    note: 'π전자 2개(4n+2, n=0)도 휘켈 규칙을 만족합니다. 가장 작은 방향족 고리입니다.',
  },
  {
    id: 'pyridine', name: '피리딘 (Pyridine)', ring: 6, atoms: ['N', '', '', '', '', ''], doubles: [0, 2, 4],
    lonePairOut: [0],
    cyclic: true, planar: true, conjugated: true, pi: 6, verdict: 'aromatic',
    note: 'N은 이미 C=N 이중결합으로 p 오비탈을 π계에 내고 있습니다. N의 비공유 전자쌍은 고리 평면 방향(sp²)에 있어 π전자로 세지 않습니다. 그래서 이 전자쌍이 양성자를 받아 피리딘은 염기입니다.',
  },
  {
    id: 'pyrrole', name: '피롤 (Pyrrole)', ring: 5, atoms: ['NH', '', '', '', ''], doubles: [1, 3],
    lonePairIn: [0],
    cyclic: true, planar: true, conjugated: true, pi: 6, verdict: 'aromatic',
    note: 'N–H의 비공유 전자쌍이 p 오비탈에 들어가 π전자 6개를 채웁니다. 이 전자쌍이 방향족성에 쓰이므로 피롤은 피리딘과 달리 거의 염기성이 없습니다.',
  },
  {
    id: 'furan', name: '퓨란 (Furan)', ring: 5, atoms: ['O', '', '', '', ''], doubles: [1, 3],
    lonePairIn: [0], lonePairOut: [0],
    cyclic: true, planar: true, conjugated: true, pi: 6, verdict: 'aromatic',
    note: '산소의 비공유 전자쌍 2개 중 1개만 p 오비탈에 들어가 π전자 6개가 됩니다. 나머지 1개는 고리 평면에 있습니다.',
  },
  {
    id: 'annulene18', name: '[18]아눌렌 ([18]Annulene)', ring: 18, atoms: Array(18).fill(''), doubles: [0, 2, 4, 6, 8, 10, 12, 14, 16],
    cyclic: true, planar: true, conjugated: true, pi: 18, verdict: 'aromatic',
    note: '고리가 커서 안쪽 수소끼리 부딪히지 않고 평면을 유지합니다. π전자 18개(4n+2, n=4)로 방향족이며, NMR에서 고리 안쪽 H가 고리 전류 때문에 0 ppm보다 높은 장(δ ≈ −3)에 나타납니다.',
  },
  {
    id: 'annulene10', name: '[10]아눌렌 (all-cis)', ring: 10, atoms: Array(10).fill(''), doubles: [0, 2, 4, 6, 8],
    cyclic: true, planar: false, conjugated: true, pi: 10, verdict: 'non',
    note: 'π전자는 10개(4n+2)지만 평면 10각형은 결합각이 144°라 각 무리가 크고, 다른 이성질체는 안쪽 H끼리 부딪혀 평면이 될 수 없습니다. 평면 조건을 못 지켜 비방향족입니다.',
  },
];

const VERDICT_LABEL = {
  aromatic: { text: '방향족 (Aromatic)', cls: 'bg-teal-700 text-white' },
  anti: { text: '반방향족 (Antiaromatic)', cls: 'bg-rose-600 text-white' },
  non: { text: '비방향족 (Nonaromatic)', cls: 'bg-slate-500 text-white' },
};

export {
  AROMATIC_MOLECULES,
  VERDICT_LABEL,
};
