import { useEffect, useState } from 'react';
import type { DemoComponentProps } from './types';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*';

export function ScrambleDemo({
  text,
  speed,
  replayKey,
  compact = false,
}: DemoComponentProps) {
  const resolved = text || 'UX 사전';
  const [output, setOutput] = useState(resolved);

  useEffect(() => {
    const chars = Array.from(resolved);
    let step = 0;
    const intervalMs = Math.max(16, Math.round(36 / speed));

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
        setOutput(resolved);
        window.clearInterval(timer);
      }
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [resolved, speed, replayKey]);

  return (
    <span
      className={`inline-block font-bold tabular-nums tracking-tight text-[#191F28] ${
        compact ? 'text-[22px] sm:text-[24px]' : 'text-[34px] sm:text-[42px]'
      }`}
    >
      {output}
    </span>
  );
}
