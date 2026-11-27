import type { DemoComponentProps } from './types';

export function HighlightDemo({
  text,
  speed,
  replayKey,
  compact = false,
}: DemoComponentProps) {
  const resolved = text || '핵심만 기억해요';
  const durationMs = Math.round(680 / speed);
  const delayMs = Math.round(160 / speed);

  return (
    <span
      key={`${replayKey}-${speed}-${resolved}`}
      className={`relative inline-block px-1.5 font-bold tracking-tight text-[#191F28] ${
        compact ? 'text-[20px] sm:text-[22px]' : 'text-[34px] sm:text-[42px]'
      }`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-[2px] h-[38%] origin-left rounded-[4px] bg-[#3182F6]/22"
        style={{
          animation: `toss-highlight-sweep ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms both`,
        }}
      />
      <span className="relative z-10">{resolved}</span>
    </span>
  );
}
