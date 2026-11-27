import { useMemo, useState } from 'react';
import {
  TEXT_EFFECT_PATTERNS,
  type EffectId,
} from './data/textEffectPatterns';
import { Sidebar, type ViewMode } from './components/layout/Sidebar';
import { MotionStage } from './components/preview/MotionStage';
import { CodeViewer } from './components/code/CodeViewer';
import type { PlaybackSpeed } from './components/preview/demos';

function createDefaultTexts(): Record<EffectId, string> {
  return TEXT_EFFECT_PATTERNS.reduce(
    (acc, pattern) => {
      acc[pattern.id] = pattern.defaultText;
      return acc;
    },
    {} as Record<EffectId, string>
  );
}

export function App() {
  // Default selection aligns with reference image (04 카운트 업 highlighted)
  const [selectedId, setSelectedId] = useState<EffectId>('count-up');
  const [viewMode, setViewMode] = useState<ViewMode>('overview');
  const [speed, setSpeed] = useState<PlaybackSpeed>(1);
  const [replayKey, setReplayKey] = useState<number>(0);
  const [customTexts, setCustomTexts] = useState<Record<EffectId, string>>(
    createDefaultTexts
  );

  const selectedPattern = useMemo(
    () =>
      TEXT_EFFECT_PATTERNS.find((item) => item.id === selectedId) ??
      TEXT_EFFECT_PATTERNS[0],
    [selectedId]
  );

  const handleSelectPattern = (id: EffectId) => {
    setSelectedId(id);
    setReplayKey((prev) => prev + 1);
  };

  const handleReplay = () => {
    setReplayKey((prev) => prev + 1);
  };

  const handleChangeSpeed = (nextSpeed: PlaybackSpeed) => {
    setSpeed(nextSpeed);
    setReplayKey((prev) => prev + 1);
  };

  const handleChangeCustomText = (id: EffectId, value: string) => {
    setCustomTexts((prev) => ({ ...prev, [id]: value }));
  };

  const handleResetCustomText = (id: EffectId) => {
    const original =
      TEXT_EFFECT_PATTERNS.find((item) => item.id === id)?.defaultText ?? '';
    setCustomTexts((prev) => ({ ...prev, [id]: original }));
    setReplayKey((prev) => prev + 1);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F2F4F6] text-[#191F28] lg:h-screen lg:flex-row lg:overflow-hidden">
      <Sidebar
        selectedId={selectedId}
        viewMode={viewMode}
        onSelectPattern={handleSelectPattern}
        onChangeViewMode={setViewMode}
      />

      <main className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <MotionStage
          pattern={selectedPattern}
          viewMode={viewMode}
          customTexts={customTexts}
          speed={speed}
          replayKey={replayKey}
          onChangeSpeed={handleChangeSpeed}
          onReplay={handleReplay}
          onChangeCustomText={handleChangeCustomText}
          onResetCustomText={handleResetCustomText}
          onSelectPattern={handleSelectPattern}
          onChangeViewMode={setViewMode}
        />
      </main>

      <CodeViewer pattern={selectedPattern} />
    </div>
  );
}

export default App;
