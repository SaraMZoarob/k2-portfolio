import { Suspense } from 'react';
import type { Metadata } from 'next';
import Work from '../../site-pages/Work';

export const metadata: Metadata = {
  title: 'Our Work | KSquared',
};

export default function Page() {
  return (
    <Suspense fallback={null}>
      <Work />
    </Suspense>
  );
}
