import type { Metadata } from 'next';
import ServicesPage from '../../site-pages/ServicesPage';

export const metadata: Metadata = {
  title: 'Services | KSquared',
};

export default function Page() {
  return <ServicesPage />;
}
