import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ShieldCheck, Sun, Moon } from 'lucide-react';
import { Button } from './ui';
import { useThemeStore } from '../store/useThemeStore';
import { getSupabaseClient } from '../lib/supabase';

/**
 * ─────────────────────────────────────────────────────────────────────
 *  ADMIN LOGIN  (/admin → redirect target /admin/login)
 * ─────────────────────────────────────────────────────────────────────
 *  Google OAuth login for the admin dashboard.
 * ─────────────────────────────────────────────────────────────────────
 */

export default function AdminLogin() {
  const navigate = useNavigate();
  const { isDark, toggle } = useThemeStore();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    const callbackUrl = new URL(window.location.href);
    const callbackParams = new URLSearchParams(callbackUrl.hash.slice(1));
    const callbackError =
      callbackUrl.searchParams.get('error_description') ||
      callbackUrl.searchParams.get('error_code') ||
      callbackUrl.searchParams.get('error') ||
      callbackParams.get('error_description') ||
      callbackParams.get('error_code') ||
      callbackParams.get('error');

    if (callbackError) {
      setError(callbackError);
      callbackUrl.searchParams.delete('error');
      callbackUrl.searchParams.delete('error_code');
      callbackUrl.searchParams.delete('error_description');
      const hashParams = new URLSearchParams(callbackUrl.hash.slice(1));
      hashParams.delete('error');
      hashParams.delete('error_code');
      hashParams.delete('error_description');
      callbackUrl.hash = hashParams.toString();
      window.history.replaceState({}, '', callbackUrl);
    }

    try {
      void getSupabaseClient()
        .auth.getSession()
        .then(({ data, error: sessionError }) => {
          if (!active) return;
          if (sessionError) {
            setError(sessionError.message);
          } else if (data.session) {
            navigate('/admin/dashboard', { replace: true });
          }
        })
        .catch((sessionError: unknown) => {
          if (active) {
            setError(
              sessionError instanceof Error
                ? sessionError.message
                : 'Unable to verify your sign-in.'
            );
          }
        });
    } catch (clientError) {
      setError(
        clientError instanceof Error
          ? clientError.message
          : 'Unable to initialize authentication.'
      );
    }

    return () => {
      active = false;
    };
  }, [navigate]);

  const handleGoogleSignIn = async () => {
    setError('');
    setLoading(true);

    try {
      const { error: signInError } = await getSupabaseClient().auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: new URL(
            `${import.meta.env.BASE_URL}admin/dashboard`,
            window.location.origin
          ).toString(),
          queryParams: {
            prompt: 'select_account',
          },
        },
      });

      if (signInError) {
        setError(signInError.message);
        setLoading(false);
      }
    } catch (signInError) {
      setError(
        signInError instanceof Error
          ? signInError.message
          : 'Google sign-in could not be started.'
      );
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-dark-950 flex items-center justify-center px-6 overflow-hidden">
      {/* Background treatment — same texture as the site heroes */}
      <div className="absolute inset-0 diagonal-lines opacity-50" />
      <div className="absolute inset-0 bg-gradient-to-br from-dark-950 via-dark-950 to-dark-900" />
      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-accent/10 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-white/5 blur-3xl" />

      {/* Theme toggle */}
      <button
        onClick={toggle}
        className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-all"
        aria-label="Toggle theme"
      >
        {isDark ? <Sun size={17} /> : <Moon size={17} />}
      </button>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-md"
      >
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 justify-center mb-8 group">
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
            <span className="text-dark-900 font-display font-bold text-sm">o</span>
          </div>
          <span className="font-display font-bold text-xl text-white">oxstudio</span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40 border border-white/15 rounded-full px-2.5 py-1 ml-1">
            Admin
          </span>
        </Link>

        {/* Card */}
        <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 shadow-2xl">
          <span className="block text-xs font-semibold text-white/40 uppercase tracking-[0.25em] mb-3 text-center">
            Admin Access
          </span>
          <h1 className="font-display font-bold text-2xl text-white text-center mb-1">
            Welcome back
          </h1>
          <p className="text-sm text-white/50 text-center mb-7">
            Sign in to manage your site content.
          </p>

          <div className="space-y-4">
            <Button
              onClick={handleGoogleSignIn}
              disabled={loading}
              className="w-full !py-3"
            >
              {loading ? 'Connecting to Google…' : 'Continue with Google'}
            </Button>
            {error && (
              <p role="alert" className="text-sm text-red-300 text-center">
                {error}
              </p>
            )}
          </div>

          <div className="flex items-start gap-2 mt-6 rounded-xl bg-white/5 border border-white/10 p-3">
            <ShieldCheck size={15} className="text-accent shrink-0 mt-0.5" />
            <p className="text-[11px] leading-relaxed text-white/40">
              Sign in with an approved Google account to manage site content.
            </p>
          </div>
        </div>

        <Link
          to="/"
          className="flex items-center justify-center gap-1.5 text-sm text-white/40 hover:text-white transition-colors mt-6"
        >
          <ArrowLeft size={14} />
          Back to site
        </Link>
      </motion.div>
    </div>
  );
}
