import { ALKENE_REACTIONS, EAS_GROUPS } from '../data/synthesis.js';

// -------------------------------------------------------------------------
// 3-A, 3-B, 3-C. 작용기 변환 & 합성 로드맵
// -------------------------------------------------------------------------

function updateAlkene() {
  const rxn = ALKENE_REACTIONS[document.getElementById('alkeneReagent').value];
  document.getElementById('alkeneProductName').textContent = rxn.prod;
  document.getElementById('alkeneRegio').textContent = rxn.regio;
  document.getElementById('alkeneStereo').textContent = rxn.stereo;
  document.getElementById('alkeneEnant').textContent = rxn.enant;
  document.getElementById('alkeneMechNote').textContent = rxn.note;
  document.getElementById('alkeneSummaryBox').innerHTML = `<strong>핵심 요약:</strong> ${rxn.summary}`;

  document.getElementById('alkeneSvg').innerHTML = `
        <polygon points="95,75 155,40 215,75 215,145 155,180 95,145" fill="none" stroke="#0F172A" stroke-width="3" />
        <line x1="205" y1="80" x2="205" y2="140" stroke="#0F766E" stroke-width="3" />
        <line x1="215" y1="75" x2="258" y2="50" stroke="#0F172A" stroke-width="3" />
        <text x="275" y="50" font-size="13" font-weight="800" fill="#0F172A">CH₃</text>
        <text x="155" y="205" text-anchor="middle" font-size="11.5" font-weight="700" fill="#64748B">1-메틸사이클로헥센</text>

        <line x1="295" y1="110" x2="415" y2="110" stroke="#D97706" stroke-width="3" />
        <polygon points="422,110 408,103 408,117" fill="#D97706" />
        <text x="355" y="92" text-anchor="middle" font-size="11.5" font-weight="800" fill="#B45309">${rxn.reagent}</text>

        <rect x="435" y="45" width="185" height="130" rx="16" fill="#FFFFFF" stroke="#0F766E" stroke-width="2.2" />
        <text x="527" y="78" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0F766E">${rxn.regio}</text>
        <text x="527" y="108" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">${rxn.prod}</text>
        <text x="527" y="138" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369A1">${rxn.stereo}</text>
      `;
}

function updateEAS() {
  const grp = document.getElementById('easGroup').value;
  const reag = document.getElementById('easReagent').value;
  const data = EAS_GROUPS[grp];

  document.getElementById('easActivity').textContent = data.act;
  document.getElementById('easDirecting').textContent = data.dir;
  document.getElementById('easElectronic').textContent = data.elec;
  document.getElementById('easExplanation').textContent = data.desc;
  document.getElementById('easPctO').textContent = `${data.o}%`;
  document.getElementById('easPctM').textContent = `${data.m}%`;
  document.getElementById('easPctP').textContent = `${data.p}%`;

  const warnEl = document.getElementById('easWarning');
  const isFC = reag === 'alkylation' || reag === 'acylation';
  if (isFC && data.fcFail) {
    warnEl.classList.remove('hidden');
    warnEl.innerHTML = grp === 'nh2'
      ? '<strong>⚠️ Friedel-Crafts 반응 불가:</strong> -NH₂ 비공유 전자쌍이 루이스 산(AlCl₃)과 결합해 고리를 강비활성화기(-NH₂⁺AlCl₃⁻)로 바꿉니다.'
      : '<strong>⚠️ Friedel-Crafts 반응 불가:</strong> 중간 이상의 비활성화기가 붙은 고리는 전자가 부족해 Friedel-Crafts 반응이 일어나지 않습니다.';
  } else {
    warnEl.classList.add('hidden');
  }

  const bars = [
    { label: 'Ortho (1,2-)', pct: data.o, col: '#0F766E', x: 130 },
    { label: 'Meta (1,3-)',  pct: data.m, col: '#D97706', x: 290 },
    { label: 'Para (1,4-)',  pct: data.p, col: '#0369A1', x: 450 }
  ];

  document.getElementById('easSvg').innerHTML = bars.map((b) => {
    const h = (b.pct / 100) * 140;
    const y = 175 - h;
    return `
          <rect x="${b.x}" y="${y}" width="64" height="${h}" rx="8" fill="${b.col}" />
          <text x="${b.x + 32}" y="${y - 8}" text-anchor="middle" font-size="13" font-weight="800" fill="${b.col}">${b.pct}%</text>
          <text x="${b.x + 32}" y="198" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0F172A">${b.label}</text>
        `;
  }).join('');
}

