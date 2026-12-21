'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Play, Pause, Eye, Clock } from 'lucide-react';
import { videoProjects } from '../data/projects';
import OptimizedImage from '../components/OptimizedImage';

export default function CaseStudy({ projectId }: { projectId: string }) {
  const id = projectId;
  const router = useRouter();
  const project = videoProjects.find((p) => p.id === id);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isPlaying) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isPlaying]);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-dark-950">
        <div className="text-center">
          <h1 className="font-display font-bold text-4xl text-dark-900 dark:text-white mb-4">
            Project Not Found
          </h1>
          <p className="text-dark-500 mb-8">The project you're looking for doesn't exist.</p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-dark-900 dark:bg-white text-white dark:text-dark-900 rounded-full font-semibold"
          >
            <ArrowLeft size={18} />
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const currentIndex = videoProjects.findIndex((p) => p.id === id);
  const nextProject = videoProjects[(currentIndex + 1) % videoProjects.length];
  const prevProject = videoProjects[(currentIndex - 1 + videoProjects.length) % videoProjects.length];

  return (
    <div>
      {/* Parallax Hero Header */}
      <section ref={heroRef} className="relative h-[80vh] overflow-hidden">
        <motion.div
          style={{ y, scale }}
          className="absolute inset-0"
        >
          {/* Background thumbnail */}
          <OptimizedImage
            src={project.thumbnail}
            alt={project.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          {/* Video overlay */}
          <video
            ref={videoRef}
            src={project.videoUrl}
            muted
            loop
            playsInline
            preload="none"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
              isPlaying ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </motion.div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/50 to-dark-950/20" />

        <motion.div
          style={{ opacity }}
          className="relative z-10 h-full flex flex-col justify-end max-w-7xl mx-auto px-6 lg:px-8 pb-16"
        >
          {/* Back button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-8"
          >
            <button
              onClick={() => router.back()}
              className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors duration-300 text-sm"
            >
              <ArrowLeft size={16} />
              Back to Projects
            </button>
          </motion.div>

          {/* Project Meta */}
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
              <span className="text-white/40 text-sm">•</span>
              <span className="text-white/40 text-sm">{project.client}</span>
              {project.views && (
                <>
                  <span className="text-white/40 text-sm">•</span>
                  <span className="text-white/40 text-sm flex items-center gap-1">
                    <Eye size={14} /> {project.views} views
                  </span>
                </>
              )}
            </div>

            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white mb-4">
              {project.title}
            </h1>

            <p className="text-lg text-white/60 max-w-2xl mb-6">
              {project.description}
            </p>

            {/* Play Button */}
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="inline-flex items-center gap-3 px-6 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white font-semibold hover:bg-white/20 transition-all duration-300"
            >
              {isPlaying ? (
                <>
                  <Pause size={18} fill="white" />
                  Pause Video
                </>
              ) : (
                <>
                  <Play size={18} fill="white" className="ml-0.5" />
                  Play Reel
                </>
              )}
            </button>
          </motion.div>
        </motion.div>
      </section>

      {/* Project Details */}
      <section className="py-24 bg-white dark:bg-dark-950">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Overview Grid */}
          <div className="grid md:grid-cols-3 gap-12 mb-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-sm font-semibold text-dark-400 dark:text-dark-500 uppercase tracking-widest mb-3">
                The Challenge
              </h3>
              <p className="text-dark-600 dark:text-dark-300 leading-relaxed">
                {project.challenge}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h3 className="text-sm font-semibold text-dark-400 dark:text-dark-500 uppercase tracking-widest mb-3">
                Our Solution
              </h3>
              <p className="text-dark-600 dark:text-dark-300 leading-relaxed">
                {project.solution}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-sm font-semibold text-dark-400 dark:text-dark-500 uppercase tracking-widest mb-3">
                The Results
              </h3>
              <p className="text-dark-600 dark:text-dark-300 leading-relaxed">
                {project.results}
              </p>
            </motion.div>
          </div>

          {/* Technologies & Details */}
          <div className="grid sm:grid-cols-3 gap-8 mb-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gray-50 dark:bg-dark-900 rounded-2xl p-6"
            >
              <h4 className="text-xs font-semibold text-dark-400 dark:text-dark-500 uppercase tracking-widest mb-3">
                Category
              </h4>
              <p className="font-display font-semibold text-dark-900 dark:text-white">
                {project.category}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-gray-50 dark:bg-dark-900 rounded-2xl p-6"
            >
              <h4 className="text-xs font-semibold text-dark-400 dark:text-dark-500 uppercase tracking-widest mb-3">
                Duration
              </h4>
              <p className="font-display font-semibold text-dark-900 dark:text-white">
                {project.duration}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-gray-50 dark:bg-dark-900 rounded-2xl p-6"
            >
              <h4 className="text-xs font-semibold text-dark-400 dark:text-dark-500 uppercase tracking-widest mb-3">
                Tools Used
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-white dark:bg-dark-800 text-dark-700 dark:text-dark-300 rounded-full text-xs font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Full Video Player */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden bg-dark-900 aspect-video"
          >
            <video
              src={project.videoUrl}
              controls
              preload="metadata"
              poster={project.thumbnail}
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Project Navigation */}
      <section className="py-16 bg-gray-50 dark:bg-dark-900/50 border-t border-gray-100 dark:border-dark-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Previous */}
            <Link
              href={`/case-study/${prevProject.id}`}
              className="group flex items-center gap-6 p-6 bg-white dark:bg-dark-800 rounded-2xl hover:shadow-xl transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-full border border-gray-200 dark:border-dark-600 flex items-center justify-center flex-shrink-0 group-hover:border-dark-900 dark:group-hover:border-white transition-colors duration-300">
                <ArrowLeft size={18} className="text-dark-400 group-hover:text-dark-900 dark:group-hover:text-white transition-colors duration-300" />
              </div>
              <div>
                <span className="text-xs text-dark-400 uppercase tracking-wider">Previous Project</span>
                <h4 className="font-display font-semibold text-dark-900 dark:text-white">
                  {prevProject.title}
                </h4>
              </div>
            </Link>

            {/* Next */}
            <Link
              href={`/case-study/${nextProject.id}`}
              className="group flex items-center justify-end gap-6 p-6 bg-white dark:bg-dark-800 rounded-2xl hover:shadow-xl transition-all duration-300"
            >
              <div className="text-right">
                <span className="text-xs text-dark-400 uppercase tracking-wider">Next Project</span>
                <h4 className="font-display font-semibold text-dark-900 dark:text-white">
                  {nextProject.title}
                </h4>
              </div>
              <div className="w-12 h-12 rounded-full border border-gray-200 dark:border-dark-600 flex items-center justify-center flex-shrink-0 group-hover:border-dark-900 dark:group-hover:border-white transition-colors duration-300">
                <ArrowRight size={18} className="text-dark-400 group-hover:text-dark-900 dark:group-hover:text-white transition-colors duration-300" />
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
