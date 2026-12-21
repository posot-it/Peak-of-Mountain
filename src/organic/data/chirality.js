const RS_PROBLEMS = [
  {
    title: '2-브로모뷰테인 (2-Bromobutane)', formula: 'C₄H₉Br', ans: 'S', lowestPos: '뒤쪽 (점선)',
    groups: [
      { rank: 1, label: '–Br (원자번호 35)', pos: 'top' },
      { rank: 2, label: '–CH₂CH₃ (C에 C 결합)', pos: 'left' },
      { rank: 3, label: '–CH₃ (C에 H만 결합)', pos: 'wedge' },
      { rank: 4, label: '–H (원자번호 1)', pos: 'dash' }
    ],
    explain: '4순위(–H)가 이미 점선(뒤쪽)에 있습니다. 1(–Br) → 2(–CH₂CH₃) → 3(–CH₃) 방향이 반시계 방향이므로 (S) 배열입니다.'
  },
  {
    title: 'L-알라닌 (L-Alanine)', formula: 'C₃H₇NO₂', ans: 'S', lowestPos: '뒤쪽 (점선)',
    groups: [
      { rank: 1, label: '–NH₂ (질소 원자번호 7)', pos: 'top' },
      { rank: 2, label: '–COOH (산소 3개 결합 탄소)', pos: 'left' },
      { rank: 3, label: '–CH₃ (수소 3개 결합 탄소)', pos: 'wedge' },
      { rank: 4, label: '–H (원자번호 1)', pos: 'dash' }
    ],
    explain: '4순위(–H)가 점선(뒤쪽)에 놓여 있고, 1(–NH₂) → 2(–COOH) → 3(–CH₃)가 반시계 방향이므로 자연계 L-아미노산 대부분은 (S) 배열을 가집니다.'
  },
  {
    title: '2-클로로-2-플루오로아세트산 (4순위 앞쪽 주의!)', formula: 'C₂H₂ClFO₂', ans: 'R', lowestPos: '앞쪽 (쐐기선 · 반전 필수!)',
    groups: [
      { rank: 1, label: '–Cl (원자번호 17)', pos: 'top' },
      { rank: 2, label: '–F (원자번호 9)', pos: 'left' },
      { rank: 3, label: '–COOH (원자번호 6)', pos: 'dash' },
      { rank: 4, label: '–H (원자번호 1 · 앞쪽 쐐기!)', pos: 'wedge' }
    ],
    explain: '1(–Cl) → 2(–F) → 3(–COOH)가 겉보기에는 반시계 방향(S)처럼 보이지만, 4순위(–H)가 앞쪽 쐐기선에 나와 있으므로 결과를 반전하여 (R) 배열이 정답입니다!'
  },
  {
    title: '(R)-글리세르알데하이드 ((R)-Glyceraldehyde)', formula: 'C₃H₆O₃', ans: 'R', lowestPos: '뒤쪽 (점선)',
    groups: [
      { rank: 1, label: '–OH (산소 원자번호 8)', pos: 'top' },
      { rank: 2, label: '–CHO (O와 이중결합 탄소)', pos: 'wedge' },
      { rank: 3, label: '–CH₂OH (O와 단일결합 탄소)', pos: 'left' },
      { rank: 4, label: '–H (원자번호 1)', pos: 'dash' }
    ],
    explain: '4순위(–H)가 뒤쪽 점선에 있으며, 1(–OH) → 2(–CHO) → 3(–CH₂OH)가 시계 방향으로 회전하므로 (R) 배열입니다.'
  }
];

// 무한 랜덤 출제용 치환기 풀. score가 클수록 CIP 우선순위가 높습니다.
// why: 우선순위 근거 (첫 원자의 원자번호, 같으면 그 원자에 붙은 원자 집합)
const RS_SUBSTITUENTS = [
  { sym: '–I', score: 100, why: '첫 원자 I (원자번호 53)' },
  { sym: '–Br', score: 90, why: '첫 원자 Br (원자번호 35)' },
  { sym: '–Cl', score: 80, why: '첫 원자 Cl (원자번호 17)' },
  { sym: '–SH', score: 70, why: '첫 원자 S (원자번호 16)' },
  { sym: '–F', score: 60, why: '첫 원자 F (원자번호 9)' },
  { sym: '–OH', score: 50, why: '첫 원자 O (원자번호 8)' },
  { sym: '–NH₂', score: 40, why: '첫 원자 N (원자번호 7)' },
  { sym: '–COOH', score: 35, why: '첫 원자 C, 붙은 원자 (O, O, O)' },
  { sym: '–CHO', score: 34, why: '첫 원자 C, 붙은 원자 (O, O, H) · 이중결합은 두 번 셈' },
  { sym: '–CH₂OH', score: 33, why: '첫 원자 C, 붙은 원자 (O, H, H)' },
  { sym: '–CH₂CH₃', score: 20, why: '첫 원자 C, 붙은 원자 (C, H, H)' },
  { sym: '–CH₃', score: 10, why: '첫 원자 C, 붙은 원자 (H, H, H)' },
  { sym: '–H', score: 0, why: '원자번호 1 (항상 최하위)' },
];

// 화면 그림의 네 자리를 3차원 방향으로 옮긴 값 (z가 +면 보는 사람 쪽 = 쐐기선)
const RS_POSITION_VECTORS = {
  top: [0, 1, 0],
  left: [-0.9, -0.4, 0],
  wedge: [0.5, -0.5, 0.7],
  dash: [0.5, 0.15, -0.85],
};

const RS_POSITION_LABEL = {
  top: '위 (실선)',
  left: '왼쪽 (실선)',
  wedge: '앞쪽 (쐐기선)',
  dash: '뒤쪽 (점선)',
};

export {
  RS_PROBLEMS,
  RS_SUBSTITUENTS,
  RS_POSITION_VECTORS,
  RS_POSITION_LABEL,
};
