// 8-B. TLC 시료 목록
// polarity: 0(비극성) ~ 1(매우 극성), 실리카겔(극성 정지상)에 붙잡히는 정도
// kind: 'neutral' | 'acid' | 'base' — 첨가제에 따라 꼬리 끌림과 머무름이 달라집니다.
const TLC_COMPOUNDS = [
  { id: 'naph', name: '나프탈렌', polarity: 0.05, kind: 'neutral', color: '#7C3AED', why: 'C–H만 있는 방향족 탄화수소라 실리카와 거의 상호작용하지 않습니다.' },
  { id: 'anisole', name: '아니솔', polarity: 0.18, kind: 'neutral', color: '#2563EB', why: '에터 산소가 약한 수소결합 받개 역할만 합니다.' },
  { id: 'benzald', name: '벤즈알데하이드', polarity: 0.3, kind: 'neutral', color: '#0891B2', why: '카보닐 쌍극자가 실리카 표면 Si–OH와 쌍극자 상호작용을 합니다.' },
  { id: 'acetophenone', name: '아세토페논', polarity: 0.36, kind: 'neutral', color: '#0D9488', why: '케톤 카보닐이 알데하이드보다 조금 더 극성입니다.' },
  { id: 'aniline', name: '아닐린', polarity: 0.46, kind: 'base', color: '#CA8A04', why: '–NH₂가 수소결합을 하고, 산성인 실리카 Si–OH와 산-염기 상호작용을 해 꼬리를 끕니다.' },
  { id: 'benzylalc', name: '벤질 알코올', polarity: 0.52, kind: 'neutral', color: '#EA580C', why: '–OH가 수소결합 주개·받개로 실리카에 강하게 붙습니다.' },
  { id: 'benzoic', name: '벤조산', polarity: 0.72, kind: 'acid', color: '#DC2626', why: '–COOH가 수소결합 이합체를 만들고 일부가 이온화되어 실리카에 매우 강하게 붙고 꼬리를 끕니다.' },
];

const TLC_ADDITIVES = {
  none: { label: '첨가제 없음', note: '산·염기성 시료는 실리카 위에서 일부만 이온화되어 길게 꼬리를 끌 수 있습니다.' },
  acoh: { label: '아세트산 1% (AcOH)', note: '카복실산의 이온화를 억눌러 점이 동그랗게 모입니다. 대신 아민은 양성자를 받아 염이 되어 출발선에 붙어 버립니다.' },
  et3n: { label: '트라이에틸아민 1% (Et₃N)', note: '실리카의 산성 Si–OH를 가려 아민의 꼬리 끌림을 없앱니다. 대신 카복실산은 염이 되어 출발선에 남습니다.' },
};

export {
  TLC_COMPOUNDS,
  TLC_ADDITIVES,
};
