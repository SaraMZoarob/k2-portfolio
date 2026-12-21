import { motion } from 'framer-motion';
import Link from 'next/link';
import { Play, ArrowRight, Clock } from 'lucide-react';
import { useContentStore } from '../store/useContentStore';
import OptimizedImage from './OptimizedImage';

/* The two selected projects shown on the landing page — the first
   `featured: true` entries (managed from /admin/dashboard/work). */

export default function FeaturedWork() {
  const featuredProjects = useContentStore((s) => s.projects)
    .filter((project) => project.featured)
    .slice(0, 2);

  return (
    <section className="py-24 bg-gray-50 dark:bg-dark-950">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-xs font-semibold text-dark-400 dark:text-dark-500 uppercase tracking-[0.25em] mb-4 block"
            >
              Featured Work
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-dark-900 dark:text-white"
            >
              Our work.
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Link
              href="/work"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-800 text-sm font-semibold text-dark-900 dark:text-white shadow-sm hover:shadow-md transition-all duration-300"
            >
              View All Work
              <ArrowRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>
        </div>

        {/* Two selected project cards */}
        <div className="grid sm:grid-cols-2 gap-6">
          {featuredProjects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.15 }}
            >
              <Link
                href={`/work/${project.id}`}
                className="group block relative rounded-2xl overflow-hidden aspect-[16/10] bg-dark-950"
              >
                {/* Thumbnail */}
                <OptimizedImage
                  src={project.thumbnail}
                  alt={project.title}
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Legibility gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/25" />

                {/* Top row — category + duration */}
                <div className="absolute top-4 left-4 right-4 flex items-start justify-between gap-3">
                  <span className="px-3.5 py-1.5 rounded-full bg-black/50 backdrop-blur-sm border border-white/15 text-white text-xs font-medium">
                    {project.category}
                  </span>
                  {project.duration && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white/85 drop-shadow">
                      <Clock size={13} />
                      {project.duration}
                    </span>
                  )}
                </div>

                {/* Centered play button */}
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="w-16 h-16 rounded-full bg-white/25 backdrop-blur-sm border border-white/40 flex items-center justify-center text-white transition-transform duration-300 group-hover:scale-110">
                    <Play size={22} className="ml-0.5" fill="white" />
                  </span>
                </span>

                {/* Bottom info */}
                <div className="absolute left-5 right-5 bottom-5 flex items-end justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="font-display font-bold text-lg sm:text-xl text-white mb-1.5 truncate">
                      {project.title}
                    </h3>
                    <p className="text-sm text-white/75 line-clamp-1 mb-3">
                      {project.description}
                    </p>
                    <div className="flex items-center gap-2.5 text-xs text-white/70">
                      <span className="w-px h-3.5 bg-white/40" />
                      <span>
                        {project.year}
                        {project.client ? ` · ${project.client}` : ''}
                      </span>
                    </div>
                  </div>

                  <span className="w-11 h-11 flex-shrink-0 rounded-full bg-dark-950/70 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white transition-all duration-300 group-hover:bg-white group-hover:text-dark-900">
                    <ArrowRight size={17} />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
