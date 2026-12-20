'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { initializeSharedContent } from '../store/useContentStore';

export default function Providers({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    void initializeSharedContent()
      .then(() => {
        if (active) setLoading(false);
      })
      .catch((loadError: unknown) => {
        if (!active) return;
        setError(
          loadError instanceof Error
            ? loadError.message
            : 'Unable to load shared site content.'
        );
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [attempt]);

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-dark-950 px-6 text-center text-white">
        <p role="alert" className="max-w-xl text-sm text-red-300">
          {error}
        </p>
        <button
          type="button"
          onClick={() => setAttempt((value) => value + 1)}
          className="rounded-full border border-white/20 px-5 py-2 text-sm hover:bg-white/10"
        >
          Retry
        </button>
      </div>
    );
  }

  if (loading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center bg-black"
        aria-busy="true"
      >
        <div
          className="h-8 w-8 animate-spin rounded-full border-2 border-white/25 border-t-white"
          role="status"
          aria-label="Loading"
        />
      </div>
    );
  }

  return children;
}
