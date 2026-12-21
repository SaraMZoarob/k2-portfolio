import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { testimonials } from '../data/testimonials';
import OptimizedImage from './OptimizedImage';

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    const interval = setInterval(next, 6000);
    return () => clearInterval(interval);
  }, [next]);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -300 : 300,
      opacity: 0,
    }),
  };

  return (
    <section ref={ref} className="py-24 bg-white dark:bg-dark-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-dark-400 dark:text-dark-500 uppercase tracking-widest mb-3 block">
            Testimonials
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-dark-900 dark:text-white">
            What our clients say
          </h2>
        </motion.div>

        {/* Slider */}
        <div className="relative max-w-4xl mx-auto">
          <motion.div layout className="relative">
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="w-full"
              >
                <div className="text-center px-4 sm:px-8 md:px-16">
                  {/* Quote Icon */}
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-dark-100 dark:bg-dark-800 mb-8">
                    <Quote size={24} className="text-dark-400 dark:text-dark-500" />
                  </div>

                  {/* Quote Text */}
                  <blockquote className="font-display text-xl sm:text-2xl lg:text-3xl text-dark-900 dark:text-white leading-relaxed mb-8 font-medium">
                    "{testimonials[current].quote}"
                  </blockquote>

                  {/* Author */}
                  <div className="flex flex-col items-center gap-4">
                    {/* Company Logo */}
                    <div className="w-12 h-12 rounded-full bg-gray-100 dark:bg-dark-800 flex items-center justify-center overflow-hidden">
                      <OptimizedImage
                        src={testimonials[current].logo}
                        alt={testimonials[current].company}
                        width={32}
                        height={32}
                        sizes="32px"
                        className="w-8 h-8 object-contain"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.style.display = 'none';
                          target.parentElement!.innerHTML = `<span class="text-sm font-bold text-dark-400">${testimonials[current].company.charAt(0)}</span>`;
                        }}
                      />
                    </div>
                    <div>
                      <p className="font-display font-semibold text-dark-900 dark:text-white">
                        {testimonials[current].author}
                      </p>
                      <p className="text-sm text-dark-500 dark:text-dark-400">
                        {testimonials[current].role}, {testimonials[current].company}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full border border-gray-200 dark:border-dark-700 flex items-center justify-center text-dark-400 hover:text-dark-900 hover:border-dark-900 dark:hover:text-white dark:hover:border-white transition-all duration-300"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > current ? 1 : -1);
                    setCurrent(i);
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === current
                      ? 'w-8 bg-dark-900 dark:bg-white'
                      : 'w-2 bg-dark-200 dark:bg-dark-700 hover:bg-dark-400'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-12 h-12 rounded-full border border-gray-200 dark:border-dark-700 flex items-center justify-center text-dark-400 hover:text-dark-900 hover:border-dark-900 dark:hover:text-white dark:hover:border-white transition-all duration-300"
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
