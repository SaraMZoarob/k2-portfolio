'use client';

import { useEffect, useState, type ReactNode } from 'react';
import type { Session } from '@supabase/supabase-js';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { getSupabaseClient } from '../lib/supabase';
import { useContentStore } from '../store/useContentStore';

export default function AdminAuthGuard({
  children,
}: {
  children: ReactNode;
}) {
  const router = useRouter();
  const contentIsHydrated = useContentStore((state) => state.isHydrated);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    let unsubscribe = () => {};

    try {
      const supabase = getSupabaseClient();
      const { data } = supabase.auth.onAuthStateChange((_event, nextSession) => {
        if (active) {
          setSession(nextSession);
          setError(null);
          setLoading(false);
        }
      });

      unsubscribe = () => data.subscription.unsubscribe();

      void supabase.auth
        .getSession()
        .then(({ data: sessionData, error: sessionError }) => {
          if (!active) return;
          if (sessionError) {
            setError(sessionError.message);
          } else {
            setSession(sessionData.session);
          }
          setLoading(false);
        })
        .catch((sessionError: unknown) => {
          if (!active) return;
          setError(
            sessionError instanceof Error
              ? sessionError.message
              : 'Unable to verify your sign-in.'
          );
          setLoading(false);
        });
    } catch (clientError) {
      setError(
        clientError instanceof Error
          ? clientError.message
          : 'Unable to initialize authentication.'
      );
      setLoading(false);
    }

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!loading && !session && !error) {
      router.replace('/admin/login');
    }
  }, [error, loading, router, session]);

  if (loading || !contentIsHydrated) {
    return null;
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-3 bg-dark-950 px-6 text-center text-white">
        <p role="alert" className="text-sm text-red-300">
          Could not verify your admin session: {error}
        </p>
        <Link href="/admin/login" className="text-sm underline text-white/70">
          Go to sign in
        </Link>
      </div>
    );
  }

  if (!session) return null;

  return children;
}
