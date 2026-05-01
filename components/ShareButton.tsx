import toast from 'react-hot-toast';

export default function ShareButton({ message }: { message: string }) {
  const share = () => {
    if (navigator.share) {
      navigator.share({ text: message });
    } else {
      navigator.clipboard.writeText(message);
      toast.success('Copied to clipboard');
    }
  };
  return <button onClick={share} className="bg-green-500 text-white px-3 py-1 rounded text-sm">Share</button>;
}
