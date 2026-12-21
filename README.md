# Peak of Mountain · 화학 가상 실험실

대학 화학 전공(물리·분석·유기·무기·생화학) 실험실과 고등 과학(K-Science) 실험실을 모은 웹 사이트입니다.
페이지마다 폴더와 `index.html`이 있는 Vite 멀티 페이지 프로젝트입니다.

## 실행

```bash
npm install
npm run dev      # 개발 서버 (http://localhost:5173)
npm run build    # dist/ 에 정적 파일 생성
npm run preview  # 빌드 결과 미리 보기
npm run lint
```

## 페이지

| 주소 | 페이지 | 코드 |
| --- | --- | --- |
| `/` | 대학 화학 전공 실험실 허브 | `src/hub` |
| `/Physics-chemical/` | 물리화학 전공 실험실 (React) | `src/physics` |
| `/Analysis-chemical/` | 분석화학 전공 실험실 | `src/analysis` |
| `/Organic-chemical/` | 유기화학 전공 실험실 | `src/organic` |
| `/Inorganic-chemical/` | 무기화학 전공 실험실 | `src/inorganic` |
| `/Bio-chemical/` | 생유기·생화학 입체 뷰어 | `src/bio` |
| `/K-science/` | 고등 과학 가상 실험실 포털 (React) | `src/kscience` |
| `/K-science/chemical/` | K-Chem Lab 고등 화학 실험실 | `src/kchem` |

## 구조

```
index.html, <페이지 폴더>/index.html   마크업
vite.config.js                         모든 페이지를 함께 빌드하는 설정
postcss.config.js, eslint.config.js
public/                                그대로 복사되는 파일 (K-science 파비콘)
src/<페이지>/
  main.js(x)          진입점: CSS 불러오기, onclick용 함수 연결, 첫 화면 초기화
  styles.css          페이지 스타일 + Tailwind
  tailwind.config.js  페이지별 Tailwind 설정 (styles.css에서 @config로 지정)
  data/               문항·시료·커리큘럼 같은 데이터
  labs/, modules/     실험실(단원)별 코드
```

- HTML의 `onclick="함수()"`에서 부르는 함수는 각 `main.js`에서 `window`에 연결합니다. 새 버튼을 추가하면 이 목록에도 넣어야 합니다.
- Tailwind는 예전 CDN과 같은 결과가 나오도록 v3를 쓰고, 페이지 스타일 뒤에 둡니다.
- 분석화학 페이지는 원래부터 Tailwind 없이 직접 쓴 CSS만 씁니다.

## 배포

빌드가 필요하므로 GitHub Pages에서 폴더를 그대로 여는 방식은 더 이상 동작하지 않습니다.
Vercel에서 이 저장소로 프로젝트를 만들면(Root Directory는 비워 둠) Vite 프로젝트로 자동 인식됩니다.
`og:url`은 `https://peak-of-mountain.vercel.app` 주소를 가정해 적었습니다. 다른 주소로 배포하면 각 `index.html`의 `og:url`을 바꿔 주세요.