function updateCarbonyl() {
  const sub = document.getElementById('carbSubstrate').value;
  const reag = document.getElementById('carbReagent').value;
  let type = '친핵성 첨가 / 아실 치환', tag = '생성물 확인', desc = '', tip = '';

  if (reag === 'nabh4') {
    if (sub === 'aldehyde' || sub === 'ketone') {
      type = '친핵성 수소화물 첨가 (환원)'; tag = sub === 'aldehyde' ? '1° 알코올 생성' : '2° 알코올 생성';
      desc = 'NaBH₄는 온화한 환원제로 알데하이드와 케톤만 선택적으로 환원합니다.';
      tip = '에스터나 카복실산 작용기가 함께 있어도 건드리지 않는 높은 화학선택성을 가집니다.';
    } else if (sub === 'acyl') {
      type = '친핵성 아실 치환 + 연속 첨가'; tag = '1° 알코올 생성';
      desc = '산염화물은 반응성이 매우 커서 NaBH₄로도 1차 알코올까지 환원됩니다.';
      tip = '알데하이드에서 멈추려면 부피가 큰 LiAlH(OtBu)₃를 사용해야 합니다.';
    } else {
      type = '반응 없음 (No Reaction)'; tag = '반응 안 일어남';
      desc = '카복실산과 에스터는 카보닐 탄소의 친전자성이 낮아 NaBH₄로는 환원되지 않습니다.';
      tip = '강력한 환원제인 LiAlH₄를 사용해야 1차 알코올로 환원할 수 있습니다.';
    }
  } else if (reag === 'lialh4') {
    type = '강력한 수소화물 환원 (LiAlH₄)'; tag = sub === 'ketone' ? '2° 알코올 생성' : '1° 알코올 생성';
    desc = 'LiAlH₄는 모든 카보닐 유도체를 알코올로 완전히 환원시킵니다.';
    tip = '물이나 알코올과 격렬히 반응하므로 반드시 무수 THF/에터에서 반응시킨 뒤 산 워크업합니다.';
  } else if (reag === 'dibal') {
    if (sub === 'ester' || sub === 'acyl') {
      type = '저온(-78 °C) 부분 환원'; tag = '알데하이드 (R–CHO) 정지';
      desc = 'DIBAL-H를 −78 °C에서 1당량 사용하면 사면체 중간체에서 멈추어 알데하이드를 얻습니다.';
      tip = '상온으로 올라가면 과환원되어 1차 알코올이 섞일 수 있습니다.';
    } else {
      type = '환원 반응'; tag = sub === 'ketone' ? '2° 알코올' : '1° 알코올 / 카복실레이트 염';
      desc = '알데하이드·케톤은 알코올로 환원되며 카복실산은 수소를 발생시키며 염이 됩니다.';
      tip = 'DIBAL-H는 에스터와 나이트릴을 알데하이드 단계에서 멈추는 데 주로 씁니다.';
    }
  } else if (reag === 'grignard') {
    if (sub === 'aldehyde') { tag = '2° 알코올 생성'; desc = '알데하이드에 CH₃MgBr을 첨가하면 탄소 사슬이 1개 늘어난 2차 알코올이 됩니다.'; }
    else if (sub === 'ketone') { tag = '3° 알코올 생성'; desc = '케톤에 Grignard 시약을 첨가하면 3차 알코올이 형성됩니다.'; }
    else if (sub === 'ester' || sub === 'acyl') { tag = '3° 알코올 (2당량 첨가)'; desc = '첫 당량이 케톤 중간체를 만들고 두 번째 당량이 즉시 첨가되어 동일한 R기가 2개 붙은 3차 알코올을 줍니다.'; }
    else { tag = '산-염기 반응 (CH₄ 가스 발생)'; desc = '카복실산의 산성 양성자(-COOH)가 Grignard 시약을 즉시 파괴합니다.'; }
    type = '탄소-탄소 결합 형성 (Grignard 첨가)';
    tip = '카복실산은 Grignard 시약과 직접 반응하지 못하므로 먼저 에스터로 바꾼 뒤 반응시켜야 합니다.';
  } else if (reag === 'pcc') {
    tag = sub === 'aldehyde' ? '반응 느림/없음 (무수 조건)' : '산화 안 됨';
    desc = '무수 조건의 PCC는 1차 알코올을 알데하이드에서 멈추게 하는 산화제입니다.';
    type = '무수 크로뮴 산화 (PCC)'; tip = '1차 알코올 → 알데하이드 합성의 표준 시약입니다.';
  } else if (reag === 'jones') {
    tag = sub === 'aldehyde' ? '카복실산 (R–COOH) 산화' : '산화 안 됨';
    desc = sub === 'aldehyde' ? '수용액 산성 조건의 Jones 시약은 알데하이드를 카복실산까지 완전히 산화합니다.' : '케톤과 카복실산 유도체는 더 이상 산화되지 않습니다.';
    type = '강력한 수용액 산화 (Jones)'; tip = '알데하이드를 카복실산으로 바꿀 때 매우 빠르게 진행됩니다.';
  } else if (reag === 'aldol') {
    tag = (sub === 'aldehyde' || sub === 'ketone') ? 'β-하이드록시 카보닐 / 엔온' : 'Claisen 축합 조건 필요';
    desc = 'α-수소가 있는 알데하이드/케톤이 염기 조건에서 엔올레이트를 형성해 친핵성 알돌 첨가를 일으킵니다.';
    type = 'α-치환 및 축합 (Aldol)'; tip = '가열하면 탈수(E1cb)가 일어나 공액 α,β-불포화 카보닐 화합물이 됩니다.';
  } else {
    tag = sub === 'ester' ? 'β-케토 에스터 (Claisen 축합)' : '에스터 기질 전용 반응';
    desc = '에스터 엔올레이트가 다른 에스터 분자를 아실 치환하여 β-케토 에스터를 생성합니다.';
    type = '에스터 엔올레이트 축합 (Claisen)'; tip = '생성물의 pKa(~11)가 알코올(~16)보다 낮아 마지막 산-염기 단계가 평형을 구동합니다.';
  }

  document.getElementById('carbType').textContent = type;
  document.getElementById('carbProductTag').textContent = tag;
  document.getElementById('carbDesc').textContent = desc;
  document.getElementById('carbMechTip').innerHTML = `<strong>메커니즘 포인트:</strong> ${tip}`;

  const subLabels = { aldehyde: '알데하이드 (R–CHO)', ketone: '케톤 (R₂C=O)', acid: '카복실산 (R–COOH)', ester: '에스터 (R–COOR′)', acyl: '산염화물 (R–COCl)' };
  const reagLabel = document.getElementById('carbReagent').selectedOptions[0].text.split('(')[0].trim();

  document.getElementById('carbSvg').innerHTML = `
        <rect x="25" y="55" width="185" height="105" rx="16" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2" />
        <text x="117" y="85" text-anchor="middle" font-size="10.5" font-weight="700" fill="#64748B">출발 카보닐</text>
        <text x="117" y="118" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0F172A">${subLabels[sub]}</text>

        <line x1="225" y1="108" x2="395" y2="108" stroke="#D97706" stroke-width="3" />
        <polygon points="402,108 388,101 388,115" fill="#D97706" />
        <text x="310" y="88" text-anchor="middle" font-size="11.5" font-weight="800" fill="#B45309">${reagLabel}</text>

        <rect x="415" y="55" width="200" height="105" rx="16" fill="#FFFFFF" stroke="#0F766E" stroke-width="2.2" />
        <text x="515" y="85" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0F766E">최종 결과</text>
        <text x="515" y="118" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0F172A">${tag}</text>
      `;
}

export { updateAlkene, updateEAS, updateCarbonyl };
