import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import OptimizedImage from './OptimizedImage';
import { useContentStore } from '../store/useContentStore';

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const [coverLoaded, setCoverLoaded] = useState(false);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // Cover photo is managed from /admin/dashboard/home
  const coverPhoto = useContentStore((s) => s.homeCover);

  return (
    <section ref={ref} className="relative min-h-[620px] lg:min-h-[680px] overflow-hidden bg-dark-950">
      {/* Background — microphone photo fading into the dark left side */}
      <motion.div style={{ y }} className="absolute inset-0">
        <OptimizedImage
          src={coverPhoto}
          alt=""
          aria-hidden="true"
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          onLoad={() => setCoverLoaded(true)}
          onError={() => setCoverLoaded(true)}
          className="absolute inset-0 w-full h-full object-cover object-[62%_center]"
        />
        <div className="absolute inset-0 diagonal-lines opacity-50" />
        {/* Left side stays solid so the headline stays legible */}
        <div className="absolute inset-0 bg-gradient-to-r from-dark-950 from-30% via-dark-950/85 via-55% to-dark-950/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-950/70 via-transparent to-dark-950/40" />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 min-h-[620px] lg:min-h-[680px] flex flex-col justify-center pt-28 pb-20"
      >
        <div className="max-w-xl">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="block text-xs font-semibold text-white/60 uppercase tracking-[0.25em] mb-5"
          >
            A Creative Studio
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl text-white leading-[1.05] mb-6"
          >
            Stories that
            <br />
            move people.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-lg text-white/60 leading-relaxed mb-10"
          >
            Video productions that inform, entertain,
            <br className="hidden sm:block" /> and inspire.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <Link
              href="/work"
              className="group inline-flex items-center gap-2 px-7 py-3.5 border border-white/25 rounded-full text-sm font-medium text-white hover:bg-white/10 transition-all duration-300"
            >
              Explore Our Work
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {!coverLoaded && (
        <div
          className="fixed inset-0 z-[100] flex min-h-screen items-center justify-center bg-black"
          aria-busy="true"
        >
          <div
            className="h-8 w-8 animate-spin rounded-full border-2 border-white/25 border-t-white"
            role="status"
            aria-label="Loading"
          />
        </div>
      )}
    </section>
  );
}
