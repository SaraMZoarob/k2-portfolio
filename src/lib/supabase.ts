import { createClient, type SupabaseClient } from '@supabase/supabase-js';

let client: SupabaseClient | undefined;

export function getSupabaseClient(): SupabaseClient {
  const url = import.meta.env.VITE_SUPABASE_URL;
  const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error(
      'Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env.local, then restart the dev server.'
    );
  }

  if (!client) {
    client = createClient(url, anonKey);
  }

  return client;
}

export async function uploadPortfolioImage(file: File): Promise<string> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Choose an image file to upload.');
  }

  const bucket =
    import.meta.env.VITE_SUPABASE_STORAGE_BUCKET?.trim() || 'portfolio-images';
  const extension = file.name.match(/\.([a-z0-9]{1,8})$/i)?.[1]?.toLowerCase() || 'img';
  const path = `uploads/${crypto.randomUUID()}.${extension}`;
  const storage = getSupabaseClient().storage.from(bucket);
  const { data, error } = await storage.upload(path, file, {
    cacheControl: '3600',
    contentType: file.type,
    upsert: false,
  });

  if (error) {
    throw new Error(`Image upload failed: ${error.message}`);
  }

  return storage.getPublicUrl(data.path).data.publicUrl;
}
