'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Plus,
  Pencil,
  Trash2,
  ArrowLeft,
  Star,
  Clapperboard,
  Play,
} from 'lucide-react';
import {
  useContentStore,
  slugId,
  DEFAULT_PROJECT_THUMBNAIL,
} from '../../store/useContentStore';
import {
  portfolioCategories,
  type PortfolioProject,
  type MediaVideo,
} from '../../data/portfolio';
import {
  Card,
  SectionHeader,
  Field,
  TextInput,
  TextArea,
  Select,
  ImageField,
  ImageListEditor,
  Button,
  SaveButton,
  EmptyState,
  ViewSwap,
} from '../ui';
import { inputCls, labelCls } from '../formStyles';

/* ─────────────────────────────────────────────────────────────────────
 *  WORK SECTION  (/admin/dashboard/work)
 *  Add / edit / delete portfolio projects.
 *
 *  Required : category, title, subtitle (card one-liner)
 *  Optional : story, production, client, full episode, more videos,
 *             gallery, behind-the-scenes, year, episodes,
 *             thumbnail + featured flag (needed by the Work page UI)
 *
 *  "Full episode" maps to videos[0] (the main film on the detail page);
 *  "More videos" maps to videos[1..]. Fields not exposed here
 *  (synopsis, credits) are preserved when editing an existing project.
 * ─────────────────────────────────────────────────────────────────────
 */

type VideoProvider = 'file' | 'youtube' | 'vimeo';

interface VideoDraft {
  provider: VideoProvider;
  /** Direct file URL, or YouTube/Vimeo link-or-ID. */
  url: string;
  title: string;
  poster: string;
  aspect: '16:9' | '9:16';
}

interface ProjectDraft {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  thumbnail: string;
  featured: boolean;
  story: string;
  production: string;
  client: string;
  year: string;
  episodes: string;
  fullEpisode: VideoDraft | null;
  moreVideos: VideoDraft[];
  gallery: string[];
  bts: string[];
}

const categoryOptions = portfolioCategories
  .filter((c) => c !== 'All Work')
  .map((c) => ({ value: c, label: c }));

const blankVideo = (): VideoDraft => ({
  provider: 'file',
  url: '',
  title: '',
  poster: '',
  aspect: '16:9',
});

const blankProject = (): ProjectDraft => ({
  id: slugId('project'),
  category: '',
  title: '',
  subtitle: '',
  thumbnail: '',
  featured: false,
  story: '',
  production: '',
  client: '',
  year: String(new Date().getFullYear()),
  episodes: '',
  fullEpisode: null,
  moreVideos: [],
  gallery: [],
  bts: [],
});

/* ── Draft ↔ site model conversions ───────────────────────────────── */

/** Pull an embed ID out of a full YouTube/Vimeo URL (or pass IDs through). */
function extractEmbedId(provider: VideoProvider, url: string): string {
  const trimmed = url.trim();
  if (provider === 'youtube') {
    const match = trimmed.match(
      /(?:v=|youtu\.be\/|embed\/|shorts\/)([A-Za-z0-9_-]{6,})/
    );
    return match ? match[1] : trimmed;
  }
  const match = trimmed.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  return match ? match[1] : trimmed;
}

function videoDraftToMedia(v: VideoDraft): MediaVideo {
  if (v.provider === 'file') {
    return {
      type: 'video',
      provider: 'file',
      src: v.url.trim(),
      title: v.title.trim() || undefined,
      poster: v.poster.trim() || undefined,
      aspect: v.aspect,
    };
  }
  return {
    type: 'video',
    provider: v.provider,
    embedId: extractEmbedId(v.provider, v.url),
    title: v.title.trim() || undefined,
    aspect: v.aspect,
  };
}

function mediaToVideoDraft(v: MediaVideo): VideoDraft {
  return {
    provider: (v.provider as VideoProvider) ?? 'file',
    url: v.provider === 'file' ? (v.src ?? '') : (v.embedId ?? ''),
    title: v.title ?? '',
    poster: v.poster ?? '',
    aspect: v.aspect ?? '16:9',
  };
}

