const MO_SPECIES = [
  { id: 'Li2', label: 'Li₂', cat: 'homo', valElec: 2, spGap: 8.0, hetero: false, desc: 'Li₂는 2개의 원자가 전자가 σ₂s 결합 오비탈을 채워 결합 차수 1.0의 반자성 기체 분자를 형성합니다.' },
  { id: 'Be2', label: 'Be₂', cat: 'homo', valElec: 4, spGap: 9.0, hetero: false, desc: 'Be₂는 (σ₂s)²(σ*₂s)² 배치로 결합 전자와 반결합 전자 수가 같아 결합 차수가 0이며 불안정합니다.' },
  { id: 'B2', label: 'B₂', cat: 'homo', valElec: 6, spGap: 10.0, hetero: false, desc: 's-p 섞임이 커서 π₂p가 σ₂p보다 아래에 놓입니다. 따라서 2개의 π 전자가 두 π₂p 오비탈에 홀전자로 들어가 상자성을 띱니다!' },
  { id: 'C2', label: 'C₂', cat: 'homo', valElec: 8, spGap: 10.8, hetero: false, desc: 'C₂는 (σ₂s)²(σ*₂s)²(π₂p)⁴ 배치로 σ 결합 없이 두 개의 π 결합만으로 이루어진 결합 차수 2.0의 반자성 분자입니다.' },
  { id: 'N2', label: 'N₂', cat: 'homo', valElec: 10, spGap: 11.5, hetero: false, desc: 'N₂까지 s-p 섞임이 유효하여 π₂p < σ₂p 순서를 따르며, σ₂p까지 모두 채워 결합 차수 3.0(삼중결합)의 매우 안정한 반자성 분자가 됩니다.' },
  { id: 'O2', label: 'O₂', cat: 'homo', valElec: 12, spGap: 18.5, hetero: false, desc: '산소는 핵전하가 커서 2s–2p 간격이 넓으므로 s-p 섞임이 작아 σ₂p가 π₂p보다 아래입니다. π*₂p에 홀전자 2개가 들어가 상자성을 나타냅니다!' },
  { id: 'F2', label: 'F₂', cat: 'homo', valElec: 14, spGap: 22.0, hetero: false, desc: 'F₂는 σ₂p < π₂p 순서에서 π*₂p까지 4전자가 모두 채워져 결합 차수 1.0의 반자성 분자입니다.' },
  { id: 'Ne2', label: 'Ne₂', cat: 'homo', valElec: 16, spGap: 25.0, hetero: false, desc: 'Ne₂는 σ*₂p까지 16개의 원자가 전자가 모두 채워져 결합 차수가 0이므로 공유 결합 분자가 존재하지 않습니다.' },
  { id: 'CO', label: 'CO', cat: 'hetero', valElec: 10, spGap: 11.2, hetero: true, leftAtom: 'C', rightAtom: 'O', bias: 'left', desc: 'CO는 N₂와 등전자(10 원자가 전자)이며 결합 차수 3.0입니다. HOMO(σ)가 전기음성도가 낮은 탄소(C) 쪽에 크게 치우쳐 있어 CO는 항상 탄소 원자로 금속에 배위합니다!' },
  { id: 'NO', label: 'NO', cat: 'hetero', valElec: 11, spGap: 14.5, hetero: true, leftAtom: 'N', rightAtom: 'O', bias: 'left', desc: 'NO는 11개의 원자가 전자를 가지므로 π*₂p 반결합 오비탈에 홀전자 1개가 들어간 상자성 라디칼(결합 차수 2.5)입니다.' },
  { id: 'CN-', label: 'CN⁻', cat: 'hetero', valElec: 10, spGap: 11.0, hetero: true, leftAtom: 'C', rightAtom: 'N', bias: 'left', desc: '사이안화 이온(CN⁻)은 N₂·CO와 등전자(결합 차수 3.0)이며, HOMO가 탄소 쪽에 치우쳐 강력한 π-받개 및 σ-주개 리간드로 작용합니다.' },
  { id: 'HF', label: 'HF', cat: 'hetero', valElec: 8, spGap: 23.0, hetero: true, leftAtom: 'H', rightAtom: 'F', bias: 'right', desc: 'HF는 H(1s)와 F(2p_z)가 결합성 σ 및 반결합성 σ*를 만들고, 나머지 F의 2s 및 2p_x, 2p_y 전자는 비결합(Nonbonding) 오비탈로 F 원자에 머뭅니다.' }
];

export {
  MO_SPECIES,
};
