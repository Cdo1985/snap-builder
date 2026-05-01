import type { NextApiRequest, NextApiResponse } from 'next';
import { SnapData, DeployedSnap } from '@/lib/types';
import { v4 as uuid } from 'uuid';

const snaps = new Map<string, DeployedSnap>();

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end();
  const data: SnapData = req.body;
  const id = uuid().slice(0, 8);
  snaps.set(id, { id, data, createdAt: Date.now() });
  res.status(200).json({ shortId: id });
}

export function getSnap(id: string): DeployedSnap | undefined {
  return snaps.get(id);
}
