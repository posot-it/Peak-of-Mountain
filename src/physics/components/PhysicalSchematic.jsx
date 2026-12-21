import { Icon } from './Icon.jsx';

// 도식 위 제목과 재생/정지 버튼.
// PhysicalSchematic 안에서 정의하면 애니메이션으로 다시 그릴 때마다(40ms) 버튼이 새로 만들어져 클릭이 먹지 않아 밖으로 뺐습니다.
const SchematicHeader = ({ tag, title, btnText, isPlaying, setIsPlaying }) => (
  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
    <div>
      <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700">{tag}</span>
      <h3 className="text-sm sm:text-base font-bold text-slate-900 mt-0.5">{title}</h3>
    </div>
    <button
      onClick={() => setIsPlaying(!isPlaying)}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 transition-colors"
    >
      <Icon name={isPlaying ? "pause" : "play"} className="w-3.5 h-3.5 text-teal-700" />
      {btnText}
    </button>
  </div>
);

/* ---------------- 고도화된 8개 단원 실험 상황 물리 도식 컴포넌트 ---------------- */
function PhysicalSchematic({ moduleId, isPlaying, setIsPlaying, tick, p }) {

  /* 1A: 카르노 피스톤 열기관 */
  if (moduleId === "1A") {
    return null;
  }

  /* 1B: 반데르발스 실제 기체 */
  if (moduleId === "1B") {
    const { vdwT, vdwVm, Tc, a, b, zFactor, chamberWidth } = p;
    const isCoexist = vdwT < Tc && vdwVm < 0.24;
    const liquidHeight = isCoexist ? Math.min(34, (0.24 - vdwVm) * 180) : 0;
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-5">
        <SchematicHeader
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
          tag="실험 상황 물리 도식 · 실제 기체 배제부피(b) · 분자간 인력(a) · 액화 상전이"
          title={isCoexist ? `임계점 이하 압축 (T < T_c): 기액 공존 및 액적 응축 발생` : `단일 유체상: 배제부피(b)와 인력(a)의 경쟁 (Z = ${zFactor.toFixed(3)})`}
          btnText={isPlaying ? "분자 모션 정지" : "분자 모션 재생"}
        />
        <svg viewBox="0 0 600 158" className="w-full h-auto bg-slate-50 rounded-lg border border-slate-200/80">
          {/* 압축 실린더 */}
          <rect x="22" y="20" width="352" height="118" rx="4" fill="#FFFFFF" stroke="#334155" strokeWidth="2.2" />
          {/* 배제 부피 b 구역 */}
          <rect x="24" y="22" width="32" height="114" fill="#E2E8F0" />
          <line x1="56" y1="22" x2="56" y2="136" stroke="#94A3B8" strokeDasharray="3 2" />
          <text x="40" y="79" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#334155" transform="rotate(-90 40 79)">배제부피 nb</text>

          {/* 기체 영역 */}
          <rect x="56" y="22" width={chamberWidth} height="114" fill={isCoexist ? "#F0F9FF" : "#F0FDFA"} />

          {/* 임계점 이하 응축 액체층 */}
          {liquidHeight > 2 && (
            <g>
              <rect x="56" y={136 - liquidHeight} width={chamberWidth} height={liquidHeight} fill="#0284C7" fillOpacity="0.28" />
              <line x1="56" y1={136 - liquidHeight} x2={56 + chamberWidth} y2={136 - liquidHeight} stroke="#0284C7" strokeWidth="1.5" />
              <text x={56 + chamberWidth / 2} y={132} textAnchor="middle" fontSize="9" fontWeight="700" fill="#0369A1">응축 액체상</text>
            </g>
          )}

          {/* 탄성 반사 분자 및 인력 점선 */}
          {(() => {
            const pts = Array.from({ length: 8 }, (_, i) => {
              const mx = 68 + Math.abs(Math.sin(tick * 0.055 + i * 1.4)) * Math.max(18, chamberWidth - 26);
              const my = 34 + Math.abs(Math.cos(tick * 0.065 + i * 2.1)) * Math.max(25, 88 - liquidHeight);
              return { mx, my };
            });
            return (
              <g>
                {pts.map((pt, i) =>
                  pts.slice(i + 1).map((qt, j) => {
                    const d = Math.hypot(pt.mx - qt.mx, pt.my - qt.my);
                    return d < 72 ? (
                      <line key={`${i}-${j}`} x1={pt.mx} y1={pt.my} x2={qt.mx} y2={qt.my}
                        stroke="#0F766E" strokeWidth="1.2" strokeDasharray="2.5 2.5" opacity="0.65" />
                    ) : null;
                  })
                )}
                {pts.map((pt, i) => (
                  <circle key={i} cx={pt.mx} cy={pt.my} r="6.5" fill="#0F766E" stroke="#FFFFFF" strokeWidth="1.5" />
                ))}
              </g>
            );
          })()}

          {/* 피스톤 */}
          <rect x={56 + chamberWidth} y="22" width="14" height="114" fill="#475569" />

          {/* 우측 요약 카드 */}
          <g transform="translate(390, 20)">
            <rect x="0" y="0" width="192" height="118" rx="8" fill="#FFFFFF" stroke="#CBD5E1" />
            <text x="12" y="21" fontSize="10.5" fontWeight="700" fill="#0F172A">분자간 상호작용 진단</text>
            <text x="12" y="41" fontSize="10.5" fill="#334155" className="font-mono-num">임계온도 T_c = {Tc.toFixed(1)} K</text>
            <text x="12" y="59" fontSize="10.5" fill="#DC2626" className="font-mono-num">인력 감압 -a/V_m² = -{(a / (vdwVm * vdwVm)).toFixed(1)} bar</text>
            <text x="12" y="77" fontSize="10.5" fill="#0F766E" fontWeight="700" className="font-mono-num">압축인자 Z = {zFactor.toFixed(3)}</text>
            <text x="12" y="98" fontSize="9.5" fill="#64748B">
              {zFactor < 1 ? "Z < 1 : 인력 우세 (이상기체보다 압축 용이)" : "Z > 1 : 배제부피(b) 반발 우세"}
            </text>
          </g>
        </svg>
      </div>
    );
  }

  /* 2A: 맥스웰-볼츠만 속도 분포 */
  if (moduleId === "2A") {
    const { mbT, mbM, vBarrier, fracAbove, vp, vavg, vrms } = p;
    const speedScale = Math.sqrt(mbT / 300) * Math.sqrt(28 / mbM);
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-5">
        <SchematicHeader
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
          tag="실험 상황 물리 도식 · 열운동 속력 분포와 활성화 장벽 유효 충돌"
          title={`온도 ${mbT} K · 몰질량 ${mbM} g/mol — 반응 장벽(v ≥ ${vBarrier} m/s) 돌파 분율 ${(fracAbove * 100).toFixed(1)}%`}
          btnText={isPlaying ? "입자 정지" : "입자 재생"}
        />
        <svg viewBox="0 0 600 152" className="w-full h-auto bg-slate-50 rounded-lg border border-slate-200/80">
          {/* 열조 챔버 */}
          <rect x="20" y="18" width="352" height="116" rx="8" fill="#FFFFFF"
            stroke={mbT > 600 ? "#F97316" : mbT < 220 ? "#0284C7" : "#64748B"} strokeWidth="2.2" />

          {/* 활성화 에너지 장벽 게이트 */}
          <rect x="268" y="20" width="102" height="112" fill="#FEF3C7" fillOpacity="0.45" />
          <line x1="268" y1="20" x2="268" y2="132" stroke="#D97706" strokeWidth="2" strokeDasharray="4 3" />
          <text x="319" y="34" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#B45309">장벽 돌파 구역</text>
          <text x="319" y="47" textAnchor="middle" fontSize="9" fill="#92400E">v ≥ {vBarrier} m/s</text>

          {/* 다양한 속력 등급의 탄성 반사 분자 */}
          {[0.45, 0.7, 0.9, 1.0, 1.15, 1.35, 1.6, 1.9, 2.25, 2.6].map((factor, i) => {
            const actualV = factor * 430 * speedScale;
            const isFast = actualV >= vBarrier;
            const freq = 0.035 * factor * speedScale;
            const px = 32 + Math.abs(Math.sin(tick * freq + i * 1.1)) * 326;
            const py = 32 + Math.abs(Math.cos(tick * (freq * 1.2) + i * 1.7)) * 88;
            const dir = Math.cos(tick * freq + i * 1.1) >= 0 ? 1 : -1;
            return (
              <g key={i}>
                <line x1={px} y1={py} x2={px + dir * Math.min(20, factor * 7 * speedScale)} y2={py}
                  stroke={isFast ? "#D97706" : "#0F766E"} strokeWidth="1.8" />
                <circle cx={px} cy={py} r={isFast ? "5.2" : "4.2"}
                  fill={isFast ? "#D97706" : "#0F766E"} stroke="#FFFFFF" strokeWidth="1.2" />
              </g>
            );
          })}

          <g transform="translate(388, 18)">
            <rect x="0" y="0" width="194" height="116" rx="8" fill="#FFFFFF" stroke="#CBD5E1" />
            <text x="12" y="21" fontSize="10.5" fontWeight="700" fill="#0F172A">특성 속력 3종 비교</text>
            <text x="12" y="42" fontSize="10.5" fill="#0F766E" className="font-mono-num">최빈 v_p = {vp.toFixed(0)} m/s</text>
            <text x="12" y="60" fontSize="10.5" fill="#0284C7" className="font-mono-num">평균 v_avg = {vavg.toFixed(0)} m/s</text>
            <text x="12" y="78" fontSize="10.5" fill="#7C3AED" className="font-mono-num">제곱평균 v_rms = {vrms.toFixed(0)} m/s</text>
            <text x="12" y="99" fontSize="9.5" fill="#64748B">고정 비율 1 : 1.128 : 1.225</text>
          </g>
        </svg>
      </div>
    );
  }

  /* 2B: 연속 반응 속도론 */
  if (moduleId === "2B") {
    const { k1, k2, activeT, activeCur } = p;
    const nA = Math.round(activeCur.a * 24);
    const nB = Math.round(activeCur.b * 24);
    const stirAngle = Math.sin(tick * 0.25) * 14;
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-5">
        <SchematicHeader
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
          tag="실험 상황 물리 도식 · 등온 교반 반응기 내 화학종 전환 (A → B → C)"
          title={`t = ${activeT.toFixed(1)} s 시점 조성 — [A] ${(activeCur.a * 100).toFixed(0)}% · [B] ${(activeCur.b * 100).toFixed(0)}% · [C] ${(activeCur.c * 100).toFixed(0)}%`}
          btnText={isPlaying ? "시간 정지" : "시간 진행"}
        />
        <svg viewBox="0 0 600 154" className="w-full h-auto bg-slate-50 rounded-lg border border-slate-200/80">
          {/* 반응기 비커 & 용액 메니스커스 */}
          <rect x="22" y="16" width="244" height="122" rx="10" fill="#FFFFFF" stroke="#475569" strokeWidth="2" />
          <rect x="24" y="30" width="240" height="106" rx="8" fill="#F1F5F9" fillOpacity="0.65" />
          <line x1="24" y1="30" x2="264" y2="30" stroke="#94A3B8" strokeWidth="1.5" />

          {/* 24개 분자 조성 */}
          {Array.from({ length: 24 }).map((_, idx) => {
            const col = idx < nA ? "#0F766E" : idx < nA + nB ? "#D97706" : "#4F46E5";
            const cx = 44 + (idx % 6) * 36 + Math.sin(tick * 0.14 + idx) * 4;
            const cy = 44 + Math.floor(idx / 6) * 20 + Math.cos(tick * 0.14 + idx) * 3;
            return <circle key={idx} cx={cx} cy={cy} r="6.2" fill={col} stroke="#FFFFFF" strokeWidth="1.2" />;
          })}

          {/* 마그네틱 교반 바 */}
          <rect x={144 - Math.abs(stirAngle)} y="126" width={Math.max(8, Math.abs(stirAngle) * 2)} height="5" rx="2.5" fill="#334155" />

          {/* 우측 단계별 속도 도식 */}
          <g transform="translate(284, 16)">
            <rect x="0" y="0" width="298" height="122" rx="8" fill="#FFFFFF" stroke="#CBD5E1" />
            <circle cx="44" cy="40" r="15" fill="#CCFBF1" stroke="#0F766E" strokeWidth="2" />
            <text x="44" y="44" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0F766E">A</text>

            <line x1="63" y1="40" x2="117" y2="40" stroke="#0F766E" strokeWidth="2" />
            <polygon points="121,40 113,36 113,44" fill="#0F766E" />
            <text x="92" y="29" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F766E">k₁ = {k1.toFixed(2)}</text>

            <circle cx="142" cy="40" r="15" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
            <text x="142" y="44" textAnchor="middle" fontSize="12" fontWeight="800" fill="#B45309">B</text>

            <line x1="161" y1="40" x2="215" y2="40" stroke="#D97706" strokeWidth="2" />
            <polygon points="219,40 211,36 211,44" fill="#D97706" />
            <text x="190" y="29" textAnchor="middle" fontSize="10" fontWeight="700" fill="#B45309">k₂ = {k2.toFixed(2)}</text>

            <circle cx="240" cy="40" r="15" fill="#E0E7FF" stroke="#4F46E5" strokeWidth="2" />
            <text x="240" y="44" textAnchor="middle" fontSize="12" fontWeight="800" fill="#4338CA">C</text>

            {/* 실시간 조성 막대 */}
            <rect x="24" y="72" width="250" height="10" rx="5" fill="#E2E8F0" />
            <rect x="24" y="72" width={250 * activeCur.a} height="10" rx="3" fill="#0F766E" />
            <rect x={24 + 250 * activeCur.a} y="72" width={250 * activeCur.b} height="10" fill="#D97706" />
            <rect x={24 + 250 * (activeCur.a + activeCur.b)} y="72" width={250 * activeCur.c} height="10" rx="3" fill="#4F46E5" />

            <text x="149" y="104" textAnchor="middle" fontSize="10" fill="#475569">
              {k2 > k1 * 3 ? "k₂ ≫ k₁ : 정류 상태 근사(SSA) 성립 구간" : "중간체 B가 뚜렷하게 축적되는 구간"}
            </text>
          </g>
        </svg>
      </div>
    );
  }

  /* 3A: 1차원 상자 속 입자 */
  if (moduleId === "3A") {
    const { qn, boxL, En_eV, nodes, cosPhase } = p;
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-5">
        <SchematicHeader
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
          tag="실험 상황 물리 도식 · 무한 퍼텐셜 우물 속 정상파와 확률 구름"
          title={`양자수 n = ${qn} · 내부 마디(Node) ${nodes}개 · 고유 에너지 E_${qn} = ${En_eV.toFixed(2)} eV`}
          btnText={isPlaying ? "정상파 정지" : "정상파 진동"}
        />
        <svg viewBox="0 0 600 150" className="w-full h-auto bg-slate-50 rounded-lg border border-slate-200/80">
          <defs>
            <pattern id="wallHatch3A" width="6" height="6" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="6" stroke="#334155" strokeWidth="2.5" />
            </pattern>
          </defs>

          {/* 좌우 무한 퍼텐셜 벽 */}
          <rect x="24" y="16" width="18" height="114" fill="url(#wallHatch3A)" stroke="#1E293B" strokeWidth="1.5" />
          <rect x="356" y="16" width="18" height="114" fill="url(#wallHatch3A)" stroke="#1E293B" strokeWidth="1.5" />
          <line x1="42" y1="130" x2="356" y2="130" stroke="#1E293B" strokeWidth="2" />

          {/* 정적 확률밀도 |ψ_n|^2 음영 */}
          <polygon
            points={[
              "42,130",
              ...Array.from({ length: 90 }, (_, i) => {
                const u = i / 89;
                const x = 42 + u * 314;
                const y = 130 - Math.pow(Math.sin(qn * Math.PI * u), 2) * 95;
                return `${x.toFixed(1)},${y.toFixed(1)}`;
              }),
              "356,130"
            ].join(" ")}
            fill="#4F46E5" fillOpacity="0.14"
          />

          {/* 기준선 및 진동하는 실수 파동함수 Re[Ψ(x,t)] */}
          <line x1="42" y1="74" x2="356" y2="74" stroke="#94A3B8" strokeDasharray="3 3" />
          <polyline
            points={Array.from({ length: 90 }, (_, i) => {
              const u = i / 89;
              const x = 42 + u * 314;
              const y = 74 - Math.sin(qn * Math.PI * u) * cosPhase * 46;
              return `${x.toFixed(1)},${y.toFixed(1)}`;
            }).join(" ")}
            fill="none" stroke="#0F766E" strokeWidth="3"
          />

          {/* 고정 마디(Node) */}
          {Array.from({ length: nodes }, (_, idx) => {
            const nx = 42 + ((idx + 1) / qn) * 314;
            return (
              <g key={idx}>
                <line x1={nx} y1="22" x2={nx} y2="130" stroke="#DC2626" strokeWidth="1" strokeDasharray="2 2" opacity="0.6" />
                <circle cx={nx} cy="74" r="4.5" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1.5" />
              </g>
            );
          })}

          <g transform="translate(390, 16)">
            <rect x="0" y="0" width="192" height="114" rx="8" fill="#FFFFFF" stroke="#CBD5E1" />
            <text x="12" y="21" fontSize="10.5" fontWeight="700" fill="#0F172A">정상파 & 양자화 지표</text>
            <text x="12" y="42" fontSize="10.5" fill="#0F766E" className="font-mono-num">에너지 비 E_n / E₁ = {qn * qn}</text>
            <text x="12" y="60" fontSize="10.5" fill="#334155" className="font-mono-num">드브로이 λ_n = {(2 * boxL / qn).toFixed(2)} nm</text>
            <text x="12" y="78" fontSize="10.5" fill="#DC2626" className="font-mono-num">내부 마디(ψ=0) = {nodes} 개</text>
            <text x="12" y="98" fontSize="9.5" fill="#64748B">보라색 음영: 시간 무관 확률밀도</text>
          </g>
        </svg>
      </div>
    );
  }

  /* 3B: 양자 조화 진동자 */
  if (moduleId === "3B") {
    const { qv, tunnelProb, yTurn, yRange, massCx, psiV } = p;
    const leftTurnX = 198 - (yTurn / yRange) * 136;
    const rightTurnX = 198 + (yTurn / yRange) * 136;
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-5">
        <SchematicHeader
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
          tag="실험 상황 물리 도식 · 분자 신축 진동과 고전적 전환점 바깥 양자 터널링"
          title={`진동 양자수 v = ${qv} · 고전적 금지 영역(|x| > x₀) 양자 터널링 확률 ${(tunnelProb * 100).toFixed(1)}%`}
          btnText={isPlaying ? "진동 정지" : "진동 재생"}
        />
        <svg viewBox="0 0 600 150" className="w-full h-auto bg-slate-50 rounded-lg border border-slate-200/80">
          <rect x="24" y="18" width="348" height="114" rx="6" fill="#FFFFFF" stroke="#CBD5E1" />

          {/* 고전적 금지 영역 (양끝 터널링 구역) */}
          <rect x="25" y="19" width={Math.max(4, leftTurnX - 25)} height="112" fill="#FEF3C7" opacity="0.75" />
          <rect x={rightTurnX} y="19" width={Math.max(4, 371 - rightTurnX)} height="112" fill="#FEF3C7" opacity="0.75" />
          <text x="56" y="33" fontSize="9" fontWeight="700" fill="#B45309">금지 영역</text>
          <text x="340" y="33" textAnchor="end" fontSize="9" fontWeight="700" fill="#B45309">금지 영역</text>

          {/* 배경 양자 확률밀도 |ψ_v(x)|² */}
          <polygon
            points={[
              "25,130",
              ...Array.from({ length: 90 }, (_, i) => {
                const y = -yRange + (2 * yRange * i) / 89;
                const sx = 198 + (y / yRange) * 136;
                const sy = 130 - Math.pow(psiV(y), 2) * 125;
                return `${sx.toFixed(1)},${sy.toFixed(1)}`;
              }),
              "371,130"
            ].join(" ")}
            fill="#0F766E" fillOpacity="0.16"
          />

          {/* 고정벽 + 정밀 용수철 + 환원질량 원자 */}
          <rect x="24" y="46" width="10" height="56" fill="#334155" />
          <polyline
            points={Array.from({ length: 17 }, (_, i) => {
              const sx = 34 + ((massCx - 34) * i) / 16;
              const sy = 74 + (i === 0 || i === 16 ? 0 : (i % 2 === 0 ? -9 : 9));
              return `${sx.toFixed(1)},${sy.toFixed(1)}`;
            }).join(" ")}
            fill="none" stroke="#475569" strokeWidth="2"
          />
          <circle cx={massCx} cy="74" r="13" fill="#0F766E" stroke="#FFFFFF" strokeWidth="2" />
          <text x={massCx} y="78" textAnchor="middle" fontSize="10" fontWeight="800" fill="#FFFFFF">μ</text>

          {/* 고전 전환점 경계선 */}
          <line x1={leftTurnX} y1="20" x2={leftTurnX} y2="130" stroke="#D97706" strokeWidth="1.4" strokeDasharray="3 2" />
          <line x1={rightTurnX} y1="20" x2={rightTurnX} y2="130" stroke="#D97706" strokeWidth="1.4" strokeDasharray="3 2" />

          <g transform="translate(388, 18)">
            <rect x="0" y="0" width="194" height="114" rx="8" fill="#FFFFFF" stroke="#CBD5E1" />
            <text x="12" y="21" fontSize="10.5" fontWeight="700" fill="#0F172A">조화 진동자 진단</text>
            <text x="12" y="42" fontSize="10.5" fill="#0F766E" className="font-mono-num">에너지 E_{qv} = {(qv + 0.5).toFixed(1)} hν</text>
            <text x="12" y="60" fontSize="10.5" fill="#B45309" className="font-mono-num">터널링 확률 = {(tunnelProb * 100).toFixed(1)}%</text>
            <text x="12" y="78" fontSize="10.5" fill="#334155">IR 선택규칙: Δv = ±1</text>
            <text x="12" y="98" fontSize="9.5" fill="#64748B">주황 구역 밖 파동 침투 = 터널링</text>
          </g>
        </svg>
      </div>
    );
  }

  /* 4A: 네른스트 식 & 다니엘 전지 */
  if (moduleId === "4A") {
    const { eCell, dG_kJ, logKeq, isSpontaneous } = p;
    const ePos = isPlaying ? (tick * 3.5) % 190 : 95;
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-5">
        <SchematicHeader
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
          tag="실험 상황 물리 도식 · 갈바니 전지 (Zn | Zn²⁺ || Cu²⁺ | Cu, n = 2)"
          title={isSpontaneous ? `자발적 전지 방전 진행 (E_cell = +${eCell.toFixed(3)} V, Δ_rG = ${dG_kJ.toFixed(1)} kJ/mol)` : `비자발적 역전위 상태 (E_cell = ${eCell.toFixed(3)} V, Δ_rG ≥ 0)`}
          btnText={isPlaying ? "전자 이동 정지" : "전자 이동 재생"}
        />
        <svg viewBox="0 0 600 160" className="w-full h-auto bg-slate-50 rounded-lg border border-slate-200/80">
          {/* 좌측 Zn 반쪽전지 */}
          <rect x="24" y="48" width="126" height="96" rx="8" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.8" />
          <rect x="26" y="64" width="122" height="78" rx="6" fill="#F1F5F9" />
          <rect x="64" y="34" width="20" height="92" rx="2" fill="#64748B" />
          <text x="74" y="84" textAnchor="middle" fontSize="10" fontWeight="800" fill="#FFFFFF">Zn</text>
          <text x="87" y="137" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#334155">산화전극 (-)</text>
          {isSpontaneous && (
            <circle cx={92 + (tick % 30) * 0.8} cy="92" r="4" fill="#64748B" opacity={1 - (tick % 30) / 30} />
          )}

          {/* 우측 Cu 반쪽전지 */}
          <rect x="234" y="48" width="126" height="96" rx="8" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.8" />
          <rect x="236" y="64" width="122" height="78" rx="6" fill="#E0F2FE" />
          <rect x="300" y="34" width="20" height="92" rx="2" fill="#B45309" />
          <text x="310" y="84" textAnchor="middle" fontSize="10" fontWeight="800" fill="#FFFFFF">Cu</text>
          <text x="297" y="137" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#78350F">환원전극 (+)</text>

          {/* U자형 염다리 */}
          <path d="M 128 76 L 128 44 L 256 44 L 256 76" fill="none" stroke="#CBD5E1" strokeWidth="14" strokeLinecap="round" />
          <path d="M 128 76 L 128 44 L 256 44 L 256 76" fill="none" stroke="#F8FAFC" strokeWidth="10" strokeLinecap="round" />
          <text x="192" y="47" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#475569">염다리 (NO₃⁻ ← | → K⁺)</text>

          {/* 외부 도선 & 디지털 전압계 */}
          <polyline points="74,34 74,14 310,14 310,34" fill="none" stroke="#334155" strokeWidth="2.2" />
          <rect x="154" y="4" width="76" height="20" rx="10" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2" />
          <text x="192" y="18" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0F766E" className="font-mono-num">
            {eCell.toFixed(2)} V
          </text>

          {isSpontaneous && (
            <g>
              <circle cx={96 + ePos} cy="14" r="5" fill="#D97706" />
              <text x={96 + ePos} y="29" textAnchor="middle" fontSize="9" fontWeight="800" fill="#B45309">e⁻ →</text>
            </g>
          )}

          <g transform="translate(378, 22)">
            <rect x="0" y="0" width="204" height="122" rx="8" fill="#FFFFFF" stroke="#CBD5E1" />
            <text x="12" y="21" fontSize="10.5" fontWeight="700" fill="#0F172A">열역학 구동력 & 평형</text>
            <text x="12" y="42" fontSize="10.5" fill="#0F766E" fontWeight="700" className="font-mono-num">E_cell = {eCell.toFixed(3)} V</text>
            <text x="12" y="61" fontSize="10.5" fill="#4F46E5" className="font-mono-num">Δ_rG = {dG_kJ.toFixed(1)} kJ/mol</text>
            <text x="12" y="80" fontSize="10.5" fill="#334155" className="font-mono-num">평형상수 log₁₀ K = {logKeq.toFixed(1)}</text>
            <text x="12" y="101" fontSize="9.5" fill="#64748B">Q → K 접근 시 E_cell → 0 V 방전</text>
          </g>
        </svg>
      </div>
    );
  }

  /* 4B: 버틀러-볼머 & 타펠 동역학 */
  const { eta, alpha, ja, jc, jNet, tafelSlopeA, tafelSlopeC } = p;
  const shift = isPlaying ? (tick * 2.2) % 44 : 22;
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5">
      <SchematicHeader
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
        tag="실험 상황 물리 도식 · 전극–전해질 전기이중층 계면 전하 이동 동역학"
        title={`과전압 η = ${eta >= 0 ? `+${(eta * 1000).toFixed(0)}` : (eta * 1000).toFixed(0)} mV → 순전류 밀도 j = ${jNet.toFixed(2)} mA/cm²`}
        btnText={isPlaying ? "계면 모션 정지" : "계면 모션 재생"}
      />
      <svg viewBox="0 0 600 152" className="w-full h-auto bg-slate-50 rounded-lg border border-slate-200/80">
        {/* 금속 전극 */}
        <rect x="22" y="16" width="102" height="120" rx="6" fill="#334155" />
        <text x="73" y="72" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF">금속 전극</text>
        <text x="73" y="89" textAnchor="middle" fontSize="9.5" fill="#CBD5E1">
          {eta > 0 ? "양극 분극 (+)" : eta < 0 ? "음극 분극 (-)" : "평형 전위"}
        </text>

        {/* 헬름홀츠 이중층(OHP) + 벌크 전해질 */}
        <rect x="124" y="16" width="38" height="120" fill="#FEF3C7" fillOpacity="0.65" />
        <line x1="162" y1="16" x2="162" y2="136" stroke="#D97706" strokeDasharray="3 2" />
        <text x="143" y="29" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#92400E">이중층</text>
        <rect x="162" y="16" width="206" height="120" rx="4" fill="#E0F2FE" fillOpacity="0.55" />
        <text x="315" y="30" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0369A1">전해질 (Ox / Red)</text>

        {/* 산화 전류 흐름 (Red -> Ox + e-) */}
        <g opacity={Math.min(1, 0.25 + ja / 6)}>
          <line x1={210 - shift * 0.6} y1="56" x2={134 - shift * 0.6} y2="56" stroke="#DC2626" strokeWidth="3" />
          <polygon points={`${128 - shift * 0.6},56 ${137 - shift * 0.6},51 ${137 - shift * 0.6},61`} fill="#DC2626" />
          <text x="222" y="60" fontSize="10" fontWeight="700" fill="#DC2626">산화 j_a = +{ja.toFixed(2)}</text>
        </g>

        {/* 환원 전류 흐름 (Ox + e- -> Red) */}
        <g opacity={Math.min(1, 0.25 + Math.abs(jc) / 6)}>
          <line x1={130 + shift * 0.6} y1="98" x2={206 + shift * 0.6} y2="98" stroke="#0284C7" strokeWidth="3" />
          <polygon points={`${212 + shift * 0.6},98 ${203 + shift * 0.6},93 ${203 + shift * 0.6},103`} fill="#0284C7" />
          <text x="222" y="102" fontSize="10" fontWeight="700" fill="#0284C7">환원 j_c = {jc.toFixed(2)}</text>
        </g>

        <g transform="translate(384, 16)">
          <rect x="0" y="0" width="198" height="120" rx="8" fill="#FFFFFF" stroke="#CBD5E1" />
          <text x="12" y="21" fontSize="10.5" fontWeight="700" fill="#0F172A">타펠 동역학 요약</text>
          <text x="12" y="42" fontSize="10.5" fill="#0F766E" fontWeight="700" className="font-mono-num">순전류 j = {jNet.toFixed(2)} mA/cm²</text>
          <text x="12" y="61" fontSize="10.5" fill="#DC2626" className="font-mono-num">양극 타펠 기울기 {tafelSlopeA.toFixed(0)} mV/dec</text>
          <text x="12" y="80" fontSize="10.5" fill="#0284C7" className="font-mono-num">음극 타펠 기울기 {tafelSlopeC.toFixed(0)} mV/dec</text>
          <text x="12" y="100" fontSize="9.5" fill="#64748B">전이계수 α = {alpha.toFixed(2)} (에너지 장벽 대칭도)</text>
        </g>
      </svg>
    </div>
  );
}

export { PhysicalSchematic };
