export type VideoCategory = 'Podcast Reels' | 'Motion Graphics' | 'YouTube' | 'Brand Films' | 'Social Reels' | 'Documentary';

export interface VideoProject {
  id: string;
  title: string;
  category: VideoCategory;
  thumbnail: string;
  videoUrl: string;
  previewVideoUrl: string;
  description: string;
  challenge: string;
  solution: string;
  results: string;
  technologies: string[];
  year: string;
  client: string;
  duration: string;
  views?: string;
}

export const videoCategories: VideoCategory[] = [
  'Podcast Reels',
  'Motion Graphics',
  'YouTube',
  'Brand Films',
  'Social Reels',
  'Documentary',
];

export const videoProjects: VideoProject[] = [
  {
    id: 'deep-dive-podcast',
    title: 'Deep Dive Podcast',
    category: 'Podcast Reels',
    thumbnail: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=800&h=500&fit=crop',
    videoUrl: 'https://videos.pexels.com/video-files/3571264/3571264-uhd_2560_1440_30fps.mp4',
    previewVideoUrl: 'https://videos.pexels.com/video-files/3571264/3571264-hd_1920_1080_30fps.mp4',
    description: 'Cinematic podcast highlights turned into scroll-stopping reels for maximum engagement.',
    challenge: 'The podcast needed to expand its reach beyond audio platforms to capture short-form video audiences on Instagram and TikTok.',
    solution: 'We crafted visually compelling podcast reels with dynamic captions, beat-synced edits, and cinematic B-roll that transforms audio conversations into must-watch video content.',
    results: 'Instagram reels averaged 150K views per clip. TikTok following grew by 340% in 3 months. Podcast downloads increased by 85%.',
    technologies: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'CapCut'],
    year: '2025',
    client: 'Deep Dive Media',
    duration: '60s',
    views: '1.2M',
  },
  {
    id: 'neon-wallet',
    title: 'Neon Wallet Launch',
    category: 'Motion Graphics',
    thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=500&fit=crop',
    videoUrl: 'https://videos.pexels.com/video-files/5532767/5532767-uhd_2560_1440_25fps.mp4',
    previewVideoUrl: 'https://videos.pexels.com/video-files/5532767/5532767-hd_1920_1080_25fps.mp4',
    description: 'A kinetic motion graphics piece announcing a fintech product launch with energy and precision.',
    challenge: 'Neon Wallet needed a launch video that communicated complex blockchain concepts in an accessible, visually exciting way.',
    solution: 'We designed a high-energy motion graphics piece with isometric 3D animations, particle effects, and fluid transitions that make crypto feel approachable and exciting.',
    results: 'Video accumulated 2.8M views across platforms. Contributed to 50K signups in the first week of launch.',
    technologies: ['After Effects', 'Cinema 4D', 'Octane Render', 'Lottie'],
    year: '2025',
    client: 'Neon Finance',
    duration: '45s',
    views: '2.8M',
  },
  {
    id: 'urban-stories',
    title: 'Urban Stories Series',
    category: 'YouTube',
    thumbnail: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=800&h=500&fit=crop',
    videoUrl: 'https://videos.pexels.com/video-files/3129671/3129671-uhd_2560_1440_25fps.mp4',
    previewVideoUrl: 'https://videos.pexels.com/video-files/3129671/3129671-hd_1920_1080_25fps.mp4',
    description: 'A YouTube docu-series exploring creative culture in cities around the world.',
    challenge: 'The client wanted a YouTube series that would establish their brand as a cultural authority while building a loyal subscriber base.',
    solution: 'We produced a 12-episode documentary series with cinematic 4K footage, intimate interviews, and a distinctive color grade that became the show\'s visual signature.',
    results: 'Series reached 5M total views. Subscriber count grew from 12K to 180K. Won a Webby Award for Best Online Video.',
    technologies: ['Premiere Pro', 'DaVinci Resolve', 'After Effects', 'Avid'],
    year: '2024',
    client: 'Urban Collective',
    duration: '12 min',
    views: '5M',
  },
  {
    id: 'solaris-rebrand',
    title: 'Solaris Rebrand Film',
    category: 'Brand Films',
    thumbnail: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&h=500&fit=crop',
    videoUrl: 'https://videos.pexels.com/video-files/3571264/3571264-uhd_2560_1440_30fps.mp4',
    previewVideoUrl: 'https://videos.pexels.com/video-files/3571264/3571264-hd_1920_1080_30fps.mp4',
    description: 'A cinematic brand film showcasing Solaris\'s new identity and vision for sustainable energy.',
    challenge: 'Solaris needed to rebrand from a traditional energy company to a forward-thinking sustainability leader, requiring a complete visual overhaul.',
    solution: 'We produced a 3-minute brand film combining drone cinematography, time-lapse sequences, and motion graphics to tell the story of Solaris\'s transformation.',
    results: 'Film was screened at 3 industry conferences. Generated 400K organic views. Led to $2M in new B2B partnerships.',
    technologies: ['RED Camera', 'Premiere Pro', 'After Effects', 'Cinema 4D'],
    year: '2024',
    client: 'Solaris Energy',
    duration: '3 min',
    views: '400K',
  },
  {
    id: 'pulse-fitness',
    title: 'Pulse Fitness Reels',
    category: 'Social Reels',
    thumbnail: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=500&fit=crop',
    videoUrl: 'https://videos.pexels.com/video-files/5532767/5532767-uhd_2560_1440_25fps.mp4',
    previewVideoUrl: 'https://videos.pexels.com/video-files/5532767/5532767-hd_1920_1080_25fps.mp4',
    description: 'High-energy fitness reels designed for viral social media engagement.',
    challenge: 'Pulse Fitness needed to stand out in the saturated fitness content space on Instagram and TikTok.',
    solution: 'We created a series of fast-paced, rhythm-synced workout reels with bold typography, smooth transitions, and energetic color grading.',
    results: 'Reels generated 3.5M combined views. Account followers grew by 500%. Membership inquiries increased by 200%.',
    technologies: ['After Effects', 'Premiere Pro', 'CapCut', 'Frame.io'],
    year: '2025',
    client: 'Pulse Fitness',
    duration: '30s',
    views: '3.5M',
  },
  {
    id: 'noma-doc',
    title: 'NOMA: The Process',
    category: 'Documentary',
    thumbnail: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=800&h=500&fit=crop',
    videoUrl: 'https://videos.pexels.com/video-files/3129671/3129671-uhd_2560_1440_25fps.mp4',
    previewVideoUrl: 'https://videos.pexels.com/video-files/3129671/3129671-hd_1920_1080_25fps.mp4',
    description: 'An intimate documentary following the creative process behind a world-renowned design studio.',
    challenge: 'NOMA studio wanted to document their creative process to attract top talent and premium clients.',
    solution: 'We embedded with the team for 3 months, capturing raw creative moments, client interactions, and the messy reality of world-class design work.',
    results: 'Documentary premiered at a design festival to a standing ovation. Applications from designers increased by 300%. Featured in It\'s Nice That and Designboom.',
    technologies: ['Sony FX6', 'DaVinci Resolve', 'Pro Tools', 'After Effects'],
    year: '2024',
    client: 'NOMA Design Studio',
    duration: '22 min',
    views: '890K',
  },
];
