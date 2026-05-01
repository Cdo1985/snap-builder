import { GetServerSideProps } from 'next';
import Head from 'next/head';
import { getSnap } from '../api/deploy';
import { SnapData } from '@/lib/types';
import RenderBlock from '@/components/RenderBlock';
import Confetti from '@/components/Confetti';

export default function SnapRenderer({ snapData, snapId }: { snapData: SnapData | null; snapId: string }) {
  if (!snapData) return <div className="p-4 text-center">Snap not found</div>;

  const pageUrl = `https://${process.env.VERCEL_URL || 'yourdomain.com'}/snap/${snapId}`;

  return (
    <>
      <Head>
        <meta name="twitter:card" content="player" />
        <meta name="twitter:site" content="@yourhandle" />
        <meta name="twitter:title" content={snapData.title} />
        <meta name="twitter:description" content="Interactive Snap on X.com" />
        <meta name="twitter:player" content={pageUrl} />
        <meta name="twitter:player:width" content="500" />
        <meta name="twitter:player:height" content="600" />
        <meta name="twitter:image" content="https://picsum.photos/400/200" />
      </Head>
      <div className="p-4 max-w-md mx-auto" style={{ backgroundColor: snapData.theme === 'dark' ? '#1e1e2f' : 'white', color: snapData.theme === 'dark' ? 'white' : 'black' }}>
        <div className="space-y-4">
          {snapData.blocks.map(block => (
            <RenderBlock key={block.id} block={block} accentColor={snapData.accentColor} />
          ))}
        </div>
        {snapData.confetti && <Confetti />}
      </div>
    </>
  );
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const id = context.params?.id as string;
  const snap = getSnap(id);
  return { props: { snapData: snap?.data || null, snapId: id } };
};
