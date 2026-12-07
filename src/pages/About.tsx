import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Timeline from '../components/Timeline';
import Stats from '../components/Stats';
import { useContentStore } from '../store/useContentStore';

export default function About() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Person photo is managed from /admin/dashboard/about
  const personPhoto = useContentStore((s) => s.aboutPhoto);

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
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-sm font-semibold text-white/50 uppercase tracking-widest mb-4 block"
          >
            Our Story
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-white leading-[1.1] mb-6"
          >
            About the KSquared story
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-lg text-white/60 max-w-2xl leading-relaxed"
          >
            The agency journey began with a group of four friends who shared a passion for art and innovation. Lily, the visionary artist, had a knack for seeking the world through kaleidoscope of colors. Max, the tech wizard, had a deep understanding of how to merge technology with design. Mia, the wordsmith, could weave stories that brought brands to life.
          </motion.p>
        </motion.div>
      </section>

      {/* Stats */}
      <Stats />

      {/* Team Photo Section */}
      <section className="py-24 bg-white dark:bg-dark-950">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-sm font-semibold text-dark-400 dark:text-dark-500 uppercase tracking-widest mb-3 block">
                Our Mission
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-dark-900 dark:text-white mb-6">
                We believe design has the power to transform businesses and inspire people.
              </h2>
              <p className="text-dark-500 dark:text-dark-400 leading-relaxed mb-6">
                For over a decade, we've been partnering with ambitious companies to create meaningful digital experiences. Our approach combines strategic thinking with creative execution, ensuring every project not only looks exceptional but delivers real results.
              </p>
              <p className="text-dark-500 dark:text-dark-400 leading-relaxed">
                We're a collective of designers, developers, and strategists who share a common belief: that great design is invisible. It doesn't scream for attention — it earns it by making complex things simple and ordinary things beautiful.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden aspect-[4/3]">
                <img
                  src={personPhoto}
                  alt="Team at work"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating element */}
              <div className="absolute -bottom-6 -left-6 bg-dark-900 dark:bg-white text-white dark:text-dark-900 rounded-2xl p-6 shadow-2xl">
                <span className="font-display font-bold text-3xl block">20+</span>
                <span className="text-sm opacity-70">Years of Excellence</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-gray-50 dark:bg-dark-900/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-16 text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-semibold text-dark-400 dark:text-dark-500 uppercase tracking-widest mb-3 block"
          >
            Timeline
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-dark-900 dark:text-white"
          >
            Professional Milestones
          </motion.h2>
        </div>
        <Timeline />
      </section>
    </div>
  );
}
