/** @type {import('tailwindcss').Config} */
export default {
  // 원래 페이지의 tailwind.config 내용을 그대로 옮기고 content만 더했습니다.
  content: {
    relative: true,
    files: ['../../pages/Bio-chemical/index.html', './**/*.js'],
  },
  darkMode: 'class',
};
