import type { Metadata } from 'next';
import Home from '../site-pages/Home';

export const metadata: Metadata = {
  title: 'KSquared — Creative Design Agency',
};

export default function Page() {
  return <Home />;
}
