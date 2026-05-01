import { BlockType } from './types';

export const blockDefinitions: Record<BlockType, { label: string; defaultProps: Record<string, any> }> = {
  header: { label: 'Header', defaultProps: { text: 'New Header', level: 2 } },
  text: { label: 'Text', defaultProps: { content: 'Lorem ipsum dolor sit amet.' } },
  link: { label: 'Link', defaultProps: { text: 'Click here', url: 'https://example.com' } },
  share: { label: 'Share', defaultProps: { message: 'Check out my Snap!' } },
  image: { label: 'Image', defaultProps: { src: 'https://picsum.photos/400/200', alt: 'Image' } },
  music: { label: 'Music', defaultProps: { title: 'Song Title', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' } },
  artist: { label: 'Artist', defaultProps: { name: 'Artist Name', bio: 'Brief biography' } },
  poll: { label: 'Poll', defaultProps: { question: 'Your question?', options: ['Option 1', 'Option 2'] } },
  barChart: { label: 'Bar Chart', defaultProps: { labels: ['A', 'B', 'C'], values: [10, 20, 30] } },
  toggle: { label: 'Toggle', defaultProps: { label: 'Enable feature', enabled: false } },
  slider: { label: 'Slider', defaultProps: { min: 0, max: 100, value: 50, label: 'Value' } },
  switch: { label: 'Switch', defaultProps: { label: 'Option', checked: false } },
  progress: { label: 'Progress', defaultProps: { value: 75, max: 100 } },
  divider: { label: 'Divider', defaultProps: { style: 'solid' } }
};
