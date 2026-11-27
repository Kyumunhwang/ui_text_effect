export type EffectId =
  | 'typewriter'
  | 'fade-up'
  | 'letter-stagger'
  | 'count-up'
  | 'scramble'
  | 'mask-reveal'
  | 'highlight'
  | 'word-rotate'
  | 'blur-in';

export interface TextEffectPattern {
  id: EffectId;
  number: string;
  titleKo: string;
  titleEn: string;
  defaultText: string;
  inputHint: string;
  summary: string;
  tags: string[];
  uxGuide: {
    whenToUse: string;
    timingTip: string;
    caution: string;
  };
  reactCode: string;
  htmlCode: string;
}

export const TEXT_EFFECT_PATTERNS: TextEffectPattern[] = [
  {
    id: 'typewriter',
    number: '01',
    titleKo: '타이핑',
    titleEn: 'Typewriter',
    defaultText: '반가워요',
    inputHint: '예: 반가워요, 오늘도 화이팅!',
    summary:
      '한 글자씩 타자를 치듯 순차 출력하고, 점멸 커서로 대화형·AI 응답감을 전달하는 효과입니다.',
    tags: ['온보딩', 'AI 응답', '히어로 카피'],
    uxGuide: {
      whenToUse:
        '환영 인사, AI 어시스턴트 답변, 스토리텔링형 인트로처럼 시선을 한 문장에 집중시키고 싶을 때 적합합니다.',
      timingTip:
        '글자당 65~95ms 간격이 가장 읽기 편하며, 완료 후 커서는 2~3회 깜빡이거나 부드럽게 유지하세요.',
      caution:
        '2줄 이상의 긴 본문에 적용하면 가독성과 대기 피로도가 커지므로 15자 이내의 짧은 헤드라인에 권장합니다.',
    },
    reactCode: `import { useEffect, useState } from 'react';

interface TypewriterTextProps {
  text?: string;
  speedMs?: number;
}

export function TypewriterText({
  text = '반가워요',
  speedMs = 90,
}: TypewriterTextProps) {
  const [displayed, setDisplayed] = useState('');

  useEffect(() => {
    setDisplayed('');
    const chars = Array.from(text);
    let index = 0;

    const timer = window.setInterval(() => {
      index += 1;
      setDisplayed(chars.slice(0, index).join(''));
      if (index >= chars.length) {
        window.clearInterval(timer);
      }
    }, speedMs);

    return () => window.clearInterval(timer);
  }, [text, speedMs]);

  return (
    <>
      <style>{\`
        @keyframes cursor-blink {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
      \`}</style>
      <span className="inline-flex items-center text-3xl font-bold tracking-tight text-[#191F28]">
        <span>{displayed}</span>
        <span
          aria-hidden="true"
          className="ml-1 inline-block h-[1.05em] w-[3px] rounded-full bg-[#3182F6]"
          style={{ animation: 'cursor-blink 0.9s infinite' }}
        />
      </span>
    </>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .typewriter {
      display: inline-flex;
      align-items: center;
      font-family: 'Pretendard', -apple-system, sans-serif;
      font-size: 32px;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: #191F28;
    }
    .typewriter-cursor {
      width: 3px;
      height: 1.05em;
      margin-left: 4px;
      border-radius: 999px;
      background-color: #3182F6;
      animation: cursorBlink 0.9s infinite;
    }
    @keyframes cursorBlink {
      0%, 49% { opacity: 1; }
      50%, 100% { opacity: 0; }
    }
  </style>
</head>
<body>
  <div class="typewriter">
    <span id="tw-text"></span>
    <span class="typewriter-cursor" aria-hidden="true"></span>
  </div>

  <script>
    const text = '반가워요';
    const target = document.getElementById('tw-text');
    const chars = Array.from(text);
    let idx = 0;

    const timer = setInterval(() => {
      idx += 1;
      target.textContent = chars.slice(0, idx).join('');
      if (idx >= chars.length) clearInterval(timer);
    }, 90);
  </script>
</body>
</html>`,
  },
  {
    id: 'fade-up',
    number: '02',
    titleKo: '페이드 업',
    titleEn: 'Fade up',
    defaultText: '디자인 팁',
    inputHint: '예: 디자인 팁, 새로운 시작',
    summary:
      '투명도와 Y축 이동을 결합해 아래에서 위로 가볍게 떠오르며 정돈된 등장감을 주는 기본 모션입니다.',
    tags: ['카드 타이틀', '섹션 헤더', '가장 범용적'],
    uxGuide: {
      whenToUse:
        '랜딩 페이지 섹션 제목, 배너 문구, 카드 콘텐츠 등장 등 모든 프로덕트 UI의 기본 트랜지션으로 사용합니다.',
      timingTip:
        '이동 거리는 14~20px, 지속 시간은 450~600ms, 이징은 cubic-bezier(0.16, 1, 0.3, 1)가 가장 자연스럽습니다.',
      caution:
        '이동 거리가 40px 이상 과도하면 화면이 산만해 보이고 레이아웃 점프처럼 느껴질 수 있습니다.',
    },
    reactCode: `interface FadeUpTextProps {
  text?: string;
  durationMs?: number;
}

export function FadeUpText({
  text = '디자인 팁',
  durationMs = 550,
}: FadeUpTextProps) {
  return (
    <>
      <style>{\`
        @keyframes fade-up-in {
          0% {
            opacity: 0;
            transform: translateY(18px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
      \`}</style>
      <h2
        className="text-3xl font-bold tracking-tight text-[#191F28]"
        style={{
          animation: \`fade-up-in \${durationMs}ms cubic-bezier(0.16, 1, 0.3, 1) both\`,
        }}
      >
        {text}
      </h2>
    </>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .fade-up {
      font-family: 'Pretendard', -apple-system, sans-serif;
      font-size: 32px;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: #191F28;
      animation: fadeUpIn 550ms cubic-bezier(0.16, 1, 0.3, 1) both;
    }
    @keyframes fadeUpIn {
      0% {
        opacity: 0;
        transform: translateY(18px);
      }
      100% {
        opacity: 1;
        transform: translateY(0);
      }
    }
  </style>
</head>
<body>
  <h2 class="fade-up">디자인 팁</h2>
</body>
</html>`,
  },
  {
    id: 'letter-stagger',
    number: '03',
    titleKo: '글자 순차 등장',
    titleEn: 'Letter stagger',
    defaultText: '하나씩 나와요',
    inputHint: '예: 하나씩 나와요, 경쾌한 리듬',
    summary:
      '문장을 글자 단위로 분리하고 짧은 지연(Stagger)을 부여해 리드미컬하고 탄성 있는 등장감을 만듭니다.',
    tags: ['스플래시', '프로모션', '리듬감'],
    uxGuide: {
      whenToUse:
        '이벤트 타이틀, 짧은 슬로건, 브랜드 메시지를 생동감 있고 경쾌하게 전달하고 싶을 때 효과적입니다.',
      timingTip:
        '글자당 지연은 35~55ms가 적당합니다. 공백 문자(\u00A0)의 너비가 붕괴되지 않도록 보존해야 합니다.',
      caution:
        '스크린 리더 사용자를 위해 부모 컨테이너에 aria-label로 원문을 제공하고, 글자 span은 aria-hidden 처리하세요.',
    },
    reactCode: `interface LetterStaggerTextProps {
  text?: string;
  staggerMs?: number;
}

export function LetterStaggerText({
  text = '하나씩 나와요',
  staggerMs = 45,
}: LetterStaggerTextProps) {
  const chars = Array.from(text);

  return (
    <>
      <style>{\`
        @keyframes letter-pop {
          0% {
            opacity: 0;
            transform: translateY(14px) scale(0.95);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      \`}</style>
      <span
        aria-label={text}
        className="inline-flex flex-wrap justify-center text-3xl font-bold tracking-tight text-[#191F28]"
      >
        {chars.map((char, idx) => (
          <span
            key={\`\${idx}-\${char}\`}
            aria-hidden="true"
            className="inline-block whitespace-pre"
            style={{
              animation: 'letter-pop 460ms cubic-bezier(0.22, 1, 0.36, 1) both',
              animationDelay: \`\${idx * staggerMs}ms\`,
            }}
          >
            {char === ' ' ? '\\u00A0' : char}
          </span>
        ))}
      </span>
    </>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .stagger-wrap {
      display: inline-flex;
      font-family: 'Pretendard', -apple-system, sans-serif;
      font-size: 32px;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: #191F28;
    }
    .stagger-char {
      display: inline-block;
      animation: letterPop 460ms cubic-bezier(0.22, 1, 0.36, 1) both;
    }
    @keyframes letterPop {
      0% {
        opacity: 0;
        transform: translateY(14px) scale(0.95);
      }
      100% {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }
  </style>
</head>
<body>
  <div id="stagger" class="stagger-wrap" aria-label="하나씩 나와요"></div>

  <script>
    const text = '하나씩 나와요';
    const root = document.getElementById('stagger');
    Array.from(text).forEach((char, idx) => {
      const span = document.createElement('span');
      span.className = 'stagger-char';
      span.textContent = char === ' ' ? '\\u00A0' : char;
      span.style.animationDelay = \`\${idx * 45}ms\`;
      span.setAttribute('aria-hidden', 'true');
      root.appendChild(span);
    });
  </script>
</body>
</html>`,
  },
  {
    id: 'count-up',
    number: '04',
    titleKo: '카운트 업',
    titleEn: 'Count up',
    defaultText: '1219명',
    inputHint: '예: 1219명, 98%, 35000원',
    summary:
      'requestAnimationFrame과 Ease-out 곡선을 활용해 0부터 목표 수치까지 부드럽게 감속하며 도달하는 숫자 모션입니다.',
    tags: ['지표/KPI', '핀테크', '사회적 증거'],
    uxGuide: {
      whenToUse:
        '누적 가입자 수, 수익률, 절약 금액, 달성률 등 핵심 숫자의 신뢰감과 성취감을 강조할 때 필수적입니다.',
      timingTip:
        '숫자 폭이 흔들리지 않도록 tabular-nums(고정폭 숫자)를 반드시 적용하고, 900~1200ms 내외로 완료하세요.',
      caution:
        '실시간으로 값이 자주 바뀌는 대시보드 테이블 셀 전체에 적용하면 오히려 눈이 피로해지므로 대표 KPI에만 사용하세요.',
    },
    reactCode: `import { useEffect, useState } from 'react';

interface CountUpNumberProps {
  target?: number;
  suffix?: string;
  durationMs?: number;
}

export function CountUpNumber({
  target = 1219,
  suffix = '명',
  durationMs = 1100,
}: CountUpNumberProps) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let frameId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / durationMs, 1);
      // Ease-out cubic: starts fast and decelerates cleanly near the target
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [target, durationMs]);

  return (
    <div className="inline-flex items-baseline gap-0.5 tabular-nums tracking-tight">
      <span className="text-4xl font-extrabold text-[#3182F6]">
        {value.toLocaleString('ko-KR')}
      </span>
      {suffix && (
        <span className="text-xl font-bold text-[#191F28]">{suffix}</span>
      )}
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .count-wrap {
      display: inline-flex;
      align-items: baseline;
      gap: 2px;
      font-family: 'Pretendard', -apple-system, sans-serif;
      font-variant-numeric: tabular-nums;
      letter-spacing: -0.02em;
    }
    .count-num {
      font-size: 38px;
      font-weight: 800;
      color: #3182F6;
    }
    .count-unit {
      font-size: 20px;
      font-weight: 700;
      color: #191F28;
    }
  </style>
</head>
<body>
  <div class="count-wrap">
    <span id="count-val" class="count-num">0</span>
    <span class="count-unit">명</span>
  </div>

  <script>
    const target = 1219;
    const duration = 1100;
    const el = document.getElementById('count-val');
    const start = performance.now();

    function update(now) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString('ko-KR');
      if (p < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  </script>
</body>
</html>`,
  },
  {
    id: 'scramble',
    number: '05',
    titleKo: '스크램블',
    titleEn: 'Scramble',
    defaultText: 'UX 사전',
    inputHint: '예: UX 사전, TECH LAB, 2026',
    summary:
      '무작위 문자들이 해독되듯 순차적으로 원래 글자로 고정되며 테크니컬하고 스마트한 인상을 주는 효과입니다.',
    tags: ['테크/AI', '디코딩', '호버 인터랙션'],
    uxGuide: {
      whenToUse:
        '개발자 도구, 보안/데이터 플랫폼, 사전·용어집 타이틀, 호버 시 주목도를 높이고 싶은 메뉴에 어울립니다.',
      timingTip:
        '전체 해독 시간은 600~900ms로 짧게 유지하고, 공백은 스크램블하지 않아야 레이아웃 흔들림이 줄어듭니다.',
      caution:
        '한글 자모 조합 대신 완성형 문자/영문 기호 풀을 활용하면 깜빡임이 적고 모던한 디코딩 느낌을 유지합니다.',
    },
    reactCode: `import { useEffect, useState } from 'react';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*';

interface ScrambleTextProps {
  text?: string;
  intervalMs?: number;
}

export function ScrambleText({
  text = 'UX 사전',
  intervalMs = 36,
}: ScrambleTextProps) {
  const [output, setOutput] = useState(text);

  useEffect(() => {
    const chars = Array.from(text);
    let step = 0;

    const timer = window.setInterval(() => {
      const next = chars
        .map((char, idx) => {
          if (char === ' ') return ' ';
          if (idx < step) return char;
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join('');

      setOutput(next);
      step += 0.35;

      if (step >= chars.length) {
        setOutput(text);
        window.clearInterval(timer);
      }
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [text, intervalMs]);

  return (
    <span className="inline-block font-bold tracking-tight text-3xl text-[#191F28] tabular-nums">
      {output}
    </span>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .scramble-text {
      font-family: 'Pretendard', -apple-system, sans-serif;
      font-size: 32px;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: #191F28;
      font-variant-numeric: tabular-nums;
    }
  </style>
</head>
<body>
  <span id="scramble" class="scramble-text">UX 사전</span>

  <script>
    const finalText = 'UX 사전';
    const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*';
    const el = document.getElementById('scramble');
    const chars = Array.from(finalText);
    let step = 0;

    const timer = setInterval(() => {
      el.textContent = chars
        .map((ch, idx) => {
          if (ch === ' ') return ' ';
          if (idx < step) return ch;
          return glyphs[Math.floor(Math.random() * glyphs.length)];
        })
        .join('');
      step += 0.35;
      if (step >= chars.length) {
        el.textContent = finalText;
        clearInterval(timer);
      }
    }, 36);
  </script>
</body>
</html>`,
  },
  {
    id: 'mask-reveal',
    number: '06',
    titleKo: '마스크 리빌',
    titleEn: 'Mask reveal',
    defaultText: '새 기능 출시',
    inputHint: '예: 새 기능 출시, 2026 업데이트',
    summary:
      'overflow-hidden 마스크 영역 안에서 글자가 경계를 뚫고 올라오듯 깔끔하게 드러나는 에디토리얼 모션입니다.',
    tags: ['릴리즈 노트', '히어로 타이틀', '고급스러움'],
    uxGuide: {
      whenToUse:
        '신기능 런칭 배너, 브랜드 캠페인 헤드라인, 매거진/포트폴리오 스타일의 정제된 첫 화면에 최적입니다.',
      timingTip:
        '마스크 컨테이너에 여유 패딩(py-1)을 두어 한글의 초성/받침이 잘리지 않도록 보호하는 것이 핵심입니다.',
      caution:
        '줄바꿈이 발생하는 긴 문장에서는 각 줄마다 별도의 마스크 래퍼를 두어야 잘림 현상이 발생하지 않습니다.',
    },
    reactCode: `interface MaskRevealTextProps {
  text?: string;
  durationMs?: number;
}

export function MaskRevealText({
  text = '새 기능 출시',
  durationMs = 620,
}: MaskRevealTextProps) {
  return (
    <>
      <style>{\`
        @keyframes mask-slide-up {
          0% {
            transform: translateY(112%);
            opacity: 0.2;
          }
          100% {
            transform: translateY(0%);
            opacity: 1;
          }
        }
      \`}</style>
      <div className="overflow-hidden py-1">
        <span
          className="inline-block text-3xl font-bold tracking-tight text-[#191F28]"
          style={{
            animation: \`mask-slide-up \${durationMs}ms cubic-bezier(0.16, 1, 0.3, 1) both\`,
          }}
        >
          {text}
        </span>
      </div>
    </>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .mask-box {
      overflow: hidden;
      padding: 4px 0;
    }
    .mask-inner {
      display: inline-block;
      font-family: 'Pretendard', -apple-system, sans-serif;
      font-size: 32px;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: #191F28;
      animation: maskSlideUp 620ms cubic-bezier(0.16, 1, 0.3, 1) both;
    }
    @keyframes maskSlideUp {
      0% {
        transform: translateY(112%);
        opacity: 0.2;
      }
      100% {
        transform: translateY(0%);
        opacity: 1;
      }
    }
  </style>
</head>
<body>
  <div class="mask-box">
    <span class="mask-inner">새 기능 출시</span>
  </div>
</body>
</html>`,
  },
  {
    id: 'highlight',
    number: '07',
    titleKo: '하이라이트',
    titleEn: 'Highlight',
    defaultText: '핵심만 기억해요',
    inputHint: '예: 핵심만 기억해요, 수수료 무료',
    summary:
      '문장 하단에 형광펜으로 밑줄을 긋듯 브랜드 컬러(#3182F6) 마커가 좌에서 우로 채워지는 강조 효과입니다.',
    tags: ['핵심 포인트', '혜택 강조', '가이드'],
    uxGuide: {
      whenToUse:
        '긴 설명 속 핵심 키워드나 사용자 혜택(예: 평생 무료, 즉시 지급)에 시선을 자연스럽게 고정할 때 사용합니다.',
      timingTip:
        '문장이 화면에 나타난 뒤 150~250ms 후에 형광펜이 그어지도록 delay를 주면 시선 유도 효과가 배가됩니다.',
      caution:
        '형광펜 배경 투명도를 18~24% 수준으로 낮게 유지해야 어두운 본문 텍스트와의 명도 대비가 깨지지 않습니다.',
    },
    reactCode: `interface HighlightTextProps {
  text?: string;
  durationMs?: number;
}

export function HighlightText({
  text = '핵심만 기억해요',
  durationMs = 680,
}: HighlightTextProps) {
  return (
    <>
      <style>{\`
        @keyframes highlight-draw {
          0% { transform: scaleX(0); }
          100% { transform: scaleX(1); }
        }
      \`}</style>
      <span className="relative inline-block px-1 text-3xl font-bold tracking-tight text-[#191F28]">
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-[2px] h-[38%] origin-left rounded-sm bg-[#3182F6]/22"
          style={{
            animation: \`highlight-draw \${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1) 180ms both\`,
          }}
        />
        <span className="relative z-10">{text}</span>
      </span>
    </>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .highlight-wrap {
      position: relative;
      display: inline-block;
      padding: 0 4px;
      font-family: 'Pretendard', -apple-system, sans-serif;
      font-size: 32px;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: #191F28;
    }
    .highlight-bar {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 2px;
      height: 38%;
      border-radius: 4px;
      background-color: rgba(49, 130, 246, 0.22);
      transform-origin: left center;
      animation: highlightDraw 680ms cubic-bezier(0.22, 1, 0.36, 1) 180ms both;
    }
    .highlight-label {
      position: relative;
      z-index: 1;
    }
    @keyframes highlightDraw {
      0% { transform: scaleX(0); }
      100% { transform: scaleX(1); }
    }
  </style>
</head>
<body>
  <span class="highlight-wrap">
    <span class="highlight-bar" aria-hidden="true"></span>
    <span class="highlight-label">핵심만 기억해요</span>
  </span>
</body>
</html>`,
  },
  {
    id: 'word-rotate',
    number: '08',
    titleKo: '단어 교체',
    titleEn: 'Word rotate',
    defaultText: '오늘은 | 개발, 디자인, 기획, 출시',
    inputHint: '형식: 고정문구 | 단어1, 단어2, 단어3',
    summary:
      '문장의 고정된 맥락은 유지한 채 핵심 키워드만 위아래로 부드럽게 롤링 교체하여 다양한 가치를 한 줄에 담습니다.',
    tags: ['멀티 유즈케이스', '슬로건', '동적 키워드'],
    uxGuide: {
      whenToUse:
        '하나의 제품이 제공하는 여러 역할/기능(예: 오늘은 개발 / 디자인 / 기획)을 좁은 헤더 공간에 압축할 때 유용합니다.',
      timingTip:
        '교체 주기는 최소 1.8~2.4초 이상 확보해 사용자가 단어를 충분히 인지한 뒤 다음 단어로 넘어가도록 하세요.',
      caution:
        '교체되는 단어의 길이가 크게 다르면 뒷부분 텍스트가 흔들릴 수 있으므로 고정폭 또는 마지막 어절에 배치하세요.',
    },
    reactCode: `import { useEffect, useState } from 'react';

interface WordRotateTextProps {
  prefix?: string;
  words?: string[];
  intervalMs?: number;
}

export function WordRotateText({
  prefix = '오늘은',
  words = ['개발', '디자인', '기획', '출시'],
  intervalMs = 2000,
}: WordRotateTextProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [words.length, intervalMs]);

  return (
    <>
      <style>{\`
        @keyframes word-slide-in {
          0% {
            opacity: 0;
            transform: translateY(55%);
          }
          100% {
            opacity: 1;
            transform: translateY(0%);
          }
        }
      \`}</style>
      <div className="inline-flex items-baseline gap-2 text-3xl font-bold tracking-tight text-[#191F28]">
        <span>{prefix}</span>
        <span className="inline-flex h-[1.3em] items-center overflow-hidden">
          <span
            key={words[index]}
            className="inline-block text-[#3182F6]"
            style={{
              animation: 'word-slide-in 420ms cubic-bezier(0.16, 1, 0.3, 1) both',
            }}
          >
            {words[index]}
          </span>
        </span>
      </div>
    </>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .rotate-wrap {
      display: inline-flex;
      align-items: baseline;
      gap: 8px;
      font-family: 'Pretendard', -apple-system, sans-serif;
      font-size: 32px;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: #191F28;
    }
    .rotate-slot {
      display: inline-flex;
      height: 1.3em;
      align-items: center;
      overflow: hidden;
    }
    .rotate-word {
      display: inline-block;
      color: #3182F6;
      animation: wordSlideIn 420ms cubic-bezier(0.16, 1, 0.3, 1) both;
    }
    @keyframes wordSlideIn {
      0% {
        opacity: 0;
        transform: translateY(55%);
      }
      100% {
        opacity: 1;
        transform: translateY(0%);
      }
    }
  </style>
</head>
<body>
  <div class="rotate-wrap">
    <span>오늘은</span>
    <span class="rotate-slot">
      <span id="rotate-word" class="rotate-word">개발</span>
    </span>
  </div>

  <script>
    const words = ['개발', '디자인', '기획', '출시'];
    const slot = document.querySelector('.rotate-slot');
    let idx = 0;

    setInterval(() => {
      idx = (idx + 1) % words.length;
      const next = document.createElement('span');
      next.className = 'rotate-word';
      next.textContent = words[idx];
      slot.replaceChildren(next);
    }, 2000);
  </script>
</body>
</html>`,
  },
  {
    id: 'blur-in',
    number: '09',
    titleKo: '블러 인',
    titleEn: 'Blur in',
    defaultText: '지금 집중',
    inputHint: '예: 지금 집중, 선명한 경험',
    summary:
      '초점이 흐려진 상태(filter: blur)에서 투명도·크기가 함께 선명하게 맞춰지며 시네마틱한 몰입감을 주는 효과입니다.',
    tags: ['몰입감', '포커스', '시네마틱'],
    uxGuide: {
      whenToUse:
        '온보딩 핵심 가치 선언, 다크/미니멀 랜딩 페이지, 집중 모드 진입 화면 등에서 묵직한 몰입감을 줄 때 좋습니다.',
      timingTip:
        '초기 blur는 10~14px, 지속 시간은 650~850ms가 적당하며 scale(0.96 -> 1)을 더하면 깊이가 살아납니다.',
      caution:
        'filter: blur() 애니메이션은 GPU 합성 부담이 있으므로 한 화면에서 동시에 5개 이상 남용하지 않도록 주의하세요.',
    },
    reactCode: `interface BlurInTextProps {
  text?: string;
  durationMs?: number;
}

export function BlurInText({
  text = '지금 집중',
  durationMs = 700,
}: BlurInTextProps) {
  return (
    <>
      <style>{\`
        @keyframes blur-focus-in {
          0% {
            opacity: 0;
            filter: blur(12px);
            transform: scale(0.96);
          }
          100% {
            opacity: 1;
            filter: blur(0px);
            transform: scale(1);
          }
        }
      \`}</style>
      <span
        className="inline-block text-3xl font-bold tracking-tight text-[#191F28]"
        style={{
          animation: \`blur-focus-in \${durationMs}ms cubic-bezier(0.16, 1, 0.3, 1) both\`,
        }}
      >
        {text}
      </span>
    </>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .blur-in {
      display: inline-block;
      font-family: 'Pretendard', -apple-system, sans-serif;
      font-size: 32px;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: #191F28;
      animation: blurFocusIn 700ms cubic-bezier(0.16, 1, 0.3, 1) both;
    }
    @keyframes blurFocusIn {
      0% {
        opacity: 0;
        filter: blur(12px);
        transform: scale(0.96);
      }
      100% {
        opacity: 1;
        filter: blur(0px);
        transform: scale(1);
      }
    }
  </style>
</head>
<body>
  <span class="blur-in">지금 집중</span>
</body>
</html>`,
  },
];
