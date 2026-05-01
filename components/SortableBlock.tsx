import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { BaseBlock } from '@/lib/types';

export default function SortableBlock({ id, block, onUpdate, onDelete }: { id: string; block: BaseBlock; onUpdate: (id: string, props: any) => void; onDelete: (id: string) => void }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });
  const style = { transform: CSS.Transform.toString(transform), transition };

  return (
    <div ref={setNodeRef} style={style} className="border p-3 rounded shadow-sm bg-white mb-3">
      <div className="flex justify-between items-center mb-2" {...attributes} {...listeners}>
        <span className="font-mono text-xs text-gray-500 cursor-grab">{block.type}</span>
        <button onClick={() => onDelete(block.id)} className="text-red-500 text-sm">✕</button>
      </div>
      {Object.entries(block.props).map(([key, value]) => (
        <div key={key} className="mb-2">
          <label className="text-xs block text-gray-600 capitalize">{key}</label>
          <input
            type={typeof value === 'number' ? 'number' : 'text'}
            value={value}
            onChange={e => onUpdate(block.id, { ...block.props, [key]: e.target.value })}
            className="border w-full p-1 text-sm rounded"
          />
        </div>
      ))}
    </div>
  );
}
