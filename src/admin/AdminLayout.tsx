'use client';

import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Image as ImageIcon,
  User,
  Layers,
  Clapperboard,
  ExternalLink,
  LogOut,
  Sun,
  Moon,
  Menu,
  X,
  RotateCcw,
  Building2,
} from 'lucide-react';
import { useThemeStore } from '../store/useThemeStore';
import { useContentStore } from '../store/useContentStore';
import { getSupabaseClient } from '../lib/supabase';

/* ─────────────────────────────────────────────────────────────────────
 *  ADMIN LAYOUT  (/admin/dashboard/*)
 *  Fixed dark sidebar + scrollable content area. Uses the site's
 *  type scale, pill accents, and dark-mode system so the dashboard
 *  feels like part of the same product.
 * ─────────────────────────────────────────────────────────────────────
 */

const navItems = [
  { to: '/admin/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/dashboard/home', label: 'Home Page', icon: ImageIcon },
  { to: '/admin/dashboard/about', label: 'About Us', icon: User },
  { to: '/admin/dashboard/services', label: 'Services', icon: Layers },
  { to: '/admin/dashboard/work', label: 'Work', icon: Clapperboard },
  { to: '/admin/dashboard/clients', label: 'Clients', icon: Building2 },
];

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname() ?? '';
  const router = useRouter();
  const { resetContent } = useContentStore();
  const { isDark, toggle } = useThemeStore();
  const [actionError, setActionError] = useState('');
  const [signingOut, setSigningOut] = useState(false);

  const handleReset = async () => {
    if (
      window.confirm(
        'Reset all content (home, about, services, work, and client logos) back to the original placeholder data?'
      )
    ) {
      setActionError('');
      try {
        await resetContent();
        router.push('/admin/dashboard');
      } catch (error) {
        setActionError(
          error instanceof Error ? error.message : 'Unable to reset site content.'
        );
      }
    }
    onNavigate?.();
  };

  const handleSignOut = async () => {
    setActionError('');
    setSigningOut(true);

    try {
      const { error } = await getSupabaseClient().auth.signOut();
      if (error) {
        setActionError(error.message);
        return;
      }

      router.replace('/admin/login');
      onNavigate?.();
    } catch (signOutError) {
      setActionError(
        signOutError instanceof Error
          ? signOutError.message
          : 'Unable to sign out.'
      );
    } finally {
      setSigningOut(false);
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <Link
        href="/"
        className="flex items-center gap-2 px-6 h-20 shrink-0 group"
        onClick={onNavigate}
      >
        <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
          <span className="text-dark-900 font-display font-bold text-sm">o</span>
        </div>
        <span className="font-display font-bold text-lg text-white">oxstudio</span>
        <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-dark-900 bg-accent rounded-full px-2 py-0.5">
          Admin
        </span>
      </Link>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map(({ to, label, icon: Icon, end }) => {
          const isActive = end
            ? pathname === to
            : pathname === to || pathname.startsWith(`${to}/`);

          return (
            <Link
              key={to}
              href={to}
              onClick={onNavigate}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-white/10 text-white shadow-inner'
                  : 'text-white/50 hover:text-white hover:bg-white/5'
              }`}
            >
              <>
                <span
                  className={`w-1.5 h-1.5 rounded-full transition-colors ${
                    isActive ? 'bg-accent' : 'bg-transparent'
                  }`}
                />
                <Icon size={17} />
                {label}
              </>
            </Link>
          );
        })}
      </nav>

      {/* Footer actions */}
      <div className="px-3 pb-5 pt-3 border-t border-white/10 space-y-1">
        <button
          onClick={handleReset}
          className="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-sm text-white/50 hover:text-white hover:bg-white/5 transition-colors"
        >
          <RotateCcw size={16} />
          Reset content
        </button>
        <Link
          href="/"
          onClick={onNavigate}
          className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-white/50 hover:text-white hover:bg-white/5 transition-colors"
        >
          <ExternalLink size={16} />
          View site
        </Link>
        <button
          onClick={toggle}
          className="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-sm text-white/50 hover:text-white hover:bg-white/5 transition-colors"
        >
          {isDark ? <Sun size={16} /> : <Moon size={16} />}
          {isDark ? 'Light mode' : 'Dark mode'}
        </button>
        {actionError && (
          <p role="alert" className="px-4 py-2 text-xs text-red-300">
            {actionError}
          </p>
        )}
        <button
          type="button"
          onClick={handleSignOut}
          disabled={signingOut}
          className="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-sm text-white/50 hover:text-red-400 hover:bg-white/5 transition-colors disabled:opacity-50"
        >
          <LogOut size={16} />
          {signingOut ? 'Signing out…' : 'Sign out'}
        </button>
      </div>
    </div>
  );
}

export default function AdminLayout({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-950">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex fixed inset-y-0 left-0 w-64 bg-dark-950 border-r border-white/10 z-40">
        <SidebarContent />
      </aside>

      {/* Mobile top bar */}
      <div className="lg:hidden sticky top-0 z-40 flex items-center justify-between h-16 px-4 bg-dark-950 border-b border-white/10">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-7 h-7 bg-white rounded-lg flex items-center justify-center">
            <span className="text-dark-900 font-display font-bold text-xs">o</span>
          </div>
          <span className="font-display font-bold text-white">oxstudio</span>
          <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-dark-900 bg-accent rounded-full px-2 py-0.5">
            Admin
          </span>
        </Link>
        <button
          onClick={() => setMobileOpen(true)}
          className="w-10 h-10 rounded-xl border border-white/15 flex items-center justify-center text-white"
          aria-label="Open menu"
        >
          <Menu size={18} />
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="lg:hidden fixed inset-0 bg-black/60 z-50"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'tween', duration: 0.25 }}
              className="lg:hidden fixed inset-y-0 left-0 w-72 bg-dark-950 border-r border-white/10 z-50"
            >
              <button
                onClick={() => setMobileOpen(false)}
                className="absolute top-4 right-4 w-9 h-9 rounded-lg flex items-center justify-center text-white/60 hover:text-white"
                aria-label="Close menu"
              >
                <X size={18} />
              </button>
              <SidebarContent onNavigate={() => setMobileOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Content */}
      <main className="lg:pl-64">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          {children}
        </div>
      </main>
    </div>
  );
}
