import type { DemoComponentProps } from './types';

export function LetterStaggerDemo({
  text,
  speed,
  replayKey,
  compact = false,
}: DemoComponentProps) {
  const resolved = text || '하나씩 나와요';
  const chars = Array.from(resolved);
  const durationMs = Math.round(460 / speed);
  const staggerMs = Math.round(45 / speed);

  return (
    <span
      key={`${replayKey}-${speed}-${resolved}`}
      aria-label={resolved}
      className={`inline-flex flex-wrap justify-center font-bold tracking-tight text-[#191F28] ${
        compact ? 'text-[22px] sm:text-[24px]' : 'text-[34px] sm:text-[42px]'
      }`}
    >
      {chars.map((char, idx) => (
        <span
          key={`${idx}-${char}`}
          aria-hidden="true"
          className="inline-block whitespace-pre"
          style={{
            animation: `toss-letter-stagger ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1) both`,
            animationDelay: `${idx * staggerMs}ms`,
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </span>
  );
}
