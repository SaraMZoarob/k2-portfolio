import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye } from 'lucide-react';
import {
  useContentStore,
  DEFAULT_ABOUT_PHOTO,
} from '../../store/useContentStore';
import {
  Card,
  SectionHeader,
  ImageField,
  SaveButton,
  Button,
} from '../ui';

/* ─────────────────────────────────────────────────────────────────────
 *  ABOUT US SECTION  (/admin/dashboard/about)
 *  Update the person/team photo shown in the About page mission block.
 * ─────────────────────────────────────────────────────────────────────
 */

export default function AdminAbout() {
  const { aboutPhoto, setAboutPhoto } = useContentStore();
  const [draft, setDraft] = useState(aboutPhoto);
  const [resetError, setResetError] = useState('');

  const dirty = draft !== aboutPhoto;

  const handleSave = () => {
    return setAboutPhoto(draft.trim() || DEFAULT_ABOUT_PHOTO);
  };

  const handleReset = async () => {
    setResetError('');
    try {
      await setAboutPhoto(DEFAULT_ABOUT_PHOTO);
      setDraft(DEFAULT_ABOUT_PHOTO);
    } catch (error) {
      setResetError(
        error instanceof Error ? error.message : 'Unable to restore the default image.'
      );
    }
  };

  return (
    <div>
      <SectionHeader
        eyebrow="About Us"
        title="Person Photo"
        description="The photo shown next to the mission statement on the About page."
        action={
          <Link
            to="/about"
            target="_blank"
            className="inline-flex items-center gap-2 text-sm font-semibold text-dark-500 dark:text-dark-400 hover:text-dark-900 dark:hover:text-white transition-colors"
          >
            <Eye size={15} />
            Preview About page
          </Link>
        }
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Card className="p-6 sm:p-8">
          <div className="grid md:grid-cols-2 gap-8 items-start">
            {/* Live preview in page context */}
            <div className="relative">
              <div className="rounded-xl overflow-hidden aspect-[4/3] bg-gray-100 dark:bg-dark-800">
                <img
                  src={draft || DEFAULT_ABOUT_PHOTO}
                  alt="About photo preview"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.opacity = '0.15';
                  }}
                />
              </div>
              <div className="absolute -bottom-4 -right-3 sm:-right-6 bg-dark-900 dark:bg-white text-white dark:text-dark-900 rounded-2xl px-5 py-4 shadow-2xl">
                <span className="font-display font-bold text-2xl block leading-none">
                  20+
                </span>
                <span className="text-xs opacity-70">Years of Excellence</span>
              </div>
            </div>

            {/* Editor */}
            <ImageField
              label="Person Photo"
              required
              value={draft}
              onChange={setDraft}
              hint="Paste an image URL or upload a file. Recommended: 4:3, at least 800px wide."
              error={
                draft.trim() && !draft.startsWith('data:') && !/^https?:\/\//.test(draft.trim())
                  ? 'Enter a valid URL (https://...) or upload an image.'
                  : undefined
              }
              aspect="aspect-[4/3]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 mt-8 pt-6 border-t border-gray-100 dark:border-dark-800">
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
