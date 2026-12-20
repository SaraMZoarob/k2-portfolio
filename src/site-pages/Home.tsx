'use client';

import Hero from '../components/Hero';
import ClientLogoCarousel from '../components/ClientLogoCarousel';
import Services from '../components/Services';
import FeaturedWork from '../components/FeaturedWork';
import Testimonials from '../components/Testimonials';
import CtaBanner from '../components/CtaBanner';
import ContactForm from '../components/ContactForm';

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <ClientLogoCarousel />
      <FeaturedWork />
      <Testimonials />
      <CtaBanner />
      <ContactForm />
    </>
  );
}
