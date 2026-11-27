# UI/UX 글자 효과 라이브러리 (Kinetic Typography Showcase)

무거운 외부 애니메이션 라이브러리 없이 **순수 React Hooks + CSS Keyframes/Transitions + Tailwind CSS**만으로 구현한 9가지 UI/UX 글자 효과 인터랙티브 쇼케이스 및 코드 스니펫 라이브러리입니다.

## 포함된 9가지 글자 효과

| 번호 | 효과명 | 영문명 | 주요 활용처 |
| --- | --- | --- | --- |
| `01` | 타이핑 | Typewriter | 온보딩 인사, AI 응답, 히어로 카피 |
| `02` | 페이드 업 | Fade up | 카드 타이틀, 섹션 헤더 |
| `03` | 글자 순차 등장 | Letter stagger | 스플래시, 프로모션 슬로건 |
| `04` | 카운트 업 | Count up | KPI 지표, 누적 사용자 수 |
| `05` | 스크램블 | Scramble | 테크/AI 타이틀, 용어집 |
| `06` | 마스크 리빌 | Mask reveal | 릴리즈 노트, 신기능 배너 |
| `07` | 하이라이트 | Highlight | 핵심 키워드 및 혜택 강조 |
| `08` | 단어 교체 | Word rotate | 멀티 유즈케이스 헤드라인 |
| `09` | 블러 인 | Blur in | 몰입형 인트로, 포커스 화면 |

## 로컬 실행 방법

```bash
# 의존성 설치
npm install

# 개발 서버 실행 (포트 3019)
npm run dev:text-effects

# 프로덕션 빌드 (dist 폴더 생성)
npm run build
```

## Render Static Site 배포 가이드

저장소에 포함된 `render.yaml` Blueprint 또는 Render 대시보드에서 아래 설정으로 즉시 정적 호스팅이 가능합니다.

- **Service Type**: Static Site
- **Build Command**: `npm install && npm run build`
- **Publish Directory**: `dist`
- **Rewrite Rule**: `/*` → `/index.html`
