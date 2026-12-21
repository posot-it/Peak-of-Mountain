const LFT_LIGANDS = [
  { id: 'I', label: 'I⁻', type: '강한 π-주개', shift: -35, deltaCm: 13500, lambda: 740, absColor: '적외선/적색 끝단', solColor: '#EAB308', solName: '노란색~황갈색', desc: '채워진 리간드 p 오비탈이 금속 t₂g보다 낮아 π-상호작용으로 금속 t₂g를 밀어 올립니다. 결과적으로 Δₒ가 작아집니다.' },
  { id: 'Cl', label: 'Cl⁻', type: 'π-주개', shift: -25, deltaCm: 15200, lambda: 658, absColor: '적색(658 nm)', solColor: '#10B981', solName: '초록색~청록색', desc: 'Cl⁻의 고립 전자쌍이 금속 t₂g와 반결합성 t₂g*를 형성해 Δₒ를 감소시킵니다.' },
  { id: 'F', label: 'F⁻', type: '약한 π-주개', shift: -15, deltaCm: 17000, lambda: 588, absColor: '황색(588 nm)', solColor: '#3B82F6', solName: '파란색', desc: '전기음성도가 큰 F⁻는 궤도함수 에너지가 낮아 π-주개 효과가 약합니다.' },
  { id: 'H2O', label: 'H₂O', type: '약한 π-주개 (기준)', shift: -5, deltaCm: 20300, lambda: 493, absColor: '청록색(493 nm)', solColor: '#A855F7', solName: '자주색 (Red-Violet)', desc: '[Ti(H₂O)₆]³⁺ 기준 Δₒ ≈ 20,300 cm⁻¹로 493 nm 청록색 빛을 흡수하여 보색인 자주색을 띱니다.' },
  { id: 'NH3', label: 'NH₃', type: '순수 σ-주개', shift: 0, deltaCm: 23500, lambda: 425, absColor: '보라색(425 nm)', solColor: '#FACC15', solName: '노란색', desc: 'NH₃는 π 오비탈이 없는 순수 σ-주개이므로 t₂g 준위 이동 없이 σ-결합만으로 e_g*를 높입니다.' },
  { id: 'en', label: 'en', type: '순수 σ-주개 (킬레이트)', shift: 4, deltaCm: 24800, lambda: 403, absColor: '자외선 인접 보라색', solColor: '#F59E0B', solName: '주황-노란색', desc: '에틸렌다이아민(en)은 강한 σ-주개로 Δₒ를 더욱 키웁니다.' },
  { id: 'bpy', label: 'bpy', type: 'π-받개', shift: 22, deltaCm: 28000, lambda: 357, absColor: '근자외선(UV)', solColor: '#EF4444', solName: '붉은색 (MLCT/d-d)', desc: '비어 있는 π* 반결합 오비탈이 금속 t₂g 전자를 받아 역배위(π-backbonding)를 형성합니다.' },
  { id: 'CN', label: 'CN⁻', type: '강한 π-받개', shift: 34, deltaCm: 33500, lambda: 298, absColor: '자외선(298 nm)', solColor: '#FEF08A', solName: '연노랑/무색', desc: 'CN⁻의 낮은 π* 오비탈이 금속 t₂g를 크게 안정화(에너지 하강)시켜 매우 큰 Δₒ와 저스핀 착물을 만듭니다.' },
  { id: 'CO', label: 'CO', type: '최강 π-받개', shift: 42, deltaCm: 36000, lambda: 278, absColor: '자외선(278 nm)', solColor: '#F8FAFC', solName: '무색/담황색', desc: '강력한 σ-주개이자 π-받개로서 Δₒ를 극대화합니다.' }
];

export {
  LFT_LIGANDS,
};
