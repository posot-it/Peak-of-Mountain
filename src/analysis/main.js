import './styles.css';
import { state } from './state.js';
import {
  goHome,
  openModule,
  toggleChartGuide,
  toggleQuiz,
  answerQuiz,
  inspectPart,
} from './navigation.js';
import {
  set1AAcid,
  set1BFlask,
  set1CMetal,
  set2BSample,
  buildControls,
  set3AMode,
  set4ACompound,
  set4BMode,
} from './controls.js';
import { renderModule } from './render.js';
import { animationLoop } from './animation.js';

// HTML의 onclick 등 속성에서 부르는 함수는 전역(window)에 있어야 해서 따로 연결합니다.
Object.assign(window, {
  goHome,
  openModule,
  toggleChartGuide,
  toggleQuiz,
  answerQuiz,
  set1AAcid,
  state,
  renderModule,
  set1BFlask,
  set1CMetal,
  set2BSample,
  buildControls,
  set3AMode,
  set4ACompound,
  set4BMode,
  inspectPart,
});

window.onload = function () {
  goHome();
  requestAnimationFrame(animationLoop);
};