function projectToDraft(p: PortfolioProject): ProjectDraft {
  const [main, ...rest] = p.videos;
  return {
    id: p.id,
    category: p.category,
    title: p.title,
    subtitle: p.description,
    thumbnail: p.thumbnail,
    featured: !!p.featured,
    story: p.longDescription ?? '',
    production: p.duration ?? '',
    client: p.client ?? '',
    year: p.year ?? '',
    episodes: (p as { episodes?: string }).episodes ?? '',
    fullEpisode: main ? mediaToVideoDraft(main) : null,
    moreVideos: rest.map(mediaToVideoDraft),
    gallery: [...p.gallery],
    bts: [...(p.behindTheScenes ?? [])],
  };
}

function draftToProject(d: ProjectDraft, existing?: PortfolioProject): PortfolioProject {
  const videos: MediaVideo[] = [];
  if (d.fullEpisode && d.fullEpisode.url.trim()) {
    videos.push(videoDraftToMedia(d.fullEpisode));
  }
  d.moreVideos.forEach((v) => {
    if (v.url.trim()) videos.push(videoDraftToMedia(v));
  });

  const episodes = d.episodes.trim();

  return {
    // Preserve fields not exposed in this form (synopsis, credits…)
    ...(existing ?? {}),
    id: d.id,
    category: d.category as PortfolioProject['category'],
    title: d.title.trim(),
    description: d.subtitle.trim(),
    longDescription: d.story.trim() || undefined,
    thumbnail: d.thumbnail.trim() || DEFAULT_PROJECT_THUMBNAIL,
    featured: d.featured,
    client: d.client.trim() || undefined,
    year: d.year.trim(),
    duration: d.production.trim() || (episodes ? `${episodes} episodes` : undefined),
    ...(episodes ? { episodes } : {}),
    videos,
    gallery: d.gallery.map((g) => g.trim()).filter(Boolean),
    behindTheScenes: d.bts.map((b) => b.trim()).filter(Boolean).length
      ? d.bts.map((b) => b.trim()).filter(Boolean)
      : undefined,
  };
}

/* ── Single video editor row ──────────────────────────────────────── */

function VideoEditor({
  video,
  onChange,
  onRemove,
  index,
  label,
}: {
  video: VideoDraft;
  onChange: (v: VideoDraft) => void;
  onRemove?: () => void;
  index?: number;
  label?: string;
}) {
  return (
    <div className="rounded-xl border border-gray-200 dark:border-dark-700 bg-gray-50 dark:bg-dark-950/60 p-4">
      <div className="flex items-center justify-between mb-3">
        <span className={labelCls}>
          {label ?? `Video ${index !== undefined ? index + 1 : ''}`}
        </span>
        {onRemove && (
          <button
            type="button"
            onClick={onRemove}
            className="text-dark-400 hover:text-red-500 transition-colors"
            aria-label="Remove video"
          >
            <Trash2 size={15} />
          </button>
        )}
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        <Field label="Source">
          <Select
            value={video.provider}
            onChange={(v) => onChange({ ...video, provider: v as VideoProvider })}
            options={[
              { value: 'file', label: 'Video file (.mp4)' },
              { value: 'youtube', label: 'YouTube' },
              { value: 'vimeo', label: 'Vimeo' },
            ]}
          />
        </Field>
        <Field label="Title">
          <TextInput
            value={video.title}
            onChange={(title) => onChange({ ...video, title })}
            placeholder="e.g. Full Episode 01"
          />
        </Field>
        <Field
          label={video.provider === 'file' ? 'File URL' : 'Link or ID'}
          className="sm:col-span-2"
          hint={
            video.provider === 'file'
              ? 'Direct .mp4 URL.'
              : 'Full video URL — the ID is extracted automatically.'
          }
        >
          <TextInput
            value={video.url}
            onChange={(url) => onChange({ ...video, url })}
            placeholder={
              video.provider === 'file'
                ? 'https://…/episode-01.mp4'
                : video.provider === 'youtube'
                  ? 'https://youtube.com/watch?v=…'
                  : 'https://vimeo.com/…'
            }
          />
        </Field>
        {video.provider === 'file' && (
          <Field label="Poster (optional)" className="sm:col-span-2">
            <TextInput
              value={video.poster}
              onChange={(poster) => onChange({ ...video, poster })}
              placeholder="https://images.unsplash.com/…"
            />
          </Field>
        )}
        <Field label="Aspect" hint="Use 9:16 for vertical reels.">
          <Select
            value={video.aspect}
            onChange={(v) => onChange({ ...video, aspect: v as '16:9' | '9:16' })}
            options={[
              { value: '16:9', label: '16:9 (landscape)' },
              { value: '9:16', label: '9:16 (vertical)' },
            ]}
          />
        </Field>
      </div>
    </div>
  );
}

