/**
 * ─────────────────────────────────────────────────────────────────────
 *  PORTFOLIO CONTENT COLLECTION  ("Your Work" page CMS)
 * ─────────────────────────────────────────────────────────────────────
 *  This is the single source of truth for every project shown on the
 *  /work portfolio page and its /work/:id detail view. The site keeps
 *  its content in typed data files (see services.ts, testimonials.ts),
 *  so edit this file to manage the portfolio — no other file needs to
 *  change when content changes.
 *
 *  HOW TO MANAGE CONTENT
 *  • Add a project      → copy any object in `portfolioProjects`, give
 *                         it a unique `id`, adjust the fields.
 *  • Upload/link videos → add entries to `videos`:
 *                          { type:'video', provider:'file',   src:'…mp4' }
 *                          { type:'video', provider:'youtube', embedId:'…' }
 *                          { type:'video', provider:'vimeo',   embedId:'…' }
 *  • Thumbnail          → set `thumbnail` (image URL).
 *  • Multiple images    → add URLs to `gallery` / `behindTheScenes`.
 *  • Category           → set `category` to one of PortfolioCategory
 *                         (drives the filter tabs automatically).
 *  • Description        → `description` (card/hero) + `longDescription`
 *                         (detail page).
 *  • Reorder            → projects are sorted by year, newest first;
 *                         featured projects lead within the same year.
 *  • Featured           → set `featured: true` (wider card + badge).
 *
 *  ⚠ ALL PROJECTS BELOW ARE CLEARLY-MARKED PLACEHOLDERS.
 *    Replace them with real work before publishing. No real clients or
 *    projects are claimed here.
 * ─────────────────────────────────────────────────────────────────────
 */

export type PortfolioCategory =
  | 'Podcasts'
  | 'Social Content'
  | 'Documentaries'
  | 'Corporate & Brand Films'
  | 'Events'
  | 'Portraits & Headshots'
  | 'Creative & Sketches'
  | 'Short Films';

/** Filter tabs shown on the portfolio page. 'All Work' is UI-only. */
export const portfolioCategories = [
  'All Work',
  'Podcasts',
  'Social Content',
  'Documentaries',
  'Corporate & Brand Films',
  'Events',
  'Portraits & Headshots',
  'Creative & Sketches',
  'Short Films',
] as const;

export type FilterCategory = (typeof portfolioCategories)[number];

export type VideoProvider = 'youtube' | 'vimeo' | 'file';

export interface MediaVideo {
  type: 'video';
  /** 'file' plays a direct .mp4; youtube/vimeo use `embedId`. */
  provider: VideoProvider;
  /** Direct file URL (provider === 'file'). */
  src?: string;
  /** YouTube/Vimeo ID (provider !== 'file'). */
  embedId?: string;
  title?: string;
  /** Poster frame for file videos. */
  poster?: string;
  /** '9:16' renders vertical reels, default '16:9'. */
  aspect?: '16:9' | '9:16';
}

export interface Credit {
  role: string;
  name: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: PortfolioCategory;
  /** Placeholder client label — replace with the real client name. */
  client?: string;
  year: string;
  /** Short copy used on cards and the detail hero. */
  description: string;
  /** Longer story shown on the detail page. */
  longDescription?: string;
  thumbnail: string;
  /** Featured projects get a wider card and sort first within their year. */
  featured?: boolean;
  duration?: string;
  /** Film synopsis (short films). */
  synopsis?: string;
  /** Main film + additional videos / episodes / reels / trailers. */
  videos: MediaVideo[];
  /** Stills, photos, headshots. */
  gallery: string[];
  /** Behind-the-scenes photos. */
  behindTheScenes?: string[];
  credits?: Credit[];
}

const img = (id: string) =>
  `https://images.unsplash.com/photo-${id}?w=1200&h=750&fit=crop`;

const V = {
  podcast: 'https://videos.pexels.com/video-files/3571264/3571264-hd_1920_1080_30fps.mp4',
  city: 'https://videos.pexels.com/video-files/3209828/3209828-hd_1920_1080_25fps.mp4',
  nature: 'https://videos.pexels.com/video-files/3045163/3045163-hd_1920_1080_25fps.mp4',
  studio: 'https://videos.pexels.com/video-files/4114797/4114797-uhd_2560_1440_25fps.mp4',
  abstract: 'https://videos.pexels.com/video-files/6774633/6774633-hd_1920_1080_30fps.mp4',
  people: 'https://videos.pexels.com/video-files/5377684/5377684-hd_1920_1080_25fps.mp4',
  event: 'https://videos.pexels.com/video-files/7578552/7578552-hd_1920_1080_30fps.mp4',
};

