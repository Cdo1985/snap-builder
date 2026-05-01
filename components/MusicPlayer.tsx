import { useRef, useState } from 'react';

export default function MusicPlayer({ title, url }: { title: string; url: string }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  const toggle = () => {
    if (playing) audioRef.current?.pause();
    else audioRef.current?.play();
    setPlaying(!playing);
  };

  return (
    <div className="border rounded p-2 flex items-center gap-2">
      <button onClick={toggle} className="bg-black text-white px-3 py-1 rounded text-sm">
        {playing ? '❚❚' : '▶'}
      </button>
      <span className="text-sm font-medium">{title}</span>
      <audio ref={audioRef} src={url} onEnded={() => setPlaying(false)} />
    </div>
  );
}
