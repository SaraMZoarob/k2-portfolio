import type { Metadata } from 'next';
import WorkDetail from '../../../site-pages/WorkDetail';

export const metadata: Metadata = {
  title: 'Project | KSquared',
};

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <WorkDetail projectId={id} />;
}
