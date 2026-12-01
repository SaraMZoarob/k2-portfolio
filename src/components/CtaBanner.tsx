import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function CtaBanner() {
  return (
    <section className="py-10 bg-gray-50 dark:bg-dark-950">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl bg-dark-950 px-8 py-14 sm:px-12 lg:px-16 lg:py-16"
        >
          {/* Texture + faint arcs */}
          <div className="absolute inset-0 diagonal-lines opacity-60" />
          <div
            aria-hidden="true"
            className="absolute -right-24 -top-32 w-[420px] h-[420px] rounded-full border border-white/5"
          />
          <div
            aria-hidden="true"
            className="absolute -right-10 -bottom-40 w-[380px] h-[380px] rounded-full border border-white/5"
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div>
              <span className="block text-xs font-semibold text-white/50 uppercase tracking-[0.25em] mb-4">
                Let's create together
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-3">
                Got a project in mind?
              </h2>
              <p className="text-white/60 text-lg">
                Let's turn your ideas into something extraordinary.
              </p>
            </div>

            <a
              href="#contact"
              className="group inline-flex items-center gap-2 self-start lg:self-auto flex-shrink-0 px-7 py-3.5 bg-white text-dark-900 rounded-full text-sm font-semibold hover:bg-white/90 transition-all duration-300 hover:shadow-2xl hover:shadow-white/10"
            >
              Get in Touch
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
