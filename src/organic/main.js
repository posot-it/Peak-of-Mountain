import './styles.css';
import {
  initLobby,
  backToLobby,
  enterLab,
  toggleGlobalPredictMode,
  switchSubTab,
} from './lobby.js';
import { updateNewman, setDihedral } from './labs/newman.js';
import { updateChair, triggerRingFlip, setChairDir } from './labs/chair.js';
import {
  initRSProblems,
  randomRSProblem,
  loadRSProblem,
  toggleRSPriority,
  checkRSAnswer,
} from './labs/chirality.js';
import { updateReactionLab, setMechStep, playMechSteps } from './labs/reactions.js';
import {
  initNamedReactions,
  filterNamedReactions,
  setNamedCategory,
  selectNamedReaction,
} from './labs/namedReactions.js';
import { updateAlkene, updateEAS, updateCarbonyl } from './labs/synthesis.js';
import {
  initSpectraLab,
  loadSpectrumSample,
  randomUnknownSample,
  setC13Mode,
  checkSpectrumGuess,
} from './labs/spectroscopy.js';
import {
  initRetroLab,
  loadRetroPuzzle,
  toggleRetroHint,
  resetRetroSteps,
  addRetroStep,
  trimRetroSteps,
} from './labs/retrosynthesis.js';
import {
  updateFMO,
  updateCycloaddition,
  updateSigmatropic,
  toggleLab6Guide,
  setFMOCondition,
  animateFMORotation,
  checkLab6Quiz,
  setCycloApproach,
  inspectFmoOrbital,
} from './labs/pericyclic.js';
import {
  initPkaLab,
  initResonanceLab,
  toggleLab7Guide,
  updatePkaLab,
  inspectArioFactor,
  checkLab7Quiz,
  updateResonanceLab,
  toggleResArrows,
  inspectResSite,
} from './labs/acidity.js';

// HTML의 onclick 등 속성에서 부르는 함수는 전역(window)에 있어야 해서 따로 연결합니다.
Object.assign(window, {
  backToLobby,
  enterLab,
  toggleGlobalPredictMode,
  switchSubTab,
  updateNewman,
  setDihedral,
  triggerRingFlip,
  setChairDir,
  updateChair,
  randomRSProblem,
  loadRSProblem,
  toggleRSPriority,
  checkRSAnswer,
  updateReactionLab,
  setMechStep,
  playMechSteps,
  filterNamedReactions,
  setNamedCategory,
  updateAlkene,
  updateEAS,
  updateCarbonyl,
  loadSpectrumSample,
  randomUnknownSample,
  setC13Mode,
  loadRetroPuzzle,
  toggleRetroHint,
  resetRetroSteps,
  toggleLab6Guide,
  updateFMO,
  setFMOCondition,
  animateFMORotation,
  checkLab6Quiz,
  updateCycloaddition,
  setCycloApproach,
  updateSigmatropic,
  toggleLab7Guide,
  updatePkaLab,
  inspectArioFactor,
  checkLab7Quiz,
  updateResonanceLab,
  toggleResArrows,
  selectNamedReaction,
  checkSpectrumGuess,
  addRetroStep,
  trimRetroSteps,
  inspectFmoOrbital,
  inspectResSite,
});

// -------------------------------------------------------------------------
// 페이지 로드 시 전체 모듈 초기화
// -------------------------------------------------------------------------
window.onload = function () {
  initLobby();
  updateNewman();
  updateChair();
  initRSProblems();
  updateReactionLab();
  initNamedReactions();
  updateAlkene();
  updateEAS();
  updateCarbonyl();
  initSpectraLab();
  initRetroLab();
  updateFMO();
  updateCycloaddition();
  updateSigmatropic();
  initPkaLab();
  initResonanceLab();
};
