import { useState, useEffect } from 'react';
import { GAS_PRESETS_VDW, GAS_PRESETS_MB } from '../data/presets.js';
import { Icon } from './Icon.jsx';
import { PhysicalSchematic } from './PhysicalSchematic.jsx';

/* ---------------- 8개 모듈 상세 시뮬레이터 & 물리 도식 ---------------- */
function ModuleLab({ moduleId, hideResults }) {
  // 공통 애니메이션 프레임 상태
  const [isPlaying, setIsPlaying] = useState(true);
  const [tick, setTick] = useState(0);
  const [carnotSubTab, setCarnotSubTab] = useState("PV");
  const [vdwGas, setVdwGas] = useState("CO2");
  const [boxSubTab, setBoxSubTab] = useState("WAVE");

  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(() => {
      setTick((t) => (t + 1) % 3600);
    }, 40);
    return () => clearInterval(id);
  }, [isPlaying]);

  // 단원을 바꾸면 모션은 다시 재생 상태로 시작합니다. (다른 단원에서 멈춘 상태가 이어지지 않도록)
  useEffect(() => {
    setIsPlaying(true);
  }, [moduleId]);

  // 1A 상태: 카르노
  const [th, setTh] = useState(600);
  const [tc, setTc] = useState(300);
  const [vRatio, setVRatio] = useState(2.5);

  // 1B 상태: 반데르발스 (CO2 기준 조절)
  const [vdwT, setVdwT] = useState(290);
  const [vdwVm, setVdwVm] = useState(0.18);
  const [vdwSubTab, setVdwSubTab] = useState("PV"); // PV | Z

  // 2A 상태: 맥스웰-볼츠만
  const [mbT, setMbT] = useState(300);
  const [mbM, setMbM] = useState(28); // g/mol (N2)
  const [vBarrier, setVBarrier] = useState(600);

  // 2B 상태: 연속 반응
  const [k1, setK1] = useState(0.45);
  const [k2, setK2] = useState(0.18);
  const [tCursor, setTCursor] = useState(3.2);

  // 3A 상태: 상자 속 입자
  const [qn, setQn] = useState(2);
  const [boxL, setBoxL] = useState(1.0); // nm

  // 3B 상태: 조화 진동자
  const [qv, setQv] = useState(2);
  const [springK, setSpringK] = useState(1.0);

  // 4A 상태: 네른스트 식
  const [e0Cell, setE0Cell] = useState(1.10);
  const [logQ, setLogQ] = useState(0.0);
  const [ecT, setEcT] = useState(298.15);
  const [ecSubTab, setEcSubTab] = useState("E"); // E | G

  // 4B 상태: 버틀러-볼머
  const [j0, setJ0] = useState(1.0); // mA/cm^2
  const [alpha, setAlpha] = useState(0.5);
  const [eta, setEta] = useState(0.12); // V
  const [bvSubTab, setBvSubTab] = useState("BV"); // BV | TAFEL

  // 퀴즈 정답 선택 상태
  const [quizAns, setQuizAns] = useState({});
  const handleSelectQuiz = (idx) => setQuizAns((prev) => ({ ...prev, [moduleId]: idx }));

  /* ================= 1A: 카르노 순환 ================= */
  if (moduleId === "1A") {
    const R = 8.314;
    const gamma = 1.4; // 단원자/이원자 이상기체 근사 (이원자 1.4)
    const eff = 1 - tc / th;
    const qH = R * th * Math.log(vRatio);
    const wNet = eff * qH;
    const qC = qH - wNet;

    // 4꼭짓점 부피/압력 계산 (V1 = 1.0 L 기준)
    const V1 = 1.0;
    const P1 = (R * th) / (V1 * 100); // bar
    const V2 = vRatio;
    const P2 = (R * th) / (V2 * 100);
    const V3 = V2 * Math.pow(th / tc, 1 / (gamma - 1));
    const P3 = (R * tc) / (V3 * 100);
    const V4 = V1 * Math.pow(th / tc, 1 / (gamma - 1));
    const P4 = (R * tc) / (V4 * 100);

    // 애니메이션 위상 (0~100): 0-25 등온팽창, 25-50 단열팽창, 50-75 등온압축, 75-100 단열압축
    const phase = (tick * 0.8) % 100;
    let stage = 1;
    let curV = V1;
    let curP = P1;
    let stageName = "① 등온 팽창 (T_H 일정, 열 Q_H 흡수)";
    let stageColor = "#DC2626";

    if (phase < 25) {
      stage = 1;
      const u = phase / 25;
      curV = V1 + (V2 - V1) * u;
      curP = (R * th) / (curV * 100);
      stageName = "① 등온 팽창 (고온부에서 Q_H 흡수)";
      stageColor = "#DC2626";
    } else if (phase < 50) {
      stage = 2;
      const u = (phase - 25) / 25;
      curV = V2 + (V3 - V2) * u;
      curP = P2 * Math.pow(V2 / curV, gamma);
      stageName = "② 단열 팽창 (열출입 0, 온도 T_H → T_C 하강)";
      stageColor = "#D97706";
    } else if (phase < 75) {
      stage = 3;
      const u = (phase - 50) / 25;
      curV = V3 + (V4 - V3) * u;
      curP = (R * tc) / (curV * 100);
      stageName = "③ 등온 압축 (저온부로 Q_C 방출)";
      stageColor = "#0284C7";
    } else {
      stage = 4;
      const u = (phase - 75) / 25;
      curV = V4 + (V1 - V4) * u;
      curP = P4 * Math.pow(V4 / curV, gamma);
      stageName = "④ 단열 압축 (열출입 0, 온도 T_C → T_H 복귀)";
      stageColor = "#0F766E";
    }

    // 그래프 좌표 매핑
    const maxV = Math.max(V3 * 1.12, 8);
    const maxP = Math.max(P1 * 1.12, 55);
    const mapX = (v) => 55 + ((v - 0.5) / (maxV - 0.5)) * 315;
    const mapY = (p) => 205 - (p / maxP) * 175;

    const buildCurve = (vStart, vEnd, fn) => {
      const pts = [];
      for (let i = 0; i <= 24; i++) {
        const v = vStart + ((vEnd - vStart) * i) / 24;
        pts.push(`${mapX(v).toFixed(1)},${mapY(fn(v)).toFixed(1)}`);
      }
      return pts.join(" ");
    };

    const path12 = buildCurve(V1, V2, (v) => (R * th) / (v * 100));
    const path23 = buildCurve(V2, V3, (v) => P2 * Math.pow(V2 / v, gamma));
    const path34 = buildCurve(V3, V4, (v) => (R * tc) / (v * 100));
    const path41 = buildCurve(V4, V1, (v) => P4 * Math.pow(V4 / v, gamma));
    const polyPts = `${path12} ${path23} ${path34} ${path41}`;

    const pistonX = 95 + Math.min(185, Math.max(15, ((curV - V1) / (V3 - V1)) * 170));

    return (
      <div className="space-y-6">
        {/* 1. 실험 상황 물리 도식 & 실시간 모션 */}
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-teal-700">실험 상황 물리 도식 · 카르노 피스톤 기관</span>
              <h3 className="text-base font-bold text-slate-900 mt-0.5">{stageName}</h3>
            </div>
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700"
            >
              <Icon name={isPlaying ? "pause" : "play"} className="w-3.5 h-3.5" />
              {isPlaying ? "모션 일시정지" : "모션 재생"}
            </button>
          </div>

          <svg viewBox="0 0 560 155" className="w-full h-auto bg-slate-50/70 rounded-lg border border-slate-200/80">
            {/* 좌측 열원 (단계에 따라 고온/저온/단열벽 전환) */}
            <rect x="20" y="25" width="66" height="105" rx="8"
              fill={stage === 1 ? "#FEE2E2" : stage === 3 ? "#E0F2FE" : "#E2E8F0"}
              stroke={stage === 1 ? "#DC2626" : stage === 3 ? "#0284C7" : "#64748B"}
              strokeWidth="2"
            />
            <text x="53" y="65" textAnchor="middle" fontSize="11" fontWeight="700"
              fill={stage === 1 ? "#991B1B" : stage === 3 ? "#075985" : "#334155"}>
              {stage === 1 ? `고온부` : stage === 3 ? `저온부` : `단열벽`}
            </text>
            <text x="53" y="83" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">
              {stage === 1 ? `${th} K` : stage === 3 ? `${tc} K` : `Q = 0`}
            </text>
            <text x="53" y="102" textAnchor="middle" fontSize="9.5" fill="#64748B">
              {stage === 1 ? "열원 접촉" : stage === 3 ? "열원 접촉" : "완전 차단"}
            </text>

            {/* 열 흐름 화살표 */}
            {stage === 1 && (
              <g>
                <line x1="88" y1="78" x2="112" y2="78" stroke="#DC2626" strokeWidth="3" />
                <polygon points="115,78 107,73 107,83" fill="#DC2626" />
                <text x="101" y="65" textAnchor="middle" fontSize="10" fontWeight="700" fill="#DC2626">+Q_H</text>
              </g>
            )}
            {stage === 3 && (
              <g>
                <line x1="115" y1="78" x2="91" y2="78" stroke="#0284C7" strokeWidth="3" />
                <polygon points="88,78 96,73 96,83" fill="#0284C7" />
                <text x="101" y="65" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0284C7">-Q_C</text>
              </g>
            )}

            {/* 실린더 본체 */}
            <rect x="116" y="32" width="230" height="92" fill="none" stroke="#334155" strokeWidth="3" />
            {/* 실린더 내부 기체 영역 */}
            <rect x="118" y="34" width={Math.max(10, pistonX - 118)} height="88"
              fill={stage === 1 ? "#FECACA" : stage === 3 ? "#BAE6FD" : "#CCFBF1"}
              opacity="0.55"
            />
            {/* 기체 입자 모션 */}
            {[0, 1, 2, 3, 4, 5].map((idx) => {
              const span = Math.max(20, pistonX - 130);
              const gx = 126 + ((idx * 37 + tick * (stage <= 2 ? 2.4 : 1.5)) % span);
              const gy = 46 + ((idx * 29 + tick * 1.9) % 66);
              return <circle key={idx} cx={gx} cy={gy} r="3.5" fill={stageColor} />;
            })}

            {/* 피스톤 헤드 & 로드 */}
            <rect x={pistonX} y="34" width="14" height="88" rx="2" fill="#475569" />
            <rect x={pistonX + 14} y="73" width={365 - pistonX} height="10" fill="#94A3B8" />

            {/* 일(Work) 방향 화살표 */}
            <g transform="translate(390, 42)">
              <rect x="0" y="0" width="150" height="72" rx="8" fill="#FFFFFF" stroke="#CBD5E1" />
              <text x="12" y="21" fontSize="10.5" fontWeight="700" fill="#0F172A">실시간 상태량</text>
              <text x="12" y="39" fontSize="11" fill="#334155" className="font-mono-num">
                부피 V = {curV.toFixed(2)} L
              </text>
              <text x="12" y="55" fontSize="11" fill="#334155" className="font-mono-num">
                압력 P = {curP.toFixed(1)} bar
              </text>
            </g>
          </svg>
        </div>

        {/* 2. 변수 조절 + 실시간 PV 선도 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <h4 className="text-sm font-bold text-slate-900">조작 변수 (1 mol 이상기체 기준)</h4>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-600 font-medium">고온 열원 온도 (T_H)</span>
                <span className="font-mono-num font-bold text-rose-600">{th} K</span>
              </div>
              <input type="range" min="400" max="900" step="10" value={th}
                onChange={(e) => setTh(Math.max(Number(e.target.value), tc + 50))} className="w-full" />
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-600 font-medium">저온 열원 온도 (T_C)</span>
                <span className="font-mono-num font-bold text-sky-600">{tc} K</span>
              </div>
              <input type="range" min="150" max="500" step="10" value={tc}
                onChange={(e) => setTc(Math.min(Number(e.target.value), th - 50))} className="w-full" />
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-600 font-medium">등온 팽창 부피비 (V₂ / V₁)</span>
                <span className="font-mono-num font-bold text-teal-700">{vRatio.toFixed(1)} 배</span>
              </div>
              <input type="range" min="1.5" max="4.0" step="0.1" value={vRatio}
                onChange={(e) => setVRatio(Number(e.target.value))} className="w-full" />
            </div>

            <div className="pt-2 border-t border-slate-100 grid grid-cols-3 gap-2 text-center">
              <div className="bg-slate-50 rounded-lg p-2">
                <div className="text-[11px] text-slate-500">열효율 (η)</div>
                <div className={`font-mono-num text-sm font-bold text-teal-700 mt-0.5 ${hideResults ? "blur-sm select-none" : ""}`}>
                  {(eff * 100).toFixed(1)}%
                </div>
              </div>
              <div className="bg-slate-50 rounded-lg p-2">
                <div className="text-[11px] text-slate-500">흡수열 (Q_H)</div>
                <div className={`font-mono-num text-sm font-bold text-slate-800 mt-0.5 ${hideResults ? "blur-sm select-none" : ""}`}>
                  {(qH / 1000).toFixed(2)} kJ
                </div>
              </div>
              <div className="bg-slate-50 rounded-lg p-2">
                <div className="text-[11px] text-slate-500">알짜일 (|W|)</div>
                <div className={`font-mono-num text-sm font-bold text-amber-700 mt-0.5 ${hideResults ? "blur-sm select-none" : ""}`}>
                  {(wNet / 1000).toFixed(2)} kJ
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5">
           <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-bold text-slate-900">
                {carnotSubTab === "PV" ? "카르노 순환 P–V 다이어그램" : "카르노 순환 T–S (온도–엔트로피) 선도"}
              </span>
              <div className="inline-flex rounded-lg border border-slate-200 p-0.5 bg-slate-50 text-xs">
                <button
                  onClick={() => setCarnotSubTab("PV")}
                  className={`px-2.5 py-1 rounded-md font-medium ${carnotSubTab === "PV" ? "bg-white text-teal-700 shadow-sm" : "text-slate-600"}`}
                >
                  P–V 선도
                </button>
                <button
                  onClick={() => setCarnotSubTab("TS")}
                  className={`px-2.5 py-1 rounded-md font-medium ${carnotSubTab === "TS" ? "bg-white text-teal-700 shadow-sm" : "text-slate-600"}`}
                >
                  T–S 선도
                </button>
              </div>
            </div>
            
            <svg viewBox="0 0 400 235" className="w-full h-auto">
              <line x1="55" y1="205" x2="375" y2="205" stroke="#94A3B8" strokeWidth="1.5" />
              <line x1="55" y1="25" x2="55" y2="205" stroke="#94A3B8" strokeWidth="1.5" />
              {carnotSubTab === "PV" ? (
                <>
                  <text x="215" y="227" textAnchor="middle" fontSize="11" fill="#475569">부피 V (L)</text>
                  <text x="18" y="115" textAnchor="middle" fontSize="11" fill="#475569" transform="rotate(-90 18 115)">압력 P (bar)</text>
                  <polygon points={polyPts} fill="#0F766E" fillOpacity="0.12" />
                  <polyline points={path12} fill="none" stroke="#DC2626" strokeWidth="2.5" />
                  <polyline points={path23} fill="none" stroke="#D97706" strokeWidth="2.5" strokeDasharray="4 2" />
                  <polyline points={path34} fill="none" stroke="#0284C7" strokeWidth="2.5" />
                  <polyline points={path41} fill="none" stroke="#0F766E" strokeWidth="2.5" strokeDasharray="4 2" />
                  {[
                    { v: V1, p: P1, label: "1" }, { v: V2, p: P2, label: "2" },
                    { v: V3, p: P3, label: "3" }, { v: V4, p: P4, label: "4" }
                  ].map((pt) => (
                    <g key={pt.label}>
                      <circle cx={mapX(pt.v)} cy={mapY(pt.p)} r="3.5" fill="#0F172A" />
                      <text x={mapX(pt.v) + 5} y={mapY(pt.p) - 5} fontSize="10.5" fontWeight="700" fill="#0F172A">{pt.label}</text>
                    </g>
                  ))}
                  <circle cx={mapX(curV)} cy={mapY(curP)} r="6" fill={stageColor} stroke="#FFFFFF" strokeWidth="2" />
                </>
              ) : (
                (() => {
                  const dS = R * Math.log(vRatio);
                  const xL = 110, xR = 110 + Math.min(220, dS * 18);
                  const yH = 205 - (th / 950) * 170;
                  const yC = 205 - (tc / 950) * 170;
                  return (
                    <>
                      <text x="215" y="227" textAnchor="middle" fontSize="11" fill="#475569">엔트로피 S (J/K)</text>
                      <text x="18" y="115" textAnchor="middle" fontSize="11" fill="#475569" transform="rotate(-90 18 115)">절대온도 T (K)</text>
                      <rect x={xL} y={yH} width={xR - xL} height={yC - yH} fill="#0F766E" fillOpacity="0.14" stroke="#0F766E" strokeWidth="2.2" />
                      <line x1={xL} y1={yH} x2={xR} y2={yH} stroke="#DC2626" strokeWidth="3" />
                      <line x1={xL} y1={yC} x2={xR} y2={yC} stroke="#0284C7" strokeWidth="3" />
                      <text x={(xL + xR) / 2} y={yH - 7} textAnchor="middle" fontSize="10" fontWeight="700" fill="#DC2626">1→2 등온 (T_H = {th} K, ΔS = +{dS.toFixed(2)} J/K)</text>
                      <text x={(xL + xR) / 2} y={yC + 14} textAnchor="middle" fontSize="10" fontWeight="700" fill="#0284C7">3→4 등온 (T_C = {tc} K, ΔS = -{dS.toFixed(2)} J/K)</text>
                      <text x={(xL + xR) / 2} y={(yH + yC) / 2 + 4} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0F766E">직사각형 면적 = ∮TdS = |W_net|</text>
                    </>
                  );
                })()
              )}
            </svg>
            <div className="flex flex-wrap gap-3 text-[11px] text-slate-600 mt-1">
              <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-rose-600 inline-block"></span>1→2 등온 팽창 (T_H)</span>
              <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-amber-600 inline-block"></span>2→3 단열 팽창</span>
              <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-sky-600 inline-block"></span>3→4 등온 압축 (T_C)</span>
              <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-teal-700 inline-block"></span>4→1 단열 압축</span>
            </div>
          </div>
        </div>

        {/* 3. 공식·3단계 수치 계산 + 그래프 해석 가이드 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-teal-800 font-bold text-sm">
              <Icon name="calc" className="w-4 h-4" /> 지배 공식 및 3단계 실시간 수치 대입
            </div>
            <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3 font-mono-num text-xs text-slate-800">
              η = 1 - (T_C / T_H), &nbsp; Q_H = nRT_H ln(V₂/V₁), &nbsp; |W_net| = η · Q_H
            </div>
            <ol className={`space-y-2 text-xs text-slate-700 leading-relaxed ${hideResults ? "blur-sm select-none" : ""}`}>
              <li><strong className="text-slate-900">1단계 (열효율 계산):</strong> η = 1 - ({tc} K / {th} K) = <strong>{(eff * 100).toFixed(2)}%</strong></li>
              <li><strong className="text-slate-900">2단계 (고온 등온 흡수열):</strong> Q_H = 1 × 8.314 × {th} × ln({vRatio.toFixed(1)}) = <strong>{(qH / 1000).toFixed(3)} kJ</strong></li>
              <li><strong className="text-slate-900">3단계 (순환 알짜 일):</strong> |W_net| = {eff.toFixed(3)} × {(qH / 1000).toFixed(3)} kJ = <strong>{(wNet / 1000).toFixed(3)} kJ</strong></li>
            </ol>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
              <Icon name="chart" className="w-4 h-4 text-teal-700" /> 그래프 핵심 독해법
            </div>
            <ul className="space-y-2 text-xs text-slate-700 leading-relaxed">
              <li><strong>곡선 기울기 비교:</strong> 단열 곡선(PV^γ = 일정)은 온도가 함께 하강하므로 등온 곡선(PV = 일정)보다 항상 가파르게 떨어집니다.</li>
              <li><strong>폐곡선 내부 면적:</strong> 시계 방향 순환에서 둘러싸인 내부 면적 ∮PdV는 열기관이 외부에 한 알짜 일(|W_net|)과 같습니다.</li>
              <li><strong>효율 한계 조건:</strong> 열효율 η는 작동 기체의 종류나 부피비와 무관하며 오직 두 열원의 절대온도 비(T_C / T_H)로만 결정됩니다.</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  /* ================= 1B: 반데르발스 상태방정식 ================= */
  if (moduleId === "1B") {
    // CO2 파라미터: a = 3.640 L^2 bar / mol^2, b = 0.04267 L/mol
    const { a, b } = GAS_PRESETS_VDW[vdwGas];
    const R = 0.083145; // L bar / (K mol)
    const Tc = (8 * a) / (27 * R * b); // ~ 304.2 K
    const Pc = a / (27 * b * b); // ~ 73.8 bar

    const pVdw = (R * vdwT) / (vdwVm - b) - a / (vdwVm * vdwVm);
    const pIdeal = (R * vdwT) / vdwVm;
    const zFactor = (pVdw * vdwVm) / (R * vdwT);

    // 그래프 곡선 생성
    const vmMin = 0.065;
    const vmMax = 0.65;
    const mapX = (vm) => 55 + ((vm - vmMin) / (vmMax - vmMin)) * 315;
    const mapYP = (p) => 205 - (Math.min(140, Math.max(0, p)) / 140) * 175;
    const mapYZ = (z) => 205 - (Math.min(1.6, Math.max(0.2, z)) - 0.2) / 1.4 * 175;

    const vdwPts = [];
    const idealPts = [];
    const critPts = [];
    const zPts = [];

    for (let i = 0; i <= 70; i++) {
      const vm = vmMin + ((vmMax - vmMin) * i) / 70;
      const pv = (R * vdwT) / (vm - b) - a / (vm * vm);
      const pi = (R * vdwT) / vm;
      const pc = (R * Tc) / (vm - b) - a / (vm * vm);
      const zv = (pv * vm) / (R * vdwT);

      vdwPts.push(`${mapX(vm).toFixed(1)},${mapYP(pv).toFixed(1)}`);
      idealPts.push(`${mapX(vm).toFixed(1)},${mapYP(pi).toFixed(1)}`);
      critPts.push(`${mapX(vm).toFixed(1)},${mapYP(pc).toFixed(1)}`);
      zPts.push(`${mapX(vm).toFixed(1)},${mapYZ(zv).toFixed(1)}`);
    }

    const isSubCritical = vdwT < Tc && vdwVm < 0.25;
    const chamberWidth = 70 + ((vdwVm - vmMin) / (vmMax - vmMin)) * 210;

    return (
      <div className="space-y-6">
        {/* 1. 실험 상황 물리 도식 & 모션 */}
        <PhysicalSchematic
          moduleId="1B"
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
          tick={tick}
          p={{ vdwT, vdwVm, Tc, a, b, zFactor, chamberWidth }}
        />

          

        {/* 2. 슬라이더 + PV / Z 전환 그래프 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <h4 className="text-sm font-bold text-slate-900">실제 기체 선택 및 상태 변수 조절</h4>
            <div className="flex flex-wrap gap-1.5">
              {Object.entries(GAS_PRESETS_VDW).map(([key, info]) => (
                <button
                  key={key}
                  onClick={() => setVdwGas(key)}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold border transition-colors ${
                        vdwGas === key ? "bg-teal-700 text-white border-teal-700" : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                      }`}
                >
                  {info.label}
                </button>
              ))}
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-600 font-medium">절대 온도 (T) [T_c = 304.2 K]</span>
                <span className="font-mono-num font-bold text-teal-700">{vdwT} K</span>
              </div>
              <input type="range" min="250" max="420" step="2" value={vdwT}
                onChange={(e) => setVdwT(Number(e.target.value))} className="w-full" />
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-600 font-medium">몰부피 (V_m)</span>
                <span className="font-mono-num font-bold text-slate-800">{vdwVm.toFixed(3)} L/mol</span>
              </div>
              <input type="range" min="0.07" max="0.60" step="0.005" value={vdwVm}
                onChange={(e) => setVdwVm(Number(e.target.value))} className="w-full" />
            </div>

            <div className="pt-2 border-t border-slate-100 grid grid-cols-3 gap-2 text-center">
              <div className="bg-slate-50 rounded-lg p-2">
                <div className="text-[11px] text-slate-500">실제 압력 P</div>
                <div className={`font-mono-num text-sm font-bold text-teal-700 mt-0.5 ${hideResults ? "blur-sm select-none" : ""}`}>
                  {pVdw.toFixed(1)} bar
                </div>
              </div>
              <div className="bg-slate-50 rounded-lg p-2">
                <div className="text-[11px] text-slate-500">이상 압력 P_id</div>
                <div className={`font-mono-num text-sm font-bold text-slate-700 mt-0.5 ${hideResults ? "blur-sm select-none" : ""}`}>
                  {pIdeal.toFixed(1)} bar
                </div>
              </div>
              <div className="bg-slate-50 rounded-lg p-2">
                <div className="text-[11px] text-slate-500">압축인자 Z</div>
                <div className={`font-mono-num text-sm font-bold text-amber-700 mt-0.5 ${hideResults ? "blur-sm select-none" : ""}`}>
                  {zFactor.toFixed(3)}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-bold text-slate-900">
                {vdwSubTab === "PV" ? "반데르발스 등온선 (P vs V_m)" : "압축인자 곡선 (Z = PV_m / RT)"}
              </span>
              <div className="inline-flex rounded-lg border border-slate-200 p-0.5 bg-slate-50 text-xs">
                <button onClick={() => setVdwSubTab("PV")}
                  className={`px-2.5 py-1 rounded-md font-medium ${vdwSubTab === "PV" ? "bg-white text-teal-700 shadow-sm" : "text-slate-600"}`}>
                  P–V_m 등온선
                </button>
                <button onClick={() => setVdwSubTab("Z")}
                  className={`px-2.5 py-1 rounded-md font-medium ${vdwSubTab === "Z" ? "bg-white text-teal-700 shadow-sm" : "text-slate-600"}`}>
                  압축인자 Z
                </button>
              </div>
            </div>

            <svg viewBox="0 0 400 235" className="w-full h-auto">
              <line x1="55" y1="205" x2="375" y2="205" stroke="#94A3B8" strokeWidth="1.5" />
              <line x1="55" y1="25" x2="55" y2="205" stroke="#94A3B8" strokeWidth="1.5" />
              <text x="215" y="227" textAnchor="middle" fontSize="11" fill="#475569">몰부피 V_m (L/mol)</text>
              <text x="18" y="115" textAnchor="middle" fontSize="11" fill="#475569" transform="rotate(-90 18 115)">
                {vdwSubTab === "PV" ? "압력 P (bar)" : "압축인자 Z"}
              </text>

              {vdwSubTab === "PV" ? (
                <>
                  <polyline points={idealPts.join(" ")} fill="none" stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="4 3" />
                  <polyline points={critPts.join(" ")} fill="none" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="2 2" />
                  <polyline points={vdwPts.join(" ")} fill="none" stroke="#0F766E" strokeWidth="2.5" />
                  <circle cx={mapX(vdwVm)} cy={mapYP(pVdw)} r="5.5" fill="#0F766E" stroke="#FFFFFF" strokeWidth="2" />
                </>
              ) : (
                <>
                  <line x1="55" y1={mapYZ(1.0)} x2="375" y2={mapYZ(1.0)} stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
                  <text x="368" y={mapYZ(1.0) - 5} textAnchor="end" fontSize="10" fill="#64748B">이상기체 (Z = 1.0)</text>
                  <polyline points={zPts.join(" ")} fill="none" stroke="#0F766E" strokeWidth="2.5" />
                  <circle cx={mapX(vdwVm)} cy={mapYZ(zFactor)} r="5.5" fill="#0F766E" stroke="#FFFFFF" strokeWidth="2" />
                </>
              )}
            </svg>
            <div className="flex flex-wrap gap-3 text-[11px] text-slate-600 mt-1">
              {vdwSubTab === "PV" ? (
                <>
                  <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-teal-700 inline-block"></span>실제 기체 (T={vdwT}K)</span>
                  <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-amber-500 inline-block"></span>임계 등온선 (T_c)</span>
                  <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-slate-400 inline-block"></span>이상 기체</span>
                </>
              ) : (
                <span>Z &lt; 1 구간은 인력(a) 우세, V_m → b 극한에서 Z &gt; 1 급등은 반발력(b) 우세를 나타냅니다.</span>
              )}
            </div>
          </div>
        </div>

        {/* 3. 계산 과정 & 그래프 독해 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-teal-800 font-bold text-sm">
              <Icon name="calc" className="w-4 h-4" /> 지배 공식 및 3단계 실시간 수치 대입
            </div>
            <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3 font-mono-num text-xs text-slate-800">
              P = RT / (V_m - b) - a / V_m², &nbsp; Z = PV_m / RT
            </div>
            <ol className={`space-y-2 text-xs text-slate-700 leading-relaxed ${hideResults ? "blur-sm select-none" : ""}`}>
              <li><strong className="text-slate-900">1단계 (척력·배제부피 항):</strong> RT/(V_m - b) = (0.08314 × {vdwT}) / ({vdwVm.toFixed(3)} - 0.0427) = <strong>{((R * vdwT) / (vdwVm - b)).toFixed(2)} bar</strong></li>
              <li><strong className="text-slate-900">2단계 (인력 감압 항):</strong> a/V_m² = 3.64 / ({vdwVm.toFixed(3)})² = <strong>{(a / (vdwVm * vdwVm)).toFixed(2)} bar</strong></li>
              <li><strong className="text-slate-900">3단계 (최종 압력 및 Z):</strong> P = <strong>{pVdw.toFixed(2)} bar</strong>, &nbsp; Z = <strong>{zFactor.toFixed(3)}</strong></li>
            </ol>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
              <Icon name="chart" className="w-4 h-4 text-teal-700" /> 그래프 핵심 독해법
            </div>
            <ul className="space-y-2 text-xs text-slate-700 leading-relaxed">
              <li><strong>변곡점과 임계점(T_c):</strong> T = T_c에서 등온선은 수평 변곡점((∂P/∂V_m)_T = 0, (∂²P/∂V_m²)_T = 0)을 가지며, 이보다 높은 온도에서는 압력을 아무리 높여도 액화되지 않습니다.</li>
              <li><strong>반데르발스 루프:</strong> T &lt; T_c의 S자 파동 구간은 불안정 상태이며, 실제로는 맥스웰 동일면적 법칙에 따른 수평 기액 공존선(증기압)을 따릅니다.</li>
              <li><strong>보일 온도(T_B = a/Rb):</strong> Z 곡선이 Z = 1 수평선과 0 기울기로 접하는 온도이며, 이 온도에서 실제 기체는 넓은 압력 범위에서 이상기체처럼 행동합니다.</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  /* ================= 2A: 맥스웰-볼츠만 속력 분포 ================= */
  if (moduleId === "2A") {
    const R = 8.314;
    const M = mbM / 1000; // kg/mol
    const vp = Math.sqrt((2 * R * mbT) / M);
    const vavg = Math.sqrt((8 * R * mbT) / (Math.PI * M));
    const vrms = Math.sqrt((3 * R * mbT) / M);

    const fv = (v) => {
      const pre = 4 * Math.PI * Math.pow(M / (2 * Math.PI * R * mbT), 1.5);
      return pre * v * v * Math.exp((-M * v * v) / (2 * R * mbT));
    };

    // 수치 적분으로 v >= vBarrier 분율 계산
    const vMaxPlot = 1800;
    let fracAbove = 0;
    const steps = 180;
    const dv = vMaxPlot / steps;
    for (let i = 0; i < steps; i++) {
      const v = (i + 0.5) * dv;
      if (v >= vBarrier) fracAbove += fv(v) * dv;
    }
    fracAbove = Math.min(1, Math.max(0, fracAbove));

    const fPeak = fv(vp);
    const yMax = Math.max(fPeak * 1.18, 0.0022);
    const mapX = (v) => 55 + (v / vMaxPlot) * 315;
    const mapY = (y) => 205 - (y / yMax) * 175;

    const curvePts = [];
    const tailPts = [`${mapX(vBarrier).toFixed(1)},205`];
    for (let i = 0; i <= 90; i++) {
      const v = (vMaxPlot * i) / 90;
      const y = fv(v);
      curvePts.push(`${mapX(v).toFixed(1)},${mapY(y).toFixed(1)}`);
      if (v >= vBarrier) {
        tailPts.push(`${mapX(v).toFixed(1)},${mapY(y).toFixed(1)}`);
      }
    }
    tailPts.push(`${mapX(vMaxPlot).toFixed(1)},205`);

    // 입자 모션 속도 스케일
    const speedScale = Math.sqrt(mbT / 300) * Math.sqrt(28 / mbM);

    return (
      <div className="space-y-6">
        {/* 1. 실험 상황 물리 도식 & 모션 */}
        <PhysicalSchematic
          moduleId="2A"
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
          tick={tick}
          p={{ mbT, mbM, vBarrier, fracAbove, vp, vavg, vrms }}
        />

          {/* 2. 슬라이더 + 분포 그래프 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <h4 className="text-sm font-bold text-slate-900">기체 프리셋 및 분포 조건 조작</h4>
            <div className="flex flex-wrap gap-1.5">
              {GAS_PRESETS_MB.map((g) => (
                <button
                  key={g.label}
                  onClick={() => setMbM(g.M)}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold border transition-colors ${
                        mbM === g.M ? "bg-teal-700 text-white border-teal-700" : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                      }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-600 font-medium">기체 온도 (T)</span>
                <span className="font-mono-num font-bold text-teal-700">{mbT} K</span>
              </div>
              <input type="range" min="100" max="1000" step="20" value={mbT}
                onChange={(e) => setMbT(Number(e.target.value))} className="w-full" />
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-600 font-medium">몰질량 (M) [He=4, N₂=28, CO₂=44]</span>
                <span className="font-mono-num font-bold text-slate-800">{mbM} g/mol</span>
              </div>
              <input type="range" min="4" max="80" step="2" value={mbM}
                onChange={(e) => setMbM(Number(e.target.value))} className="w-full" />
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-600 font-medium">임계 속력 장벽 (v_min)</span>
                <span className="font-mono-num font-bold text-amber-700">{vBarrier} m/s</span>
              </div>
              <input type="range" min="200" max="1300" step="25" value={vBarrier}
                onChange={(e) => setVBarrier(Number(e.target.value))} className="w-full" />
            </div>

            <div className="pt-2 border-t border-slate-100 grid grid-cols-3 gap-2 text-center">
              <div className="bg-slate-50 rounded-lg p-2">
                <div className="text-[11px] text-slate-500">v_p</div>
                <div className={`font-mono-num text-sm font-bold text-teal-700 mt-0.5 ${hideResults ? "blur-sm select-none" : ""}`}>{vp.toFixed(0)}</div>
              </div>
              <div className="bg-slate-50 rounded-lg p-2">
                <div className="text-[11px] text-slate-500">v_rms</div>
                <div className={`font-mono-num text-sm font-bold text-indigo-700 mt-0.5 ${hideResults ? "blur-sm select-none" : ""}`}>{vrms.toFixed(0)}</div>
              </div>
              <div className="bg-slate-50 rounded-lg p-2">
                <div className="text-[11px] text-slate-500">장벽 초과 분율</div>
                <div className={`font-mono-num text-sm font-bold text-amber-700 mt-0.5 ${hideResults ? "blur-sm select-none" : ""}`}>{(fracAbove * 100).toFixed(1)}%</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-bold text-slate-900">맥스웰-볼츠만 속력 확률밀도함수 f(v)</span>
              <span className="text-xs text-slate-500">전체 곡선 아래 면적 = 1.00</span>
            </div>
            <svg viewBox="0 0 400 235" className="w-full h-auto">
              <line x1="55" y1="205" x2="375" y2="205" stroke="#94A3B8" strokeWidth="1.5" />
              <line x1="55" y1="25" x2="55" y2="205" stroke="#94A3B8" strokeWidth="1.5" />
              <text x="215" y="227" textAnchor="middle" fontSize="11" fill="#475569">분자 속력 v (m/s)</text>
              <text x="18" y="115" textAnchor="middle" fontSize="11" fill="#475569" transform="rotate(-90 18 115)">확률 밀도 f(v)</text>

              {/* 장벽 이상 꼬리 면적 */}
              {vBarrier < vMaxPlot && (
                <polygon points={tailPts.join(" ")} fill="#F59E0B" fillOpacity="0.28" />
              )}

              {/* 분포 곡선 */}
              <polyline points={curvePts.join(" ")} fill="none" stroke="#0F766E" strokeWidth="2.5" />

              {/* vp, vrms 수직선 */}
              {vp < vMaxPlot && (
                <g>
                  <line x1={mapX(vp)} y1="35" x2={mapX(vp)} y2="205" stroke="#0F766E" strokeWidth="1.3" strokeDasharray="3 3" />
                  <text x={mapX(vp)} y="31" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0F766E">v_p</text>
                </g>
              )}
              {vrms < vMaxPlot && (
                <g>
                  <line x1={mapX(vrms)} y1="48" x2={mapX(vrms)} y2="205" stroke="#7C3AED" strokeWidth="1.3" strokeDasharray="3 3" />
                  <text x={mapX(vrms) + 6} y="45" textAnchor="start" fontSize="9.5" fontWeight="700" fill="#7C3AED">v_rms</text>
                </g>
              )}
            </svg>
            <div className="text-[11px] text-slate-600 mt-1">
              주황색 음영 면적은 활성화 에너지 장벽(v ≥ {vBarrier} m/s)을 넘는 고에너지 분자 비율을 뜻합니다.
            </div>
          </div>
        </div>

        {/* 3. 공식·계산 + 독해 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-teal-800 font-bold text-sm">
              <Icon name="calc" className="w-4 h-4" /> 지배 공식 및 3단계 실시간 수치 대입
            </div>
            <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3 font-mono-num text-xs text-slate-800">
              v_p = √(2RT/M), &nbsp; v_avg = √(8RT/πM), &nbsp; v_rms = √(3RT/M)
            </div>
            <ol className={`space-y-2 text-xs text-slate-700 leading-relaxed ${hideResults ? "blur-sm select-none" : ""}`}>
              <li><strong className="text-slate-900">1단계 (단위 환산):</strong> M = {mbM} g/mol = {(mbM / 1000).toFixed(4)} kg/mol</li>
              <li><strong className="text-slate-900">2단계 (최빈 속력 v_p):</strong> √(2 × 8.314 × {mbT} / {(mbM / 1000).toFixed(4)}) = <strong>{vp.toFixed(1)} m/s</strong></li>
              <li><strong className="text-slate-900">3단계 (제곱평균제곱근 v_rms):</strong> √(3/2) · v_p = 1.2247 × {vp.toFixed(1)} = <strong>{vrms.toFixed(1)} m/s</strong></li>
            </ol>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
              <Icon name="chart" className="w-4 h-4 text-teal-700" /> 그래프 핵심 독해법
            </div>
            <ul className="space-y-2 text-xs text-slate-700 leading-relaxed">
              <li><strong>비대칭 종형 구조:</strong> v = 0에서 v² 항 때문에 0으로 시작하고, 고속 영역에서는 exp(-Mv²/2RT) 감쇠로 인해 오른쪽으로 긴 꼬리를 가집니다.</li>
              <li><strong>온도 상승의 이중 효과:</strong> T가 높아지면 피크 위치(v_p)가 오른쪽으로 이동할 뿐만 아니라, 전체 면적(=1)을 유지하기 위해 피크 높이가 낮아지며 넓게 퍼집니다.</li>
              <li><strong>아레니우스 반응속도와의 연결:</strong> 온도를 조금만 올려도 고에너지 꼬리 면적(주황색)이 기하급수적으로 커져 반응속도 상수 k가 급증합니다.</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  /* ================= 2B: 연속 반응 속도론 ================= */
  if (moduleId === "2B") {
    const A0 = 1.0;
    const diff = Math.abs(k1 - k2) < 1e-4 ? 1e-4 : k2 - k1;
    const tMaxPeak = Math.abs(k1 - k2) < 1e-4 ? 1 / k1 : Math.log(k2 / k1) / (k2 - k1);
    const bMax = A0 * Math.pow(k1 / k2, k2 / (k2 - k1));

    const calcConc = (t) => {
      const a = A0 * Math.exp(-k1 * t);
      const b = Math.abs(k1 - k2) < 1e-4
        ? A0 * k1 * t * Math.exp(-k1 * t)
        : (k1 / diff) * A0 * (Math.exp(-k1 * t) - Math.exp(-k2 * t));
      const c = Math.max(0, A0 - a - b);
      return { a, b, c };
    };

    const cur = calcConc(tCursor);
    const tEnd = 12;
    const mapX = (t) => 55 + (t / tEnd) * 315;
    const mapY = (c) => 205 - c * 175;

    const ptsA = [], ptsB = [], ptsC = [];
    for (let i = 0; i <= 70; i++) {
      const t = (tEnd * i) / 70;
      const { a, b, c } = calcConc(t);
      ptsA.push(`${mapX(t).toFixed(1)},${mapY(a).toFixed(1)}`);
      ptsB.push(`${mapX(t).toFixed(1)},${mapY(b).toFixed(1)}`);
      ptsC.push(`${mapX(t).toFixed(1)},${mapY(c).toFixed(1)}`);
    }

    // 자동 재생 시 시간 커서 순환
    const activeT = isPlaying ? ((tick * 0.08) % tEnd) : tCursor;
    const activeCur = calcConc(activeT);

    // 반응기 내부 24개 분자 색상 배분
    const nA = Math.round(activeCur.a * 24);
    const nB = Math.round(activeCur.b * 24);

    return (
      <div className="space-y-6">
        {/* 1. 실험 상황 물리 도식 & 모션 */}
        <PhysicalSchematic
          moduleId="2B"
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
          tick={tick}
          p={{ k1, k2, activeT, activeCur }}
        />

        {/* 2. 슬라이더 + 농도-시간 그래프 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <h4 className="text-sm font-bold text-slate-900">속도 상수 및 시간 조절 ([A]₀ = 1.00 M)</h4>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-600 font-medium">1단계 속도상수 (k₁ : A→B)</span>
                <span className="font-mono-num font-bold text-teal-700">{k1.toFixed(2)} s⁻¹</span>
              </div>
              <input type="range" min="0.1" max="1.5" step="0.05" value={k1}
                onChange={(e) => setK1(Number(e.target.value))} className="w-full" />
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-600 font-medium">2단계 속도상수 (k₂ : B→C)</span>
                <span className="font-mono-num font-bold text-amber-700">{k2.toFixed(2)} s⁻¹</span>
              </div>
              <input type="range" min="0.05" max="2.0" step="0.05" value={k2}
                onChange={(e) => setK2(Number(e.target.value))} className="w-full" />
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-600 font-medium">관측 시간 (t) [일시정지 시 수동 조절]</span>
                <span className="font-mono-num font-bold text-slate-800">{activeT.toFixed(2)} s</span>
              </div>
              <input type="range" min="0" max="12" step="0.1" value={activeT}
                onChange={(e) => { setIsPlaying(false); setTCursor(Number(e.target.value)); }} className="w-full" />
            </div>

            <div className="pt-2 border-t border-slate-100 grid grid-cols-2 gap-2 text-center">
              <div className="bg-slate-50 rounded-lg p-2">
                <div className="text-[11px] text-slate-500">중간체 극대 시간 t_max</div>
                <div className={`font-mono-num text-sm font-bold text-amber-700 mt-0.5 ${hideResults ? "blur-sm select-none" : ""}`}>
                  {tMaxPeak.toFixed(2)} s
                </div>
              </div>
              <div className="bg-slate-50 rounded-lg p-2">
                <div className="text-[11px] text-slate-500">최대 농도 [B]_max</div>
                <div className={`font-mono-num text-sm font-bold text-teal-700 mt-0.5 ${hideResults ? "blur-sm select-none" : ""}`}>
                  {bMax.toFixed(3)} M
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-bold text-slate-900">농도–시간 프로파일 ([A], [B], [C])</span>
              <span className="text-xs text-slate-500">질량 보존: [A]+[B]+[C] = 1.00 M</span>
            </div>
            <svg viewBox="0 0 400 235" className="w-full h-auto">
              <line x1="55" y1="205" x2="375" y2="205" stroke="#94A3B8" strokeWidth="1.5" />
              <line x1="55" y1="25" x2="55" y2="205" stroke="#94A3B8" strokeWidth="1.5" />
              <text x="215" y="227" textAnchor="middle" fontSize="11" fill="#475569">시간 t (s)</text>
              <text x="18" y="115" textAnchor="middle" fontSize="11" fill="#475569" transform="rotate(-90 18 115)">농도 (M)</text>

              <polyline points={ptsA.join(" ")} fill="none" stroke="#0F766E" strokeWidth="2.4" />
              <polyline points={ptsB.join(" ")} fill="none" stroke="#D97706" strokeWidth="2.4" />
              <polyline points={ptsC.join(" ")} fill="none" stroke="#4F46E5" strokeWidth="2.4" />

              {/* t_max 표시 */}
              {tMaxPeak <= tEnd && (
                <g>
                  <line x1={mapX(tMaxPeak)} y1="32" x2={mapX(tMaxPeak)} y2="205" stroke="#D97706" strokeWidth="1.2" strokeDasharray="3 3" />
                  <text x={mapX(tMaxPeak)} y="27" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#B45309">t_max</text>
                </g>
              )}

              {/* 실시간 시간 커서 */}
              <line x1={mapX(activeT)} y1="25" x2={mapX(activeT)} y2="205" stroke="#334155" strokeWidth="1.3" />
              <circle cx={mapX(activeT)} cy={mapY(activeCur.a)} r="4" fill="#0F766E" />
              <circle cx={mapX(activeT)} cy={mapY(activeCur.b)} r="4" fill="#D97706" />
              <circle cx={mapX(activeT)} cy={mapY(activeCur.c)} r="4" fill="#4F46E5" />
            </svg>
            <div className="flex flex-wrap gap-4 text-[11px] text-slate-600 mt-1">
              <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-teal-700 inline-block"></span>반응물 [A]</span>
              <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-amber-600 inline-block"></span>중간체 [B]</span>
              <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-indigo-600 inline-block"></span>생성물 [C]</span>
            </div>
          </div>
        </div>

        {/* 3. 공식·계산 + 독해 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-teal-800 font-bold text-sm">
              <Icon name="calc" className="w-4 h-4" /> 지배 공식 및 3단계 실시간 수치 대입
            </div>
            <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3 font-mono-num text-xs text-slate-800">
              t_max = ln(k₂ / k₁) / (k₂ - k₁), &nbsp; [B]_max = [A]₀ (k₁ / k₂)^(k₂/(k₂-k₁))
            </div>
            <ol className={`space-y-2 text-xs text-slate-700 leading-relaxed ${hideResults ? "blur-sm select-none" : ""}`}>
              <li><strong className="text-slate-900">1단계 (극대 도달 시간 t_max):</strong> ln({k2.toFixed(2)}/{k1.toFixed(2)}) / ({k2.toFixed(2)} - {k1.toFixed(2)}) = <strong>{tMaxPeak.toFixed(2)} s</strong></li>
              <li><strong className="text-slate-900">2단계 (중간체 최대 농도 [B]_max):</strong> 1.00 × ({k1.toFixed(2)}/{k2.toFixed(2)})^({(k2 / diff).toFixed(2)}) = <strong>{bMax.toFixed(3)} M</strong></li>
              <li><strong className="text-slate-900">3단계 (현재 시점 t={activeT.toFixed(1)}s 농도):</strong> [A]={activeCur.a.toFixed(2)}M, [B]={activeCur.b.toFixed(2)}M, [C]={activeCur.c.toFixed(2)}M</li>
            </ol>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
              <Icon name="chart" className="w-4 h-4 text-teal-700" /> 그래프 핵심 독해법
            </div>
            <ul className="space-y-2 text-xs text-slate-700 leading-relaxed">
              <li><strong>생성물 [C]의 S자 유도기(Induction Period):</strong> t = 0에서 [B] = 0이므로 d[C]/dt = k₂[B] = 0입니다. 따라서 [C] 곡선은 초기 기울기 0으로 완만히 시작하다가 [B]가 쌓인 뒤 가파르게 상승합니다.</li>
              <li><strong>정류 상태 근사(SSA):</strong> k₂ ≫ k₁이면 중간체 B가 생성되자마자 소모되어 [B]가 매우 낮고 평탄하게 유지됩니다(d[B]/dt ≈ 0).</li>
              <li><strong>율속 단계 판별:</strong> k₁ ≪ k₂이면 전체 생성물 C의 생성 속도는 첫 단계 k₁에 의해 지배됩니다.</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  /* ================= 3A: 1차원 상자 속 입자 ================= */
  if (moduleId === "3A") {
    // 전자 질량 기준 에너지 계산 (eV)
    const h = 6.626e-34;
    const me = 9.109e-31;
    const eV = 1.602e-19;
    const L_m = boxL * 1e-9;
    const E1_eV = (h * h) / (8 * me * L_m * L_m * eV);
    const En_eV = qn * qn * E1_eV;
    const nodes = qn - 1;

    const omega = 0.08 * qn;
    const cosPhase = isPlaying ? Math.cos(tick * omega) : 1.0;

    const mapX = (u) => 55 + u * 315; // u in [0, 1]
    const mapYPsi = (val) => 115 - val * 55;
    const mapYProb = (val) => 205 - val * 80;

    const psiPts = [];
    const probPts = [`${mapX(0)},205`];
    for (let i = 0; i <= 100; i++) {
      const u = i / 100;
      const psi = Math.sin(qn * Math.PI * u) * cosPhase;
      const prob = Math.pow(Math.sin(qn * Math.PI * u), 2);
      psiPts.push(`${mapX(u).toFixed(1)},${mapYPsi(psi).toFixed(1)}`);
      probPts.push(`${mapX(u).toFixed(1)},${mapYProb(prob).toFixed(1)}`);
    }
    probPts.push(`${mapX(1)},205`);

    return (
      <div className="space-y-6">
        {/* 1. 실험 상황 물리 도식 & 정상파 모션 */}
        <PhysicalSchematic
          moduleId="3A"
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
          tick={tick}
          p={{ qn, boxL, En_eV, nodes, cosPhase }}
        />

        {/* 2. 슬라이더 + 파동함수·확률밀도 그래프 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <h4 className="text-sm font-bold text-slate-900">양자수 및 상자 크기 조절 (전자 질량)</h4>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-600 font-medium">주양자수 (n)</span>
                <span className="font-mono-num font-bold text-teal-700">n = {qn}</span>
              </div>
              <input type="range" min="1" max="5" step="1" value={qn}
                onChange={(e) => setQn(Number(e.target.value))} className="w-full" />
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-600 font-medium">상자 길이 (L)</span>
                <span className="font-mono-num font-bold text-slate-800">{boxL.toFixed(2)} nm</span>
              </div>
              <input type="range" min="0.5" max="2.0" step="0.1" value={boxL}
                onChange={(e) => setBoxL(Number(e.target.value))} className="w-full" />
            </div>

            <div className="pt-2 border-t border-slate-100 grid grid-cols-3 gap-2 text-center">
              <div className="bg-slate-50 rounded-lg p-2">
                <div className="text-[11px] text-slate-500">기저 E₁</div>
                <div className={`font-mono-num text-sm font-bold text-slate-700 mt-0.5 ${hideResults ? "blur-sm select-none" : ""}`}>{E1_eV.toFixed(2)} eV</div>
              </div>
              <div className="bg-slate-50 rounded-lg p-2">
                <div className="text-[11px] text-slate-500">준위 E_{qn}</div>
                <div className={`font-mono-num text-sm font-bold text-teal-700 mt-0.5 ${hideResults ? "blur-sm select-none" : ""}`}>{En_eV.toFixed(2)} eV</div>
              </div>
              <div className="bg-slate-50 rounded-lg p-2">
                <div className="text-[11px] text-slate-500">내부 마디</div>
                <div className={`font-mono-num text-sm font-bold text-rose-600 mt-0.5 ${hideResults ? "blur-sm select-none" : ""}`}>{nodes} 개</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-bold text-slate-900">파동함수 ψ_n(x) (상) 및 확률밀도 |ψ_n(x)|² (하)</span>
            </div>
            <svg viewBox="0 0 400 235" className="w-full h-auto">
              {/* 상단 파동함수 축 */}
              <line x1="55" y1="68" x2="370" y2="68" stroke="#CBD5E1" strokeWidth="1" />
              <text x="18" y="68" textAnchor="middle" fontSize="10.5" fill="#0F766E" transform="rotate(-90 18 68)">ψ_n(x)</text>
              <polyline
                points={Array.from({ length: 101 }, (_, i) => {
                  const u = i / 100;
                  return `${mapX(u).toFixed(1)},${(68 - Math.sin(qn * Math.PI * u) * cosPhase * 38).toFixed(1)}`;
                }).join(" ")}
                fill="none" stroke="#0F766E" strokeWidth="2.3"
              />

              {/* 하단 확률밀도 축 */}
              <line x1="55" y1="205" x2="370" y2="205" stroke="#94A3B8" strokeWidth="1.5" />
              <line x1="55" y1="22" x2="55" y2="205" stroke="#94A3B8" strokeWidth="1.5" />
              <line x1="370" y1="22" x2="370" y2="205" stroke="#94A3B8" strokeWidth="1.5" />
              <text x="212" y="227" textAnchor="middle" fontSize="11" fill="#475569">위치 x / L (0 → 1)</text>
              <text x="18" y="165" textAnchor="middle" fontSize="10.5" fill="#4F46E5" transform="rotate(-90 18 165)">|ψ_n|²</text>

              <polygon points={probPts.join(" ")} fill="#4F46E5" fillOpacity="0.22" stroke="#4F46E5" strokeWidth="2" />
            </svg>
          </div>
        </div>

        {/* 3. 공식·계산 + 독해 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-teal-800 font-bold text-sm">
              <Icon name="calc" className="w-4 h-4" /> 지배 공식 및 3단계 실시간 수치 대입
            </div>
            <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3 font-mono-num text-xs text-slate-800">
              E_n = n²h² / (8m_e L²), &nbsp; 노드(마디) 개수 = n - 1
            </div>
            <ol className={`space-y-2 text-xs text-slate-700 leading-relaxed ${hideResults ? "blur-sm select-none" : ""}`}>
              <li><strong className="text-slate-900">1단계 (기저 상태 E₁):</strong> h²/(8m_e L²) = <strong>{E1_eV.toFixed(3)} eV</strong> (L = {boxL.toFixed(2)} nm)</li>
              <li><strong className="text-slate-900">2단계 (양자수 n={qn} 에너지):</strong> E_{qn} = {qn}² × {E1_eV.toFixed(3)} eV = <strong>{En_eV.toFixed(3)} eV</strong></li>
              <li><strong className="text-slate-900">3단계 (전이 에너지 ΔE):</strong> n={qn} → n={qn + 1} 흡수 광자 에너지 = ((n+1)² - n²)E₁ = <strong>{((2 * qn + 1) * E1_eV).toFixed(3)} eV</strong></li>
            </ol>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
              <Icon name="chart" className="w-4 h-4 text-teal-700" /> 그래프 핵심 독해법
            </div>
            <ul className="space-y-2 text-xs text-slate-700 leading-relaxed">
              <li><strong>경계 조건과 에너지 양자화:</strong> 양쪽 벽(x=0, L)에서 파동함수가 0이 되어야 하므로 반파장의 정수배(L = nλ/2)만 허용되어 에너지가 불연속화됩니다.</li>
              <li><strong>마디(Node)와 운동에너지:</strong> 양자수 n이 커질수록 마디 개수(n-1)가 늘어나고 파동함수의 곡률(d²ψ/dx²)이 커져 운동에너지가 n²에 비례해 증가합니다.</li>
              <li><strong>대응 원리:</strong> n이 매우 커지면 확률밀도 |ψ_n|²의 봉우리가 촘촘해져 어느 위치에서든 발견 확률이 균일해지는 고전 극한에 접근합니다.</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  /* ================= 3B: 양자 조화 진동자 ================= */
  if (moduleId === "3B") {
    // 무차원 좌표 y = x / alpha
    const hermite = (v, y) => {
      if (v === 0) return 1;
      if (v === 1) return 2 * y;
      if (v === 2) return 4 * y * y - 2;
      if (v === 3) return 8 * y * y * y - 12 * y;
      return 16 * Math.pow(y, 4) - 48 * y * y + 12;
    };
    const fact = [1, 1, 2, 6, 24];
    const norm = 1 / Math.sqrt(Math.pow(2, qv) * fact[qv] * Math.sqrt(Math.PI));
    const psiV = (y) => norm * hermite(qv, y) * Math.exp(-0.5 * y * y);

    // 무차원 에너지 eps_v = v + 0.5, 고전적 전환점 y0 = sqrt(2v + 1)
    const yTurn = Math.sqrt(2 * qv + 1);
    const hNu_meV = 100 * Math.sqrt(springK); // 기준 진동 양자 (meV)
    const Ev_meV = (qv + 0.5) * hNu_meV;

    // 수치 적분으로 |y| > yTurn 터널링 확률 계산
    let tunnelProb = 0;
    const dy = 0.04;
    for (let y = yTurn; y <= 4.5; y += dy) {
      tunnelProb += 2 * Math.pow(psiV(y), 2) * dy;
    }
    tunnelProb = Math.min(0.5, tunnelProb);

    const yRange = 3.6;
    const mapX = (y) => 55 + ((y + yRange) / (2 * yRange)) * 315;
    const mapYE = (eps) => 205 - (eps / 5.2) * 175;

    const potPts = [];
    const wavePts = [];
    const baseEps = qv + 0.5;
    for (let i = 0; i <= 100; i++) {
      const y = -yRange + (2 * yRange * i) / 100;
      const vPot = 0.5 * y * y;
      potPts.push(`${mapX(y).toFixed(1)},${mapYE(Math.min(5.2, vPot)).toFixed(1)}`);
      wavePts.push(`${mapX(y).toFixed(1)},${mapYE(baseEps + psiV(y) * 0.72).toFixed(1)}`);
    }

    // 고전적 진자 왕복 모션
    const classicalY = isPlaying ? yTurn * Math.cos(tick * 0.12) : 0;
    const massCx = 186 + (classicalY / yRange) * 120;

    return (
      <div className="space-y-6">
        {/* 1. 실험 상황 물리 도식 & 모션 */}
        <PhysicalSchematic
          moduleId="3B"
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
          tick={tick}
          p={{ qv, tunnelProb, yTurn, yRange, massCx, psiV }}
        />

        {/* 2. 슬라이더 + 퍼텐셜·파동함수 그래프 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <h4 className="text-sm font-bold text-slate-900">진동 양자수 및 힘상수 조절</h4>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-600 font-medium">진동 양자수 (v)</span>
                <span className="font-mono-num font-bold text-teal-700">v = {qv}</span>
              </div>
              <input type="range" min="0" max="4" step="1" value={qv}
                onChange={(e) => setQv(Number(e.target.value))} className="w-full" />
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-600 font-medium">상대 힘상수 (k_f / k₀)</span>
                <span className="font-mono-num font-bold text-slate-800">{springK.toFixed(1)} 배</span>
              </div>
              <input type="range" min="0.5" max="2.5" step="0.1" value={springK}
                onChange={(e) => setSpringK(Number(e.target.value))} className="w-full" />
            </div>

            <div className="pt-2 border-t border-slate-100 grid grid-cols-3 gap-2 text-center">
              <div className="bg-slate-50 rounded-lg p-2">
                <div className="text-[11px] text-slate-500">영점 ZPE</div>
                <div className={`font-mono-num text-sm font-bold text-slate-700 mt-0.5 ${hideResults ? "blur-sm select-none" : ""}`}>
                  {(0.5 * hNu_meV).toFixed(1)} meV
                </div>
              </div>
              <div className="bg-slate-50 rounded-lg p-2">
                <div className="text-[11px] text-slate-500">준위 E_{qv}</div>
                <div className={`font-mono-num text-sm font-bold text-teal-700 mt-0.5 ${hideResults ? "blur-sm select-none" : ""}`}>
                  {Ev_meV.toFixed(1)} meV
                </div>
              </div>
              <div className="bg-slate-50 rounded-lg p-2">
                <div className="text-[11px] text-slate-500">터널링 확률</div>
                <div className={`font-mono-num text-sm font-bold text-amber-700 mt-0.5 ${hideResults ? "blur-sm select-none" : ""}`}>
                  {(tunnelProb * 100).toFixed(1)}%
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-bold text-slate-900">조화 퍼텐셜 V(x) = ½k_f x² 및 고유함수 ψ_v(x)</span>
            </div>
            <svg viewBox="0 0 400 235" className="w-full h-auto">
              <line x1="55" y1="205" x2="375" y2="205" stroke="#94A3B8" strokeWidth="1.5" />
              <line x1="212" y1="22" x2="212" y2="205" stroke="#CBD5E1" strokeWidth="1" />
              <text x="215" y="227" textAnchor="middle" fontSize="11" fill="#475569">평형 결합 길이로부터의 변위 x</text>
              <text x="18" y="115" textAnchor="middle" fontSize="11" fill="#475569" transform="rotate(-90 18 115)">에너지 (hν 단위)</text>

              {/* 등간격 에너지 준위선 v=0..4 */}
              {[0, 1, 2, 3, 4].map((lvl) => (
                <line key={lvl} x1="65" y1={mapYE(lvl + 0.5)} x2="365" y2={mapYE(lvl + 0.5)}
                  stroke={lvl === qv ? "#0F766E" : "#E2E8F0"}
                  strokeWidth={lvl === qv ? "1.5" : "1"}
                  strokeDasharray={lvl === qv ? "none" : "3 3"}
                />
              ))}

              {/* 포물선 퍼텐셜 */}
              <polyline points={potPts.join(" ")} fill="none" stroke="#475569" strokeWidth="2.2" />

              {/* 선택 준위 파동함수 */}
              <polyline points={wavePts.join(" ")} fill="none" stroke="#0F766E" strokeWidth="2.5" />

              {/* 고전적 전환점 교차점 */}
              <circle cx={mapX(-yTurn)} cy={mapYE(baseEps)} r="4.5" fill="#D97706" />
              <circle cx={mapX(yTurn)} cy={mapYE(baseEps)} r="4.5" fill="#D97706" />
            </svg>
            <div className="text-[11px] text-slate-600 mt-1">
              주황색 점(고전적 전환점) 바깥쪽으로도 파동함수 꼬리가 0이 되지 않고 지수적으로 스며드는 것이 양자 터널링입니다.
            </div>
          </div>
        </div>

        {/* 3. 공식·계산 + 독해 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-teal-800 font-bold text-sm">
              <Icon name="calc" className="w-4 h-4" /> 지배 공식 및 3단계 실시간 수치 대입
            </div>
            <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3 font-mono-num text-xs text-slate-800">
              E_v = (v + 1/2)hν, &nbsp; ν = (1/2π)√(k_f / μ)
            </div>
            <ol className={`space-y-2 text-xs text-slate-700 leading-relaxed ${hideResults ? "blur-sm select-none" : ""}`}>
              <li><strong className="text-slate-900">1단계 (진동 양자 hν):</strong> 힘상수 {springK.toFixed(1)}배 → hν = 100 × √{springK.toFixed(1)} = <strong>{hNu_meV.toFixed(1)} meV</strong></li>
              <li><strong className="text-slate-900">2단계 (영점 진동 에너지 ZPE):</strong> E₀ = (1/2)hν = <strong>{(0.5 * hNu_meV).toFixed(1)} meV</strong> (절대영도에서도 진동 지속)</li>
              <li><strong className="text-slate-900">3단계 (v={qv} 상태 에너지):</strong> E_{qv} = ({qv} + 0.5) × {hNu_meV.toFixed(1)} = <strong>{Ev_meV.toFixed(1)} meV</strong></li>
            </ol>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
              <Icon name="chart" className="w-4 h-4 text-teal-700" /> 그래프 핵심 독해법
            </div>
            <ul className="space-y-2 text-xs text-slate-700 leading-relaxed">
              <li><strong>등간격 에너지 사다리:</strong> 상자 속 입자(n² 간격)와 달리 조화 진동자의 모든 인접 준위 간격은 ΔE = hν로 일정합니다.</li>
              <li><strong>기저 상태(v=0)의 확률 분포:</strong> v=0에서는 고전 진자와 반대로 평형 위치(x=0)에서 발견 확률이 가장 높습니다.</li>
              <li><strong>고전적 대응 원리:</strong> v가 커질수록 파동함수 진폭이 양끝 전환점 부근에서 가장 커져(속력이 느려지는 양끝에 오래 머무르는 고전 진자) 고전 물리학과 일치합니다.</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  /* ================= 4A: 네른스트 식과 전지 기전력 ================= */
  if (moduleId === "4A") {
    const R = 8.314;
    const F = 96485;
    const n = 2; // 다니엘 전지 Zn | Zn2+ || Cu2+ | Cu (n=2)
    const lnQ = logQ * Math.LN10;
    const nernstTerm = ((R * ecT) / (n * F)) * lnQ;
    const eCell = e0Cell - nernstTerm;
    const dG_kJ = (-n * F * eCell) / 1000;
    const dG0_kJ = (-n * F * e0Cell) / 1000;
    const logKeq = (n * F * e0Cell) / (R * ecT * Math.LN10);

    const mapX = (lq) => 55 + ((lq + 6) / 12) * 315; // logQ in [-6, 6]
    const mapYE = (e) => 205 - ((e + 0.4) / 2.0) * 175;
    const mapYG = (g) => 205 - ((g + 350) / 450) * 175;

    const ePts = [];
    const gPts = [];
    for (let i = 0; i <= 60; i++) {
      const lq = -6 + (12 * i) / 60;
      const ev = e0Cell - ((R * ecT) / (n * F)) * (lq * Math.LN10);
      const gv = (-n * F * ev) / 1000;
      ePts.push(`${mapX(lq).toFixed(1)},${mapYE(ev).toFixed(1)}`);
      gPts.push(`${mapX(lq).toFixed(1)},${mapYG(gv).toFixed(1)}`);
    }

    const isSpontaneous = eCell > 0;
    const ePos = isPlaying ? (tick * 4) % 160 : 80;

    return (
      <div className="space-y-6">
        {/* 1. 실험 상황 물리 도식 & 다니엘 전지 모션 */}
        <PhysicalSchematic
          moduleId="4A"
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
          tick={tick}
          p={{ eCell, dG_kJ, logKeq, isSpontaneous }}
        />

        {/* 2. 슬라이더 + E_cell / Δ_rG 전환 그래프 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <h4 className="text-sm font-bold text-slate-900">전지 조건 조절 (n = 2 기준)</h4>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-600 font-medium">표준 전지 전위 (E°_cell)</span>
                <span className="font-mono-num font-bold text-teal-700">{e0Cell.toFixed(2)} V</span>
              </div>
              <input type="range" min="0.20" max="1.50" step="0.05" value={e0Cell}
                onChange={(e) => setE0Cell(Number(e.target.value))} className="w-full" />
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-600 font-medium">반응 지수 로그 (log₁₀ Q = log([Zn²⁺]/[Cu²⁺]))</span>
                <span className="font-mono-num font-bold text-slate-800">{logQ.toFixed(1)}</span>
              </div>
              <input type="range" min="-5.0" max="5.0" step="0.2" value={logQ}
                onChange={(e) => setLogQ(Number(e.target.value))} className="w-full" />
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-600 font-medium">절대 온도 (T)</span>
                <span className="font-mono-num font-bold text-slate-800">{ecT.toFixed(0)} K</span>
              </div>
              <input type="range" min="273" max="373" step="5" value={ecT}
                onChange={(e) => setEcT(Number(e.target.value))} className="w-full" />
            </div>

            <div className="pt-2 border-t border-slate-100 grid grid-cols-3 gap-2 text-center">
              <div className="bg-slate-50 rounded-lg p-2">
                <div className="text-[11px] text-slate-500">E_cell</div>
                <div className={`font-mono-num text-sm font-bold text-teal-700 mt-0.5 ${hideResults ? "blur-sm select-none" : ""}`}>
                  {eCell.toFixed(3)} V
                </div>
              </div>
              <div className="bg-slate-50 rounded-lg p-2">
                <div className="text-[11px] text-slate-500">Δ_rG</div>
                <div className={`font-mono-num text-sm font-bold text-indigo-700 mt-0.5 ${hideResults ? "blur-sm select-none" : ""}`}>
                  {dG_kJ.toFixed(1)} kJ
                </div>
              </div>
              <div className="bg-slate-50 rounded-lg p-2">
                <div className="text-[11px] text-slate-500">log₁₀ K</div>
                <div className={`font-mono-num text-sm font-bold text-slate-800 mt-0.5 ${hideResults ? "blur-sm select-none" : ""}`}>
                  {logKeq.toFixed(1)}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-bold text-slate-900">
                {ecSubTab === "E" ? "네른스트 직선 (E_cell vs log₁₀ Q)" : "깁스 자유에너지 변화 (Δ_rG vs log₁₀ Q)"}
              </span>
              <div className="inline-flex rounded-lg border border-slate-200 p-0.5 bg-slate-50 text-xs">
                <button onClick={() => setEcSubTab("E")}
                  className={`px-2.5 py-1 rounded-md font-medium ${ecSubTab === "E" ? "bg-white text-teal-700 shadow-sm" : "text-slate-600"}`}>
                  E_cell 선도
                </button>
                <button onClick={() => setEcSubTab("G")}
                  className={`px-2.5 py-1 rounded-md font-medium ${ecSubTab === "G" ? "bg-white text-teal-700 shadow-sm" : "text-slate-600"}`}>
                  Δ_rG 선도
                </button>
              </div>
            </div>

            <svg viewBox="0 0 400 235" className="w-full h-auto">
              <line x1="55" y1="205" x2="375" y2="205" stroke="#94A3B8" strokeWidth="1.5" />
              <line x1="55" y1="25" x2="55" y2="205" stroke="#94A3B8" strokeWidth="1.5" />
              <text x="215" y="227" textAnchor="middle" fontSize="11" fill="#475569">반응 지수 상용로그 log₁₀ Q</text>
              <text x="18" y="115" textAnchor="middle" fontSize="11" fill="#475569" transform="rotate(-90 18 115)">
                {ecSubTab === "E" ? "전지 전위 E_cell (V)" : "Δ_rG (kJ/mol)"}
              </text>

              {/* 0 기준선 */}
              <line x1="55" y1={ecSubTab === "E" ? mapYE(0) : mapYG(0)} x2="375" y2={ecSubTab === "E" ? mapYE(0) : mapYG(0)}
                stroke="#CBD5E1" strokeDasharray="4 3" />
              {/* log Q = 0 표준 상태선 */}
              <line x1={mapX(0)} y1="25" x2={mapX(0)} y2="205" stroke="#CBD5E1" strokeDasharray="3 3" />

              {ecSubTab === "E" ? (
                <>
                  <polyline points={ePts.join(" ")} fill="none" stroke="#0F766E" strokeWidth="2.5" />
                  <circle cx={mapX(logQ)} cy={mapYE(eCell)} r="5.5" fill="#0F766E" stroke="#FFFFFF" strokeWidth="2" />
                </>
              ) : (
                <>
                  <polyline points={gPts.join(" ")} fill="none" stroke="#4F46E5" strokeWidth="2.5" />
                  <circle cx={mapX(logQ)} cy={mapYG(dG_kJ)} r="5.5" fill="#4F46E5" stroke="#FFFFFF" strokeWidth="2" />
                </>
              )}
            </svg>
            <div className="text-[11px] text-slate-600 mt-1">
              log₁₀ Q = 0 (모든 활동도 = 1)일 때 세로축 절편이 표준 전위 E°_cell (또는 Δ_rG°)이 됩니다.
            </div>
          </div>
        </div>

        {/* 3. 공식·계산 + 독해 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-teal-800 font-bold text-sm">
              <Icon name="calc" className="w-4 h-4" /> 지배 공식 및 3단계 실시간 수치 대입
            </div>
            <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3 font-mono-num text-xs text-slate-800">
              E_cell = E°_cell - (2.303 RT / nF) log₁₀ Q, &nbsp; Δ_rG = -nFE_cell
            </div>
            <ol className={`space-y-2 text-xs text-slate-700 leading-relaxed ${hideResults ? "blur-sm select-none" : ""}`}>
              <li><strong className="text-slate-900">1단계 (네른스트 보정항):</strong> (2.303 × 8.314 × {ecT.toFixed(0)} / (2 × 96485)) × ({logQ.toFixed(1)}) = <strong>{nernstTerm.toFixed(4)} V</strong></li>
              <li><strong className="text-slate-900">2단계 (실제 전지 기전력):</strong> E_cell = {e0Cell.toFixed(2)} - ({nernstTerm.toFixed(4)}) = <strong>{eCell.toFixed(3)} V</strong></li>
              <li><strong className="text-slate-900">3단계 (깁스 자유에너지):</strong> Δ_rG = -2 × 96.485 × {eCell.toFixed(3)} = <strong>{dG_kJ.toFixed(2)} kJ/mol</strong></li>
            </ol>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
              <Icon name="chart" className="w-4 h-4 text-teal-700" /> 그래프 핵심 독해법
            </div>
            <ul className="space-y-2 text-xs text-slate-700 leading-relaxed">
              <li><strong>직선 기울기 (-2.303 RT / nF):</strong> 298.15 K에서 전자 1몰 이동(n=1)당 기울기는 -59.16 mV/decade, n=2이면 -29.58 mV/decade로 완만해집니다.</li>
              <li><strong>가로축 절편 (E_cell = 0):</strong> 전지가 완전히 방전되어 화학 평형에 도달한 지점이며, 이때의 가로축 값이 바로 평형상수 log₁₀ K입니다.</li>
              <li><strong>부호 반대 관계:</strong> Δ_rG = -nFE_cell이므로 E_cell 그래프와 Δ_rG 그래프는 가로축을 기준으로 정확히 상하 대칭 형태를 이룹니다.</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  /* ================= 4B: 버틀러-볼머 식과 타펠 도시 ================= */
  const f_RT = 96485 / (8.314 * 298.15); // ~ 38.92 V^-1 (n=1 기준)
  const ja = j0 * Math.exp((1 - alpha) * f_RT * eta);
  const jc = -j0 * Math.exp(-alpha * f_RT * eta);
  const jNet = ja + jc;

  const tafelSlopeA = (2.303 / ((1 - alpha) * f_RT)) * 1000; // mV/dec
  const tafelSlopeC = (2.303 / (alpha * f_RT)) * 1000; // mV/dec

  const mapX = (eVal) => 55 + ((eVal + 0.25) / 0.5) * 315; // eta in [-0.25, +0.25] V
  const mapYJ = (jVal) => 115 - Math.max(-18, Math.min(18, jVal)) * 4.8;
  const mapYLogJ = (logJ) => 205 - ((Math.max(-2, Math.min(2.5, logJ)) + 2) / 4.5) * 175;

  const bvPts = [];
  const jaPts = [];
  const jcPts = [];
  const tafelPts = [];
  const tafelLineA = [];
  const tafelLineC = [];

  for (let i = 0; i <= 80; i++) {
    const eVal = -0.25 + (0.5 * i) / 80;
    const aVal = j0 * Math.exp((1 - alpha) * f_RT * eVal);
    const cVal = -j0 * Math.exp(-alpha * f_RT * eVal);
    const net = aVal + cVal;

    bvPts.push(`${mapX(eVal).toFixed(1)},${mapYJ(net).toFixed(1)}`);
    jaPts.push(`${mapX(eVal).toFixed(1)},${mapYJ(aVal).toFixed(1)}`);
    jcPts.push(`${mapX(eVal).toFixed(1)},${mapYJ(cVal).toFixed(1)}`);

    const absNet = Math.max(1e-3, Math.abs(net));
    tafelPts.push(`${mapX(eVal).toFixed(1)},${mapYLogJ(Math.log10(absNet)).toFixed(1)}`);
    if (eVal >= 0) {
      tafelLineA.push(`${mapX(eVal).toFixed(1)},${mapYLogJ(Math.log10(aVal)).toFixed(1)}`);
    }
    if (eVal <= 0) {
      tafelLineC.push(`${mapX(eVal).toFixed(1)},${mapYLogJ(Math.log10(Math.abs(cVal))).toFixed(1)}`);
    }
  }

  const arrowShift = isPlaying ? (tick * 2.5) % 40 : 20;

  return (
    <div className="space-y-6">
      {/* 1. 실험 상황 물리 도식 & 계면 전하 이동 모션 */}
      <PhysicalSchematic
      moduleId="4B"
      isPlaying={isPlaying}
      setIsPlaying={setIsPlaying}
      tick={tick}
      p={{ eta, alpha, ja, jc, jNet, tafelSlopeA, tafelSlopeC }}
    />

      {/* 2. 슬라이더 + BV / Tafel 전환 그래프 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 space-y-4">
          <h4 className="text-sm font-bold text-slate-900">전극 동역학 변수 조절 (298 K, n = 1)</h4>
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-600 font-medium">과전압 (η = E - E_eq)</span>
              <span className="font-mono-num font-bold text-teal-700">{(eta * 1000).toFixed(0)} mV</span>
            </div>
            <input type="range" min="-0.22" max="0.22" step="0.01" value={eta}
              onChange={(e) => setEta(Number(e.target.value))} className="w-full" />
          </div>
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-600 font-medium">교환전류밀도 (j₀)</span>
              <span className="font-mono-num font-bold text-slate-800">{j0.toFixed(1)} mA/cm²</span>
            </div>
            <input type="range" min="0.2" max="3.0" step="0.2" value={j0}
              onChange={(e) => setJ0(Number(e.target.value))} className="w-full" />
          </div>
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-600 font-medium">대칭 인자 / 전이계수 (α)</span>
              <span className="font-mono-num font-bold text-amber-700">{alpha.toFixed(2)}</span>
            </div>
            <input type="range" min="0.20" max="0.80" step="0.05" value={alpha}
              onChange={(e) => setAlpha(Number(e.target.value))} className="w-full" />
          </div>

          <div className="pt-2 border-t border-slate-100 grid grid-cols-3 gap-2 text-center">
            <div className="bg-slate-50 rounded-lg p-2">
              <div className="text-[11px] text-slate-500">순전류 j</div>
              <div className={`font-mono-num text-sm font-bold text-teal-700 mt-0.5 ${hideResults ? "blur-sm select-none" : ""}`}>
                {jNet.toFixed(2)}
              </div>
            </div>
            <div className="bg-slate-50 rounded-lg p-2">
              <div className="text-[11px] text-slate-500">양극 b_a</div>
              <div className={`font-mono-num text-sm font-bold text-rose-600 mt-0.5 ${hideResults ? "blur-sm select-none" : ""}`}>
                {tafelSlopeA.toFixed(0)} mV
              </div>
            </div>
            <div className="bg-slate-50 rounded-lg p-2">
              <div className="text-[11px] text-slate-500">음극 b_c</div>
              <div className={`font-mono-num text-sm font-bold text-sky-600 mt-0.5 ${hideResults ? "blur-sm select-none" : ""}`}>
                {tafelSlopeC.toFixed(0)} mV
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-bold text-slate-900">
              {bvSubTab === "BV" ? "버틀러-볼머 분극 곡선 (j vs η)" : "타펠 도시 (log₁₀|j| vs η)"}
            </span>
            <div className="inline-flex rounded-lg border border-slate-200 p-0.5 bg-slate-50 text-xs">
              <button onClick={() => setBvSubTab("BV")}
                className={`px-2.5 py-1 rounded-md font-medium ${bvSubTab === "BV" ? "bg-white text-teal-700 shadow-sm" : "text-slate-600"}`}>
                j–η 곡선
              </button>
              <button onClick={() => setBvSubTab("TAFEL")}
                className={`px-2.5 py-1 rounded-md font-medium ${bvSubTab === "TAFEL" ? "bg-white text-teal-700 shadow-sm" : "text-slate-600"}`}>
                타펠 도시
              </button>
            </div>
          </div>

          <svg viewBox="0 0 400 235" className="w-full h-auto">
            <line x1="55" y1="205" x2="375" y2="205" stroke="#94A3B8" strokeWidth="1.5" />
            <line x1="55" y1="25" x2="55" y2="205" stroke="#94A3B8" strokeWidth="1.5" />
            <text x="215" y="227" textAnchor="middle" fontSize="11" fill="#475569">과전압 η (V)</text>
            <text x="18" y="115" textAnchor="middle" fontSize="11" fill="#475569" transform="rotate(-90 18 115)">
              {bvSubTab === "BV" ? "전류 밀도 j (mA/cm²)" : "log₁₀ |j|"}
            </text>

            {/* η = 0 수직선 */}
            <line x1={mapX(0)} y1="25" x2={mapX(0)} y2="205" stroke="#CBD5E1" strokeDasharray="3 3" />

            {bvSubTab === "BV" ? (
              <>
                <line x1="55" y1="115" x2="375" y2="115" stroke="#CBD5E1" strokeDasharray="4 3" />
                <polyline points={jaPts.join(" ")} fill="none" stroke="#DC2626" strokeWidth="1.4" strokeDasharray="3 2" />
                <polyline points={jcPts.join(" ")} fill="none" stroke="#0284C7" strokeWidth="1.4" strokeDasharray="3 2" />
                <polyline points={bvPts.join(" ")} fill="none" stroke="#0F766E" strokeWidth="2.6" />
                <circle cx={mapX(eta)} cy={mapYJ(jNet)} r="5.5" fill="#0F766E" stroke="#FFFFFF" strokeWidth="2" />
              </>
            ) : (
              <>
                <polyline points={tafelLineA.join(" ")} fill="none" stroke="#DC2626" strokeWidth="1.5" strokeDasharray="3 3" />
                <polyline points={tafelLineC.join(" ")} fill="none" stroke="#0284C7" strokeWidth="1.5" strokeDasharray="3 3" />
                <polyline points={tafelPts.join(" ")} fill="none" stroke="#0F766E" strokeWidth="2.5" />
                <circle cx={mapX(0)} cy={mapYLogJ(Math.log10(j0))} r="4.5" fill="#D97706" />
                <text x={mapX(0) + 6} y={mapYLogJ(Math.log10(j0)) + 12} fontSize="10" fontWeight="700" fill="#B45309">log j₀</text>
                <circle cx={mapX(eta)} cy={mapYLogJ(Math.log10(Math.max(1e-3, Math.abs(jNet))))} r="5.5" fill="#0F766E" stroke="#FFFFFF" strokeWidth="2" />
              </>
            )}
          </svg>
          <div className="text-[11px] text-slate-600 mt-1">
            {bvSubTab === "BV"
              ? "점선은 각각 양극 부분전류(j_a, 빨강)와 음극 부분전류(j_c, 파랑)이며, 실선은 그 합인 순전류(j)입니다."
              : "고과전압(|η| > 100 mV) 직선 구간을 η = 0으로 외삽한 교차점이 교환전류밀도 log₁₀ j₀를 제공합니다."}
          </div>
        </div>
      </div>

      {/* 3. 공식·계산 + 독해 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
          <div className="flex items-center gap-2 text-teal-800 font-bold text-sm">
            <Icon name="calc" className="w-4 h-4" /> 지배 공식 및 3단계 실시간 수치 대입
          </div>
          <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3 font-mono-num text-xs text-slate-800">
            j = j₀ [exp((1-α)Fη/RT) - exp(-αFη/RT)], &nbsp; b_a = 2.303 RT / ((1-α)F)
          </div>
          <ol className={`space-y-2 text-xs text-slate-700 leading-relaxed ${hideResults ? "blur-sm select-none" : ""}`}>
            <li><strong className="text-slate-900">1단계 (양극 산화 전류 j_a):</strong> {j0.toFixed(1)} × exp({(1 - alpha).toFixed(2)} × 38.92 × {eta.toFixed(2)}) = <strong>+{ja.toFixed(2)} mA/cm²</strong></li>
            <li><strong className="text-slate-900">2단계 (음극 환원 전류 j_c):</strong> -{j0.toFixed(1)} × exp(-{alpha.toFixed(2)} × 38.92 × {eta.toFixed(2)}) = <strong>{jc.toFixed(2)} mA/cm²</strong></li>
            <li><strong className="text-slate-900">3단계 (순전류 및 타펠 기울기):</strong> j = <strong>{jNet.toFixed(2)} mA/cm²</strong>, &nbsp; b_a = <strong>{tafelSlopeA.toFixed(1)} mV/dec</strong></li>
          </ol>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
            <Icon name="chart" className="w-4 h-4 text-teal-700" /> 그래프 핵심 독해법
          </div>
          <ul className="space-y-2 text-xs text-slate-700 leading-relaxed">
            <li><strong>저과전압 선형 영역 (|η| &lt; 15 mV):</strong> 지수함수를 테일러 전개하면 j ≈ j₀(F/RT)η가 되어 전극 계면이 옴(Ohm) 저항처럼 직선 거동을 보입니다.</li>
            <li><strong>고과전압 타펠 영역 (|η| &gt; 100 mV):</strong> 역반응 항이 무시되어 log₁₀|j| 대 η 그래프가 직선을 이루며, 기울기로부터 전이계수 α를 구합니다.</li>
            <li><strong>교환전류밀도 j₀의 의미:</strong> j₀가 큰 촉매 전극(예: 백금 위 수소 발생)일수록 작은 과전압만 걸어도 큰 전류가 흐릅니다.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export { ModuleLab };
