'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useThemeStore } from '../store/useThemeStore';
import { Sun, Moon, Menu, X } from 'lucide-react';

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About Us' },
  { path: '/services', label: 'Services' },
  { path: '/work', label: 'Work' },
  { path: '/#contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hash, setHash] = useState('');
  const { isDark, toggle } = useThemeStore();
  const pathname = usePathname() ?? '';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const updateHash = () => setHash(window.location.hash);
    updateHash();
    window.addEventListener('hashchange', updateHash);
    setMobileOpen(false);
    return () => window.removeEventListener('hashchange', updateHash);
  }, [pathname]);

  const handleContactClick = (e: React.MouseEvent) => {
    setMobileOpen(false);
    if (pathname === '/' && hash === '#contact') {
      e.preventDefault();
      document
        .getElementById('contact')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/80 dark:bg-dark-950/80 backdrop-blur-xl shadow-lg shadow-black/5 dark:shadow-black/20'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 bg-dark-900 dark:bg-white rounded-lg flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                <span className="text-white dark:text-dark-900 font-display font-bold text-sm">K</span>
              </div>
              <span className="font-display font-bold text-xl text-dark-900 dark:text-white">
                KSquared
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => {
                // Prefix match so /work stays active on /work/:id detail
                // pages; Home stays an exact match.
                const isActive = link.path.includes('#')
                  ? `${pathname}${hash}` === link.path
                  : link.path === '/'
                    ? pathname === '/' && !hash
                    : pathname.startsWith(link.path) && !hash;

                // If we're already at this hash target, force a manual
                // scroll (same-URL navigations don't re-trigger effects)
                const handleSameTargetClick = (e: React.MouseEvent) => {
                  const hashIndex = link.path.indexOf('#');
                  if (hashIndex === -1) return;
                  const targetPath = link.path.slice(0, hashIndex) || '/';
                  const targetId = link.path.slice(hashIndex + 1);
                  if (pathname === targetPath && hash === `#${targetId}`) {
                    e.preventDefault();
                    document
                      .getElementById(targetId)
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                };

                return (
                  <Link
                    key={link.path}
                    href={link.path}
                    onClick={handleSameTargetClick}
                    className={`relative text-sm font-medium transition-colors duration-300 ${
                      isActive
                        ? 'text-dark-900 dark:text-white'
                        : 'text-dark-500 dark:text-dark-400 hover:text-dark-900 dark:hover:text-white'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.div
                        layoutId="activeNav"
                        className="absolute -bottom-1 left-0 right-0 h-0.5 bg-dark-900 dark:bg-white rounded-full"
                      />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4">
              {/* Dark Mode Toggle */}
              <button
                onClick={toggle}
                className="relative w-10 h-10 rounded-full bg-dark-100 dark:bg-dark-800 flex items-center justify-center transition-all duration-300 hover:bg-dark-200 dark:hover:bg-dark-700 group"
                aria-label="Toggle dark mode"
              >
                <AnimatePresence mode="wait">
                  {isDark ? (
                    <motion.div
                      key="sun"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Sun size={18} className="text-amber-400" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="moon"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Moon size={18} className="text-dark-600" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>

              {/* CTA Button */}
              <Link
                href="/#contact"
                onClick={handleContactClick}
                className="hidden md:inline-flex px-5 py-2.5 bg-dark-900 dark:bg-white text-white dark:text-dark-900 rounded-full text-sm font-semibold hover:bg-dark-800 dark:hover:bg-dark-100 transition-all duration-300 hover:shadow-lg hover:shadow-dark-900/20"
              >
                Contact Us
              </Link>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden w-10 h-10 rounded-full bg-dark-100 dark:bg-dark-800 flex items-center justify-center"
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-white dark:bg-dark-950 pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    href={link.path}
                    className="text-2xl font-display font-semibold text-dark-900 dark:text-white"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-4"
              >
                <Link
                  href="/#contact"
                  onClick={handleContactClick}
                  className="inline-flex px-8 py-3 bg-dark-900 dark:bg-white text-white dark:text-dark-900 rounded-full text-lg font-semibold"
                >
                  Contact Us
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
