import { create } from 'zustand';
import {
  portfolioProjects,
  type PortfolioProject,
} from '../data/portfolio';
import { services as seedServices, type Service } from '../data/services';

/**
 * ─────────────────────────────────────────────────────────────────────
 *  CONTENT STORE  (admin-managed site content)
 * ─────────────────────────────────────────────────────────────────────
 *  Single source of truth for everything the /admin dashboard manages:
 *  the home cover photo, the About photo, services, and work projects.
 *  Seeded from the static data files so the site renders identically
 *  until something is edited.
 *
 *  Edits persist to localStorage so they survive reloads — a temporary
 *  stand-in until the real API/database backend is added.
 * ─────────────────────────────────────────────────────────────────────
 */

/** Homepage hero cover photo (mic studio shot). */
export const DEFAULT_HOME_COVER =
  'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=1800&q=80&fit=crop';

/** About page mission/team photo. */
export const DEFAULT_ABOUT_PHOTO =
  'https://images.unsplash.com/photo-1758876204286-ff72a71ef434?w=800&h=600&fit=crop';

/** Fallback thumbnail for projects saved without one. */
export const DEFAULT_PROJECT_THUMBNAIL =
  'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1200&h=750&fit=crop';

/** Generate a URL-safe unique id from a title (plus a short suffix). */
export function slugId(title: string): string {
  const slug = title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'item';
  return `${slug}-${Date.now().toString(36)}`;
}

interface ContentState {
  /** Home hero cover photo URL. */
  homeCover: string;
  /** About page person/team photo URL. */
  aboutPhoto: string;
  services: Service[];
  projects: PortfolioProject[];

  setHomeCover: (url: string) => void;
  setAboutPhoto: (url: string) => void;
  /** Insert or update a service by id. */
  saveService: (service: Service) => void;
  removeService: (id: string) => void;
  /** Insert or update a project by id. */
  saveProject: (project: PortfolioProject) => void;
  removeProject: (id: string) => void;
  /** Restore everything to the seeded placeholder content. */
  resetContent: () => void;
}

/* ── localStorage persistence ────────────────────────────────────────
 * Explicit load/save (instead of the persist middleware) so writes are
 * straightforward to reason about. Failures are swallowed — storage is
 * a progressive enhancement over the seeded placeholder data.        */

const STORAGE_KEY = 'oxstudio-content';

type PersistedContent = Pick<
  ContentState,
  'homeCover' | 'aboutPhoto' | 'services' | 'projects'
>;

function loadPersisted(): Partial<PersistedContent> | undefined {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return undefined;
    const parsed = JSON.parse(raw) as Partial<PersistedContent>;
    if (!parsed || typeof parsed !== 'object') return undefined;
    // Guard against corrupt/partial data — fall back to seeds per field.
    return {
      homeCover: typeof parsed.homeCover === 'string' ? parsed.homeCover : undefined,
      aboutPhoto: typeof parsed.aboutPhoto === 'string' ? parsed.aboutPhoto : undefined,
      services: Array.isArray(parsed.services) ? parsed.services : undefined,
      projects: Array.isArray(parsed.projects) ? parsed.projects : undefined,
    };
  } catch {
    return undefined;
  }
}

function savePersisted(state: PersistedContent) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        homeCover: state.homeCover,
        aboutPhoto: state.aboutPhoto,
        services: state.services,
        projects: state.projects,
      })
    );
  } catch {
    /* quota or private mode — ignore */
  }
}

const initial = loadPersisted();

export const useContentStore = create<ContentState>((set) => ({
  homeCover: initial?.homeCover ?? DEFAULT_HOME_COVER,
  aboutPhoto: initial?.aboutPhoto ?? DEFAULT_ABOUT_PHOTO,
  services: initial?.services ?? [...seedServices],
  projects: initial?.projects ?? [...portfolioProjects],

  setHomeCover: (url) => set({ homeCover: url }),
  setAboutPhoto: (url) => set({ aboutPhoto: url }),

  saveService: (service) =>
    set((state) => ({
      services: state.services.some((s) => s.id === service.id)
        ? state.services.map((s) => (s.id === service.id ? service : s))
        : [...state.services, service],
    })),

  removeService: (id) =>
    set((state) => ({ services: state.services.filter((s) => s.id !== id) })),

  saveProject: (project) =>
    set((state) => ({
      projects: state.projects.some((p) => p.id === project.id)
        ? state.projects.map((p) => (p.id === project.id ? project : p))
        : [...state.projects, project],
    })),

  removeProject: (id) =>
    set((state) => ({ projects: state.projects.filter((p) => p.id !== id) })),

  resetContent: () =>
    set({
      homeCover: DEFAULT_HOME_COVER,
      aboutPhoto: DEFAULT_ABOUT_PHOTO,
      services: [...seedServices],
      projects: [...portfolioProjects],
    }),
}));

/* Persist every content change (actions above only touch content fields). */
useContentStore.subscribe((state, prev) => {
  if (
    state.homeCover !== prev.homeCover ||
    state.aboutPhoto !== prev.aboutPhoto ||
    state.services !== prev.services ||
    state.projects !== prev.projects
  ) {
    savePersisted(state);
  }
});
