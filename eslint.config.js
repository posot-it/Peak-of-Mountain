import js from '@eslint/js';
import globals from 'globals';

export default [
  { ignores: ['dist', 'K-science'] },
  js.configs.recommended,
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    rules: {
      // 원래 코드에 있던 안 쓰는 변수·값은 동작과 무관해서 경고로만 둡니다.
      'no-unused-vars': ['warn', { caughtErrors: 'none' }],
      'no-useless-assignment': 'warn',
    },
  },
  {
    // JSX 안에서만 쓰는 컴포넌트 이름(대문자 시작)은 ESLint가 사용 여부를 못 봐서 제외합니다.
    files: ['**/*.jsx'],
    rules: {
      'no-unused-vars': ['warn', { caughtErrors: 'none', varsIgnorePattern: '^[A-Z_]' }],
    },
  },
  {
    files: ['*.config.js', 'src/**/tailwind.config.js'],
    languageOptions: { globals: globals.node },
  },
];
