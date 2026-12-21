'use client';

import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Maximize2,
  Play,
  X,
} from 'lucide-react';
import OptimizedImage from '../components/OptimizedImage';
import {
  type MediaVideo,
} from '../data/portfolio';
import { useContentStore } from '../store/useContentStore';

export default function WorkDetail({ projectId }: { projectId: string }) {
  const id = projectId;
  // Projects are managed from /admin/dashboard/work
  const projects = useContentStore((s) => s.projects);
  const project = projects.find((p) => p.id === id);
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);
  const projectImages = project
    ? [
        ...(project.thumbnail
          ? [{ src: project.thumbnail, alt: `${project.title} cover image` }]
          : []),
        ...project.gallery.map((src, index) => ({
          src,
          alt: `${project.title} — ${index + 1}`,
        })),
        ...(project.behindTheScenes ?? []).map((src, index) => ({
          src,
          alt: `${project.title} — behind the scenes ${index + 1}`,
        })),
      ]
    : [];
  const galleryStartIndex = project?.thumbnail ? 1 : 0;
  const behindTheScenesStartIndex = galleryStartIndex + (project?.gallery.length ?? 0);
  const activeImage =
    activeImageIndex === null ? null : projectImages[activeImageIndex] ?? null;

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  useEffect(() => {
    setActiveImageIndex(null);
  }, [id]);

  useEffect(() => {
    if (activeImageIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    const imageCount = projectImages.length;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveImageIndex(null);
      } else if (event.key === 'ArrowLeft') {
        setActiveImageIndex((index) =>
          index === null ? null : (index - 1 + imageCount) % imageCount
        );
      } else if (event.key === 'ArrowRight') {
        setActiveImageIndex((index) =>
          index === null ? null : (index + 1) % imageCount
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeImageIndex, projectImages.length]);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-dark-950">
        <div className="text-center">
          <h1 className="font-display font-bold text-4xl text-dark-900 dark:text-white mb-4">
            Project Not Found
          </h1>
          <p className="text-dark-500 mb-8">The project you're looking for doesn't exist.</p>
          <Link
            href="/work"
            className="inline-flex items-center gap-2 px-6 py-3 bg-dark-900 dark:bg-white text-white dark:text-dark-900 rounded-full font-semibold"
          >
            <ArrowLeft size={18} />
            Back to Our Work
          </Link>
        </div>
      </div>
    );
  }

  const currentIndex = projects.findIndex((p) => p.id === id);
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const prevProject =
    projects[(currentIndex - 1 + projects.length) % projects.length];

  const [mainVideo, ...moreVideos] = project.videos;

  const showImage = (index: number) => setActiveImageIndex(index);
  const showPreviousImage = () =>
    setActiveImageIndex((index) =>
      index === null
        ? null
        : (index - 1 + projectImages.length) % projectImages.length
    );
  const showNextImage = () =>
    setActiveImageIndex((index) =>
      index === null ? null : (index + 1) % projectImages.length
    );

  return (
    <div>
      {/* Parallax Hero Header — same treatment as CaseStudy */}
      <section ref={heroRef} className="relative h-[80vh] overflow-hidden">
        <motion.div style={{ y, scale }} className="absolute inset-0">
          {project.thumbnail && (
            <button
              type="button"
              onClick={() => showImage(0)}
              aria-label={`Expand ${project.title} cover image`}
              className="group relative h-full w-full cursor-zoom-in"
            >
              <OptimizedImage
                src={project.thumbnail}
                alt={project.title}
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
              <span className="absolute bottom-6 right-6 rounded-full bg-black/50 p-3 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                <Maximize2 size={18} />
              </span>
            </button>
          )}
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/50 to-dark-950/20" />

        <motion.div
          style={{ opacity }}
          className="relative z-10 h-full flex flex-col justify-end max-w-7xl mx-auto px-6 lg:px-8 pb-16"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-8"
          >
            <Link
              href="/work"
              className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors duration-300 text-sm"
            >
              <ArrowLeft size={16} />
              Back to Our Work
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="px-3 py-1 bg-white/10 backdrop-blur-sm text-white/80 text-xs font-semibold rounded-full border border-white/10">
                {project.category}
              </span>
              <span className="text-white/40 text-sm">{project.year}</span>
              {project.client && (
                <>
                  <span className="text-white/40 text-sm">•</span>
                  <span className="text-white/40 text-sm">{project.client}</span>
                </>
              )}
              {project.duration && (
                <>
                  <span className="text-white/40 text-sm">•</span>
                  <span className="text-white/40 text-sm flex items-center gap-1">
                    <Clock size={14} /> {project.duration}
                  </span>
                </>
              )}
            </div>

            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white mb-4">
              {project.title}
            </h1>

            <p className="text-lg text-white/60 max-w-2xl mb-6">{project.description}</p>

            {mainVideo && (
              <a
                href="#film"
                className="inline-flex items-center gap-3 px-6 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white font-semibold hover:bg-white/20 transition-all duration-300"
              >
                <Play size={18} fill="white" className="ml-0.5" />
                Watch Film
              </a>
            )}
          </motion.div>
        </motion.div>
      </section>

      {/* Overview */}
      <section className="py-24 bg-white dark:bg-dark-950">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12 mb-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-sm font-semibold text-dark-400 dark:text-dark-500 uppercase tracking-widest mb-3">
                The Story
              </h3>
              <p className="text-dark-600 dark:text-dark-300 leading-relaxed">
                {project.longDescription || project.description}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h3 className="text-sm font-semibold text-dark-400 dark:text-dark-500 uppercase tracking-widest mb-3">
                Production
              </h3>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-100 dark:bg-dark-800 text-dark-700 dark:text-dark-300 rounded-full text-xs font-medium">
                  {project.category}
                </span>
                {project.duration && (
                  <span className="px-3 py-1 bg-gray-100 dark:bg-dark-800 text-dark-700 dark:text-dark-300 rounded-full text-xs font-medium">
                    {project.duration}
                  </span>
                )}
                <span className="px-3 py-1 bg-gray-100 dark:bg-dark-800 text-dark-700 dark:text-dark-300 rounded-full text-xs font-medium">
                  {project.year}
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-sm font-semibold text-dark-400 dark:text-dark-500 uppercase tracking-widest mb-3">
                Client
              </h3>
              <p className="font-display font-semibold text-dark-900 dark:text-white text-lg">
                {project.client || '—'}
              </p>
              {project.synopsis && (
                <p className="text-dark-600 dark:text-dark-300 leading-relaxed mt-4 text-sm">
                  {project.synopsis}
                </p>
              )}
            </motion.div>
          </div>

          {/* Main Film */}
          {mainVideo && (
            <motion.div
              id="film"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="mb-16 scroll-mt-24"
            >
              {mainVideo.title && (
                <h3 className="text-sm font-semibold text-dark-400 dark:text-dark-500 uppercase tracking-widest mb-4">
                  {mainVideo.title}
                </h3>
              )}
              <VideoPlayer video={mainVideo} />
            </motion.div>
          )}

          {/* Additional Videos — episodes, reels, trailers */}
          {moreVideos.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="mb-16"
            >
              <h3 className="text-sm font-semibold text-dark-400 dark:text-dark-500 uppercase tracking-widest mb-6">
                More Videos
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {moreVideos.map((video, i) => (
                  <div key={i}>
                    <VideoPlayer video={video} />
                    {video.title && (
                      <p className="mt-3 text-sm font-medium text-dark-700 dark:text-dark-300">
                        {video.title}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Image Gallery */}
          {project.gallery.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="mb-16"
            >
              <h3 className="text-sm font-semibold text-dark-400 dark:text-dark-500 uppercase tracking-widest mb-6">
                Gallery
              </h3>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {project.gallery.map((src, i) => (
                  <motion.div
                    key={i}
                    className="rounded-2xl"
                  >
                    <button
                      type="button"
                      onClick={() => showImage(galleryStartIndex + i)}
                      aria-label={`Expand ${project.title} image ${i + 1}`}
                      className="group relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-2xl bg-gray-100 dark:bg-dark-900"
                    >
                      <OptimizedImage
                        src={src}
                        alt={`${project.title} — ${i + 1}`}
                        fill
                        sizes="(min-width: 1024px) 33vw, 50vw"
                        loading="lazy"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <span className="absolute bottom-3 right-3 rounded-full bg-black/50 p-2 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                        <Maximize2 size={16} />
                      </span>
                    </button>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Behind the Scenes */}
          {project.behindTheScenes && project.behindTheScenes.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="mb-16"
            >
              <h3 className="text-sm font-semibold text-dark-400 dark:text-dark-500 uppercase tracking-widest mb-6">
                Behind the Scenes
              </h3>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {project.behindTheScenes.map((src, i) => (
                  <div
                    key={i}
                    className="rounded-2xl"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        showImage(behindTheScenesStartIndex + i)
                      }
                      aria-label={`Expand ${project.title} behind-the-scenes image ${i + 1}`}
                      className="group relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-2xl bg-gray-100 dark:bg-dark-900"
                    >
                      <OptimizedImage
                        src={src}
                        alt={`${project.title} — behind the scenes ${i + 1}`}
                        fill
                        sizes="(min-width: 1024px) 33vw, 50vw"
                        loading="lazy"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <span className="absolute bottom-3 right-3 rounded-full bg-black/50 p-2 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                        <Maximize2 size={16} />
                      </span>
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Production Credits */}
          {project.credits && project.credits.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h3 className="text-sm font-semibold text-dark-400 dark:text-dark-500 uppercase tracking-widest mb-6">
                Production Credits
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {project.credits.map((credit, i) => (
                  <div
                    key={i}
                    className="bg-gray-50 dark:bg-dark-900 rounded-2xl p-6"
                  >
                    <p className="text-xs font-semibold text-dark-400 dark:text-dark-500 uppercase tracking-widest mb-2">
                      {credit.role}
                    </p>
                    <p className="font-display font-semibold text-dark-900 dark:text-white">
                      {credit.name}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* Previous / Next Project */}
      <section className="py-16 bg-gray-50 dark:bg-dark-900/50 border-t border-gray-100 dark:border-dark-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <Link
              href={`/work/${prevProject.id}`}
              className="group flex items-center gap-6 p-6 bg-white dark:bg-dark-800 rounded-2xl hover:shadow-xl transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-full border border-gray-200 dark:border-dark-600 flex items-center justify-center flex-shrink-0 group-hover:border-dark-900 dark:group-hover:border-white transition-colors duration-300">
                <ArrowLeft
                  size={18}
                  className="text-dark-400 group-hover:text-dark-900 dark:group-hover:text-white transition-colors duration-300"
                />
              </div>
              <div>
                <span className="text-xs text-dark-400 uppercase tracking-wider">
                  Previous Project
                </span>
                <h4 className="font-display font-semibold text-dark-900 dark:text-white">
                  {prevProject.title}
                </h4>
              </div>
            </Link>

            <Link
              href={`/work/${nextProject.id}`}
              className="group flex items-center justify-end gap-6 p-6 bg-white dark:bg-dark-800 rounded-2xl hover:shadow-xl transition-all duration-300"
            >
              <div className="text-right">
                <span className="text-xs text-dark-400 uppercase tracking-wider">
                  Next Project
                </span>
                <h4 className="font-display font-semibold text-dark-900 dark:text-white">
                  {nextProject.title}
                </h4>
              </div>
              <div className="w-12 h-12 rounded-full border border-gray-200 dark:border-dark-600 flex items-center justify-center flex-shrink-0 group-hover:border-dark-900 dark:group-hover:border-white transition-colors duration-300">
                <ArrowRight
                  size={18}
                  className="text-dark-400 group-hover:text-dark-900 dark:group-hover:text-white transition-colors duration-300"
                />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {activeImage && activeImageIndex !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Expanded project image"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setActiveImageIndex(null);
            }
          }}
        >
          <button
            type="button"
            onClick={() => setActiveImageIndex(null)}
            aria-label="Close expanded image"
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:right-6 sm:top-6"
          >
            <X size={22} />
          </button>
          {projectImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={showPreviousImage}
                aria-label="View previous image"
                className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:left-6"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                type="button"
                onClick={showNextImage}
                aria-label="View next image"
                className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:right-6"
              >
                <ChevronRight size={24} />
              </button>
            </>
          )}
          <figure className="flex max-h-full max-w-full flex-col items-center gap-3">
            <OptimizedImage
              src={activeImage.src}
              alt={activeImage.alt}
              width={1600}
              height={1200}
              sizes="90vw"
              className="max-h-[calc(100vh-7rem)] max-w-full object-contain"
            />
            {projectImages.length > 1 && (
              <figcaption className="text-sm text-white/70">
                {activeImageIndex + 1} / {projectImages.length}
              </figcaption>
            )}
          </figure>
        </div>
      )}
    </div>
  );
}

/* ── Video player: file / YouTube / Vimeo, 16:9 or 9:16 ── */

function VideoPlayer({ video }: { video: MediaVideo }) {
  const ratioClass = video.aspect === '9:16' ? 'aspect-[9/16] max-w-sm mx-auto' : 'aspect-video';

  if (video.provider === 'youtube' || video.provider === 'vimeo') {
    const src =
      video.provider === 'youtube'
        ? `https://www.youtube.com/embed/${video.embedId}`
        : `https://player.vimeo.com/video/${video.embedId}`;
    return (
      <div className={`rounded-2xl overflow-hidden bg-dark-900 ${ratioClass}`}>
        <iframe
          src={src}
          title={video.title || 'Project video'}
          className="w-full h-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div className={`rounded-2xl overflow-hidden bg-dark-900 ${ratioClass}`}>
      <video
        src={video.src}
        controls
        preload="metadata"
        poster={video.poster}
        className="w-full h-full object-cover"
      />
    </div>
  );
}
