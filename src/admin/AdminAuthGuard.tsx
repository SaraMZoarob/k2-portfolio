import { useEffect, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import { Link, Navigate, Outlet, useLocation } from 'react-router-dom';
import { getSupabaseClient } from '../lib/supabase';
import { useContentStore } from '../store/useContentStore';

export default function AdminAuthGuard() {
  const location = useLocation();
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

  if (loading || !contentIsHydrated) {
    return null;
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-3 bg-dark-950 px-6 text-center text-white">
        <p role="alert" className="text-sm text-red-300">
          Could not verify your admin session: {error}
        </p>
        <Link to="/admin/login" className="text-sm underline text-white/70">
          Go to sign in
        </Link>
      </div>
    );
  }

  if (!session) {
    return (
      <Navigate
        to={{
          pathname: '/admin/login',
          search: location.search,
          hash: location.hash,
        }}
        replace
      />
    );
  }

  return <Outlet />;
}
