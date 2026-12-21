// =========================================================================
// COMPONENT INSPECTOR DEFINITIONS
// =========================================================================
const INSPECTORS = {
  '1A': {
    burette: { title: '디지털 뷰렛 (0.100 M NaOH 표준용액)', desc: '정밀 피스톤이 강염기 표준적정액을 적하하여 시료 용액의 양성자(H⁺)를 단계적으로 중화합니다.', eq: 'n(OH⁻) = C_b × V_b' },
    beaker: { title: '반응 비커 & 자석 교반기', desc: '적정액이 떨어지는 즉시 균일 혼합 평형에 도달하며, 지시약과 용액 내 HₙA ~ Aⁿ⁻ 분율(α)이 실시간 변합니다.', eq: 'α₀ + α₁ + ... + αₙ = 1' },
    electrode: { title: '복합 유리 pH 전극 & 기준전극', desc: '용액 내 수소이온 활동도(a_H⁺)에 비례하는 전위차를 측정하여 Nernst 기울기(59.16 mV/pH)로 환산합니다.', eq: 'E = K + 0.05916 × pH' }
  },
  '1B': {
    flasks: { title: '일정 부피 표준물 첨가 플라스크 (5개 계열)', desc: '동일 부피의 미지 시료(Vx)에 표준용액(Vs = 0, 1, 2, 3, 4 mL)을 단계적으로 가한 뒤 표선까지 묽혀 모든 플라스크의 매트릭스 환경을 동일하게 유지합니다.', eq: 'C_total = (C_x·V_x + C_s·V_s) / V_t' },
    sampler: { title: '자동 시료 주입기 (Autosampler Needle)', desc: '선택된 플라스크에서 일정량의 시료를 흡입하여 검출기로 이송합니다. 모든 시료가 동일한 매트릭스 방해(기울기 감소)를 겪습니다.', eq: 'S = k\' · (C_x·V_x + C_s·V_s) / V_t' },
    detector: { title: '분광/전기화학 신호 검출기', desc: '매트릭스 성분으로 인해 감응 계수(기울기)가 억제되더라도, 직선 외삽을 통해 시료 본래의 농도를 오차 없이 산출합니다.', eq: 'C_x = (C_s · V_{s,0}) / V_x' }
  },
  '1C': {
    burette: { title: 'EDTA 표준적정액 뷰렛 (H₂Y²⁻)', desc: '육좌배위 킬레이트 리간드인 EDTA가 금속 이온(Mⁿ⁺)과 전하에 관계없이 항상 1:1 안정한 킬레이트 착물을 형성합니다.', eq: 'Mⁿ⁺ + Y⁴⁻ ⇌ MY⁽ⁿ⁻⁴⁾' },
    beaker: { title: '완충 반응조 & 금속 지시약 (EBT)', desc: '완충용액으로 pH를 고정해 유효 해리 분율(α_Y4-)을 제어합니다. 종말점에서 EDTA가 금속-지시약 착물(포도주색)을 치환해 유리 지시약(하늘색)이 나타납니다.', eq: 'K\'_f = α_{Y⁴⁻} × K_f' },
    pmsensor: { title: '금속 이온 농도 지시계 (pM = -log[Mⁿ⁺])', desc: '당량점 전후로 유리 금속 이온 농도가 급감하며 pM 값이 급격히 도약합니다. K\'_f가 클수록 종말점 변곡 기울기가 가파릅니다.', eq: 'pM = -log₁₀[Mⁿ⁺]' }
  },
  '2A': {
    lamp: { title: '중수소(UV) / 텅스텐(Vis) 연속 광원', desc: '자외선(190~380 nm)과 가시광선(380~800 nm) 영역의 연속 스펙트럼 복사선(P₀)을 방출합니다.', eq: 'E = hν = hc / λ' },
    grating: { title: '반사형 회절격자 단색화장치 (Monochromator)', desc: '입사광을 파장별로 공간 분산시킨 뒤 격자 각도를 회전하여 목표 파장(λ)을 출구 슬릿 방향으로 보냅니다.', eq: 'nλ = d(sin θ_i + sin θ_r)' },
    slit: { title: '가변 출구 슬릿 (Exit Slit Width)', desc: '슬릿 폭이 좁을수록 단색성이 높아지지만 광량이 줄고, 슬릿이 너무 넓으면 다색광(Polychromatic light)이 섞여 Beer-Lambert 법칙에서 음의 편차가 발생합니다.', eq: 'Δλ_eff = D⁻¹ × w_slit' },
    cuvette: { title: '시료 큐벳 (광로 길이 b = 1.00 cm)', desc: '시료 분자가 특정 파장의 광자를 흡수하여 복사선 세기가 P₀에서 P로 지수함수적으로 감쇠합니다.', eq: 'A = -log(P/P₀) = εbc' },
    detector: { title: '광전자증배관 (PMT) 검출기', desc: '큐벳을 투과한 광자를 광전 효과로 증폭하여 전기 신호로 변환하고 투광도(T)와 흡광도(A)를 계산합니다.', eq: '%T = (P / P₀) × 100%' }
  },
  '2B': {
    source: { title: '적외선 광원 (Globar / Nernst Glower)', desc: '분자 진동 모드(신축·굽힘)를 들뜨게 하는 다파장 중적외선(4000 ~ 500 cm⁻¹) 복사선을 방출합니다.', eq: 'ν̃ = 1 / λ (cm⁻¹)' },
    beamsplitter: { title: 'KBr 광분할기 (Beam Splitter)', desc: '입사 적외선 빔의 50%는 고정거울로 투과시키고, 나머지 50%는 이동거울로 반사시킨 뒤 다시 재결합시킵니다.', eq: 'I(δ) = 0.5 I₀(1 + cos(2πν̃δ))' },
    mirrors: { title: '고정거울 & 왕복 이동거울 (Optical Path Difference δ)', desc: '이동거울이 왕복하며 두 광선 사이에 광로차(δ = 2Δx)를 만듭니다. δ = 0 지점(ZPD)에서 모든 파장이 보강 간섭해 Centerburst를 형성합니다.', eq: 'δ = 2 × (x_moving - x_fixed)' },
    detector: { title: 'DTGS 초전형 검출기 & 고속 푸리에 변환(FFT)', desc: '광로차에 따른 간섭무늬(인터페로그램)를 실시간 기록한 뒤 역푸리에 변환을 수행해 파수별 투과율 스펙트럼으로 변환합니다.', eq: 'S(ν̃) = ∫ I(δ) cos(2πν̃δ) dδ' }
  },
  '3A': {
    reservoir: { title: '이동상 저장조 (H₂O / Acetonitrile 혼합 용매)', desc: '극성 수용액(A)과 유기용매 ACN(B)의 비율(φ)을 조절하여 시료의 머무름 인자(k)를 제어합니다.', eq: 'log k = log k_w - S·φ' },
    pump: { title: '고압 송액 펌프 (High-Pressure Gradient Pump)', desc: '미세 입자 충전 컬럼의 높은 배압을 극복하고 일정한 유속(u)으로 이동상을 공급합니다.', eq: 'u = L / t₀' },
    column: { title: 'C18 역상 실리카 충전 컬럼 (고정상)', desc: '소수성 옥타데실실레인(C18) 결합 고정상과 이동상 사이의 분배 계수 차이에 따라 비극성 시료일수록 늦게 용리됩니다.', eq: 'H = A + B/u + C·u' },
    detector: { title: 'UV-Vis 플로우 셀 검출기', desc: '컬럼 끝단을 통과하는 용리액의 흡광도를 실시간 기록하여 머무름 시간(t_R)과 봉우리 넓어짐(W)을 측정합니다.', eq: 'N = 16(t_R / W)²' }
  },
  '3B': {
    gas: { title: '운반 기체 실린더 (Helium / H₂ Carrier Gas)', desc: '시료와 반응하지 않는 비활성 기체가 이동상으로 작용하여 기화된 시료 분자를 컬럼 끝까지 운반합니다.', eq: 't\'_R = t_R - t_M' },
    injector: { title: '가열 시료 주입구 (Heated Split/Splitless Port)', desc: '액체 시료를 주입 즉시 순간 기화(250°C)시켜 좁은 초기 밴드 형태로 모세관 컬럼에 도입합니다.', eq: 'T_inj > T_bp(analyte)' },
    oven: { title: '정밀 온도 프로그램 오븐 & 모세관 컬럼', desc: '오븐 온도를 일정 속도로 승온(Ramp)시키면 끓는점이 낮은 저비점 성분부터 고비점 성분까지 고른 간격으로 용리됩니다.', eq: 'ln k ∝ ΔH_vap / (R·T)' },
    fid: { title: '불꽃 이온화 검출기 (FID)', desc: '수소/공기 불꽃 속에서 유기물 탄소가 열분해되며 생성되는 CHO⁺ 이온 전류를 측정해 탄화수소 계열을 고감도로 검출합니다.', eq: 'i_FID ∝ 탄소 질량 유량' }
  },
  '4A': {
    ionsource: { title: '전자 이온화원 (EI Source, 70 eV)', desc: '기체 시료 분자에 70 eV 열전자를 충돌시켜 분자 이온(M⁺•)과 재현성 높은 토막 이온(Fragment ions)들을 생성합니다.', eq: 'M + e⁻ → M⁺• + 2e⁻' },
    quadrupole: { title: '사중극자 질량 필터 (4개의 쌍곡선 금속 막대)', desc: '마주 보는 한 쌍의 막대에 직류(U)와 고주파 교류(V cos ωt) 전압을 인가하여 오직 특정 m/z 이온만 안정한 진동 궤적으로 통과시킵니다.', eq: 'a_u = 8eU/(mr₀²ω²), q_u = 4eV/(mr₀²ω²)' },
    em: { title: '전자 증배관 검출기 (Electron Multiplier)', desc: '질량 필터를 통과한 이온이 다이노드 표면에 충돌할 때마다 이차 전자를 캐스케이드 증폭하여 질량 스펙트럼 피크를 기록합니다.', eq: 'Gain ≈ 10⁵ ~ 10⁷' }
  },
  '4B': {
    potentiostat: { title: '전위차계 (Potentiostat) & 삼각파 전위 주사기', desc: '작업전극(WE)과 기준전극(RE) 사이의 전위를 시간에 따라 선형으로 왕복 주사(v = dE/dt)하면서 흐르는 전류를 정밀 제어합니다.', eq: 'E(t) = E_i ± v·t' },
    cell: { title: '3전극 전기화학 셀 (WE · RE · CE)', desc: '작업전극(WE)에서 산화·환원 반응이 일어나고, 기준전극(Ag/AgCl)은 기준 전위를 유지하며, 보조전극(Pt)이 전류 회로를 완성합니다.', eq: 'ΔE_p = E_{pa} - E_{pc} ≈ 59/n mV' },
    diffusion: { title: '전극 계면 확산층 (Nernst Diffusion Layer)', desc: '전위가 E°\'를 지나면 전극 표면의 반응물 농도가 0에 수렴하고, 벌크 용액으로부터 물질 전달(확산)이 전류 크기를 지배합니다.', eq: 'i_p = 2.69×10⁵ n^(3/2) A D^(1/2) C v^(1/2)' }
  }
};

export {
  INSPECTORS,
};
