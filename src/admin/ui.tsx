import { useRef, useState, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ImagePlus,
  Upload,
  Trash2,
  Plus,
  Check,
  ChevronDown,
} from 'lucide-react';
import { uploadPortfolioImage } from '../lib/supabase';

/* ─────────────────────────────────────────────────────────────────────
 *  ADMIN UI PRIMITIVES
 *  Form controls + cards styled to match the oxstudio portfolio:
 *  pill buttons, rounded-2xl cards, uppercase tracking eyebrows,
 *  Inter/Plus Jakarta Sans, full dark-mode support.
 * ─────────────────────────────────────────────────────────────────────
 */

export const inputCls =
  'w-full rounded-xl border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-950 px-4 py-2.5 text-sm text-dark-900 dark:text-dark-100 placeholder:text-dark-400 dark:placeholder:text-dark-500 outline-none transition-all duration-200 focus:border-dark-900 dark:focus:border-white focus:ring-2 focus:ring-dark-900/10 dark:focus:ring-white/10';

export const labelCls =
  'block text-xs font-semibold text-dark-400 dark:text-dark-500 uppercase tracking-[0.18em] mb-2';

/* ── Buttons ─────────────────────────────────────────────────────── */

type ButtonVariant = 'primary' | 'outline' | 'ghost' | 'danger';

const buttonVariants: Record<ButtonVariant, string> = {
  primary:
    'bg-dark-900 dark:bg-white text-white dark:text-dark-900 hover:opacity-90 shadow-sm',
  outline:
    'border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-800 text-dark-900 dark:text-white hover:border-dark-900 dark:hover:border-white',
  ghost:
    'text-dark-500 dark:text-dark-400 hover:text-dark-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-dark-800',
  danger:
    'border border-red-200 dark:border-red-900/60 bg-white dark:bg-dark-900 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40',
};

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit';
  variant?: ButtonVariant;
  disabled?: boolean;
  className?: string;
  icon?: ReactNode;
}

