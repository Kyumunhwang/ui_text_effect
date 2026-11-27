import { LayoutGrid, Sparkles } from 'lucide-react';
import {
  TEXT_EFFECT_PATTERNS,
  type EffectId,
} from '../../data/textEffectPatterns';

export type ViewMode = 'single' | 'overview';

interface SidebarProps {
  selectedId: EffectId;
  viewMode: ViewMode;
  onSelectPattern: (id: EffectId) => void;
  onChangeViewMode: (mode: ViewMode) => void;
}

export function Sidebar({
  selectedId,
  viewMode,
  onSelectPattern,
  onChangeViewMode,
}: SidebarProps) {
  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-[#E5E8EB] bg-white lg:h-full lg:w-[256px] lg:border-b-0 lg:border-r">
      {/* Brand header */}
      <div className="flex items-center justify-between border-b border-[#F2F4F6] px-5 py-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#3182F6] text-white shadow-sm shadow-[#3182F6]/25">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <h1 className="text-[15px] font-bold tracking-tight text-[#191F28]">
              글자 효과 모음
            </h1>
            <p className="text-[11px] font-medium text-[#8B95A1]">
              Kinetic Typography · 9종
            </p>
          </div>
        </div>
      </div>

      {/* Overview switch */}
      <div className="px-3 pt-3 pb-2">
        <button
          type="button"
          onClick={() =>
            onChangeViewMode(viewMode === 'overview' ? 'single' : 'overview')
          }
          className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-[13px] font-semibold transition-all ${
            viewMode === 'overview'
              ? 'bg-[#3182F6] text-white shadow-sm shadow-[#3182F6]/25'
              : 'bg-[#F2F4F6] text-[#333D4B] hover:bg-[#E5E8EB]'
          }`}
        >
          <span className="flex items-center gap-2">
            <LayoutGrid className="h-4 w-4" />
            전체 한눈에 보기
          </span>
          <span
            className={`rounded-md px-1.5 py-0.5 text-[11px] font-bold ${
              viewMode === 'overview'
                ? 'bg-white/20 text-white'
                : 'bg-white text-[#3182F6]'
            }`}
          >
            3×3
          </span>
        </button>
      </div>

      {/* Pattern navigation list */}
      <nav
        aria-label="글자 효과 패턴 목록"
        className="custom-scrollbar flex gap-1.5 overflow-x-auto px-3 py-2 lg:flex-1 lg:flex-col lg:overflow-x-hidden lg:overflow-y-auto"
      >
        {TEXT_EFFECT_PATTERNS.map((pattern) => {
          const isActive = pattern.id === selectedId;
          return (
            <button
              key={pattern.id}
              type="button"
              onClick={() => {
                onSelectPattern(pattern.id);
                if (viewMode === 'overview') {
                  onChangeViewMode('single');
                }
              }}
              className={`group flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-all lg:w-full ${
                isActive
                  ? 'bg-[#EBF3FE] ring-1 ring-[#3182F6]/30'
                  : 'hover:bg-[#F7F8FA]'
              }`}
            >
              <span
                className={`text-[12px] font-bold tabular-nums ${
                  isActive ? 'text-[#3182F6]' : 'text-[#8B95A1]'
                }`}
              >
                {pattern.number}
              </span>
              <div className="min-w-0 flex-1">
                <div
                  className={`truncate text-[13.5px] font-bold ${
                    isActive ? 'text-[#191F28]' : 'text-[#333D4B]'
                  }`}
                >
                  {pattern.titleKo}
                </div>
                <div className="truncate text-[11px] font-medium text-[#8B95A1]">
                  {pattern.titleEn}
                </div>
              </div>
              {isActive && (
                <span
                  aria-hidden="true"
                  className="hidden h-1.5 w-1.5 rounded-full bg-[#3182F6] lg:block"
                />
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer note */}
      <div className="hidden border-t border-[#F2F4F6] px-4 py-3 text-[11px] leading-relaxed text-[#8B95A1] lg:block">
        외부 모션 라이브러리 없이
        <br />
        <span className="font-semibold text-[#4E5968]">
          순수 React + CSS
        </span>
        로 동작합니다.
      </div>
    </aside>
  );
}
