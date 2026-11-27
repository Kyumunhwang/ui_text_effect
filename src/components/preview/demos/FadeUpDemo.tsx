import type { DemoComponentProps } from './types';

export function FadeUpDemo({
  text,
  speed,
  replayKey,
  compact = false,
}: DemoComponentProps) {
  const durationMs = Math.round(560 / speed);

  return (
    <span
      key={`${replayKey}-${speed}-${text}`}
      className={`inline-block font-bold tracking-tight text-[#191F28] ${
        compact ? 'text-[22px] sm:text-[24px]' : 'text-[34px] sm:text-[42px]'
      }`}
      style={{
        animation: `toss-fade-up ${durationMs}ms cubic-bezier(0.16, 1, 0.3, 1) both`,
      }}
    >
      {text || '디자인 팁'}
    </span>
  );
}
