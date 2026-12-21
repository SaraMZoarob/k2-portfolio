'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Stats from '../components/Stats';
import { useContentStore } from '../store/useContentStore';
import OptimizedImage from '../components/OptimizedImage';

export default function About() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const founders = useContentStore((s) => s.founders);

  const y = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div>
      {/* Hero with Parallax */}
      <section ref={heroRef} className="relative min-h-[70vh] flex items-center overflow-hidden">
        {/* Parallax Background */}
        <motion.div
          style={{ y }}
          className="absolute inset-0 bg-dark-950"
        >
          <div className="absolute inset-0 diagonal-lines opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-b from-dark-950/30 to-dark-950" />
        </motion.div>

        <motion.div
          style={{ opacity }}
          className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-20 w-full"
        >
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-white leading-[1.1] mb-6"
          >
            Our Story
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-lg text-white/60 max-w-2xl leading-relaxed"
          >
            KSquared is a creative studio and production house bringing ideas to life through powerful visuals and storytelling. We blend video production, motion design, and AI-powered creativity to craft engaging content, push creative boundaries, and turn imagination into something real.          </motion.p>
        </motion.div>
      </section>

      {/* Stats */}
      <Stats />

      {/* Founders */}
      <section className="py-24 bg-white dark:bg-dark-950">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <motion.header
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14 text-center"
          >
            <span className="mb-3 block text-sm font-semibold uppercase tracking-widest text-dark-400 dark:text-dark-500">
              Meet the Founders
            </span>
            <h2 className="mb-4 font-display text-3xl font-bold text-dark-900 dark:text-white sm:text-4xl">
              The people behind KSquared.
            </h2>
          </motion.header>

          <div className="divide-y divide-gray-200 dark:divide-dark-800">
            {founders.map((founder, index) => {
              const imageFirst = index % 2 === 1;

              return (
                <motion.article
                  key={founder.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6 }}
                  className="grid items-center gap-8 py-10 md:grid-cols-2 md:gap-12 lg:gap-16"
                >
                  <div className={imageFirst ? 'md:order-2' : 'md:order-1'}>
                    <h3 className="mb-2 font-display text-2xl font-bold text-dark-900 dark:text-white">
                      {founder.name}
                    </h3>
                    <p className="mb-4 text-sm font-medium text-dark-500 dark:text-dark-400">
                      {founder.role}
                    </p>
                    {founder.bio.trim() && (
                      <p className="max-w-lg leading-relaxed text-dark-600 dark:text-dark-300">
                        {founder.bio}
                      </p>
                    )}
                  </div>

                  <div
                    className={`relative ${imageFirst ? 'md:order-1' : 'md:order-2'}`}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-dark-800 via-dark-900 to-dark-950 shadow-2xl">
                      {founder.photo ? (
                        <OptimizedImage
                          src={founder.photo}
                          alt={`${founder.name}, ${founder.role}`}
                          fill
                          sizes="(min-width: 768px) 50vw, 100vw"
                          loading="lazy"
                          className="object-cover"
                        />
                      ) : (
                        <div
                          aria-hidden="true"
                          className="flex h-full items-center justify-center bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-dark-700/60 via-transparent to-transparent"
                        >
                          <span className="font-display text-8xl font-bold text-white/80 sm:text-9xl">
                            {founder.name.charAt(0)}
                          </span>
                        </div>
                      )}
                    </div>
                    <div
                      className={`absolute -bottom-4 ${imageFirst ? 'right-4 sm:right-6' : 'left-4 sm:left-6'} rounded-2xl border border-black/5 bg-white px-5 py-4 text-dark-900 shadow-2xl dark:border-white/10`}
                    >
                      <span className="block font-display text-lg font-bold">
                        {founder.role}
                      </span>
                      <span className="text-xs text-dark-500">KSquared</span>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
