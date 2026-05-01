import { useState } from 'react';

export default function PollWidget({ question, options, accentColor }: { question: string; options: string[]; accentColor?: string }) {
  const [selected, setSelected] = useState('');
  const [voted, setVoted] = useState(false);
  const [results, setResults] = useState<Record<string, number>>(() => {
    const init: Record<string, number> = {};
    options.forEach(opt => { init[opt] = Math.floor(Math.random() * 20) + 1; });
    return init;
  });

  const handleVote = () => {
    if (!selected) return;
    setResults(prev => ({ ...prev, [selected]: prev[selected] + 1 }));
    setVoted(true);
  };

  const total = Object.values(results).reduce((a, b) => a + b, 0);

  return (
    <div className="border rounded-lg p-3">
      <p className="font-medium mb-2">{question}</p>
      {!voted ? (
        <>
          {options.map(opt => (
            <label key={opt} className="block mb-1">
              <input type="radio" name="poll" value={opt} onChange={e => setSelected(e.target.value)} className="mr-2" />
              {opt}
            </label>
          ))}
          <button onClick={handleVote} className="mt-2 px-3 py-1 bg-blue-500 text-white rounded text-sm">Vote</button>
        </>
      ) : (
        <div className="space-y-1">
          {options.map(opt => (
            <div key={opt}>
              <div className="flex justify-between text-sm">
                <span>{opt}</span>
                <span>{Math.round((results[opt] / total) * 100)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="h-2 rounded-full" style={{ width: `${(results[opt] / total) * 100}%`, backgroundColor: accentColor || '#3b82f6' }} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
