import { state } from './state.js';
import { renderModule } from './render.js';

// =========================================================================
// CONTROLS BUILDER FOR ALL 9 MODULES
// =========================================================================
function buildControls(modId) {
  const c = document.getElementById('controls-container');
  if (modId === '1A') {
    c.innerHTML = `
          <div class="control-group">
            <div class="control-label-row"><span>다양성자 산 시료 선택 (10.0 mL, 0.100 M)</span></div>
            <div class="btn-row">
              <button class="choice-btn ${state.m1A.acid==='H3PO4'?'active':''}" onclick="set1AAcid('H3PO4')">인산 (H₃PO₄)</button>
              <button class="choice-btn ${state.m1A.acid==='H2CO3'?'active':''}" onclick="set1AAcid('H2CO3')">탄산 (H₂CO₃)</button>
              <button class="choice-btn ${state.m1A.acid==='Glycine'?'active':''}" onclick="set1AAcid('Glycine')">글리신 (H₂Gly⁺)</button>
            </div>
          </div>
          <div class="control-group">
            <div class="control-label-row">
              <span>0.100 M NaOH 적정액 부피</span>
              <span class="control-val mono" id="val-1A-vol">${state.m1A.volNaOH.toFixed(1)} mL</span>
            </div>
            <input type="range" min="0" max="35" step="0.2" value="${state.m1A.volNaOH}"
              oninput="state.m1A.volNaOH=parseFloat(this.value); document.getElementById('val-1A-vol').textContent=state.m1A.volNaOH.toFixed(1)+' mL'; renderModule();">
          </div>
        `;
  } else if (modId === '1B') {
    c.innerHTML = `
          <div class="control-group">
            <div class="control-label-row"><span>분석 플라스크 선택 (시료 10.0 mL + 표준용액 Vs)</span></div>
            <div class="btn-row">
              ${[0,1,2,3,4].map(i => `
                <button class="choice-btn ${state.m1B.selectedFlask===i?'active':''}" id="flask-btn-${i}" onclick="set1BFlask(${i})">
                  플라스크 #${i+1} (${i} mL)
                </button>
              `).join('')}
            </div>
          </div>
          <div class="control-group">
            <div class="control-label-row">
              <span>시료 매트릭스 감응 억제율 (순수 용매 대비)</span>
              <span class="control-val mono" id="val-1B-mat">${Math.round(state.m1B.matrixFactor*100)}%</span>
            </div>
            <input type="range" min="0.35" max="1.00" step="0.01" value="${state.m1B.matrixFactor}"
              oninput="state.m1B.matrixFactor=parseFloat(this.value); document.getElementById('val-1B-mat').textContent=Math.round(state.m1B.matrixFactor*100)+'%'; renderModule();">
          </div>
        `;
  } else if (modId === '1C') {
    c.innerHTML = `
          <div class="control-group">
            <div class="control-label-row"><span>금속 이온 시료 (25.0 mL, 0.010 M)</span></div>
            <div class="btn-row">
              ${['Ca2+','Mg2+','Zn2+','Fe3+'].map(m => `
                <button class="choice-btn ${state.m1C.metal===m?'active':''}" onclick="set1CMetal('${m}')">${m}</button>
              `).join('')}
            </div>
          </div>
          <div class="control-group">
            <div class="control-label-row">
              <span>완충용액 pH (α_Y4- 제어)</span>
              <span class="control-val mono" id="val-1C-ph">pH ${state.m1C.bufferPH.toFixed(1)}</span>
            </div>
            <input type="range" min="2.0" max="12.0" step="0.2" value="${state.m1C.bufferPH}"
              oninput="state.m1C.bufferPH=parseFloat(this.value); document.getElementById('val-1C-ph').textContent='pH '+state.m1C.bufferPH.toFixed(1); renderModule();">
          </div>
          <div class="control-group">
            <div class="control-label-row">
              <span>0.010 M EDTA 적정액 부피</span>
              <span class="control-val mono" id="val-1C-vol">${state.m1C.volEDTA.toFixed(1)} mL</span>
            </div>
            <input type="range" min="0" max="40" step="0.2" value="${state.m1C.volEDTA}"
              oninput="state.m1C.volEDTA=parseFloat(this.value); document.getElementById('val-1C-vol').textContent=state.m1C.volEDTA.toFixed(1)+' mL'; renderModule();">
          </div>
        `;
  } else if (modId === '2A') {
    c.innerHTML = `
          <div class="control-group">
            <div class="control-label-row">
              <span>선택 파장 (λ)</span>
              <span class="control-val mono" id="val-2A-wl">${state.m2A.wavelength} nm</span>
            </div>
            <input type="range" min="380" max="700" step="5" value="${state.m2A.wavelength}"
              oninput="state.m2A.wavelength=parseInt(this.value); document.getElementById('val-2A-wl').textContent=state.m2A.wavelength+' nm'; renderModule();">
          </div>
          <div class="control-group">
            <div class="control-label-row">
              <span>출구 슬릿 폭 (다색광 편차 인자)</span>
              <span class="control-val mono" id="val-2A-slit">${state.m2A.slitWidth.toFixed(1)} nm</span>
            </div>
            <input type="range" min="0.5" max="12.0" step="0.5" value="${state.m2A.slitWidth}"
              oninput="state.m2A.slitWidth=parseFloat(this.value); document.getElementById('val-2A-slit').textContent=state.m2A.slitWidth.toFixed(1)+' nm'; renderModule();">
          </div>
          <div class="control-group">
            <div class="control-label-row">
              <span>시료 몰농도 (c)</span>
              <span class="control-val mono" id="val-2A-conc">${state.m2A.conc.toFixed(2)} mM</span>
            </div>
            <input type="range" min="0.05" max="1.20" step="0.05" value="${state.m2A.conc}"
              oninput="state.m2A.conc=parseFloat(this.value); document.getElementById('val-2A-conc').textContent=state.m2A.conc.toFixed(2)+' mM'; renderModule();">
          </div>
          <div class="control-group">
            <div class="control-label-row">
              <span>몰흡광계수 (ε)</span>
              <span class="control-val mono" id="val-2A-eps">${state.m2A.eps.toFixed(1)} mM⁻¹cm⁻¹</span>
            </div>
            <input type="range" min="1.0" max="3.5" step="0.1" value="${state.m2A.eps}"
              oninput="state.m2A.eps=parseFloat(this.value); document.getElementById('val-2A-eps').textContent=state.m2A.eps.toFixed(1)+' mM⁻¹cm⁻¹'; renderModule();">
          </div>
        `;
  } else if (modId === '2B') {
    c.innerHTML = `
          <div class="control-group">
            <div class="control-label-row"><span>시료 작용기 선택</span></div>
            <div class="btn-row">
              <button class="choice-btn ${state.m2B.sample==='OH'?'active':''}" onclick="set2BSample('OH')">O-H 수소결합 알코올</button>
              <button class="choice-btn ${state.m2B.sample==='CO'?'active':''}" onclick="set2BSample('CO')">C=O 카보닐 케톤</button>
              <button class="choice-btn ${state.m2B.sample==='CH'?'active':''}" onclick="set2BSample('CH')">C-H 포화 알케인</button>
            </div>
          </div>
          <div class="control-group">
            <div class="control-label-row">
              <span>이동거울 광로차 (δ)</span>
              <span class="control-val mono" id="val-2B-delta">${state.m2B.delta.toFixed(3)} cm</span>
            </div>
            <input type="range" min="-0.025" max="0.025" step="0.001" value="${state.m2B.delta}"
              oninput="state.m2B.delta=parseFloat(this.value); document.getElementById('val-2B-delta').textContent=state.m2B.delta.toFixed(3)+' cm'; renderModule();">
          </div>
          <div class="control-group">
            <div class="btn-row">
              <button class="action-btn" id="btn-2B-osc" onclick="state.m2B.oscillating=!state.m2B.oscillating; this.textContent=state.m2B.oscillating?'거울 왕복 정지':'거울 자동 왕복';">
                ${state.m2B.oscillating ? '거울 왕복 정지' : '거울 자동 왕복'}
              </button>
              <button class="action-btn secondary" onclick="state.m2B.delta=0; state.m2B.oscillating=false; buildControls('2B'); renderModule();">
                ZPD (δ=0) 정렬
              </button>
            </div>
          </div>
        `;
  } else if (modId === '3A') {
    c.innerHTML = `
          <div class="control-group">
            <div class="control-label-row"><span>용리 방식 선택</span></div>
            <div class="btn-row">
              <button class="choice-btn ${state.m3A.mode==='isocratic'?'active':''}" onclick="set3AMode('isocratic')">등용매 용리 (Isocratic)</button>
              <button class="choice-btn ${state.m3A.mode==='gradient'?'active':''}" onclick="set3AMode('gradient')">기울기 용리 (Gradient)</button>
            </div>
          </div>
          <div class="control-group">
            <div class="control-label-row">
              <span>${state.m3A.mode==='isocratic'?'이동상 ACN 비율 (φ)':'기울기 승온/조성 변화율'}</span>
              <span class="control-val mono" id="val-3A-acn">${state.m3A.mode==='isocratic'?state.m3A.acn+'% ACN':state.m3A.gradSlope.toFixed(1)+' %/min'}</span>
            </div>
            ${state.m3A.mode==='isocratic'
              ? `<input type="range" min="35" max="80" step="1" value="${state.m3A.acn}" oninput="state.m3A.acn=parseInt(this.value); document.getElementById('val-3A-acn').textContent=state.m3A.acn+'% ACN'; renderModule();">`
              : `<input type="range" min="2" max="12" step="0.5" value="${state.m3A.gradSlope}" oninput="state.m3A.gradSlope=parseFloat(this.value); document.getElementById('val-3A-acn').textContent=state.m3A.gradSlope.toFixed(1)+' %/min'; renderModule();">`
            }
          </div>
          <div class="control-group">
            <div class="control-label-row">
              <span>이동상 선속도 (u)</span>
              <span class="control-val mono" id="val-3A-u">${state.m3A.flowRate.toFixed(2)} mm/s</span>
            </div>
            <input type="range" min="0.3" max="3.5" step="0.05" value="${state.m3A.flowRate}"
              oninput="state.m3A.flowRate=parseFloat(this.value); document.getElementById('val-3A-u').textContent=state.m3A.flowRate.toFixed(2)+' mm/s'; renderModule();">
          </div>
          <div class="control-group">
            <div class="control-label-row">
              <span>컬럼 길이 (L) / 충전 입자 크기 (d_p)</span>
              <span class="control-val mono" id="val-3A-col">${state.m3A.colLength}mm / ${state.m3A.particleSize}μm</span>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
              <input type="range" min="50" max="250" step="25" value="${state.m3A.colLength}"
                oninput="state.m3A.colLength=parseInt(this.value); document.getElementById('val-3A-col').textContent=state.m3A.colLength+'mm / '+state.m3A.particleSize+'μm'; renderModule();">
              <input type="range" min="1.8" max="10.0" step="0.2" value="${state.m3A.particleSize}"
                oninput="state.m3A.particleSize=parseFloat(this.value); document.getElementById('val-3A-col').textContent=state.m3A.colLength+'mm / '+state.m3A.particleSize.toFixed(1)+'μm'; renderModule();">
            </div>
          </div>
          <div class="control-group">
            <div class="control-label-row">
              <span>경과 시간 스크러버</span>
              <span class="control-val mono" id="val-3A-time">${state.m3A.time.toFixed(1)} min</span>
            </div>
            <input type="range" id="scrub-3A" min="0" max="14" step="0.1" value="${state.m3A.time}"
              oninput="state.m3A.time=parseFloat(this.value); document.getElementById('val-3A-time').textContent=state.m3A.time.toFixed(1)+' min'; renderModule();">
            <div class="btn-row" style="margin-top:8px;">
              <button class="action-btn" id="btn-3A-play" onclick="state.m3A.isPlaying=!state.m3A.isPlaying; this.textContent=state.m3A.isPlaying?'일시정지':'재생';">
                ${state.m3A.isPlaying ? '일시정지' : '재생'}
              </button>
              <button class="action-btn secondary" onclick="state.m3A.time=0.2; state.m3A.isPlaying=true; buildControls('3A'); renderModule();">
                재주입
              </button>
            </div>
          </div>
        `;
  } else if (modId === '3B') {
    c.innerHTML = `
          <div class="control-group">
            <div class="control-label-row">
              <span>초기 오븐 온도 (T_init)</span>
              <span class="control-val mono" id="val-3B-t0">${state.m3B.initTemp} °C</span>
            </div>
            <input type="range" min="40" max="120" step="5" value="${state.m3B.initTemp}"
              oninput="state.m3B.initTemp=parseInt(this.value); document.getElementById('val-3B-t0').textContent=state.m3B.initTemp+' °C'; renderModule();">
          </div>
          <div class="control-group">
            <div class="control-label-row">
              <span>승온 속도 (Temperature Ramp Rate)</span>
              <span class="control-val mono" id="val-3B-ramp">${state.m3B.rampRate} °C/min</span>
            </div>
            <input type="range" min="0" max="30" step="2" value="${state.m3B.rampRate}"
              oninput="state.m3B.rampRate=parseInt(this.value); document.getElementById('val-3B-ramp').textContent=state.m3B.rampRate+' °C/min'; renderModule();">
          </div>
          <div class="control-group">
            <div class="control-label-row">
              <span>최종 오븐 온도 / 운반 기체 유량</span>
              <span class="control-val mono" id="val-3B-tf">${state.m3B.finalTemp}°C / ${state.m3B.flowGas.toFixed(1)} mL/min</span>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
              <input type="range" min="160" max="300" step="10" value="${state.m3B.finalTemp}"
                oninput="state.m3B.finalTemp=parseInt(this.value); document.getElementById('val-3B-tf').textContent=state.m3B.finalTemp+'°C / '+state.m3B.flowGas.toFixed(1)+' mL/min'; renderModule();">
              <input type="range" min="0.8" max="3.0" step="0.1" value="${state.m3B.flowGas}"
                oninput="state.m3B.flowGas=parseFloat(this.value); document.getElementById('val-3B-tf').textContent=state.m3B.finalTemp+'°C / '+state.m3B.flowGas.toFixed(1)+' mL/min'; renderModule();">
            </div>
          </div>
          <div class="control-group">
            <div class="control-label-row">
              <span>분석 시간 스크러버</span>
              <span class="control-val mono" id="val-3B-time">${state.m3B.time.toFixed(1)} min</span>
            </div>
            <input type="range" id="scrub-3B" min="0" max="15" step="0.1" value="${state.m3B.time}"
              oninput="state.m3B.time=parseFloat(this.value); document.getElementById('val-3B-time').textContent=state.m3B.time.toFixed(1)+' min'; renderModule();">
            <div class="btn-row" style="margin-top:8px;">
              <button class="action-btn" id="btn-3B-play" onclick="state.m3B.isPlaying=!state.m3B.isPlaying; this.textContent=state.m3B.isPlaying?'일시정지':'재생';">
                ${state.m3B.isPlaying ? '일시정지' : '재생'}
              </button>
              <button class="action-btn secondary" onclick="state.m3B.time=0.2; state.m3B.isPlaying=true; buildControls('3B'); renderModule();">
                재주입
              </button>
            </div>
          </div>
        `;
  } else if (modId === '4A') {
    c.innerHTML = `
          <div class="control-group">
            <div class="control-label-row"><span>분석 시료 화합물 선택</span></div>
            <div class="btn-row">
              <button class="choice-btn ${state.m4A.compound==='toluene'?'active':''}" onclick="set4ACompound('toluene')">톨루엔 (C₇H₈, M=92)</button>
              <button class="choice-btn ${state.m4A.compound==='acetone'?'active':''}" onclick="set4ACompound('acetone')">아세톤 (C₃H₆O, M=58)</button>
              <button class="choice-btn ${state.m4A.compound==='benzene'?'active':''}" onclick="set4ACompound('benzene')">벤젠 (C₆H₆, M=78)</button>
            </div>
          </div>
          <div class="control-group">
            <div class="control-label-row">
              <span>사중극자 공명 설정 질량 (Target m/z)</span>
              <span class="control-val mono" id="val-4A-mz">m/z ${state.m4A.targetMZ}</span>
            </div>
            <input type="range" min="15" max="105" step="1" value="${state.m4A.targetMZ}"
              oninput="state.m4A.targetMZ=parseInt(this.value); document.getElementById('val-4A-mz').textContent='m/z '+state.m4A.targetMZ; renderModule();">
          </div>
          <div class="control-group">
            <div class="control-label-row">
              <span>U/V 전압 비율 (분해능 vs. 감도 제어)</span>
              <span class="control-val mono" id="val-4A-uv">${Math.round(state.m4A.uvRatio*100)}%</span>
            </div>
            <input type="range" min="0.40" max="1.00" step="0.02" value="${state.m4A.uvRatio}"
              oninput="state.m4A.uvRatio=parseFloat(this.value); document.getElementById('val-4A-uv').textContent=Math.round(state.m4A.uvRatio*100)+'%'; renderModule();">
          </div>
        `;
  } else if (modId === '4B') {
    c.innerHTML = `
          <div class="control-group">
            <div class="control-label-row"><span>전자 전달 속도론 모드 (k°)</span></div>
            <div class="btn-row">
              <button class="choice-btn ${state.m4B.k0Mode==='reversible'?'active':''}" onclick="set4BMode('reversible')">가역계 (ΔEp ≈ 59 mV)</button>
              <button class="choice-btn ${state.m4B.k0Mode==='quasi'?'active':''}" onclick="set4BMode('quasi')">준가역계 (ΔEp 증가)</button>
            </div>
          </div>
          <div class="control-group">
            <div class="control-label-row">
              <span>전위 주사 속도 (Scan Rate, v)</span>
              <span class="control-val mono" id="val-4B-v">${state.m4B.scanRate} mV/s</span>
            </div>
            <input type="range" min="20" max="400" step="10" value="${state.m4B.scanRate}"
              oninput="state.m4B.scanRate=parseInt(this.value); document.getElementById('val-4B-v').textContent=state.m4B.scanRate+' mV/s'; renderModule();">
          </div>
          <div class="control-group">
            <div class="control-label-row">
              <span>형식 전위 (E°')</span>
              <span class="control-val mono" id="val-4B-e0">${state.m4B.e0.toFixed(2)} V</span>
            </div>
            <input type="range" min="0.10" max="0.45" step="0.01" value="${state.m4B.e0}"
              oninput="state.m4B.e0=parseFloat(this.value); document.getElementById('val-4B-e0').textContent=state.m4B.e0.toFixed(2)+' V'; renderModule();">
          </div>
          <div class="control-group">
            <div class="control-label-row">
              <span>삼각파 전위 주사 진행률</span>
              <span class="control-val mono" id="val-4B-prog">${Math.round(state.m4B.progress*100)}%</span>
            </div>
            <input type="range" id="scrub-4B" min="0.02" max="1.00" step="0.01" value="${state.m4B.progress}"
              oninput="state.m4B.progress=parseFloat(this.value); document.getElementById('val-4B-prog').textContent=Math.round(state.m4B.progress*100)+'%'; renderModule();">
            <div class="btn-row" style="margin-top:8px;">
              <button class="action-btn" id="btn-4B-play" onclick="state.m4B.isPlaying=!state.m4B.isPlaying; this.textContent=state.m4B.isPlaying?'주사 정지':'자동 주사';">
                ${state.m4B.isPlaying ? '주사 정지' : '자동 주사'}
              </button>
            </div>
          </div>
        `;
  }
}

// Helper setters
function set1AAcid(acid) { state.m1A.acid = acid; buildControls('1A'); renderModule(); }
function set1BFlask(idx) { state.m1B.selectedFlask = idx; buildControls('1B'); renderModule(); }
function set1CMetal(m) { state.m1C.metal = m; buildControls('1C'); renderModule(); }
function set2BSample(s) { state.m2B.sample = s; buildControls('2B'); renderModule(); }
function set3AMode(mode) { state.m3A.mode = mode; buildControls('3A'); renderModule(); }
function set4ACompound(comp) {
  state.m4A.compound = comp;
  state.m4A.targetMZ = comp === 'toluene' ? 91 : (comp === 'acetone' ? 43 : 78);
  buildControls('4A');
  renderModule();
}
function set4BMode(mode) { state.m4B.k0Mode = mode; buildControls('4B'); renderModule(); }

export {
  buildControls,
  set1AAcid,
  set1BFlask,
  set1CMetal,
  set2BSample,
  set3AMode,
  set4ACompound,
  set4BMode,
};
