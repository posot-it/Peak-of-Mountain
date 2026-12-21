import './styles.css';
import { switchBioTab } from './tabs.js';
import { updateSugarLab, setSugarAnomer } from './sugar.js';
import { updateAminoAcid } from './aminoAcid.js';

// HTML의 onclick 등 속성에서 부르는 함수는 전역(window)에 있어야 해서 따로 연결합니다.
Object.assign(window, {
  switchBioTab,
  updateSugarLab,
  setSugarAnomer,
  updateAminoAcid,
});

// 페이지 로드 시 초기화
window.addEventListener('DOMContentLoaded', () => {
  updateSugarLab();
  updateAminoAcid();
});
