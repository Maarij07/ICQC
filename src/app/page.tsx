'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import Navigation from '@/components/Navigation';
import FiveServiceCards from '@/components/FiveServiceCards';
import colorPalette from '../../colors.json';
import ServiceExperienceBar from '@/components/ServiceExperienceBar';
import PartnersMarquee from '@/components/PartnersMarquee';
import OurServicesSection from '@/components/OurServicesSection';
import VerificationSection from '@/components/VerificationSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

const colors = colorPalette as { [key: string]: string };

export default function Home() {
  useEffect(() => {
    // Handle scroll to hash on page load
    const hash = window.location.hash;
    if (hash) {
      setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100); // Small delay to ensure page is rendered
    }
  }, []);

  return (
    <main className="min-h-screen bg-white overflow-x-hidden">
      {/* Hero section with dummy Unsplash image and dark overlay */}
      <header id="home" className="relative h-[90vh] w-full overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=80"
          alt="Dark blue abstract data lines background"
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 object-cover"
        />
        <div className="absolute inset-0 bg-blue-950/60" />

        {/* Transparent Navbar overlay */}
        <Navigation />

        {/* Hero Content */}
        <div className="absolute inset-0 flex items-center justify-center px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white max-w-4xl mx-auto">
            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-6">
              <span className="block">Globally Trusted</span>
              <span className="block">Certification</span>
              <span className="block">Excellence</span>
            </h1>

            {/* Simple Subheading */}
            <p className="text-lg sm:text-xl md:text-2xl text-white/90 mb-10 leading-relaxed">
              Independent third-party certification, inspection, and calibration services
            </p>

            {/* Single CTA Button */}
            <button
              onClick={() => {
                const element = document.querySelector('#services');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="inline-flex items-center px-8 py-4 rounded-xl text-white font-semibold text-lg shadow-lg transition-all duration-300 hover:scale-[1.05]"
              style={{ backgroundColor: colors.hero_bg || '#2563eb' }}
            >
              Explore Our Services
              <svg className="ml-2 w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Five cards overlapping the boundary: half over hero, half into next section */}
      <div className="relative z-20 -mt-28 px-4">
        <FiveServiceCards />
      </div>

      {/* Second section matching dimensions with white background */}
      <section id="about" className="relative h-[90vh] w-full bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 h-full">
          <div className="grid md:grid-cols-2 gap-12 items-center h-full">
            {/* Text content */}
            <div className="md:col-span-1">
              <div className="text-xs font-bold tracking-widest mb-3" style={{ color: colors.hero_bg }}>
                Who we are
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-4" style={{ color: colors.primary || '#0f172a' }}>
                Industrial Compliance Quality Certifications (ICQC)
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4 text-sm sm:text-base">
                Industrial Compliance Quality Certifications (ICQC) is an internationally accredited, independent third-party Certification, Inspection, and Calibration Body, headquartered in Pakistan. We specialize in delivering trusted, globally recognized services that ensure compliance, safety, and quality across diverse industrial sectors.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8 text-sm sm:text-base">
                As an Accredited Certification Body under ISO/IEC 17021-1:2015 and a registered inspection agency under ISO/IEC 17020:2012, ICQC provides professional, impartial, and internationally accepted certification and inspection services.
              </p>

              <a href="/about" className="inline-flex items-center px-6 py-3 rounded-xl text-white font-semibold shadow-lg transition-transform hover:scale-[1.02]" style={{ backgroundColor: colors.hero_bg }}>
                Know More
                <svg className="ml-2 w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </a>
            </div>

            {/* Image - Hidden on mobile */}
            <div className="relative hidden md:block h-[360px] md:h-[420px]">
              <Image
                src="https://images.unsplash.com/photo-1581091012184-7c54c911c087?auto=format&fit=crop&w=1200&q=80"
                alt="Quality compliance and inspection"
                fill
                sizes="(min-width: 768px) 600px, 100vw"
                className="object-cover rounded-2xl shadow-2xl ring-1 ring-black/5"
              />
              <div className="pointer-events-none absolute inset-0 rounded-2xl" style={{ background: 'linear-gradient(180deg, rgba(2,6,23,0.2) 0%, rgba(2,6,23,0.05) 100%)' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Dark blue experience bar */}
      <ServiceExperienceBar />

      {/* Partners marquee */}
      <PartnersMarquee />

      {/* Our Services section */}
      <div id="services">
        <OurServicesSection />
      </div>

      {/* Verification teaser */}
      <div id="verification">
        <VerificationSection />
      </div>

      {/* Contact section */}
      <div id="contact">
        <ContactSection />
      </div>

      {/* Footer */}
      <Footer />
    </main>
  );
}
