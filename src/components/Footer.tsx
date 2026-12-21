'use client';

import Link from 'next/link';
import { ArrowUp, Linkedin, Instagram } from 'lucide-react';
import { useContentStore } from '../store/useContentStore';

const footerLinks = {
  company: [
    { label: 'About Us', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Work', path: '/work' },
    { label: 'Contact', path: '/#contact' },
  ],
};

const socials = [
  {
    icon: <Instagram size={18} />,
    href: 'https://www.instagram.com/ksquared_eg',
    label: 'Instagram',
  },
  {
    icon: <Linkedin size={18} />,
    href: 'https://www.linkedin.com/in/k-squared-production-house-6b010539b/',
    label: 'LinkedIn',
  },
];

export default function Footer() {
  const services = useContentStore((state) => state.services);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-dark-950 text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                <span className="text-dark-900 font-display font-bold text-sm">K</span>
              </div>
              <span className="font-display font-bold text-xl">KSquared</span>
            </Link>
            <p className="text-dark-400 max-w-sm leading-relaxed mb-6">
              We craft digital experiences that merge art with technology. From brand identity to interactive design, we bring your vision to life.
            </p>
            <div className="flex gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-dark-800 flex items-center justify-center text-dark-400 hover:bg-white hover:text-dark-900 transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display font-semibold mb-6">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.path}
                    className="text-dark-400 hover:text-white transition-colors duration-300 text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-6">Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#service-${service.id}`}
                    onClick={() => {
                      if (window.location.pathname === '/services') {
                        window.dispatchEvent(
                          new CustomEvent('service-navigation', {
                            detail: service.id,
                          }),
                        );
                      }
                    }}
                    className="text-dark-400 hover:text-white transition-colors duration-300 text-sm"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-dark-800">
          <p className="text-dark-500 text-sm">
            © 2025 KSquared. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-dark-800 flex items-center justify-center text-dark-400 hover:bg-white hover:text-dark-900 transition-all duration-300"
            aria-label="Scroll to top"
          >
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  );
}
