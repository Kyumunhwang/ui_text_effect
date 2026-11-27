import type { DemoComponentProps } from './types';

export function BlurInDemo({
  text,
  speed,
  replayKey,
  compact = false,
}: DemoComponentProps) {
  const resolved = text || '지금 집중';
  const durationMs = Math.round(700 / speed);

  return (
    <span
      key={`${replayKey}-${speed}-${resolved}`}
      className={`inline-block font-bold tracking-tight text-[#191F28] ${
        compact ? 'text-[22px] sm:text-[24px]' : 'text-[34px] sm:text-[42px]'
      }`}
      style={{
        animation: `toss-blur-in ${durationMs}ms cubic-bezier(0.16, 1, 0.3, 1) both`,
      }}
    >
      {resolved}
    </span>
  );
}
