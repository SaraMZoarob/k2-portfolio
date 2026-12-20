'use client';

import { useMemo, useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Play, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  portfolioCategories,
  type FilterCategory,
  type PortfolioProject,
} from '../data/portfolio';
import { useContentStore } from '../store/useContentStore';
import OptimizedImage from '../components/OptimizedImage';

/* Hero backdrop — dark camera photo fading into the left-side text area */
const HERO_IMAGE =
  'https://images.unsplash.com/photo-1551696802-4edf873edf29?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NTAxMTZ8MHwxfHNlYXJjaHw5fHxjYW1lcmElMjBibGFjayUyMGJhY2tncm91bmQlMjBwcm9kdWN0JTIwcGhvdG9ncmFwaHl8ZW58MHwwfHxibGFja3wxNzk2MDcyOTk0fDA&ixlib=rb-4.1.0&q=80&w=1080';

export default function Work() {
  const router = useRouter();
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  /* Filter — initialized from ?category= so home-page "Explore
     Projects" links land on the matching tab; kept in sync after. */
  const searchParams = useSearchParams();

  const categoryFromParams = (): FilterCategory => {
    const param = searchParams?.get('category');
    return param && (portfolioCategories as readonly string[]).includes(param)
      ? (param as FilterCategory)
      : 'All Work';
  };

  const [activeCategory, setActiveCategory] = useState<FilterCategory>(categoryFromParams);

  useEffect(() => {
    const next = categoryFromParams();
    setActiveCategory((prev) => (prev === next ? prev : next));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const handleCategoryChange = (cat: FilterCategory) => {
    setActiveCategory(cat);
    const nextParams = new URLSearchParams(searchParams?.toString());
    if (cat === 'All Work') {
      nextParams.delete('category');
    } else {
      nextParams.set('category', cat);
    }
    const query = nextParams.toString();
    router.replace(query ? `/work?${query}` : '/work', { scroll: false });
  };

  /* Category row — horizontal scroll with prev/next arrows */
  const filtersRef = useRef<HTMLDivElement>(null);
  const [filterEdges, setFilterEdges] = useState({ start: false, end: true });

  const syncFilterEdges = () => {
    const el = filtersRef.current;
    if (!el) return;
    setFilterEdges({
      start: el.scrollLeft > 4,
      end: el.scrollLeft + el.clientWidth < el.scrollWidth - 4,
    });
  };

  useEffect(() => {
    syncFilterEdges();
    window.addEventListener('resize', syncFilterEdges);
    return () => window.removeEventListener('resize', syncFilterEdges);
  }, []);

  const scrollFilters = (dir: number) =>
    filtersRef.current?.scrollBy({ left: dir * 320, behavior: 'smooth' });

  /* Projects are managed from /admin/dashboard/work */
  const projects = useContentStore((s) => s.projects);

  const filteredProjects = useMemo(() => {
    const list =
      activeCategory === 'All Work'
        ? projects
        : projects.filter((p) => p.category === activeCategory);
    // Featured projects float to the top; data-file order is preserved otherwise.
    return [...list].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  }, [activeCategory, projects]);

  const projectCount = projects.length;

  return (
    <div>
      {/* Hero — photo backdrop + project count stat */}
      <section ref={heroRef} className="relative overflow-hidden">
        <motion.div style={{ y }} className="absolute inset-0 bg-dark-950">
          <div className="absolute inset-0 diagonal-lines opacity-40" />
          <OptimizedImage
            src={HERO_IMAGE}
            alt=""
            aria-hidden="true"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center brightness-125"
          />
          {/* Keep the left side solid so the headline stays legible */}
          <div className="absolute inset-0 bg-gradient-to-r from-dark-950 from-35% via-dark-950/60 to-transparent" />
        </motion.div>

        <motion.div
          style={{ opacity }}
          className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-14 w-full"
        >
          <div className="flex items-stretch gap-8 lg:gap-12">
            <div>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-sm font-semibold text-white/50 uppercase tracking-widest mb-3 block"
              >
                Portfolio
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-white leading-[1.1]"
              >
                OUR WORK
              </motion.h1>
            </div>

            {/* Project count — "11+ Projects" with divider */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="hidden lg:flex flex-col justify-center border-l border-white/20 pl-8 xl:pl-12"
            >
              <span className="font-display font-bold text-4xl xl:text-5xl text-white leading-none">
                {projectCount}+
              </span>
              <span className="text-white/50 text-base mt-2">Projects</span>
            </motion.div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-lg text-white/60 max-w-2xl leading-relaxed mt-6"
          >
            Stories we've told. Ideas we've brought to life.
          </motion.p>
        </motion.div>
      </section>

      {/* Filters + Portfolio Grid */}
      <section className="pt-10 pb-24 bg-gray-50 dark:bg-dark-900/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Category Tabs — pill style + scroll arrows */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-4 mb-8"
          >
            <div
              ref={filtersRef}
              onScroll={syncFilterEdges}
              className="flex gap-3 overflow-x-auto scrollbar-hide pb-2 flex-1 min-w-0"
            >
              {portfolioCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  aria-pressed={activeCategory === cat}
                  className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeCategory === cat
                      ? 'bg-dark-900 dark:bg-white text-white dark:text-dark-900 shadow-lg'
                      : 'bg-white dark:bg-dark-800 text-dark-500 dark:text-dark-400 hover:bg-gray-100 dark:hover:bg-dark-700 border border-gray-200 dark:border-dark-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {(filterEdges.start || filterEdges.end) && (
              <div className="hidden md:flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={() => scrollFilters(-1)}
                  disabled={!filterEdges.start}
                  aria-label="Scroll categories left"
                  className="w-10 h-10 rounded-full border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-800 flex items-center justify-center text-dark-500 dark:text-dark-400 hover:text-dark-900 dark:hover:text-white hover:border-dark-900 dark:hover:border-white transition-all duration-300 disabled:opacity-30 disabled:pointer-events-none"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={() => scrollFilters(1)}
                  disabled={!filterEdges.end}
                  aria-label="Scroll categories right"
                  className="w-10 h-10 rounded-full border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-800 flex items-center justify-center text-dark-500 dark:text-dark-400 hover:text-dark-900 dark:hover:text-white hover:border-dark-900 dark:hover:border-white transition-all duration-300 disabled:opacity-30 disabled:pointer-events-none"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            )}
          </motion.div>

          {/* Grid — 2 columns of image cards with overlaid info */}
          <motion.div layout className="grid sm:grid-cols-2 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, i) => (
                <ProjectCard key={project.id} project={project} index={i} />
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredProjects.length === 0 && (
            <p className="text-dark-400 dark:text-dark-500 text-center py-16">
              No projects in this category yet.
            </p>
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="relative py-24 bg-dark-950 overflow-hidden">
        <div className="absolute inset-0 diagonal-lines opacity-40" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-8"
          >
            HAVE A PROJECT IN MIND?
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <Link
              href="/#contact"
              className="group inline-flex items-center gap-2 px-8 py-4 bg-white text-dark-900 rounded-full font-semibold hover:bg-white/90 transition-all duration-300 hover:shadow-2xl hover:shadow-white/10"
            >
              LET'S TALK
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

/* ── Portfolio Card ─────────────────────────────── */

function ProjectCard({
  project,
  index,
}: {
  project: PortfolioProject;
  index: number;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.3) }}
    >
      <Link
        href={`/work/${project.id}`}
        className="group block rounded-2xl overflow-hidden bg-dark-900 transition-all duration-500 hover:shadow-2xl hover:shadow-dark-900/20 dark:hover:shadow-black/40"
      >
        {/* Full-bleed image with all info overlaid */}
        <div className="relative overflow-hidden aspect-video xl:aspect-[16/7]">
          <OptimizedImage
            src={project.thumbnail}
            alt={project.title}
            fill
            sizes="(min-width: 1280px) 50vw, (min-width: 640px) 50vw, 100vw"
            loading="lazy"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />

          {/* Legibility gradient */}
          <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />

          {/* Category badge */}
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1.5 bg-black/40 backdrop-blur-md text-white text-xs font-semibold rounded-full border border-white/10">
              {project.category}
            </span>
          </div>

          {project.featured && (
            <div className="absolute top-4 right-4">
              <span className="px-3 py-1.5 bg-white/90 text-dark-900 text-xs font-semibold rounded-full">
                Featured
              </span>
            </div>
          )}

          {/* Play affordance */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 xl:w-[68px] xl:h-[68px] rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center group-hover:scale-110 group-hover:bg-white/30 transition-all duration-500">
              <Play size={24} className="text-white ml-1" fill="white" />
            </div>
          </div>

          {/* Title, description, year/client + arrow */}
          <div className="absolute inset-x-0 bottom-0 p-5 lg:p-6 flex items-end justify-between gap-4">
            <div className="min-w-0">
              <h3 className="font-display font-semibold text-lg sm:text-xl text-white mb-1">
                {project.title}
              </h3>
              <p className="text-white/70 text-sm line-clamp-1 mb-2">
                {project.description}
              </p>
              <div className="flex items-center gap-2 text-white/60 text-sm">
                <span className="w-px h-3.5 bg-white/40" aria-hidden="true" />
                <span>
                  {project.year}
                  {project.client ? ` · ${project.client}` : ''}
                </span>
              </div>
            </div>
            <span className="hidden sm:flex w-11 h-11 rounded-full bg-white/90 text-dark-900 items-center justify-center flex-shrink-0 group-hover:bg-white group-hover:scale-105 transition-all duration-300">
              <ArrowRight size={18} />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