/* ── Section page ─────────────────────────────────────────────────── */

interface Errors {
  category?: string;
  title?: string;
  subtitle?: string;
}

export default function AdminWork() {
  const { projects, saveProject, removeProject } = useContentStore();
  const [editing, setEditing] = useState<ProjectDraft | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [actionError, setActionError] = useState('');

  const startNew = () => {
    setEditing(blankProject());
    setIsNew(true);
    setErrors({});
  };

  const startEdit = (project: PortfolioProject) => {
    setEditing(projectToDraft(project));
    setIsNew(false);
    setErrors({});
  };

  const cancel = () => {
    setEditing(null);
    setErrors({});
  };

  const validate = (): boolean => {
    const next: Errors = {};
    if (!editing?.category) next.category = 'Category is required.';
    if (!editing?.title.trim()) next.title = 'Title is required.';
    if (!editing?.subtitle.trim()) next.subtitle = 'Subtitle is required.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async () => {
    if (!editing || !validate()) return;
    const existing = projects.find((p) => p.id === editing.id);
    await saveProject(draftToProject(editing, existing));
    cancel();
  };

  const confirmDelete = async (id: string) => {
    if (deleteId === id) {
      setActionError('');
      try {
        await removeProject(id);
        setDeleteId(null);
      } catch (error) {
        setActionError(
          error instanceof Error ? error.message : 'Unable to delete the project.'
        );
      }
    } else {
      setDeleteId(id);
      window.setTimeout(() => setDeleteId(null), 3000);
    }
  };

  const set = <K extends keyof ProjectDraft>(key: K, value: ProjectDraft[K]) =>
    setEditing((prev) => (prev ? { ...prev, [key]: value } : prev));

  /* ── List view ── */
  const listView = (
    <>
      {projects.length === 0 ? (
        <EmptyState
          title="No projects yet"
          hint="Add your first project to show it on the Work page."
          action={
            <Button onClick={startNew} icon={<Plus size={16} />}>
              Add Project
            </Button>
          }
        />
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: i * 0.04 }}
            >
              <Card className="overflow-hidden h-full flex flex-col">
                <div className="aspect-video bg-gray-100 dark:bg-dark-800 relative">
                  {project.thumbnail ? (
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).style.opacity = '0.15';
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Clapperboard size={22} className="text-dark-300 dark:text-dark-600" />
                    </div>
                  )}
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-dark-900/80 text-white text-[10px] font-semibold tracking-wider">
                    {project.category}
                  </span>
                  {project.featured && (
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-accent text-dark-900 text-[10px] font-bold tracking-wider">
                      <Star size={10} fill="currentColor" />
                      FEATURED
                    </span>
                  )}
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-display font-semibold text-dark-900 dark:text-white mb-1">
                    {project.title || 'Untitled project'}
                  </h3>
                  <p className="text-sm text-dark-500 dark:text-dark-400 leading-relaxed line-clamp-2 flex-1">
                    {project.description || 'No subtitle yet.'}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-dark-400 dark:text-dark-500 mt-3">
                    <span>{project.year || '—'}</span>
                    {project.client && (
                      <>
                        <span>·</span>
                        <span>{project.client}</span>
                      </>
                    )}
                    {project.duration && (
                      <>
                        <span>·</span>
                        <span>{project.duration}</span>
                      </>
                    )}
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Play size={10} />
                      {project.videos.length} video{project.videos.length === 1 ? '' : 's'}
                    </span>
                  </div>

                  <div className="flex gap-2 mt-4 pt-4 border-t border-gray-100 dark:border-dark-800">
                    <Button
                      variant="outline"
                      className="flex-1 !py-2 text-xs"
                      icon={<Pencil size={13} />}
                      onClick={() => startEdit(project)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="danger"
                      className="!py-2 text-xs min-w-[92px]"
                      icon={<Trash2 size={13} />}
                      onClick={() => void confirmDelete(project.id)}
                    >
                      {deleteId === project.id ? 'Confirm?' : 'Delete'}
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </>
  );

  /* ── Editor view ── */
  const editorView = editing && (
    <div className="space-y-6">
      {/* Header */}
      <Card className="p-6 sm:p-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <span className="block text-xs font-semibold text-dark-400 dark:text-dark-500 uppercase tracking-[0.18em] mb-1.5">
              {isNew ? 'New Project' : 'Edit Project'}
            </span>
            <h2 className="font-display font-bold text-xl text-dark-900 dark:text-white">
              {editing.title || 'Untitled project'}
            </h2>
          </div>
          <Button variant="ghost" icon={<ArrowLeft size={15} />} onClick={cancel}>
            Back
          </Button>
        </div>

        {/* Required basics */}
        <div className="grid sm:grid-cols-2 gap-5">
          <Field label="Category" required error={errors.category}>
            <Select
              value={editing.category}
              onChange={(v) => set('category', v)}
              options={categoryOptions}
              placeholder="Select a category…"
              className={errors.category ? '[&_select]:!border-red-400' : ''}
            />
          </Field>
          <Field label="Year">
            <TextInput
              value={editing.year}
              onChange={(v) => set('year', v)}
              placeholder="e.g. 2025"
            />
          </Field>
          <Field label="Title" required error={errors.title} className="sm:col-span-2">
            <TextInput
              value={editing.title}
              onChange={(v) => set('title', v)}
              placeholder="Project title shown on cards and the detail hero"
              error={!!errors.title}
            />
          </Field>
          <Field
            label="Subtitle"
            required
            error={errors.subtitle}
            hint="One-line description shown on Work cards and the detail hero."
            className="sm:col-span-2"
          >
            <TextInput
              value={editing.subtitle}
              onChange={(v) => set('subtitle', v)}
              placeholder="Short one-liner for the card…"
              error={!!errors.subtitle}
            />
          </Field>
        </div>

        {/* Featured toggle */}
        <label className="flex items-center gap-3 mt-5 cursor-pointer group w-fit">
          <button
            type="button"
            role="switch"
            aria-checked={editing.featured}
            onClick={() => set('featured', !editing.featured)}
            className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${
              editing.featured ? 'bg-accent' : 'bg-dark-200 dark:bg-dark-700'
            }`}
          >
            <span
              className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-200 ${
                editing.featured ? 'translate-x-5' : ''
              }`}
            />
          </button>
          <span className="text-sm font-medium text-dark-700 dark:text-dark-300">
            Featured project
          </span>
          <span className="text-xs text-dark-400 dark:text-dark-500">
            — floats to the top of All Work with a badge
          </span>
        </label>
      </Card>

      {/* Story & production info */}
      <Card className="p-6 sm:p-8">
        <h3 className="font-display font-semibold text-dark-900 dark:text-white mb-5">
          Story & Details
        </h3>
        <div className="space-y-5">
          <Field
            label="Story"
            hint={'Long-form story shown in "The Story" column on the detail page.'}
          >
            <TextArea
              value={editing.story}
              onChange={(v) => set('story', v)}
              rows={5}
              placeholder="Tell the story behind this project…"
            />
          </Field>

          <div className="grid sm:grid-cols-3 gap-5">
            <Field label="Production" hint="Production length, e.g. 52 min.">
              <TextInput
                value={editing.production}
                onChange={(v) => set('production', v)}
                placeholder="e.g. 52 min"
              />
            </Field>
            <Field label="Episodes" hint={'e.g. 8 — shown as "8 episodes".'}>
              <TextInput
                value={editing.episodes}
                onChange={(v) => set('episodes', v)}
                placeholder="e.g. 8"
              />
            </Field>
            <Field label="Client" hint="Placeholder client label.">
              <TextInput
                value={editing.client}
                onChange={(v) => set('client', v)}
                placeholder="e.g. Placeholder Client"
              />
            </Field>
          </div>
        </div>
      </Card>

      {/* Thumbnail */}
      <Card className="p-6 sm:p-8">
        <h3 className="font-display font-semibold text-dark-900 dark:text-white mb-5">
          Thumbnail
        </h3>
        <ImageField
          label="Cover Image"
          value={editing.thumbnail}
          onChange={(v) => set('thumbnail', v)}
          hint="Card + detail hero image. Falls back to a default if empty."
          aspect="aspect-video"
        />
      </Card>

      {/* Videos */}
      <Card className="p-6 sm:p-8">
        <h3 className="font-display font-semibold text-dark-900 dark:text-white mb-1">
          Videos
        </h3>
        <p className="text-sm text-dark-500 dark:text-dark-400 mb-5">
          The full episode becomes the main film player; everything else shows
          under “More Videos”.
        </p>

        <div className="space-y-4">
          {/* Full episode */}
          {editing.fullEpisode ? (
            <VideoEditor
              label="Full Episode (main film)"
              video={editing.fullEpisode}
              onChange={(v) => set('fullEpisode', v)}
              onRemove={() => set('fullEpisode', null)}
            />
          ) : (
            <Button
              variant="outline"
              className="w-full !py-3 border-dashed"
              icon={<Plus size={15} />}
              onClick={() => set('fullEpisode', blankVideo())}
            >
              Add Full Episode
            </Button>
          )}

          {/* More videos */}
          {editing.moreVideos.length > 0 && (
            <p className="text-xs font-semibold text-dark-400 dark:text-dark-500 uppercase tracking-[0.18em] pt-2">
              More Videos
            </p>
          )}
          {editing.moreVideos.map((video, i) => (
            <VideoEditor
              key={i}
              index={i}
              video={video}
              onChange={(v) =>
                set(
                  'moreVideos',
                  editing.moreVideos.map((item, idx) => (idx === i ? v : item))
                )
              }
              onRemove={() =>
                set(
                  'moreVideos',
                  editing.moreVideos.filter((_, idx) => idx !== i)
                )
              }
            />
          ))}
          <Button
            variant="outline"
            className="w-full !py-3 border-dashed"
            icon={<Plus size={15} />}
            onClick={() => set('moreVideos', [...editing.moreVideos, blankVideo()])}
          >
            Add More Video
          </Button>
        </div>
      </Card>

      {/* Gallery */}
      <Card className="p-6 sm:p-8">
        <h3 className="font-display font-semibold text-dark-900 dark:text-white mb-5">
          Gallery
        </h3>
        <ImageListEditor
          label="Gallery Images"
          items={editing.gallery}
          onChange={(v) => set('gallery', v)}
          hint="Stills and photos shown in the detail page gallery."
          addLabel="Add Image"
        />
      </Card>

      {/* Behind the scenes */}
      <Card className="p-6 sm:p-8">
        <h3 className="font-display font-semibold text-dark-900 dark:text-white mb-5">
          Behind the Scenes
        </h3>
        <ImageListEditor
          label="BTS Images"
          items={editing.bts}
          onChange={(v) => set('bts', v)}
          hint="Behind-the-scenes photos shown below the gallery."
          addLabel="Add Image"
        />
      </Card>

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-3">
        <SaveButton
          onSave={submit}
          label={isNew ? 'Create Project' : 'Save Changes'}
          savedLabel={isNew ? 'Created' : 'Saved'}
        />
        <Button variant="outline" onClick={cancel}>
          Cancel
        </Button>
        {!isNew && (
          <Button
            variant="danger"
            icon={<Trash2 size={15} />}
            onClick={() => void confirmDelete(editing.id)}
          >
            {deleteId === editing.id ? 'Click again to confirm' : 'Delete Project'}
          </Button>
        )}
      </div>
    </div>
  );

  return (
    <div>
      <SectionHeader
        eyebrow="Work"
        title="Manage Projects"
        description="Add and edit portfolio projects — category, title and subtitle are required; everything else is optional."
        action={
          !editing && (
            <Button onClick={startNew} icon={<Plus size={16} />}>
              Add Project
            </Button>
          )
        }
      />

      {actionError && (
        <p role="alert" className="mb-5 text-sm text-red-500">
          {actionError}
        </p>
      )}

      <ViewSwap showEditor={!!editing} listView={listView} editorView={editorView} />
    </div>
  );
}
