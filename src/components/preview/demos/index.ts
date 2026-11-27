import type { ComponentType } from 'react';
import type { EffectId } from '../../../data/textEffectPatterns';
import type { DemoComponentProps } from './types';
import { TypewriterDemo } from './TypewriterDemo';
import { FadeUpDemo } from './FadeUpDemo';
import { LetterStaggerDemo } from './LetterStaggerDemo';
import { CountUpDemo } from './CountUpDemo';
import { ScrambleDemo } from './ScrambleDemo';
import { MaskRevealDemo } from './MaskRevealDemo';
import { HighlightDemo } from './HighlightDemo';
import { WordRotateDemo } from './WordRotateDemo';
import { BlurInDemo } from './BlurInDemo';

export const DEMO_COMPONENT_MAP: Record<
  EffectId,
  ComponentType<DemoComponentProps>
> = {
  typewriter: TypewriterDemo,
  'fade-up': FadeUpDemo,
  'letter-stagger': LetterStaggerDemo,
  'count-up': CountUpDemo,
  scramble: ScrambleDemo,
  'mask-reveal': MaskRevealDemo,
  highlight: HighlightDemo,
  'word-rotate': WordRotateDemo,
  'blur-in': BlurInDemo,
};

export type { DemoComponentProps, PlaybackSpeed } from './types';
