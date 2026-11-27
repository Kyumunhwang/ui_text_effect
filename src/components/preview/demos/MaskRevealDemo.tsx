import type { DemoComponentProps } from './types';

export function MaskRevealDemo({
  text,
  speed,
  replayKey,
  compact = false,
}: DemoComponentProps) {
  const resolved = text || '새 기능 출시';
  const durationMs = Math.round(620 / speed);

  return (
    <div className="overflow-hidden py-1.5">
      <span
        key={`${replayKey}-${speed}-${resolved}`}
        className={`inline-block font-bold tracking-tight text-[#191F28] ${
          compact ? 'text-[22px] sm:text-[24px]' : 'text-[34px] sm:text-[42px]'
        }`}
        style={{
          animation: `toss-mask-reveal ${durationMs}ms cubic-bezier(0.16, 1, 0.3, 1) both`,
        }}
      >
        {resolved}
      </span>
    </div>
  );
}
