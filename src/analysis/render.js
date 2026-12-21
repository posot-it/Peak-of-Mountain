import { state } from './state.js';
import { render1A } from './modules/1A-titration.js';
import { render1B } from './modules/1B-standardAddition.js';
import { render1C } from './modules/1C-edta.js';
import { render2A } from './modules/2A-uvVis.js';
import { render2B } from './modules/2B-ftir.js';
import { render3A } from './modules/3A-hplc.js';
import { render3B } from './modules/3B-gc.js';
import { render4A } from './modules/4A-massSpec.js';
import { render4B } from './modules/4B-voltammetry.js';

// =========================================================================
// SCIENTIFIC MATH & RENDERING ENGINES FOR ALL 9 MODULES
// =========================================================================
function renderModule() {
  const modId = state.moduleId;
  if (modId === '1A') render1A();
  else if (modId === '1B') render1B();
  else if (modId === '1C') render1C();
  else if (modId === '2A') render2A();
  else if (modId === '2B') render2B();
  else if (modId === '3A') render3A();
  else if (modId === '3B') render3B();
  else if (modId === '4A') render4A();
  else if (modId === '4B') render4B();
}

export { renderModule };
