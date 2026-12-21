import type { Metadata } from 'next';
import CaseStudy from '../../../site-pages/CaseStudy';

export const metadata: Metadata = {
  title: 'Case Study | KSquared',
};

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <CaseStudy projectId={id} />;
}
