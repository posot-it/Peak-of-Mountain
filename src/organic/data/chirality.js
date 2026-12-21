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

export {
  RS_PROBLEMS,
};
