import { create } from 'zustand';
import {
  portfolioProjects,
  type PortfolioProject,
} from '../data/portfolio';
import { services as seedServices, type Service } from '../data/services';
import { getSupabaseClient } from '../lib/supabase';

/** Homepage hero cover photo (mic studio shot). */
export const DEFAULT_HOME_COVER =
  'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=1800&q=80&fit=crop';

/** About page founders section photo. */
export const DEFAULT_ABOUT_PHOTO =
  'https://images.unsplash.com/photo-1758876204286-ff72a71ef434?w=800&h=600&fit=crop';

export interface Founder {
  id: 'ahmed' | 'mohamed';
  name: string;
  role: string;
  bio: string;
  photo: string;
}

export const DEFAULT_FOUNDERS: Founder[] = [
  { id: 'ahmed', name: 'Ahmed', role: 'Co-Founder', bio: '', photo: '' },
  { id: 'mohamed', name: 'Mohamed', role: 'Co-Founder', bio: '', photo: '' },
];

/** Fallback thumbnail for projects saved without one. */
export const DEFAULT_PROJECT_THUMBNAIL =
  'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1200&h=750&fit=crop';

const CONTENT_ROW_ID = 'portfolio';
const LEGACY_STORAGE_KEY = 'oxstudio-content';

export interface PersistedContent {
  homeCover: string;
  aboutPhoto: string;
  founders: Founder[];
  clientLogos: ClientLogo[];
  services: Service[];
  projects: PortfolioProject[];
}

export interface ClientLogo {
  id: string;
  name: string;
  imageUrl: string;
}

interface ContentState extends PersistedContent {
  isHydrated: boolean;
  setHomeCover: (url: string) => Promise<void>;
  setAboutPhoto: (url: string) => Promise<void>;
  setFounders: (founders: Founder[]) => Promise<void>;
  setClientLogos: (logos: ClientLogo[]) => Promise<void>;
  saveService: (service: Service) => Promise<void>;
  removeService: (id: string) => Promise<void>;
  saveProject: (project: PortfolioProject) => Promise<void>;
  removeProject: (id: string) => Promise<void>;
  resetContent: () => Promise<void>;
}

function defaultContent(): PersistedContent {
  return {
    homeCover: DEFAULT_HOME_COVER,
    aboutPhoto: DEFAULT_ABOUT_PHOTO,
    founders: DEFAULT_FOUNDERS.map((founder) => ({ ...founder })),
    clientLogos: [],
    services: [...seedServices],
    projects: [...portfolioProjects],
  };
}

