import { state } from './state.js';
import { render2B } from './modules/2B-ftir.js';
import { render3A } from './modules/3A-hplc.js';
import { render3B } from './modules/3B-gc.js';
import { render4B } from './modules/4B-voltammetry.js';

// =========================================================================
// CONTINUOUS ANIMATION LOOP (2B Mirror, 3A HPLC, 3B GC, 4B CV)
// =========================================================================
let lastFrame = performance.now();
function animationLoop(now) {
  const dt = (now - lastFrame) / 1000;
  lastFrame = now;

  if (state.view === 'lab') {
    if (state.moduleId === '2B' && state.m2B.oscillating) {
      state.m2B.delta += dt * 0.025;
      if (state.m2B.delta > 0.025) state.m2B.delta = -0.025;
      const valEl = document.getElementById('val-2B-delta');
      if (valEl) valEl.textContent = state.m2B.delta.toFixed(3) + ' cm';
      render2B();
    } else if (state.moduleId === '3A' && state.m3A.isPlaying) {
      state.m3A.time += dt * 1.1;
      if (state.m3A.time > 14.0) state.m3A.time = 0.0;
      const sc = document.getElementById('scrub-3A');
      const vl = document.getElementById('val-3A-time');
      if (sc) sc.value = state.m3A.time;
      if (vl) vl.textContent = state.m3A.time.toFixed(1) + ' min';
      render3A();
    } else if (state.moduleId === '3B' && state.m3B.isPlaying) {
      state.m3B.time += dt * 1.15;
      if (state.m3B.time > 15.0) state.m3B.time = 0.0;
      const sc = document.getElementById('scrub-3B');
      const vl = document.getElementById('val-3B-time');
      if (sc) sc.value = state.m3B.time;
      if (vl) vl.textContent = state.m3B.time.toFixed(1) + ' min';
      render3B();
    } else if (state.moduleId === '4B' && state.m4B.isPlaying) {
      state.m4B.progress += dt * 0.18;
      if (state.m4B.progress > 1.0) state.m4B.progress = 0.02;
      const sc = document.getElementById('scrub-4B');
      const vl = document.getElementById('val-4B-prog');
      if (sc) sc.value = state.m4B.progress;
      if (vl) vl.textContent = Math.round(state.m4B.progress * 100) + '%';
      render4B();
    }
  }
  requestAnimationFrame(animationLoop);
}

export { animationLoop };
