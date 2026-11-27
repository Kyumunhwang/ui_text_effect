import { useEffect, useMemo, useState } from 'react';
import type { DemoComponentProps } from './types';

function parseRotateInput(raw: string): { prefix: string; words: string[] } {
  const cleaned = raw.trim();
  if (!cleaned) {
    return { prefix: '오늘은', words: ['개발', '디자인', '기획', '출시'] };
  }

  if (cleaned.includes('|')) {
    const [prefixPart, wordsPart] = cleaned.split('|');
    const words = wordsPart
      .split(',')
      .map((w) => w.trim())
      .filter(Boolean);
    return {
      prefix: prefixPart.trim(),
      words: words.length > 0 ? words : ['개발', '디자인', '기획', '출시'],
    };
  }

  if (cleaned.includes(',')) {
    const words = cleaned
      .split(',')
      .map((w) => w.trim())
      .filter(Boolean);
    return {
      prefix: '',
      words: words.length > 0 ? words : ['개발', '디자인', '기획', '출시'],
    };
  }

  const tokens = cleaned.split(/\s+/);
  if (tokens.length >= 2) {
    const last = tokens[tokens.length - 1];
    const prefix = tokens.slice(0, -1).join(' ');
    return {
      prefix,
      words: [last, '디자인', '기획', '출시'],
    };
  }

  return {
    prefix: '오늘은',
    words: [cleaned, '디자인', '기획', '출시'],
  };
}

export function WordRotateDemo({
  text,
  speed,
  replayKey,
  compact = false,
}: DemoComponentProps) {
  const { prefix, words } = useMemo(() => parseRotateInput(text), [text]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(0);
    if (words.length <= 1) return;

    const intervalMs = Math.max(700, Math.round(1900 / speed));
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [words, speed, replayKey]);

  const enterMs = Math.round(420 / speed);

  return (
    <span
      className={`inline-flex items-baseline gap-1.5 font-bold tracking-tight text-[#191F28] ${
        compact ? 'text-[21px] sm:text-[23px]' : 'text-[34px] sm:text-[42px]'
      }`}
    >
      {prefix && <span>{prefix}</span>}
      <span className="inline-flex h-[1.32em] items-center overflow-hidden">
        <span
          key={`${replayKey}-${index}-${words[index]}`}
          className="inline-block text-[#3182F6]"
          style={{
            animation: `toss-word-enter ${enterMs}ms cubic-bezier(0.16, 1, 0.3, 1) both`,
          }}
        >
          {words[index]}
        </span>
      </span>
    </span>
  );
}