export function Button({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  disabled,
  className = '',
  icon,
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none ${buttonVariants[variant]} ${className}`}
    >
      {icon}
      {children}
    </button>
  );
}

/** Primary button that flashes a green "Saved" check for a moment. */
export function SaveButton({
  onSave,
  label = 'Save Changes',
  savedLabel = 'Saved',
  disabled,
}: {
  onSave: () => void | Promise<void>;
  label?: string;
  savedLabel?: string;
  disabled?: boolean;
}) {
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handle = async () => {
    setError('');
    setSaving(true);
    try {
      await onSave();
      setSaved(true);
      window.setTimeout(() => setSaved(false), 1600);
    } catch (saveError) {
      setError(
        saveError instanceof Error ? saveError.message : 'Unable to save changes.'
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <Button
        onClick={handle}
        disabled={disabled || saving}
        className="min-w-[150px]"
      >
        <AnimatePresence mode="wait" initial={false}>
          {saved ? (
            <motion.span
              key="saved"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="inline-flex items-center gap-1.5 text-accent-dark dark:text-accent"
            >
              <Check size={15} strokeWidth={3} />
              {savedLabel}
            </motion.span>
          ) : (
            <motion.span
              key="label"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              {saving ? 'Saving…' : label}
            </motion.span>
          )}
        </AnimatePresence>
      </Button>
      {error && (
        <p role="alert" className="mt-2 max-w-sm text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

/* ── Layout ──────────────────────────────────────────────────────── */

export function Card({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-gray-200 dark:border-dark-800 bg-white dark:bg-dark-900 ${className}`}
    >
      {children}
    </div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
      <div>
        <span className="block text-xs font-semibold text-dark-400 dark:text-dark-500 uppercase tracking-[0.25em] mb-3">
          {eyebrow}
        </span>
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-dark-900 dark:text-white">
          {title}
        </h1>
        {description && (
          <p className="text-dark-500 dark:text-dark-400 mt-2 max-w-2xl leading-relaxed">
            {description}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}

export function EmptyState({
  title,
  hint,
  action,
}: {
  title: string;
  hint: string;
  action?: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-gray-300 dark:border-dark-700 py-16 px-6 text-center">
      <div className="w-12 h-12 rounded-full bg-gray-100 dark:bg-dark-800 flex items-center justify-center mx-auto mb-4">
        <ImagePlus size={20} className="text-dark-400" />
      </div>
      <p className="font-display font-semibold text-dark-900 dark:text-white mb-1">
        {title}
      </p>
      <p className="text-sm text-dark-500 dark:text-dark-400 mb-5">{hint}</p>
      {action}
    </div>
  );
}

/* ── Fields ──────────────────────────────────────────────────────── */

interface FieldProps {
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
  className?: string;
}

export function Field({
  label,
  required,
  hint,
  error,
  children,
  className = '',
}: FieldProps) {
  return (
    <div className={className}>
      <label className={labelCls}>
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      {children}
      {error ? (
        <p className="text-xs text-red-500 mt-1.5">{error}</p>
      ) : hint ? (
        <p className="text-xs text-dark-400 dark:text-dark-500 mt-1.5">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

interface TextInputProps {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  required?: boolean;
  error?: boolean;
  type?: string;
  className?: string;
}

export function TextInput({
  value,
  onChange,
  placeholder,
  required,
  error,
  type = 'text',
  className = '',
}: TextInputProps) {
  return (
    <input
      type={type}
      value={value}
      required={required}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className={`${inputCls} ${error ? '!border-red-400 focus:!border-red-500 focus:!ring-red-500/10' : ''} ${className}`}
    />
  );
}

interface TextAreaProps extends TextInputProps {
  rows?: number;
}

export function TextArea({
  value,
  onChange,
  placeholder,
  required,
  error,
  rows = 4,
  className = '',
}: TextAreaProps) {
  return (
    <textarea
      value={value}
      required={required}
      rows={rows}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className={`${inputCls} resize-y ${error ? '!border-red-400 focus:!border-red-500 focus:!ring-red-500/10' : ''} ${className}`}
    />
  );
}

export function Select({
  value,
  onChange,
  options,
  placeholder,
  className = '',
}: {
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  placeholder?: string;
  className?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${inputCls} appearance-none pr-10 cursor-pointer`}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown
        size={16}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-dark-400 pointer-events-none"
      />
    </div>
  );
}

/* ── Image field: URL entry + local file upload + live preview ───── */

interface ImageFieldProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  hint?: string;
  error?: string;
  aspect?: string;
  placeholder?: string;
}

export function ImageField({
  label,
  value,
  onChange,
  required,
  hint,
  error,
  aspect = 'aspect-video',
  placeholder = 'https://images.unsplash.com/...',
}: ImageFieldProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.currentTarget;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;

    setUploadError('');
    setUploading(true);
    try {
      onChange(await uploadPortfolioImage(file));
    } catch (error) {
      setUploadError(
        error instanceof Error ? error.message : 'Image upload failed.'
      );
    } finally {
      setUploading(false);
    }
  };

  return (
    <Field
      label={label}
      required={required}
      hint={hint}
      error={uploadError || error}
    >
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Preview */}
        <div
          className={`w-full sm:w-48 shrink-0 rounded-xl overflow-hidden bg-gray-100 dark:bg-dark-800 border border-gray-200 dark:border-dark-700 ${aspect} order-1 sm:order-none`}
        >
          {value ? (
            <img
              src={value}
              alt=""
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.opacity = '0.15';
              }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <ImagePlus size={22} className="text-dark-300 dark:text-dark-600" />
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="flex-1 space-y-3">
          <TextInput
            value={value.startsWith('data:') ? '' : value}
            onChange={onChange}
            placeholder={
              value.startsWith('data:')
                ? 'Previously uploaded local image (upload a file to move it to Supabase)'
                : placeholder
            }
            error={!!error}
          />
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              className="!px-4 !py-2 text-xs"
              icon={<Upload size={14} />}
              onClick={() => fileRef.current?.click()}
              disabled={uploading}
            >
              {uploading ? 'Uploading…' : 'Upload'}
            </Button>
            {value && (
              <Button
                variant="ghost"
                className="!px-4 !py-2 text-xs"
                icon={<Trash2 size={14} />}
                onClick={() => onChange('')}
              >
                Remove
              </Button>
            )}
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFile}
            disabled={uploading}
          />
        </div>
      </div>
    </Field>
  );
}

/* ── String list editor (features, tags) ─────────────────────────── */

export function StringListEditor({
  label,
  items,
  onChange,
  required,
  hint,
  addLabel = 'Add Item',
  placeholder = '',
}: {
  label: string;
  items: string[];
  onChange: (items: string[]) => void;
  required?: boolean;
  hint?: string;
  addLabel?: string;
  placeholder?: string;
}) {
  const update = (i: number, v: string) =>
    onChange(items.map((item, idx) => (idx === i ? v : item)));

  return (
    <Field label={label} required={required} hint={hint}>
      <div className="space-y-2">
        {items.map((item, i) => (
          <div key={i} className="flex gap-2">
            <TextInput
              value={item}
              onChange={(v) => update(i, v)}
              placeholder={placeholder}
            />
            <button
              type="button"
              onClick={() => onChange(items.filter((_, idx) => idx !== i))}
              className="shrink-0 w-10 h-10 rounded-xl border border-gray-200 dark:border-dark-700 flex items-center justify-center text-dark-400 hover:text-red-500 hover:border-red-300 dark:hover:border-red-900 transition-colors"
              aria-label="Remove"
            >
              <Trash2 size={15} />
            </button>
          </div>
        ))}
        <Button
          variant="outline"
          className="!px-4 !py-2 text-xs"
          icon={<Plus size={14} />}
          onClick={() => onChange([...items, ''])}
        >
          {addLabel}
        </Button>
      </div>
    </Field>
  );
}

/* ── Image URL list editor (gallery, BTS) ────────────────────────── */

export function ImageListEditor({
  label,
  items,
  onChange,
  hint,
  addLabel = 'Add Image',
}: {
  label: string;
  items: string[];
  onChange: (items: string[]) => void;
  hint?: string;
  addLabel?: string;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const handleFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.currentTarget;
    const files = Array.from(e.target.files ?? []);
    input.value = '';
    if (!files.length) return;

    setUploadError('');
    setUploading(true);
    const uploadedUrls: string[] = [];

    try {
      for (const file of files) {
        uploadedUrls.push(await uploadPortfolioImage(file));
      }
      onChange([...items, ...uploadedUrls]);
    } catch (error) {
      if (uploadedUrls.length) {
        onChange([...items, ...uploadedUrls]);
      }
      setUploadError(
        error instanceof Error ? error.message : 'One or more images failed to upload.'
      );
    } finally {
      setUploading(false);
    }
  };

  return (
    <Field label={label} hint={hint} error={uploadError || undefined}>
      {items.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mb-3">
          {items.map((src, i) => (
            <div key={i} className="group relative rounded-xl overflow-hidden bg-gray-100 dark:bg-dark-800 aspect-[4/3] border border-gray-200 dark:border-dark-700">
              <img
                src={src}
                alt=""
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.opacity = '0.15';
                }}
              />
              <button
                type="button"
                onClick={() => onChange(items.filter((_, idx) => idx !== i))}
                className="absolute top-1.5 right-1.5 w-7 h-7 rounded-full bg-dark-900/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                aria-label="Remove image"
              >
                <Trash2 size={13} />
              </button>
              <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <input
                  value={src.startsWith('data:') ? '' : src}
                  onChange={(e) =>
                    onChange(
                      items.map((item, idx) =>
                        idx === i ? e.target.value : item
                      )
                    )
                  }
                  placeholder={src.startsWith('data:') ? 'Uploaded image' : 'Image URL'}
                  className="w-full rounded-lg bg-black/50 border border-white/15 px-2 py-1 text-[11px] text-white placeholder:text-white/50 outline-none focus:border-white/40"
                />
              </div>
            </div>
          ))}
        </div>
      )}
      <div className="flex flex-wrap gap-2">
        <Button
          variant="outline"
          className="!px-4 !py-2 text-xs"
          icon={<Plus size={14} />}
          onClick={() => onChange([...items, ''])}
          disabled={uploading}
        >
          {addLabel}
        </Button>
        <Button
          variant="outline"
          className="!px-4 !py-2 text-xs"
          icon={<Upload size={14} />}
          onClick={() => fileRef.current?.click()}
          disabled={uploading}
        >
          {uploading ? 'Uploading…' : 'Upload'}
        </Button>
      </div>
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={handleFiles}
        disabled={uploading}
      />
    </Field>
  );
}

/* ── Animated view swap (list ↔ editor) ──────────────────────────── */

export function ViewSwap({
  showEditor,
  listView,
  editorView,
}: {
  showEditor: boolean;
  listView: ReactNode;
  editorView: ReactNode;
}) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      {showEditor ? (
        <motion.div
          key="editor"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25 }}
        >
          {editorView}
        </motion.div>
      ) : (
        <motion.div
          key="list"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25 }}
        >
          {listView}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
