'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Eye } from 'lucide-react';
import {
  useContentStore,
  DEFAULT_HOME_COVER,
} from '../../store/useContentStore';
import {
  Card,
  SectionHeader,
  ImageField,
  SaveButton,
  Button,
} from '../ui';

/* ─────────────────────────────────────────────────────────────────────
 *  HOME PAGE SECTION  (/admin/dashboard/home)
 *  Update the homepage hero cover photo (the mic studio shot).
 * ─────────────────────────────────────────────────────────────────────
 */

export default function AdminHome() {
  const { homeCover, setHomeCover } = useContentStore();
  const [draft, setDraft] = useState(homeCover);
  const [resetError, setResetError] = useState('');

  const dirty = draft !== homeCover;

  const handleSave = () => {
    return setHomeCover(draft.trim() || DEFAULT_HOME_COVER);
  };

  const handleReset = async () => {
    setResetError('');
    try {
      await setHomeCover(DEFAULT_HOME_COVER);
      setDraft(DEFAULT_HOME_COVER);
    } catch (error) {
      setResetError(
        error instanceof Error ? error.message : 'Unable to restore the default image.'
      );
    }
  };

  return (
    <div>
      <SectionHeader
        eyebrow="Home Page"
        title="Cover Photo"
        description="The full-bleed background photo behind the homepage hero headline."
        action={
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-2 text-sm font-semibold text-dark-500 dark:text-dark-400 hover:text-dark-900 dark:hover:text-white transition-colors"
          >
            <Eye size={15} />
            Preview homepage
          </Link>
        }
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Card className="p-6 sm:p-8">
          {/* Live hero preview */}
          <div className="relative rounded-xl overflow-hidden bg-dark-950 mb-8 aspect-[16/7]">
            <img
              src={draft || DEFAULT_HOME_COVER}
              alt="Cover preview"
              className="absolute inset-0 w-full h-full object-cover object-[62%_center]"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.opacity = '0.2';
              }}
            />
            <div className="absolute inset-0 diagonal-lines opacity-50" />
            <div className="absolute inset-0 bg-gradient-to-r from-dark-950 from-30% via-dark-950/85 via-55% to-dark-950/30" />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-950/70 via-transparent to-dark-950/40" />
            <div className="relative z-10 h-full flex flex-col justify-center p-6 sm:p-10">
              <span className="block text-[10px] sm:text-xs font-semibold text-white/60 uppercase tracking-[0.25em] mb-3">
                A Creative Studio
              </span>
              <p className="font-display font-bold text-2xl sm:text-4xl text-white leading-[1.05]">
                Stories that
                <br />
                move people.
              </p>
            </div>
          </div>

          <ImageField
            label="Cover Photo"
            required
            value={draft}
            onChange={setDraft}
            hint="Paste an image URL or upload a file. Recommended: 1800px wide, landscape."
            error={
              draft.trim() && !draft.startsWith('data:') && !/^https?:\/\//.test(draft.trim())
                ? 'Enter a valid URL (https://...) or upload an image.'
                : undefined
            }
            aspect="aspect-video"
          />

          <div className="flex flex-wrap items-center gap-3 mt-6 pt-6 border-t border-gray-100 dark:border-dark-800">
            <SaveButton onSave={handleSave} disabled={!dirty} />
            <Button variant="outline" onClick={handleReset}>
              Restore Default
            </Button>
            {dirty && (
              <span className="text-xs text-dark-400 dark:text-dark-500">
                Unsaved changes
              </span>
            )}
          </div>
          {resetError && (
            <p role="alert" className="mt-3 text-sm text-red-500">
              {resetError}
            </p>
          )}
        </Card>
      </motion.div>
    </div>
  );
}
