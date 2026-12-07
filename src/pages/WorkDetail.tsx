import { useParams, Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowLeft, ArrowRight, Play, Clock } from 'lucide-react';
import {
  type MediaVideo,
} from '../data/portfolio';
import { useContentStore } from '../store/useContentStore';

export default function WorkDetail() {
  const { id } = useParams<{ id: string }>();
  // Projects are managed from /admin/dashboard/work
  const projects = useContentStore((s) => s.projects);
  const project = projects.find((p) => p.id === id);

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-dark-950">
        <div className="text-center">
          <h1 className="font-display font-bold text-4xl text-dark-900 dark:text-white mb-4">
            Project Not Found
          </h1>
          <p className="text-dark-500 mb-8">The project you're looking for doesn't exist.</p>
          <Link
            to="/work"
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

  return (
    <div>
      {/* Parallax Hero Header — same treatment as CaseStudy */}
      <section ref={heroRef} className="relative h-[80vh] overflow-hidden">
        <motion.div style={{ y, scale }} className="absolute inset-0">
          <img
            src={project.thumbnail}
            alt={project.title}
            className="w-full h-full object-cover"
          />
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
              to="/work"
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
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                    className="rounded-2xl overflow-hidden bg-gray-100 dark:bg-dark-900 aspect-[4/3]"
                  >
                    <img
                      src={src}
                      alt={`${project.title} — ${i + 1}`}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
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
                    className="rounded-2xl overflow-hidden bg-gray-100 dark:bg-dark-900 aspect-[4/3]"
                  >
                    <img
                      src={src}
                      alt={`${project.title} — behind the scenes ${i + 1}`}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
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
              to={`/work/${prevProject.id}`}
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
              to={`/work/${nextProject.id}`}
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
