/**
 * ─────────────────────────────────────────────────────────────────────
 *  SERVICES CONTENT  ("/services" accordion)
 * ─────────────────────────────────────────────────────────────────────
 *  Single source of truth for the six service categories shown on the
 *  Services page. Each row expands to an "About This Service" blurb,
 *  a "What's Included" checklist, and an "Explore Projects" link.
 *
 *  • Title / description → collapsed accordion row (exact design copy)
 *  • `about`             → expanded "About This Service" paragraph
 *  • `tags`              → pill tags under the collapsed description
 *  • `features`          → "What's Included" checklist (4 items)
 *  • `thumbnail`         → rounded image on collapsed rows + the
 *                          large media panel when expanded
 * ─────────────────────────────────────────────────────────────────────
 */

export interface Service {
  id: string;
  title: string;
  description: string;
  /** Expanded-panel paragraph under "About This Service". */
  about: string;
  /** Pill tags shown under the description on collapsed rows. */
  tags: string[];
  /** "What's Included" checklist items. */
  features: string[];
  /** Thumbnail image (Unsplash CDN). */
  thumbnail: string;
}

const img = (id: string) =>
  `https://images.unsplash.com/photo-${id}?w=1200&h=750&fit=crop`;

export const services: Service[] = [
  {
    id: 'podcast-reels',
    title: 'Podcast Reels',
    description:
      'Turn meaningful conversations into engaging, scroll-stopping clips that keep your audience hooked.',
    about:
      'From recording and editing to clip selection and cover art — full podcast production built to travel across every platform.',
    tags: ['Podcast', 'Short Clips'],
    features: [
      'Multi-episode production',
      'Highlight clip cuts',
      'Cover art & show notes',
      'Feed & social delivery',
    ],
    thumbnail: img('1478737270239-2f02b77fc618'),
  },
  {
    id: 'motion-graphics',
    title: 'Motion Graphics',
    description:
      'Dynamic visuals and animations that make complex ideas simple, clear, and unforgettable.',
    about:
      'From kinetic typography to 3D product animation, we design motion that explains, delights, and sticks in memory.',
    tags: ['Animation', 'Visuals'],
    features: [
      '2D & 3D animation',
      'Kinetic typography',
      'Animated explainers',
      'Brand motion systems',
    ],
    thumbnail: img('1622737133809-d95047b9e673'),
  },
  {
    id: 'youtube-content',
    title: 'YouTube Content',
    description:
      'Compelling YouTube videos designed to inform, entertain, and build loyal audiences.',
    about:
      'We produce high-quality YouTube content tailored to your goals — from educational and entertaining videos to branded storytelling.',
    tags: ['YouTube', 'Long-form'],
    features: [
      'Full video production',
      'Professional editing',
      'Script & content strategy',
      'Optimized for YouTube',
    ],
    thumbnail: img('1575925241243-c92143b66005'),
  },
  {
    id: 'brand-films',
    title: 'Brand Films',
    description:
      'Cinematic brand stories that capture your identity, communicate your vision, and connect with your audience.',
    about:
      'We translate your brand into film — from concept and scripting to the shoot, the edit, and final delivery.',
    tags: ['Branding', 'Film'],
    features: [
      'Concept & scripting',
      'On-set production',
      'Cinematic editing',
      'Color & sound design',
    ],
    thumbnail: img('1632187981988-40f3cbaeef5e'),
  },
  {
    id: 'social-reels',
    title: 'Social Reels',
    description:
      'Creative short-form videos crafted for social platforms, built to capture attention and drive engagement.',
    about:
      'Vertical-first content packages engineered for feeds — hooks in the first second, paced for watch-through.',
    tags: ['Reels', '9:16'],
    features: [
      '9:16 vertical edits',
      'Hook-first scripting',
      'Platform-native cuts',
      'Captions & sound design',
    ],
    thumbnail: img('1612638466977-b5a8f0f34aa1'),
  },
  {
    id: 'documentaries',
    title: 'Documentaries',
    description:
      'Real stories, meaningful perspectives, and cinematic storytelling that leaves a lasting impression.',
    about:
      'From field interviews to the final grade, we craft documentaries with the patience and craft real stories deserve.',
    tags: ['Film', 'Long-form'],
    features: [
      'Story development',
      'Field production',
      'Interview direction',
      'Full post-production',
    ],
    thumbnail: img('1529522239208-83232b5c49b6'),
  },
];
