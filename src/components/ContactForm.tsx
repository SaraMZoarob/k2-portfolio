import { motion, useInView } from 'framer-motion';
import { useRef, useState, type FormEvent } from 'react';
import { Send, Mail, MapPin, Phone } from 'lucide-react';
import {
  createEmptyContactForm,
  submitContactForm,
  updateContactField,
  type ContactFormField,
} from '../utils/contactForm';

export default function ContactForm() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [formData, setFormData] = useState(createEmptyContactForm);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const updateField = (field: ContactFormField, value: string) => {
    setFormData((current) => updateContactField(current, field, value));
    setStatus('idle');
    setErrorMessage('');
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    const result = await submitContactForm(formData);
    if (!result.success) {
      setErrorMessage(result.error);
      setStatus('error');
      return;
    }

    setFormData(createEmptyContactForm());
    setStatus('success');
  };

  return (
    <section ref={ref} id="contact" className="py-24 bg-gray-50 dark:bg-dark-950">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left - Info */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="text-sm font-semibold text-dark-400 dark:text-dark-500 uppercase tracking-widest mb-3 block"
            >
              Contact Us
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-dark-900 dark:text-white mb-6"
            >
              Let's start a<br />project together.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-dark-500 dark:text-dark-400 text-lg mb-10 leading-relaxed"
            >
              We are excited to take on new projects and help you build something amazing. Reach out and let's create together.
            </motion.p>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-6"
            >
              {[
                { icon: <Mail size={20} />, label: 'Email', value: 'ksquared.production.house@gmail.com' },
                { icon: <Phone size={20} />, label: 'Phone', value: '+201032318208' },
                { icon: <MapPin size={20} />, label: 'Location', value: 'New Cairo, Egypt' },
              ].map((item, i) => (
                <div key={item.label} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white dark:bg-dark-800 flex items-center justify-center text-dark-400 dark:text-dark-500 shadow-sm">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs text-dark-400 dark:text-dark-500 uppercase tracking-wider">{item.label}</p>
                    <p className="text-dark-900 dark:text-white font-medium">{item.value}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right - Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <form onSubmit={handleSubmit} className="bg-white dark:bg-dark-900 rounded-2xl p-8 shadow-xl shadow-black/5 dark:shadow-black/20">
              <div className="grid sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder="John Doe"
                    maxLength={100}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-dark-700 text-dark-900 dark:text-white placeholder-dark-400 focus:outline-none focus:ring-2 focus:ring-dark-900 dark:focus:ring-white focus:border-transparent transition-all duration-300"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="john@example.com"
                    maxLength={254}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-dark-700 text-dark-900 dark:text-white placeholder-dark-400 focus:outline-none focus:ring-2 focus:ring-dark-900 dark:focus:ring-white focus:border-transparent transition-all duration-300"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => updateField('subject', e.target.value)}
                    placeholder="Project Inquiry"
                    maxLength={150}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-dark-700 text-dark-900 dark:text-white placeholder-dark-400 focus:outline-none focus:ring-2 focus:ring-dark-900 dark:focus:ring-white focus:border-transparent transition-all duration-300"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">
                    Phone Number <span className="text-dark-400 dark:text-dark-500">(optional)</span>
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="+020 123 456 789"
                    autoComplete="tel"
                    maxLength={40}
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-dark-700 text-dark-900 dark:text-white placeholder-dark-400 focus:outline-none focus:ring-2 focus:ring-dark-900 dark:focus:ring-white focus:border-transparent transition-all duration-300"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">
                  Message
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => updateField('message', e.target.value)}
                  placeholder="Tell us about your project..."
                  rows={5}
                  maxLength={5000}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-dark-700 text-dark-900 dark:text-white placeholder-dark-400 focus:outline-none focus:ring-2 focus:ring-dark-900 dark:focus:ring-white focus:border-transparent transition-all duration-300 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full py-4 bg-dark-900 dark:bg-white text-white dark:text-dark-900 rounded-xl font-semibold hover:bg-dark-800 dark:hover:bg-dark-100 transition-all duration-300 flex items-center justify-center gap-2 group disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === 'success' ? (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    ✓ Message Sent
                  </motion.span>
                ) : status === 'submitting' ? (
                  <span>Sending...</span>
                ) : (
                  <>
                    Send Message
                    <Send size={18} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </>
                )}
              </button>
              {status === 'success' && (
                <p role="status" className="mt-4 text-center text-sm text-dark-500 dark:text-dark-400">
                  Thanks for reaching out. We will get back to you soon.
                </p>
              )}
              {status === 'error' && (
                <p role="alert" className="mt-4 text-center text-sm text-red-600 dark:text-red-400">
                  {errorMessage}{' '}
                  <a
                    href="mailto:ksquared.production.house@gmail.com"
                    className="underline underline-offset-2"
                  >
                    Email us directly.
                  </a>
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
