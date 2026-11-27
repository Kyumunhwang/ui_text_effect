import { useEffect, useState } from 'react';
import type { DemoComponentProps } from './types';

export function TypewriterDemo({
  text,
  speed,
  replayKey,
  compact = false,
}: DemoComponentProps) {
  const [displayed, setDisplayed] = useState('');

  useEffect(() => {
    setDisplayed('');
    const chars = Array.from(text || '반가워요');
    let index = 0;
    const stepMs = Math.max(24, Math.round(90 / speed));

    const timer = window.setInterval(() => {
      index += 1;
      setDisplayed(chars.slice(0, index).join(''));
      if (index >= chars.length) {
        window.clearInterval(timer);
      }
    }, stepMs);

    return () => window.clearInterval(timer);
  }, [text, speed, replayKey]);

  return (
    <span
      className={`inline-flex items-center font-bold tracking-tight text-[#191F28] ${
        compact ? 'text-[22px] sm:text-[24px]' : 'text-[34px] sm:text-[42px]'
      }`}
    >
      <span>{displayed}</span>
      <span
        aria-hidden="true"
        className={`ml-1 inline-block h-[1.02em] rounded-full bg-[#3182F6] ${
          compact ? 'w-[2.5px]' : 'w-[3px]'
        }`}
        style={{ animation: 'toss-blink 0.9s infinite' }}
      />
    </span>
  );
}
