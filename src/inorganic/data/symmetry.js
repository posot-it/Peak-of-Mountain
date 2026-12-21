const SYM_MOLECULES = [
  {
    id: 'H2O', name: 'H₂O (굽은형)', pg: 'C₂ᵥ',
    elements: ['E', 'C₂(z)', 'σᵥ(xz)', 'σᵥ\'(yz)'],
    irRaman: '반전 중심 없음 · 3가지 진동 모드 모두 IR 활성',
    charHeaders: ['C₂ᵥ', 'E', 'C₂', 'σᵥ(xz)', 'σᵥ\'(yz)', '기저 함수'],
    charRows: [
      ['A₁', '1', '1', '1', '1', 'z, x², y², z² (IR/Raman)'],
      ['A₂', '1', '1', '-1', '-1', 'R_z, xy (Raman)'],
      ['B₁', '1', '-1', '1', '-1', 'x, R_y, xz (IR/Raman)'],
      ['B₂', '1', '-1', '-1', '1', 'y, R_x, yz (IR/Raman)']
    ],
    steps: [
      '1. 직선형(D∞h)이나 고대칭 다면체(Td, Oh)가 아님',
      '2. 주축은 H-O-H 이등분선인 C₂ 축 (n = 2)',
      '3. 수직 C₂\' 축은 없으나 주축을 포함하는 거울면 σᵥ 2개 존재 → C₂ᵥ'
    ],
    flow: { linear: false, highSym: false, cn: true, perpC2: false, sigmah: false, sigmav: true },
    atoms: [
      { el: 'O', x: 0, y: 0, z: 0, r: 22, color: '#DC2626' },
      { el: 'H₁', x: -75, y: 58, z: 0, r: 14, color: '#0284C7' },
      { el: 'H₂', x: 75, y: 58, z: 0, r: 14, color: '#0F766E' }
    ],
    bonds: [[0, 1], [0, 2]]
  },
  {
    id: 'NH3', name: 'NH₃ (삼각뿔)', pg: 'C₃ᵥ',
    elements: ['E', '2 C₃', '3 σᵥ'],
    irRaman: '극성 분자(μ ≠ 0) · A₁ 및 E 모드 IR/Raman 동시 활성',
    charHeaders: ['C₃ᵥ', 'E', '2 C₃', '3 σᵥ', '기저 함수'],
    charRows: [
      ['A₁', '1', '1', '1', 'z, x²+y², z² (IR/Raman)'],
      ['A₂', '1', '1', '-1', 'R_z (비활성)'],
      ['E', '2', '-1', '0', '(x, y), (R_x, R_y) (IR/Raman)']
    ],
    steps: [
      '1. 비선형이며 주축은 N을 지나는 C₃ 축 (n = 3)',
      '2. C₃에 수직인 C₂ 축이 없음 (평면이 아님)',
      '3. 각 N-H 결합을 포함하는 수직 거울면 σᵥ 3개 존재 → C₃ᵥ'
    ],
    flow: { linear: false, highSym: false, cn: true, perpC2: false, sigmah: false, sigmav: true },
    atoms: [
      { el: 'N', x: 0, y: -28, z: 0, r: 22, color: '#2563EB' },
      { el: 'H₁', x: 0, y: 45, z: 75, r: 13, color: '#0F766E' },
      { el: 'H₂', x: -65, y: 45, z: -38, r: 13, color: '#0284C7' },
      { el: 'H₃', x: 65, y: 45, z: -38, r: 13, color: '#D97706' }
    ],
    bonds: [[0, 1], [0, 2], [0, 3]]
  },
  {
    id: 'BF3', name: 'BF₃ (평면 삼각형)', pg: 'D₃ₕ',
    elements: ['E', '2 C₃', '3 C₂', 'σₕ', '2 S₃', '3 σᵥ'],
    irRaman: '비극성(μ = 0) · A₂″(IR)와 E′(IR/Raman), A₁′(Raman)',
    charHeaders: ['D₃ₕ', 'E', '2 C₃', '3 C₂', 'σₕ', '2 S₃', '3 σᵥ', '기저 함수'],
    charRows: [
      ['A₁′', '1', '1', '1', '1', '1', '1', 'x²+y², z² (Raman)'],
      ['A₂″', '1', '1', '-1', '-1', '-1', '1', 'z (IR 활성)'],
      ['E′', '2', '-1', '0', '2', '-1', '0', '(x, y) (IR/Raman)']
    ],
    steps: [
      '1. 주축은 분자 평면에 수직인 C₃ 축 (n = 3)',
      '2. 각 B-F 축을 따라 C₃에 수직인 C₂ 축 3개 존재 → D 군',
      '3. 분자 평면 자체가 수평 거울면 σₕ → D₃ₕ'
    ],
    flow: { linear: false, highSym: false, cn: true, perpC2: true, sigmah: true, sigmav: true },
    atoms: [
      { el: 'B', x: 0, y: 0, z: 0, r: 21, color: '#D97706' },
      { el: 'F₁', x: 0, y: -82, z: 0, r: 16, color: '#0F766E' },
      { el: 'F₂', x: -71, y: 41, z: 0, r: 16, color: '#0284C7' },
      { el: 'F₃', x: 71, y: 41, z: 0, r: 16, color: '#7C3AED' }
    ],
    bonds: [[0, 1], [0, 2], [0, 3]]
  },
  {
    id: 'PtCl4', name: '[PtCl₄]²⁻ (사각평면)', pg: 'D₄ₕ',
    elements: ['E', '2 C₄', 'C₂', '4 C₂\'', 'i', 'σₕ', '4 σᵥ'],
    irRaman: '반전 중심(i) 존재 → 상호 배제 원리(IR 활성 ≠ Raman 활성)',
    charHeaders: ['D₄ₕ', 'E', '2 C₄', 'C₂', 'i', 'σₕ', '기저 함수'],
    charRows: [
      ['A₁g', '1', '1', '1', '1', '1', 'x²+y², z² (Raman)'],
      ['A₂u', '1', '1', '1', '-1', '-1', 'z (IR 활성)'],
      ['B₁g', '1', '-1', '1', '1', '1', 'x²-y² (Raman)'],
      ['Eu', '2', '0', '-2', '-2', '2', '(x, y) (IR 활성)']
    ],
    steps: [
      '1. 평면에 수직인 주축 C₄ (n = 4)',
      '2. C₄에 수직인 C₂ 축 4개 및 반전 중심 i 존재',
      '3. 분자 평면이 수평 거울면 σₕ → D₄ₕ'
    ],
    flow: { linear: false, highSym: false, cn: true, perpC2: true, sigmah: true, sigmav: true },
    atoms: [
      { el: 'Pt', x: 0, y: 0, z: 0, r: 23, color: '#475569' },
      { el: 'Cl₁', x: -78, y: 0, z: 0, r: 16, color: '#0F766E' },
      { el: 'Cl₂', x: 78, y: 0, z: 0, r: 16, color: '#0284C7' },
      { el: 'Cl₃', x: 0, y: -78, z: 0, r: 16, color: '#D97706' },
      { el: 'Cl₄', x: 0, y: 78, z: 0, r: 16, color: '#7C3AED' }
    ],
    bonds: [[0, 1], [0, 2], [0, 3], [0, 4]]
  },
  {
    id: 'H2O2', name: 'H₂O₂ (비틀림형)', pg: 'C₂',
    elements: ['E', 'C₂'],
    irRaman: '반전 중심·거울면 모두 없음 · 카이랄(광학 활성) 분자',
    charHeaders: ['C₂', 'E', 'C₂', '기저 함수'],
    charRows: [
      ['A', '1', '1', 'z, R_z, x², y², z², xy (IR/Raman)'],
      ['B', '1', '-1', 'x, y, R_x, R_y, xz, yz (IR/Raman)']
    ],
    steps: [
      '1. O-O 결합의 이면각이 약 111.5°로 뒤틀려 있음',
      '2. O-O 결합 중앙을 지나는 C₂ 축만 1개 존재',
      '3. 거울면(σₕ, σᵥ)이 전혀 없으므로 순수 회전군 → C₂'
    ],
    flow: { linear: false, highSym: false, cn: true, perpC2: false, sigmah: false, sigmav: false },
    atoms: [
      { el: 'O₁', x: -34, y: 0, z: 0, r: 20, color: '#DC2626' },
      { el: 'O₂', x: 34, y: 0, z: 0, r: 20, color: '#DC2626' },
      { el: 'H₁', x: -62, y: -56, z: 32, r: 13, color: '#0F766E' },
      { el: 'H₂', x: 62, y: 56, z: 32, r: 13, color: '#0284C7' }
    ],
    bonds: [[0, 1], [0, 2], [1, 3]]
  },
  {
    id: 'Ferrocene', name: '페로센 (엇갈림형)', pg: 'D₅d',
    elements: ['E', '2 C₅', '2 C₅²', '5 C₂', 'i', '2 S₁₀', '5 σ_d'],
    irRaman: '반전 중심(i) 존재 → 상호 배제 원리 성립 (가리움형은 D₅ₕ)',
    charHeaders: ['D₅d', 'E', '2 C₅', '5 C₂', 'i', '5 σ_d', '기저 함수'],
    charRows: [
      ['A₁g', '1', '1', '1', '1', '1', 'x²+y², z² (Raman)'],
      ['A₂u', '1', '1', '-1', '-1', '1', 'z (IR 활성)'],
      ['E₁u', '2', '2cos72°', '0', '-2', '0', '(x, y) (IR 활성)']
    ],
    steps: [
      '1. 두 Cp 고리 중심을 관통하는 주축 C₅ (n = 5)',
      '2. Fe를 지나고 C₅에 수직인 C₂ 축 5개 존재 → D 군',
      '3. 두 Cp 고리가 36° 엇갈려(Staggered) σₕ 대신 반전 중심 i와 σ_d 5개 존재 → D₅d'
    ],
    flow: { linear: false, highSym: false, cn: true, perpC2: true, sigmah: false, sigmav: true },
    atoms: [
      { el: 'Fe', x: 0, y: 0, z: 0, r: 22, color: '#D97706' },
      { el: 'C₁', x: 0, y: -56, z: 54, r: 11, color: '#0F766E' },
      { el: 'C₂', x: 51, y: -56, z: 17, r: 11, color: '#0F766E' },
      { el: 'C₃', x: 32, y: -56, z: -44, r: 11, color: '#0F766E' },
      { el: 'C₄', x: -32, y: -56, z: -44, r: 11, color: '#0F766E' },
      { el: 'C₅', x: -51, y: -56, z: 17, r: 11, color: '#0F766E' },
      { el: 'C₆', x: 0, y: 56, z: -54, r: 11, color: '#0284C7' },
      { el: 'C₇', x: -51, y: 56, z: -17, r: 11, color: '#0284C7' },
      { el: 'C₈', x: -32, y: 56, z: 44, r: 11, color: '#0284C7' },
      { el: 'C₉', x: 32, y: 56, z: 44, r: 11, color: '#0284C7' },
      { el: 'C₁₀', x: 51, y: 56, z: -17, r: 11, color: '#0284C7' }
    ],
    bonds: [[1,2],[2,3],[3,4],[4,5],[5,1],[6,7],[7,8],[8,9],[9,10],[10,6]]
  },
  {
    id: 'CH4', name: 'CH₄ (정사면체)', pg: 'T_d',
    elements: ['E', '8 C₃', '3 C₂', '6 S₄', '6 σ_d'],
    irRaman: '반전 중심 없음 · T₂ 모드(신축/굽힘)가 IR과 Raman 모두 활성',
    charHeaders: ['T_d', 'E', '8 C₃', '3 C₂', '6 S₄', '6 σ_d', '기저 함수'],
    charRows: [
      ['A₁', '1', '1', '1', '1', '1', 'x²+y²+z² (Raman)'],
      ['E', '2', '-1', '2', '0', '0', '(2z²-x²-y², x²-y²) (Raman)'],
      ['T₂', '3', '0', '-1', '-1', '1', '(x, y, z) (IR/Raman)']
    ],
    steps: [
      '1. C₃ 축이 4개(각 C-H 결합 방향) 존재하는 고대칭 다면체',
      '2. 반전 중심 i가 없고 이면각 거울면 σ_d 6개 존재 → T_d'
    ],
    flow: { linear: false, highSym: true, cn: true, perpC2: true, sigmah: false, sigmav: true },
    atoms: [
      { el: 'C', x: 0, y: 0, z: 0, r: 21, color: '#334155' },
      { el: 'H₁', x: 0, y: -78, z: 0, r: 13, color: '#0F766E' },
      { el: 'H₂', x: 74, y: 26, z: 0, r: 13, color: '#0284C7' },
      { el: 'H₃', x: -37, y: 26, z: 64, r: 13, color: '#D97706' },
      { el: 'H₄', x: -37, y: 26, z: -64, r: 13, color: '#7C3AED' }
    ],
    bonds: [[0, 1], [0, 2], [0, 3], [0, 4]]
  },
  {
    id: 'SF6', name: 'SF₆ (정팔면체)', pg: 'Oₕ',
    elements: ['E', '8 C₃', '6 C₂', '6 C₄', '3 C₂', 'i', '6 S₄', '8 S₆', '3 σₕ', '6 σ_d'],
    irRaman: '반전 중심(i) 존재 → 상호 배제 원리 (T₁u만 IR 활성, A₁g·Eg·T₂g는 Raman)',
    charHeaders: ['Oₕ', 'E', '8 C₃', '6 C₄', 'i', '3 σₕ', '기저 함수'],
    charRows: [
      ['A₁g', '1', '1', '1', '1', '1', 'x²+y²+z² (Raman)'],
      ['E_g', '2', '-1', '0', '2', '2', '(2z²-x²-y², x²-y²) (Raman)'],
      ['T₁u', '3', '0', '1', '-3', '1', '(x, y, z) (IR 활성)'],
      ['T₂g', '3', '0', '-1', '3', '-1', '(xy, xz, yz) (Raman)']
    ],
    steps: [
      '1. 서로 수직인 C₄ 축 3개와 C₃ 축 4개를 갖는 최고대칭 다면체',
      '2. 반전 중심 i 및 9개의 거울면 존재 → Oₕ'
    ],
    flow: { linear: false, highSym: true, cn: true, perpC2: true, sigmah: true, sigmav: true },
    atoms: [
      { el: 'S', x: 0, y: 0, z: 0, r: 22, color: '#CA8A04' },
      { el: 'F₁', x: 0, y: -82, z: 0, r: 14, color: '#0F766E' },
      { el: 'F₂', x: 0, y: 82, z: 0, r: 14, color: '#0284C7' },
      { el: 'F₃', x: -75, y: 0, z: 22, r: 14, color: '#D97706' },
      { el: 'F₄', x: 75, y: 0, z: -22, r: 14, color: '#7C3AED' },
      { el: 'F₅', x: 24, y: 0, z: 75, r: 14, color: '#DC2626' },
      { el: 'F₆', x: -24, y: 0, z: -75, r: 14, color: '#059669' }
    ],
    bonds: [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6]]
  }
];

export {
  SYM_MOLECULES,
};