export const portfolioProjects: PortfolioProject[] = [
  {
    id: 'placeholder-podcast-series',
    title: 'Placeholder Podcast Series',
    category: 'Podcasts',
    client: 'Placeholder Client',
    year: '2025',
    duration: '8 episodes',
    featured: true,
    description:
      'Placeholder — a full podcast series with complete episodes, clip cuts, and cover art. Replace with a real series.',
    longDescription:
      'Placeholder description for a podcast production project. This entry demonstrates how a single project can hold multiple full-length episodes, highlight clips, and supporting artwork. Replace this text with the real project story.',
    thumbnail: img('1478737270239-2f02b77fc618'),
    videos: [
      { type: 'video', provider: 'file', src: V.podcast, poster: img('1478737270239-2f02b77fc618'), title: 'Full Episode 01' },
      { type: 'video', provider: 'file', src: V.studio, poster: img('1590602847861-f357a9332bbc'), title: 'Full Episode 02' },
      { type: 'video', provider: 'file', src: V.abstract, poster: img('1589903308904-1010c2294adc'), title: 'Highlight Clip' },
    ],
    gallery: [
      img('1590602847861-f357a9332bbc'),
      img('1589903308904-1010c2294adc'),
      img('1478737270239-2f02b77fc618'),
    ],
    behindTheScenes: [img('1516035069371-29a1b244cc32')],
    credits: [
      { role: 'Producer', name: 'Placeholder Name' },
      { role: 'Audio Engineer', name: 'Placeholder Name' },
    ],
  },
  {
    id: 'placeholder-interview-podcast',
    title: 'Placeholder Interview Special',
    category: 'Podcasts',
    client: 'Placeholder Client',
    year: '2025',
    duration: '52 min',
    description:
      'Placeholder — a long-form interview special cut for both feed and social. Replace with a real project.',
    thumbnail: img('1590602847861-f357a9332bbc'),
    videos: [
      { type: 'video', provider: 'file', src: V.studio, poster: img('1590602847861-f357a9332bbc'), title: 'Full Episode' },
    ],
    gallery: [img('1589903308904-1010c2294adc'), img('1478737270239-2f02b77fc618')],
  },
  {
    id: 'placeholder-social-reels',
    title: 'Placeholder Social Reels Pack',
    category: 'Social Content',
    client: 'Placeholder Client',
    year: '2025',
    duration: '12 reels',
    featured: true,
    description:
      'Placeholder — a collection of vertical 9:16 reels for short-form platforms. Replace with a real campaign.',
    longDescription:
      'Placeholder description for a social content project. This entry demonstrates a collection of vertical 9:16 short videos delivered as one project. Replace this text with the real campaign story.',
    thumbnail: img('1611162617474-5b21e879e113'),
    videos: [
      { type: 'video', provider: 'file', src: V.abstract, poster: img('1611162617474-5b21e879e113'), aspect: '9:16', title: 'Reel 01' },
      { type: 'video', provider: 'file', src: V.city, poster: img('1533750349088-cd871a92f312'), aspect: '9:16', title: 'Reel 02' },
      { type: 'video', provider: 'file', src: V.people, poster: img('1534438327276-14e5300c3a48'), aspect: '9:16', title: 'Reel 03' },
    ],
    gallery: [img('1611162617474-5b21e879e113'), img('1533750349088-cd871a92f312')],
  },
  {
    id: 'placeholder-short-video-series',
    title: 'Placeholder Short-Form Series',
    category: 'Social Content',
    year: '2024',
    duration: '6 videos',
    description:
      'Placeholder — scripted short videos produced for feed and stories. Replace with a real project.',
    thumbnail: img('1533750349088-cd871a92f312'),
    videos: [
      { type: 'video', provider: 'file', src: V.city, poster: img('1533750349088-cd871a92f312'), title: 'Episode 01' },
      { type: 'video', provider: 'file', src: V.nature, poster: img('1534438327276-14e5300c3a48'), title: 'Episode 02' },
    ],
    gallery: [img('1534438327276-14e5300c3a48')],
  },
  {
    id: 'placeholder-documentary',
    title: 'Placeholder Documentary Film',
    category: 'Documentaries',
    client: 'Placeholder Client',
    year: '2024',
    duration: '24 min',
    featured: true,
    description:
      'Placeholder — a cinematic documentary with film stills and a full cut. Replace with a real film.',
    longDescription:
      'Placeholder description for a documentary project. This entry demonstrates a cinematic long-form presentation accompanied by film stills. Replace this text with the real synopsis.',
    thumbnail: img('1485846234645-a62644f84728'),
    videos: [
      { type: 'video', provider: 'file', src: V.nature, poster: img('1485846234645-a62644f84728'), title: 'Full Documentary' },
    ],
    gallery: [
      img('1440404653325-ab127d49abc1'),
      img('1489599849927-2ee91cede3ba'),
      img('1516035069371-29a1b244cc32'),
      img('1524985069026-dd778a71c7b4'),
    ],
    behindTheScenes: [img('1594909122845-11baa439b7bf')],
    credits: [
      { role: 'Director', name: 'Placeholder Name' },
      { role: 'Cinematographer', name: 'Placeholder Name' },
      { role: 'Editor', name: 'Placeholder Name' },
    ],
  },
  {
    id: 'placeholder-brand-film',
    title: 'Placeholder Brand Film',
    category: 'Corporate & Brand Films',
    client: 'Placeholder Client',
    year: '2025',
    duration: '2 min',
    description:
      'Placeholder — a cinematic brand film for a company launch. Replace with a real production.',
    thumbnail: img('1492691527719-9d1e07e534b4'),
    videos: [
      { type: 'video', provider: 'file', src: V.studio, poster: img('1492691527719-9d1e07e534b4'), title: 'Brand Film' },
    ],
    gallery: [img('1497366216548-37526070297c'), img('1600880292203-757bb62b4baf')],
    credits: [{ role: 'Creative Director', name: 'Placeholder Name' }],
  },
  {
    id: 'placeholder-corporate-profile',
    title: 'Placeholder Company Profile',
    category: 'Corporate & Brand Films',
    client: 'Placeholder Client',
    year: '2024',
    duration: '4 min',
    description:
      'Placeholder — a company profile film with interviews and b-roll. Replace with a real project.',
    thumbnail: img('1522071820081-009f0129c71c'),
    videos: [
      { type: 'video', provider: 'file', src: V.people, poster: img('1522071820081-009f0129c71c'), title: 'Company Profile' },
    ],
    gallery: [img('1556761175-b413da4baf72'), img('1497366216548-37526070297c')],
  },
  {
    id: 'placeholder-event-aftermovie',
    title: 'Placeholder Event Aftermovie',
    category: 'Events',
    client: 'Placeholder Client',
    year: '2025',
    duration: '90s',
    description:
      'Placeholder — an event highlight aftermovie plus a photo gallery. Replace with a real event.',
    thumbnail: img('1492684223066-81342ee5ff30'),
    videos: [
      { type: 'video', provider: 'file', src: V.event, poster: img('1492684223066-81342ee5ff30'), title: 'Aftermovie' },
    ],
    gallery: [
      img('1511578314322-379afb476865'),
      img('1540575467063-178a50c2df87'),
      img('1470229722913-7c0e2dbbafd3'),
      img('1501281668745-f7f57925c3b4'),
    ],
  },
  {
    id: 'placeholder-headshot-session',
    title: 'Placeholder Portrait Session',
    category: 'Portraits & Headshots',
    client: 'Placeholder Client',
    year: '2025',
    description:
      'Placeholder — a photography-focused gallery of portraits and headshots. Replace with a real session.',
    thumbnail: img('1507003211169-0a1dd7228f2d'),
    videos: [],
    gallery: [
      img('1507003211169-0a1dd7228f2d'),
      img('1494790108377-be9c29b29330'),
      img('1517841905240-472988babdf9'),
      img('1500648767791-00dcc994a43e'),
      img('1573496359142-b8d87734a5a2'),
      img('1560250097-0b93528c311a'),
    ],
  },
  {
    id: 'placeholder-comedy-sketch',
    title: 'Placeholder Comedy Sketch',
    category: 'Creative & Sketches',
    year: '2024',
    duration: '3 min',
    description:
      'Placeholder — a scripted comedy sketch from concept to final cut. Replace with a real piece.',
    thumbnail: img('1550745165-9bc0b252726f'),
    videos: [
      { type: 'video', provider: 'file', src: V.abstract, poster: img('1550745165-9bc0b252726f'), title: 'Final Sketch' },
    ],
    gallery: [img('1533750349088-cd871a92f312')],
    credits: [{ role: 'Writer', name: 'Placeholder Name' }],
  },
  {
    id: 'placeholder-short-film',
    title: 'Placeholder Short Film',
    category: 'Short Films',
    client: 'Placeholder Client',
    year: '2025',
    duration: '11 min',
    featured: true,
    description:
      'Placeholder — a narrative short film with poster, trailer, and full credits. Replace with a real film.',
    longDescription:
      'Placeholder description for a short film project. This entry demonstrates poster art, a trailer, the full film, a synopsis, and production credits in one project. Replace this text with the real story.',
    thumbnail: img('1524985069026-dd778a71c7b4'),
    synopsis:
      'Placeholder synopsis — a short narrative following one character through a single decisive night. Replace with the real film synopsis.',
    videos: [
      { type: 'video', provider: 'file', src: V.city, poster: img('1524985069026-dd778a71c7b4'), title: 'Trailer' },
      { type: 'video', provider: 'file', src: V.nature, poster: img('1485846234645-a62644f84728'), title: 'Full Film' },
    ],
    gallery: [
      img('1440404653325-ab127d49abc1'),
      img('1489599849927-2ee91cede3ba'),
      img('1516035069371-29a1b244cc32'),
    ],
    behindTheScenes: [img('1594909122845-11baa439b7bf')],
    credits: [
      { role: 'Director', name: 'Placeholder Name' },
      { role: 'Writer', name: 'Placeholder Name' },
      { role: 'Producer', name: 'Placeholder Name' },
      { role: 'Cinematographer', name: 'Placeholder Name' },
      { role: 'Editor', name: 'Placeholder Name' },
    ],
  },
];
