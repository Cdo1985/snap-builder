import { useState, useEffect } from 'react';
import { DndContext, closestCenter, DragEndEvent, useSensors, useSensor, PointerSensor, KeyboardSensor } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable';
import { useSession, signIn } from 'next-auth/react';
import { SnapData, BaseBlock } from '@/lib/types';
import { blockDefinitions } from '@/lib/blocks';
import { templates } from '@/lib/templates';
import RenderBlock from '@/components/RenderBlock';
import SortableBlock from '@/components/SortableBlock';
import { v4 as uuid } from 'uuid';
import toast from 'react-hot-toast';

export default function Builder() {
  const { data: session } = useSession();
  const [snap, setSnap] = useState<SnapData>({
    title: 'My Snap',
    blocks: [],
    theme: 'light',
    accentColor: '#3b82f6',
    confetti: false
  });
  const [deployedUrl, setDeployedUrl] = useState('');

  const sensors = useSensors(useSensor(PointerSensor), useSensor(KeyboardSensor));

  const addBlock = (type: BaseBlock['type']) => {
    const newBlock: BaseBlock = {
      id: uuid(),
      type,
      props: blockDefinitions[type].defaultProps
    };
    setSnap({ ...snap, blocks: [...snap.blocks, newBlock] });
  };

  const updateBlock = (id: string, props: Record<string, any>) => {
    setSnap({
      ...snap,
      blocks: snap.blocks.map(b => b.id === id ? { ...b, props } : b)
    });
  };

  const deleteBlock = (id: string) => {
    setSnap({ ...snap, blocks: snap.blocks.filter(b => b.id !== id) });
  };

  const loadTemplate = (name: string) => {
    setSnap(templates[name]);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (active.id !== over?.id) {
      const oldIndex = snap.blocks.findIndex(b => b.id === active.id);
      const newIndex = snap.blocks.findIndex(b => b.id === over?.id);
      setSnap({ ...snap, blocks: arrayMove(snap.blocks, oldIndex, newIndex) });
    }
  };

  const deploy = async () => {
    const res = await fetch('/api/deploy', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(snap)
    });
    const { shortId } = await res.json();
    const url = `${window.location.origin}/snap/${shortId}`;
    setDeployedUrl(url);
    navigator.clipboard.writeText(url);
    toast.success(`Deployed! URL copied: ${url}`);
  };

  const postToX = async () => {
    if (!deployedUrl) return toast.error('Deploy first');
    if (!session) {
      signIn('twitter');
      return;
    }
    const text = `Check out my Snap: ${snap.title}`;
    const res = await fetch('/api/postToX', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, snapUrl: deployedUrl })
    });
    if (res.ok) toast.success('Posted to X!');
    else toast.error('Failed to post');
  };

  return (
    <div className="flex flex-col h-screen">
      <div className="flex justify-between p-4 border-b bg-white">
        <h1 className="text-xl font-bold">Snap Builder for X.com</h1>
        <div className="space-x-2">
          <select onChange={e => loadTemplate(e.target.value)} className="border p-1 rounded">
            <option>Load Template</option>
            {Object.keys(templates).map(t => <option key={t}>{t}</option>)}
          </select>
          <button onClick={deploy} className="bg-blue-500 text-white px-4 py-1 rounded">Deploy</button>
          <button onClick={postToX} className="bg-black text-white px-4 py-1 rounded">Post to X</button>
        </div>
      </div>
      <div className="flex flex-1 overflow-hidden">
        {/* Block Palette */}
        <div className="w-64 border-r p-2 overflow-y-auto bg-gray-50">
          <h2 className="font-semibold">Blocks</h2>
          <div className="grid grid-cols-2 gap-1 mt-2">
            {Object.entries(blockDefinitions).map(([type, def]) => (
              <button key={type} onClick={() => addBlock(type as any)} className="border p-1 text-sm rounded bg-white hover:bg-gray-100">
                {def.label}
              </button>
            ))}
          </div>
        </div>
        {/* Canvas with drag & drop */}
        <div className="flex-1 p-4 overflow-y-auto">
          <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <SortableContext items={snap.blocks.map(b => b.id)} strategy={verticalListSortingStrategy}>
              {snap.blocks.map(block => (
                <SortableBlock key={block.id} id={block.id} block={block} onUpdate={updateBlock} onDelete={deleteBlock} />
              ))}
            </SortableContext>
          </DndContext>
        </div>
        {/* Live Preview */}
        <div className="w-96 border-l p-2 overflow-y-auto bg-gray-50">
          <h2 className="font-semibold">Live Preview</h2>
          <div className="mt-2 space-y-2" style={{ accentColor: snap.accentColor }}>
            {snap.blocks.map(block => (
              <div key={block.id} className="border p-2 rounded bg-white shadow-sm">
                <RenderBlock block={block} accentColor={snap.accentColor} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
