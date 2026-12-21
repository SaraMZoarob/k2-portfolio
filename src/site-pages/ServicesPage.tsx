'use client';

import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { Plus, Minus, Check, Play, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useContentStore } from '../store/useContentStore';
import ContactForm from '../components/ContactForm';
import CtaBanner from '../components/CtaBanner';
import OptimizedImage from '../components/OptimizedImage';

/* Studio microphone photo — same image as the landing hero */
const MIC_IMAGE =
  'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=1800&q=80&fit=crop';

export default function ServicesPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  // Services are managed from /admin/dashboard/services
  const services = useContentStore((s) => s.services);
  const [openId, setOpenId] = useState<string | null>(services[0]?.id ?? null);
  const [pendingScrollId, setPendingScrollId] = useState<string | null>(null);

  useEffect(() => {
    const selectService = (serviceId: string) => {
      if (!services.some((service) => service.id === serviceId)) return;
      setOpenId(serviceId);
      setPendingScrollId(serviceId);
    };

    const selectServiceFromHash = () => {
      let targetId: string;
      try {
        targetId = decodeURIComponent(window.location.hash.slice(1));
      } catch {
        return;
      }

      if (targetId.startsWith('service-')) {
        selectService(targetId.slice('service-'.length));
      }
    };

    const handleServiceNavigation = (event: Event) => {
      if (event instanceof CustomEvent && typeof event.detail === 'string') {
        selectService(event.detail);
      }
    };

    selectServiceFromHash();
    window.addEventListener('hashchange', selectServiceFromHash);
    window.addEventListener('service-navigation', handleServiceNavigation);

    return () => {
      window.removeEventListener('hashchange', selectServiceFromHash);
      window.removeEventListener('service-navigation', handleServiceNavigation);
    };
  }, [services]);

  useEffect(() => {
    if (!pendingScrollId) return;

    const timeout = window.setTimeout(() => {
      document
        .getElementById(`service-${pendingScrollId}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setPendingScrollId(null);
    }, 400);

    return () => window.clearTimeout(timeout);
  }, [pendingScrollId]);

  return (
    <div>
      {/* Hero — microphone photo fading into the left text column */}
      <section
        ref={heroRef}
        className="relative min-h-[560px] lg:min-h-[640px] overflow-hidden bg-dark-950"
      >
        <motion.div style={{ y }} className="absolute inset-0">
          <OptimizedImage
            src={MIC_IMAGE}
            alt=""
            aria-hidden="true"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[62%_center]"
          />
          <div className="absolute inset-0 diagonal-lines opacity-50" />
          {/* Left side stays solid so the headline stays legible */}
          <div className="absolute inset-0 bg-gradient-to-r from-dark-950 from-30% via-dark-950/85 via-55% to-dark-950/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-950/70 via-transparent to-dark-950/40" />
        </motion.div>

        <motion.div
          style={{ opacity }}
          className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 min-h-[560px] lg:min-h-[640px] flex flex-col justify-center pt-28 pb-20"
        >
          <div className="max-w-xl">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="block text-xs font-semibold text-white/60 uppercase tracking-[0.25em] mb-5"
            >
              Our Services
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl text-white leading-[1.05] mb-6"
            >
              What we create.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-lg text-white/60 leading-relaxed mb-10"
            >
              From short-form content to cinematic storytelling,
              <br className="hidden sm:block" /> we bring ideas to life through video.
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
      </section>

      {/* Services Accordion */}
      <section className="pt-12 pb-16 lg:pt-16 lg:pb-24 bg-white dark:bg-dark-950">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {services.map((service, i) => {
            const isOpen = openId === service.id;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: Math.min(i * 0.06, 0.3) }}
                id={`service-${service.id}`}
                className={`scroll-mt-24 ${
                  isOpen
                    ? 'rounded-2xl bg-gray-50 dark:bg-dark-900/50 px-5 sm:px-7 mb-3'
                    : 'border-b border-gray-200 dark:border-dark-800'
                }`}
              >
                {/* Row header */}
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : service.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-start gap-4 sm:gap-6 py-5 sm:py-6 text-left group"
                >
                  <span className="w-7 flex-shrink-0 text-sm font-medium text-dark-400 dark:text-dark-500 tabular-nums pt-1">
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  <span className="flex-1 min-w-0">
                    <span className="block font-display font-semibold text-lg lg:text-xl text-dark-900 dark:text-white mb-1.5">
                      {service.title}
                    </span>
                    <span className="block text-sm leading-relaxed text-dark-500 dark:text-dark-400 max-w-xl">
                      {service.description}
                    </span>

                    {/* Tag pills — collapsed rows only, like the reference */}
                    {!isOpen && (
                      <span className="flex flex-wrap gap-2 mt-3.5">
                        {service.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-3.5 py-1.5 rounded-full border border-gray-200 dark:border-dark-700 text-xs font-medium text-dark-500 dark:text-dark-400"
                          >
                            {tag}
                          </span>
                        ))}
                      </span>
                    )}
                  </span>

                  {/* Thumbnail — hidden on small screens and while expanded */}
                  {!isOpen && (
                    <span className="relative hidden md:block flex-shrink-0 w-[200px] lg:w-[230px] h-[84px] lg:h-[96px] rounded-xl overflow-hidden bg-gray-100 dark:bg-dark-800">
                      <OptimizedImage
                        src={service.thumbnail}
                        alt={service.title}
                        fill
                        sizes="230px"
                        loading="lazy"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </span>
                  )}

                  {/* Plus / minus toggle */}
                  <span
                    className={`flex-shrink-0 w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 ${
                      isOpen
                        ? 'border-gray-300 dark:border-dark-600 text-dark-900 dark:text-white'
                        : 'border-gray-200 dark:border-dark-700 text-dark-900 dark:text-white group-hover:bg-dark-900 group-hover:text-white group-hover:border-dark-900 dark:group-hover:bg-white dark:group-hover:text-dark-900 dark:group-hover:border-white'
                    }`}
                  >
                    {isOpen ? <Minus size={17} /> : <Plus size={17} />}
                  </span>
                </button>

                {/* Expanded panel */}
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
                      <div className="grid md:grid-cols-2 gap-6 lg:gap-8 pb-7 pt-1">
                        {/* Media */}
                        <div className="relative rounded-xl overflow-hidden aspect-video bg-dark-950">
                          <OptimizedImage
                            src={service.thumbnail}
                            alt={service.title}
                            fill
                            sizes="(min-width: 768px) 50vw, 100vw"
                            loading="lazy"
                            className="object-cover"
                          />
                          <div className="absolute inset-0 bg-black/20" />
                          <span className="absolute inset-0 flex items-center justify-center">
                            <span className="w-14 h-14 rounded-full bg-white/25 backdrop-blur-sm border border-white/40 flex items-center justify-center text-white">
                              <Play size={20} className="ml-0.5" fill="white" />
                            </span>
                          </span>
                        </div>

                        {/* Details */}
                        <div className="flex flex-col">
                          <h4 className="font-display font-semibold text-base lg:text-lg text-dark-900 dark:text-white mb-2">
                            About This Service
                          </h4>
                          <p className="text-sm leading-relaxed text-dark-500 dark:text-dark-400 mb-6">
                            {service.about}
                          </p>

                          <h4 className="font-semibold text-sm text-dark-900 dark:text-white mb-3">
                            What's Included
                          </h4>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                            {service.features.map((feature) => (
                              <li
                                key={feature}
                                className="flex items-center gap-2.5 text-sm text-dark-600 dark:text-dark-300"
                              >
                                <Check
                                  size={15}
                                  className="flex-shrink-0 text-dark-900 dark:text-white"
                                />
                                {feature}
                              </li>
                            ))}
                          </ul>

                          <div className="mt-6">
                            <Link
                              href="/work"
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
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Process */}
      <section className="py-24 bg-gray-50 dark:bg-dark-900/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-sm font-semibold text-dark-400 dark:text-dark-500 uppercase tracking-widest mb-3 block"
            >
              Our Process
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-dark-900 dark:text-white"
            >
              How we work
            </motion.h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {['Discovery', 'Strategy', 'Design', 'Delivery'].map((step, i) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="text-center relative"
              >
                <div className="w-16 h-16 rounded-full bg-dark-900 dark:bg-white flex items-center justify-center text-white dark:text-dark-900 font-display font-bold text-xl mx-auto mb-6">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <h3 className="font-display font-semibold text-lg text-dark-900 dark:text-white mb-3">
                  {step}
                </h3>
                <p className="text-sm text-dark-500 dark:text-dark-400 leading-relaxed">
                  {i === 0 && 'We dive deep into understanding your business, goals, and audience.'}
                  {i === 1 && 'We craft a clear roadmap aligned with your objectives.'}
                  {i === 2 && 'We bring ideas to life with iterative design and feedback.'}
                  {i === 3 && 'We launch, measure, and optimize for ongoing success.'}
                </p>
                {i < 3 && (
                  <div className="hidden md:block absolute top-8 left-[calc(50%+2rem)] right-[calc(-50%+2rem)] h-px bg-gray-200 dark:bg-dark-700" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaBanner />

      {/* Contact */}
      <ContactForm />
    </div>
  );
}
