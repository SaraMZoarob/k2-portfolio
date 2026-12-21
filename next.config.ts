import type { NextConfig } from 'next';

const remotePatterns: Array<{
  protocol: 'http' | 'https';
  hostname: string;
  pathname: string;
}> = [
  {
    protocol: 'https',
    hostname: 'images.unsplash.com',
    pathname: '/**',
  },
];

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

if (supabaseUrl) {
  const supabase = new URL(supabaseUrl);
  remotePatterns.push({
    protocol: supabase.protocol === 'http:' ? 'http' : 'https',
    hostname: supabase.hostname,
    pathname: '/storage/v1/**',
  });
}

const nextConfig: NextConfig = {
  images: {
    remotePatterns,
  },
};

export default nextConfig;
