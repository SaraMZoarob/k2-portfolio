import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { milestones } from '../data/milestones';
import { Star } from 'lucide-react';

export default function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <section ref={ref} className="py-24 bg-white dark:bg-dark-950">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gray-200 dark:bg-dark-700 md:-translate-x-px" />

          {/* Milestones */}
          <div className="space-y-12">
            {milestones.map((milestone, i) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`relative flex items-start gap-8 md:gap-0 ${
                  i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Content */}
                <div className={`flex-1 ${i % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16'}`}>
                  <div className="bg-gray-50 dark:bg-dark-900 rounded-2xl p-6 hover:shadow-lg transition-shadow duration-300">
                    <div className={`flex items-center gap-3 mb-3 ${i % 2 === 0 ? 'md:justify-end' : ''}`}>
                      <span className="font-display font-bold text-2xl text-dark-900 dark:text-white">
                        {milestone.year}
                      </span>
                      {milestone.highlight && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 text-xs font-semibold rounded-full">
                          <Star size={12} fill="currentColor" />
                          Milestone
                        </span>
                      )}
                    </div>
                    <h3 className="font-display font-semibold text-lg text-dark-900 dark:text-white mb-2">
                      {milestone.title}
                    </h3>
                    <p className="text-dark-500 dark:text-dark-400 text-sm leading-relaxed">
                      {milestone.description}
                    </p>
                  </div>
                </div>

                {/* Dot */}
                <div className="absolute left-8 md:left-1/2 w-4 h-4 -translate-x-1/2 mt-8">
                  <div className={`w-4 h-4 rounded-full border-2 ${
                    milestone.highlight
                      ? 'bg-dark-900 dark:bg-white border-dark-900 dark:border-white'
                      : 'bg-white dark:bg-dark-950 border-gray-300 dark:border-dark-600'
                  }`} />
                </div>

                {/* Spacer for other side */}
                <div className="hidden md:block flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
