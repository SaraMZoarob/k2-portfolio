import type { Metadata } from 'next';
import About from '../../site-pages/About';

export const metadata: Metadata = {
  title: 'About Us | KSquared',
};

export default function Page() {
  return <About />;
}
