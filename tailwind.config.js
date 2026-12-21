/** @type {import('tailwindcss').Config} */
// 페이지별 Tailwind 설정은 src/<페이지>/tailwind.config.js에 있고, 각 CSS 파일이 @config로 골라 씁니다.
// 이 파일은 @config가 없는 CSS(분석화학 페이지 등, Tailwind를 쓰지 않음)를 처리할 때 경고가 나지 않게 두는 기본값입니다.
export default {
  content: ['./pages/index.html'],
};
