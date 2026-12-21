import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState, useCallback, useEffect } from 'react';
import { Play, Pause, ChevronLeft, ChevronRight, Eye, Clock } from 'lucide-react';
import { videoProjects, videoCategories, type VideoCategory, type VideoProject } from '../data/projects';
import OptimizedImage from './OptimizedImage';

export default function VideoCarousel() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  const [activeCategory, setActiveCategory] = useState<VideoCategory | 'All'>('All');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const filteredProjects = activeCategory === 'All'
    ? videoProjects
    : videoProjects.filter((p) => p.category === activeCategory);

  const checkScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    checkScroll();
    el.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll);
    return () => {
      el.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, [checkScroll, filteredProjects]);

  const scroll = (dir: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('[data-video-card]');
    const cardWidth = card?.offsetWidth || 480;
    el.scrollBy({
      left: dir === 'left' ? -(cardWidth + 24) : cardWidth + 24,
      behavior: 'smooth',
    });
  };

  const handleCategoryChange = (cat: VideoCategory | 'All') => {
    setActiveCategory(cat);
    setPlayingId(null);
    setHoveredId(null);
    // Reset scroll position when category changes
    requestAnimationFrame(() => {
      scrollRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
      checkScroll();
    });
  };

  const handleVideoHover = (project: VideoProject, isEntering: boolean) => {
    if (isEntering) {
      setHoveredId(project.id);
      setPlayingId(project.id);
    } else {
      setHoveredId(null);
      setPlayingId(null);
    }
  };

  return (
    <section ref={sectionRef} id="work" className="py-24 bg-gray-50 dark:bg-dark-900/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="text-sm font-semibold text-dark-400 dark:text-dark-500 uppercase tracking-widest mb-3 block"
            >
              Our Work
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-dark-900 dark:text-white"
            >
              Video productions that<br className="hidden sm:block" />
              speak for themselves.
            </motion.h2>
          </div>

          {/* Carousel Nav */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-3"
          >
            <button
              onClick={() => scroll('left')}
              disabled={!canScrollLeft}
              className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-300 ${
                canScrollLeft
                  ? 'border-dark-300 dark:border-dark-600 text-dark-700 dark:text-dark-300 hover:bg-dark-900 hover:border-dark-900 hover:text-white dark:hover:bg-white dark:hover:border-white dark:hover:text-dark-900'
                  : 'border-gray-200 dark:border-dark-800 text-dark-300 dark:text-dark-700 cursor-not-allowed'
              }`}
              aria-label="Previous"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => scroll('right')}
              disabled={!canScrollRight}
              className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-300 ${
                canScrollRight
                  ? 'border-dark-300 dark:border-dark-600 text-dark-700 dark:text-dark-300 hover:bg-dark-900 hover:border-dark-900 hover:text-white dark:hover:bg-white dark:hover:border-white dark:hover:text-dark-900'
                  : 'border-gray-200 dark:border-dark-800 text-dark-300 dark:text-dark-700 cursor-not-allowed'
              }`}
              aria-label="Next"
            >
              <ChevronRight size={20} />
            </button>
          </motion.div>
        </div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="flex gap-3 mb-10 overflow-x-auto scrollbar-hide pb-2"
        >
          {(['All', ...videoCategories] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-dark-900 dark:bg-white text-white dark:text-dark-900 shadow-lg'
                  : 'bg-white dark:bg-dark-800 text-dark-500 dark:text-dark-400 hover:bg-gray-100 dark:hover:bg-dark-700 border border-gray-200 dark:border-dark-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>
      </div>

      {/* Video Carousel */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.3 }}
      >
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scrollbar-hide snap-x-mandatory pb-4 px-6 lg:px-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))]"
          style={{ scrollPaddingInline: '1.5rem' }}
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <VideoCard
                key={project.id}
                project={project}
                index={i}
                isHovered={hoveredId === project.id}
                isPlaying={playingId === project.id}
                onHover={(entering) => handleVideoHover(project, entering)}
              />
            ))}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}

