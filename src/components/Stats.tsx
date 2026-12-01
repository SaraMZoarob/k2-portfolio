import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const stats = [
  { number: '130', label: 'Financed More Startups', suffix: '' },
  { number: '120', label: 'Clients Trust Our Service', suffix: '+' },
  { number: '12', label: 'Industrial Office In House', suffix: '+' },
  { number: '27', label: 'Creative Team Members', suffix: '' },
];

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-20 bg-white dark:bg-dark-950 border-y border-gray-100 dark:border-dark-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="text-center group"
            >
              <div className="relative inline-block mb-4">
                <div className="w-28 h-28 rounded-full border-2 border-gray-200 dark:border-dark-700 flex items-center justify-center mx-auto group-hover:border-dark-900 dark:group-hover:border-white transition-colors duration-500">
                  <span className="font-display font-bold text-3xl lg:text-4xl text-dark-900 dark:text-white">
                    {stat.number}{stat.suffix}
                  </span>
                </div>
              </div>
              <p className="text-sm text-dark-500 dark:text-dark-400 font-medium max-w-[150px] mx-auto leading-relaxed">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
