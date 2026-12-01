import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import { Plus, Minus, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { portfolioCategories } from '../data/portfolio';

/* All Work-page categories, in their exact order/name (skip the UI-only 'All Work'). */
const categories = portfolioCategories.filter((c) => c !== 'All Work');

/* Short copy shown when an accordion row is expanded. */
const categoryInfo: Record<string, { description: string; tags: string[] }> = {
  Podcasts: {
    description:
      'Full podcast productions with complete episodes, highlight clips, and cover art — cut for both feed and social.',
    tags: ['Audio', 'Episodes', 'Clips'],
  },
  'Social Content': {
    description:
      'Vertical short-form reels and scripted videos built for feeds, stories, and scrolling audiences.',
    tags: ['Reels', '9:16', 'Short-form'],
  },
  Documentaries: {
    description:
      'Cinematic long-form stories with film stills, a complete cut, and a production story worth telling.',
    tags: ['Film', 'Long-form', 'Cinematic'],
  },
  'Corporate & Brand Films': {
    description:
      'Brand stories, launches, and company profiles that capture your identity and connect with your audience.',
    tags: ['Branding', 'Film', 'Storytelling'],
  },
  Events: {
    description:
      'Event aftermovies plus photo galleries that keep the energy of your live moments alive.',
    tags: ['Aftermovies', 'Photos', 'Live'],
  },
  'Portraits & Headshots': {
    description:
      'Clean, professional portrait and headshot sessions — shot, selected, and retouched to perfection.',
    tags: ['Photo', 'Headshots', 'Studio'],
  },
  'Creative & Sketches': {
    description:
      'Playful concepts, comedy sketches, and experimental short-form ideas made to spark a reaction.',
    tags: ['Concepts', 'Comedy', 'Experimental'],
  },
  'Short Films': {
    description:
      'Narrative shorts delivered with poster art, a trailer, the full film, and complete credits.',
    tags: ['Narrative', 'Trailer', 'Credits'],
  },
};

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      ref={ref}
      id="services"
      className="relative py-24 lg:py-28 bg-white dark:bg-dark-950 overflow-hidden"
    >
      {/* Decorative circle bleeding off the left edge */}
      <div
        aria-hidden="true"
        className="absolute -left-40 top-1/4 w-[420px] h-[420px] rounded-full bg-gray-100 dark:bg-dark-900/40"
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-20">
        {/* Left — section intro */}
        <div className="flex flex-col">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-xs font-semibold text-dark-400 dark:text-dark-500 uppercase tracking-[0.25em] mb-4 block"
          >
            Our Services
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-dark-900 dark:text-white mb-5"
          >
            What we create.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-dark-500 dark:text-dark-400 text-lg leading-relaxed max-w-md"
          >
            From short-form content to cinematic storytelling, we bring ideas to life through video.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-16 lg:mt-auto lg:pt-16"
          >
            <Link
              to="/services"
              className="group inline-flex items-center gap-2 text-sm font-medium text-dark-900 dark:text-white hover:opacity-70 transition-opacity duration-300"
            >
              Learn more about our services
              <ArrowRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>
        </div>

        {/* Right — expandable category accordion */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="border-t border-gray-200 dark:border-dark-800"
        >
          {categories.map((category, i) => {
            const isOpen = openIndex === i;
            const info = categoryInfo[category];

            return (
              <div
                key={category}
                className="border-b border-gray-200 dark:border-dark-800"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center gap-5 py-5 text-left group"
                >
                  <span className="w-7 flex-shrink-0 text-sm font-medium text-dark-400 dark:text-dark-500 tabular-nums">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`flex-1 font-display font-semibold text-lg lg:text-xl transition-colors duration-300 ${
                      isOpen
                        ? 'text-dark-900 dark:text-white'
                        : 'text-dark-900 dark:text-white group-hover:text-dark-600 dark:group-hover:text-dark-300'
                    }`}
                  >
                    {category}
                  </span>
                  <span className="w-7 flex-shrink-0 flex justify-end text-dark-900 dark:text-white">
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="panel"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="pl-12 pb-6 pr-1">
                        <p className="text-sm leading-relaxed text-dark-500 dark:text-dark-400 max-w-lg mb-5">
                          {info?.description}
                        </p>

                        <div className="flex flex-wrap items-center justify-between gap-4">
                          <div className="flex flex-wrap gap-2">
                            {info?.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-3.5 py-1.5 rounded-full border border-gray-200 dark:border-dark-700 text-xs font-medium text-dark-500 dark:text-dark-400"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>

                          <Link
                            to={`/work?category=${encodeURIComponent(category)}`}
                            className="group inline-flex items-center gap-2 px-5 py-2.5 bg-dark-900 dark:bg-white text-white dark:text-dark-900 rounded-full text-sm font-semibold hover:bg-dark-800 dark:hover:bg-dark-100 transition-all duration-300 hover:shadow-lg hover:shadow-dark-900/20"
                          >
                            Explore Projects
                            <ArrowRight
                              size={15}
                              className="transition-transform duration-300 group-hover:translate-x-0.5"
                            />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