/* ── Individual Video Card ─────────────────────────── */

interface VideoCardProps {
  project: VideoProject;
  index: number;
  isHovered: boolean;
  isPlaying: boolean;
  onHover: (entering: boolean) => void;
}

function VideoCard({ project, index, isHovered, isPlaying, onHover }: VideoCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.currentTime = 0;
      video.play().catch(() => {});
    } else {
      video.pause();
      video.currentTime = 0;
    }
  }, [isPlaying]);

  return (
    <motion.div
      data-video-card
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="snap-start flex-shrink-0 w-[340px] sm:w-[420px] md:w-[480px] lg:w-[540px]"
    >
      <div
        onMouseEnter={() => onHover(true)}
        onMouseLeave={() => onHover(false)}
        className="group relative rounded-2xl overflow-hidden bg-dark-900 cursor-pointer transition-all duration-500 hover:shadow-2xl hover:shadow-dark-900/20 dark:hover:shadow-black/40"
      >
        {/* Video Thumbnail Area */}
        <div className="relative aspect-video overflow-hidden">
          {/* Thumbnail Image (shown when not playing) */}
          <OptimizedImage
            src={project.thumbnail}
            alt={project.title}
            fill
            sizes="(min-width: 1024px) 540px, (min-width: 768px) 480px, 100vw"
            loading="lazy"
            className={`object-cover transition-all duration-700 ${
              isPlaying ? 'opacity-0 scale-110' : 'opacity-100 scale-100'
            }`}
          />

          {/* Video Element (lazy, plays on hover) */}
          <video
            ref={videoRef}
            src={project.previewVideoUrl}
            muted
            loop
            playsInline
            preload="none"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
              isPlaying ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {/* Play Button Overlay (when not playing) */}
          <div
            className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${
              isPlaying ? 'opacity-0 scale-75' : 'opacity-100 scale-100'
            }`}
          >
            <div className="w-16 h-16 rounded-full bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center group-hover:bg-white/25 group-hover:scale-110 transition-all duration-500">
              <Play size={24} className="text-white ml-1" fill="white" />
            </div>
          </div>

          {/* Pause indicator (when playing) */}
          <div
            className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${
              isPlaying ? 'opacity-0 group-hover:opacity-100' : 'opacity-0'
            }`}
          >
            <div className="w-14 h-14 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center">
              <Pause size={20} className="text-white" fill="white" />
            </div>
          </div>

          {/* Category Badge */}
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1.5 bg-black/40 backdrop-blur-md text-white text-xs font-semibold rounded-full border border-white/10">
              {project.category}
            </span>
          </div>

          {/* Duration Badge */}
          <div className="absolute top-4 right-4 flex items-center gap-1.5 px-2.5 py-1 bg-black/40 backdrop-blur-md rounded-full">
            <Clock size={12} className="text-white/70" />
            <span className="text-xs text-white/80 font-medium">{project.duration}</span>
          </div>

          {/* Bottom gradient */}
          <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

          {/* Title overlay at bottom */}
          <div className="absolute bottom-0 left-0 right-0 p-5">
            <h3 className="font-display font-bold text-lg sm:text-xl text-white mb-1">
              {project.title}
            </h3>
            <p className="text-white/60 text-sm line-clamp-2">
              {project.description}
            </p>
          </div>
        </div>

        {/* Card Footer */}
        <div className="px-5 py-4 bg-white dark:bg-dark-800 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {project.views && (
              <div className="flex items-center gap-1.5 text-dark-400 dark:text-dark-500">
                <Eye size={14} />
                <span className="text-xs font-medium">{project.views} views</span>
              </div>
            )}
            <span className="text-xs text-dark-400 dark:text-dark-500">{project.client}</span>
          </div>
          <span className="text-xs font-semibold text-dark-500 dark:text-dark-400">{project.year}</span>
        </div>
      </div>
    </motion.div>
  );
}
