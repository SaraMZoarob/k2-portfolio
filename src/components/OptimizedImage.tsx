import Image, { type ImageProps } from 'next/image';

const supabaseHost = process.env.NEXT_PUBLIC_SUPABASE_URL
  ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname
  : null;

function isOptimizableSource(source: ImageProps['src']): boolean {
  if (typeof source !== 'string') return true;

  try {
    const { hostname } = new URL(source);
    return (
      hostname === 'images.unsplash.com' ||
      hostname === supabaseHost ||
      hostname.endsWith('.supabase.co')
    );
  } catch {
    return source.startsWith('/');
  }
}

export default function OptimizedImage(props: ImageProps) {
  return (
    <Image
      {...props}
      unoptimized={props.unoptimized ?? !isOptimizableSource(props.src)}
    />
  );
}
