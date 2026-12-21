import './styles.css';
import { renderHubGrid, setFilter, enterWorkspace } from './hub.js';
import {
  openUrlModal,
  closeDetailModal,
  closeUrlModal,
  resetUrls,
  saveUrls,
  openDetailModal,
} from './modals.js';

// HTML의 onclick 등 속성에서 부르는 함수는 전역(window)에 있어야 해서 따로 연결합니다.
Object.assign(window, {
  openUrlModal,
  setFilter,
  renderHubGrid,
  closeDetailModal,
  closeUrlModal,
  resetUrls,
  saveUrls,
  enterWorkspace,
  openDetailModal,
});

window.addEventListener('DOMContentLoaded', () => {
  renderHubGrid();
});
