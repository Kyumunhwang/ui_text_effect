export type PlaybackSpeed = 0.5 | 1 | 1.5;

export interface DemoComponentProps {
  text: string;
  speed: PlaybackSpeed;
  replayKey: number;
  compact?: boolean;
}
