import { BaseBlock } from '@/lib/types';
import PollWidget from './PollWidget';
import BarChart from './BarChart';
import MusicPlayer from './MusicPlayer';
import ShareButton from './ShareButton';
import Confetti from './Confetti';

export default function RenderBlock({ block, accentColor }: { block: BaseBlock; accentColor?: string }) {
  const { type, props } = block;

  switch (type) {
    case 'header':
      const H = `h${props.level || 2}` as keyof JSX.IntrinsicElements;
      return <H className="font-bold text-gray-900 dark:text-white">{props.text}</H>;
    case 'text':
      return <p className="text-gray-700 dark:text-gray-300">{props.content}</p>;
    case 'link':
      return <a href={props.url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">{props.text}</a>;
    case 'share':
      return <ShareButton message={props.message} />;
    case 'image':
      return <img src={props.src} alt={props.alt} className="rounded-lg max-w-full" />;
    case 'music':
      return <MusicPlayer title={props.title} url={props.url} />;
    case 'artist':
      return (
        <div>
          <h3 className="font-semibold">{props.name}</h3>
          <p className="text-sm text-gray-600">{props.bio}</p>
        </div>
      );
    case 'poll':
      return <PollWidget question={props.question} options={props.options} accentColor={accentColor} />;
    case 'barChart':
      return <BarChart labels={props.labels} values={props.values} accentColor={accentColor} />;
    case 'toggle':
      return (
        <label className="flex items-center gap-2">
          <input type="checkbox" defaultChecked={props.enabled} className="w-4 h-4" />
          <span>{props.label}</span>
        </label>
      );
    case 'slider':
      return (
        <div>
          <span className="text-sm">{props.label}</span>
          <input type="range" min={props.min} max={props.max} defaultValue={props.value} className="w-full" />
          <span className="text-xs">{props.value}</span>
        </div>
      );
    case 'switch':
      return (
        <label className="flex items-center gap-2">
          <input type="checkbox" defaultChecked={props.checked} className="toggle" />
          <span>{props.label}</span>
        </label>
      );
    case 'progress':
      return (
        <div>
          <progress value={props.value} max={props.max} className="w-full" />
          <div className="text-right text-xs">{Math.round((props.value / props.max) * 100)}%</div>
        </div>
      );
    case 'divider':
      return <hr className={`border-${props.style === 'dashed' ? 'dashed' : 'solid'} my-2`} />;
    default:
      return <div className="text-gray-400">Unknown block: {type}</div>;
  }
}
