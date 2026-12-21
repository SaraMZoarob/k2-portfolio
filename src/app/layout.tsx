import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '../index.css';
import Providers from './providers';
import SiteShell from './site-shell';

export const metadata: Metadata = {
  title: 'KSquared — Creative Design Agency',
  description:
    'KSquared - We craft digital experiences that merge art with technology. Brand identity, UI/UX design, development, and motion design.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body>
        <Providers>
          <SiteShell>{children}</SiteShell>
        </Providers>
      </body>
    </html>
  );
}
