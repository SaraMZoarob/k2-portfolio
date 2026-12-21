'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ImageIcon,
  User,
  Layers,
  Clapperboard,
  Building2,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { useContentStore } from '../../store/useContentStore';
import { Card, SectionHeader } from '../ui';

/* ─────────────────────────────────────────────────────────────────────
 *  ADMIN OVERVIEW  (/admin/dashboard)
 *  Quick stats + jump-off cards for each management section.
 * ─────────────────────────────────────────────────────────────────────
 */

const sections = [
  {
    to: '/admin/dashboard/home',
    label: 'Home Page',
    description: 'Update the hero cover photo.',
    icon: ImageIcon,
  },
  {
    to: '/admin/dashboard/about',
    label: 'About Us',
    description: "Update the person's photo.",
    icon: User,
  },
  {
    to: '/admin/dashboard/services',
    label: 'Services',
    description: 'Titles, descriptions, about & what’s included.',
    icon: Layers,
  },
  {
    to: '/admin/dashboard/work',
    label: 'Work',
    description: 'Add or edit portfolio projects.',
    icon: Clapperboard,
  },
  {
    to: '/admin/dashboard/clients',
    label: 'Clients',
    description: 'Manage the homepage client logo carousel.',
    icon: Building2,
  },
];

export default function AdminOverview() {
  const { services, projects, clientLogos } = useContentStore();

  const stats = [
    { label: 'Projects', value: projects.length },
    { label: 'Services', value: services.length },
    { label: 'Client logos', value: clientLogos.length },
    { label: 'Featured', value: projects.filter((p) => p.featured).length },
    { label: 'Categories', value: new Set(projects.map((p) => p.category)).size },
  ];

  return (
    <div>
      <SectionHeader
        eyebrow="Dashboard"
        title="Content Overview"
        description="Manage the content shown on your site. Saved changes are shared across visitors and browsers."
      />

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4 mb-8">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
          >
            <Card className="p-5">
              <p className="font-display font-bold text-3xl text-dark-900 dark:text-white">
                {s.value}
              </p>
              <p className="text-xs font-semibold text-dark-400 dark:text-dark-500 uppercase tracking-[0.18em] mt-1">
                {s.label}
              </p>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Section cards */}
      <div className="grid sm:grid-cols-2 gap-4">
        {sections.map(({ to, label, description, icon: Icon }, i) => (
          <motion.div
            key={to}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 + i * 0.06 }}
          >
            <Link href={to} className="block group">
              <Card className="p-6 h-full transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl group-hover:border-dark-900 dark:group-hover:border-white">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-11 h-11 rounded-xl bg-dark-900 dark:bg-white flex items-center justify-center">
                    <Icon
                      size={19}
                      className="text-white dark:text-dark-900"
                    />
                  </div>
                  <ArrowRight
                    size={17}
                    className="text-dark-300 dark:text-dark-600 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-dark-900 dark:group-hover:text-white"
                  />
                </div>
                <h3 className="font-display font-semibold text-lg text-dark-900 dark:text-white mb-1">
                  {label}
                </h3>
                <p className="text-sm text-dark-500 dark:text-dark-400 leading-relaxed">
                  {description}
                </p>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 flex items-start gap-3 rounded-2xl border border-accent/30 bg-accent/5 p-4">
        <Sparkles size={16} className="text-accent-dark dark:text-accent shrink-0 mt-0.5" />
        <p className="text-sm text-dark-600 dark:text-dark-300 leading-relaxed">
          Site content is stored in Supabase and shared with visitors. Reload
          the public site to see updates made in the dashboard.
        </p>
      </div>
    </div>
  );
}