/** Generate a URL-safe unique id from a title (plus a short suffix). */
export function slugId(title: string): string {
  const slug = title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'item';
  return `${slug}-${Date.now().toString(36)}`;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function normalizeContent(value: unknown): PersistedContent {
  if (!isRecord(value)) {
    throw new Error('Supabase returned invalid site content.');
  }

  const defaults = defaultContent();
  return {
    homeCover:
      typeof value.homeCover === 'string' ? value.homeCover : defaults.homeCover,
    aboutPhoto:
      typeof value.aboutPhoto === 'string' ? value.aboutPhoto : defaults.aboutPhoto,
    founders: Array.isArray(value.founders)
      ? (value.founders as Founder[])
      : defaults.founders,
    clientLogos: Array.isArray(value.clientLogos)
      ? (value.clientLogos as ClientLogo[])
      : defaults.clientLogos,
    services: Array.isArray(value.services)
      ? (value.services as Service[])
      : defaults.services,
    projects: Array.isArray(value.projects)
      ? (value.projects as PortfolioProject[])
      : defaults.projects,
  };
}

function readLegacyContent(): PersistedContent | undefined {
  try {
    const raw = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return undefined;
    return normalizeContent(JSON.parse(raw) as unknown);
  } catch {
    return undefined;
  }
}

async function writeSharedContent(content: PersistedContent): Promise<void> {
  const { error } = await getSupabaseClient()
    .from('site_content')
    .upsert(
      {
        id: CONTENT_ROW_ID,
        content,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'id' }
    );

  if (error) {
    throw new Error(`Unable to save shared site content: ${error.message}`);
  }
}

export const useContentStore = create<ContentState>((set, get) => {
  const commit = async (content: PersistedContent) => {
    await writeSharedContent(content);
    set(content);
  };

  return {
    ...defaultContent(),
    isHydrated: false,

    setHomeCover: async (url) => {
      const state = get();
      await commit({
        homeCover: url,
        aboutPhoto: state.aboutPhoto,
        founders: state.founders,
        clientLogos: state.clientLogos,
        services: state.services,
        projects: state.projects,
      });
    },

    setAboutPhoto: async (url) => {
      const state = get();
      await commit({
        homeCover: state.homeCover,
        aboutPhoto: url,
        founders: state.founders,
        clientLogos: state.clientLogos,
        services: state.services,
        projects: state.projects,
      });
    },

    setFounders: async (founders) => {
      const state = get();
      await commit({
        homeCover: state.homeCover,
        aboutPhoto: state.aboutPhoto,
        founders,
        clientLogos: state.clientLogos,
        services: state.services,
        projects: state.projects,
      });
    },

    setClientLogos: async (clientLogos) => {
      const state = get();
      await commit({
        homeCover: state.homeCover,
        aboutPhoto: state.aboutPhoto,
        founders: state.founders,
        clientLogos,
        services: state.services,
        projects: state.projects,
      });
    },

    saveService: async (service) => {
      const state = get();
      await commit({
        homeCover: state.homeCover,
        aboutPhoto: state.aboutPhoto,
        founders: state.founders,
        clientLogos: state.clientLogos,
        services: state.services.some((item) => item.id === service.id)
          ? state.services.map((item) => (item.id === service.id ? service : item))
          : [...state.services, service],
        projects: state.projects,
      });
    },

    removeService: async (id) => {
      const state = get();
      await commit({
        homeCover: state.homeCover,
        aboutPhoto: state.aboutPhoto,
        founders: state.founders,
        clientLogos: state.clientLogos,
        services: state.services.filter((service) => service.id !== id),
        projects: state.projects,
      });
    },

    saveProject: async (project) => {
      const state = get();
      await commit({
        homeCover: state.homeCover,
        aboutPhoto: state.aboutPhoto,
        founders: state.founders,
        clientLogos: state.clientLogos,
        services: state.services,
        projects: state.projects.some((item) => item.id === project.id)
          ? state.projects.map((item) => (item.id === project.id ? project : item))
          : [...state.projects, project],
      });
    },

    removeProject: async (id) => {
      const state = get();
      await commit({
        homeCover: state.homeCover,
        aboutPhoto: state.aboutPhoto,
        founders: state.founders,
        clientLogos: state.clientLogos,
        services: state.services,
        projects: state.projects.filter((project) => project.id !== id),
      });
    },

    resetContent: async () => {
      await commit(defaultContent());
    },
  };
});

let initialization: Promise<void> | undefined;

async function loadSharedContent(): Promise<void> {
  const supabase = getSupabaseClient();
  const {
    data: { session },
    error: sessionError,
  } = await supabase.auth.getSession();

  if (sessionError) {
    throw new Error(`Unable to check admin session: ${sessionError.message}`);
  }

  const { data, error } = await supabase
    .from('site_content')
    .select('content')
    .eq('id', CONTENT_ROW_ID)
    .maybeSingle();

  if (error) {
    throw new Error(`Unable to load shared site content: ${error.message}`);
  }

  if (data) {
    useContentStore.setState({
      ...normalizeContent(data.content),
      isHydrated: true,
    });
    return;
  }

  const content = session ? readLegacyContent() ?? defaultContent() : defaultContent();

  if (session) {
    await writeSharedContent(content);
  }

  useContentStore.setState({ ...content, isHydrated: true });
}

export function initializeSharedContent(): Promise<void> {
  if (!initialization) {
    initialization = loadSharedContent().catch((error: unknown) => {
      initialization = undefined;
      throw error;
    });
  }

  return initialization;
}
