import {
  AlertCircle,
  Clock,
  Eye,
  Lightbulb,
  RotateCcw,
  RotateCw,
  Type,
} from 'lucide-react';
import {
  TEXT_EFFECT_PATTERNS,
  type EffectId,
  type TextEffectPattern,
} from '../../data/textEffectPatterns';
import { DEMO_COMPONENT_MAP, type PlaybackSpeed } from './demos';
import type { ViewMode } from '../layout/Sidebar';

interface MotionStageProps {
  pattern: TextEffectPattern;
  viewMode: ViewMode;
  customTexts: Record<EffectId, string>;
  speed: PlaybackSpeed;
  replayKey: number;
  onChangeSpeed: (speed: PlaybackSpeed) => void;
  onReplay: () => void;
  onChangeCustomText: (id: EffectId, value: string) => void;
  onResetCustomText: (id: EffectId) => void;
  onSelectPattern: (id: EffectId) => void;
  onChangeViewMode: (mode: ViewMode) => void;
}

const SPEED_OPTIONS: PlaybackSpeed[] = [0.5, 1, 1.5];

export function MotionStage({
  pattern,
  viewMode,
  customTexts,
  speed,
  replayKey,
  onChangeSpeed,
  onReplay,
  onChangeCustomText,
  onResetCustomText,
  onSelectPattern,
  onChangeViewMode,
}: MotionStageProps) {
  const ActiveDemo = DEMO_COMPONENT_MAP[pattern.id];
  const currentText = customTexts[pattern.id] ?? pattern.defaultText;
  const isModified = currentText !== pattern.defaultText;

  if (viewMode === 'overview') {
    return (
      <section className="custom-scrollbar flex min-w-0 flex-1 flex-col overflow-y-auto p-5 lg:p-6">
        {/* Overview Toolbar */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-lg bg-[#EBF3FE] px-2.5 py-1 text-[11px] font-bold text-[#3182F6]">
                전체 쇼케이스
              </span>
              <h2 className="text-[19px] font-bold tracking-tight text-[#191F28]">
                9가지 UI/UX 글자 효과 한눈에 보기
              </h2>
            </div>
            <p className="mt-1 text-[13px] text-[#6B7684]">
              카드를 클릭하면 우측 코드 패널이 즉시 전환되며, 크게 보기로 세부 텍스트를 테스트할 수 있습니다.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center rounded-xl border border-[#E5E8EB] bg-white p-1">
              {SPEED_OPTIONS.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => onChangeSpeed(option)}
                  className={`rounded-lg px-2.5 py-1 text-[12px] font-semibold tabular-nums transition-colors ${
                    speed === option
                      ? 'bg-[#3182F6] text-white'
                      : 'text-[#4E5968] hover:bg-[#F2F4F6]'
                  }`}
                >
                  {option}x
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={onReplay}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-[13px] font-semibold text-[#191F28] ring-1 ring-[#E5E8EB] transition-all hover:bg-[#F7F8FA] active:scale-[0.98]"
            >
              <RotateCw className="h-3.5 w-3.5 text-[#3182F6]" />
              전체 다시 재생
            </button>
          </div>
        </div>

        {/* 3x3 Toss-style Card Grid matching reference image */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {TEXT_EFFECT_PATTERNS.map((item) => {
            const DemoComp = DEMO_COMPONENT_MAP[item.id];
            const isSelected = item.id === pattern.id;
            const itemText = customTexts[item.id] ?? item.defaultText;

            return (
              <div
                key={item.id}
                role="button"
                tabIndex={0}
                onClick={() => onSelectPattern(item.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectPattern(item.id);
                  }
                }}
                className={`group relative flex cursor-pointer flex-col rounded-[22px] bg-white p-3.5 text-left transition-all ${
                  isSelected
                    ? 'ring-2 ring-[#3182F6] shadow-md shadow-[#3182F6]/10'
                    : 'ring-1 ring-[#E5E8EB]/80 shadow-xs hover:ring-[#3182F6]/50 hover:shadow-sm'
                }`}
              >
                {/* Inner light gray preview box */}
                <div className="flex h-[126px] w-full items-center justify-center overflow-hidden rounded-[15px] bg-[#F4F6F8] px-3 text-center">
                  <DemoComp
                    text={itemText}
                    speed={speed}
                    replayKey={replayKey}
                    compact
                  />
                </div>

                {/* Card footer */}
                <div className="mt-3 flex items-end justify-between px-1 pb-0.5">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[13px] font-bold tabular-nums text-[#3182F6]">
                        {item.number}
                      </span>
                      <span className="text-[15px] font-bold text-[#191F28]">
                        {item.titleKo}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[12px] font-medium text-[#8B95A1]">
                      {item.titleEn}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectPattern(item.id);
                      onChangeViewMode('single');
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11.5px] font-semibold text-[#4E5968] opacity-90 transition-all hover:bg-[#3182F6] hover:text-white group-hover:opacity-100"
                  >
                    <Eye className="h-3 w-3" />
                    상세
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    );
  }

  return (
    <section className="custom-scrollbar flex min-w-0 flex-1 flex-col overflow-y-auto p-5 lg:p-6">
      {/* Pattern Title & Tags */}
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-lg bg-[#EBF3FE] px-2.5 py-0.5 text-[12px] font-bold tabular-nums text-[#3182F6]">
              {pattern.number}
            </span>
            <h2 className="text-[22px] font-bold tracking-tight text-[#191F28]">
              {pattern.titleKo}
            </h2>
            <span className="text-[14px] font-medium text-[#8B95A1]">
              {pattern.titleEn}
            </span>
          </div>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#4E5968]">
            {pattern.summary}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {pattern.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-white px-2.5 py-1 text-[11.5px] font-semibold text-[#4E5968] ring-1 ring-[#E5E8EB]"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {/* Main Live Motion Stage Card */}
      <div className="rounded-[24px] bg-white p-4 shadow-xs ring-1 ring-[#E5E8EB]/90 sm:p-5">
        {/* Stage Controls Bar */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onReplay}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#3182F6] px-3.5 py-2 text-[13px] font-semibold text-white shadow-xs shadow-[#3182F6]/25 transition-all hover:bg-[#1B64DA] active:scale-[0.98]"
            >
              <RotateCw className="h-3.5 w-3.5" />
              다시 재생
            </button>

            <div
              role="group"
              aria-label="재생 속도"
              className="flex items-center rounded-xl bg-[#F2F4F6] p-1"
            >
              {SPEED_OPTIONS.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => onChangeSpeed(option)}
                  className={`rounded-lg px-2.5 py-1 text-[12px] font-bold tabular-nums transition-all ${
                    speed === option
                      ? 'bg-white text-[#3182F6] shadow-xs'
                      : 'text-[#6B7684] hover:text-[#191F28]'
                  }`}
                >
                  {option}x
                </button>
              ))}
            </div>
          </div>

          <span className="text-[11.5px] font-medium text-[#8B95A1]">
            실시간 미리보기 스테이지
          </span>
        </div>

        {/* Preview Stage Area */}
        <div className="relative flex min-h-[220px] w-full items-center justify-center overflow-hidden rounded-[18px] bg-[#F4F6F8] px-6 py-10 text-center sm:min-h-[250px]">
          <ActiveDemo
            text={currentText}
            speed={speed}
            replayKey={replayKey}
          />
        </div>

        {/* Custom Text Input */}
        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
          <label
            htmlFor="custom-text-input"
            className="flex shrink-0 items-center gap-1.5 text-[12.5px] font-semibold text-[#4E5968]"
          >
            <Type className="h-3.5 w-3.5 text-[#3182F6]" />
            테스트 문구
          </label>
          <div className="relative flex flex-1 items-center gap-2">
            <input
              id="custom-text-input"
              type="text"
              value={currentText}
              onChange={(e) => onChangeCustomText(pattern.id, e.target.value)}
              placeholder={pattern.inputHint}
              className="w-full rounded-xl border border-[#E5E8EB] bg-[#F9FAFB] px-3.5 py-2 text-[13.5px] font-medium text-[#191F28] transition-colors placeholder:text-[#8B95A1] focus:border-[#3182F6] focus:bg-white focus:outline-none"
            />
            {isModified && (
              <button
                type="button"
                onClick={() => onResetCustomText(pattern.id)}
                title="기본 문구로 복원"
                className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-[#F2F4F6] px-3 py-2 text-[12px] font-semibold text-[#4E5968] transition-colors hover:bg-[#E5E8EB]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                초기화
              </button>
            )}
          </div>
        </div>
        <p className="mt-1.5 text-[11.5px] text-[#8B95A1]">
          입력 팁: {pattern.inputHint}
        </p>
      </div>

      {/* UX Practical Guidelines */}
      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
        <div className="rounded-2xl bg-white p-4 ring-1 ring-[#E5E8EB]/80">
          <div className="mb-1.5 flex items-center gap-1.5 text-[12.5px] font-bold text-[#191F28]">
            <Lightbulb className="h-4 w-4 text-[#3182F6]" />
            언제 사용하면 좋을까요?
          </div>
          <p className="text-[12.5px] leading-relaxed text-[#4E5968]">
            {pattern.uxGuide.whenToUse}
          </p>
        </div>

        <div className="rounded-2xl bg-white p-4 ring-1 ring-[#E5E8EB]/80">
          <div className="mb-1.5 flex items-center gap-1.5 text-[12.5px] font-bold text-[#191F28]">
            <Clock className="h-4 w-4 text-[#3182F6]" />
            권장 타이밍 가이드
          </div>
          <p className="text-[12.5px] leading-relaxed text-[#4E5968]">
            {pattern.uxGuide.timingTip}
          </p>
        </div>

        <div className="rounded-2xl bg-white p-4 ring-1 ring-[#E5E8EB]/80">
          <div className="mb-1.5 flex items-center gap-1.5 text-[12.5px] font-bold text-[#191F28]">
            <AlertCircle className="h-4 w-4 text-[#F04452]" />
            설계 시 주의사항
          </div>
          <p className="text-[12.5px] leading-relaxed text-[#4E5968]">
            {pattern.uxGuide.caution}
          </p>
        </div>
      </div>
    </section>
  );
}
