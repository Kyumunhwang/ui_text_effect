import { useEffect, useMemo, useState } from 'react';
import type { DemoComponentProps } from './types';

function parseCountInput(raw: string): {
  target: number;
  decimals: number;
  prefix: string;
  suffix: string;
} {
  const cleaned = raw.trim() || '1219명';
  const match = cleaned.match(/^([^\d.-]*)(-?[\d,]+(?:\.\d+)?)(.*)$/);
  if (!match) {
    return { target: 1219, decimals: 0, prefix: '', suffix: cleaned };
  }

  const [, prefix, numStr, suffix] = match;
  const normalized = numStr.replace(/,/g, '');
  const parsed = Number.parseFloat(normalized);
  const decimalPart = normalized.split('.')[1];

  return {
    target: Number.isFinite(parsed) ? parsed : 1219,
    decimals: decimalPart ? decimalPart.length : 0,
    prefix: prefix.trim(),
    suffix: suffix.trim(),
  };
}

export function CountUpDemo({
  text,
  speed,
  replayKey,
  compact = false,
}: DemoComponentProps) {
  const { target, decimals, prefix, suffix } = useMemo(
    () => parseCountInput(text),
    [text]
  );
  const [value, setValue] = useState(0);

  useEffect(() => {
    let frameId = 0;
    const durationMs = Math.round(1100 / speed);
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(target * eased);

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setValue(target);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [target, speed, replayKey]);

  const formatted = value.toLocaleString('ko-KR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span className="inline-flex items-baseline gap-0.5 tabular-nums tracking-tight">
      {prefix && (
        <span
          className={`font-bold text-[#191F28] ${
            compact ? 'text-[16px] sm:text-[18px]' : 'text-[24px] sm:text-[28px]'
          }`}
        >
          {prefix}
        </span>
      )}
      <span
        className={`font-extrabold text-[#3182F6] ${
          compact ? 'text-[26px] sm:text-[28px]' : 'text-[40px] sm:text-[48px]'
        }`}
      >
        {formatted}
      </span>
      {suffix && (
        <span
          className={`font-bold text-[#191F28] ${
            compact ? 'text-[15px] sm:text-[17px]' : 'text-[22px] sm:text-[26px]'
          }`}
        >
          {suffix}
        </span>
      )}
    </span>
  );
}
