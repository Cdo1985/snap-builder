export type BlockType =
  | 'header' | 'text' | 'link' | 'share' | 'image' | 'music' | 'artist'
  | 'poll' | 'barChart' | 'toggle' | 'slider' | 'switch' | 'progress' | 'divider';

export interface BaseBlock {
  id: string;
  type: BlockType;
  props: Record<string, any>;
}

export interface SnapData {
  title: string;
  blocks: BaseBlock[];
  theme: 'light' | 'dark';
  accentColor: string;
  confetti: boolean;
}

export interface DeployedSnap {
  id: string;
  data: SnapData;
  createdAt: number;
}
