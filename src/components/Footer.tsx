'use client';

import Link from 'next/link';
import colorPalette from '../../colors.json';

const colors = colorPalette as { [key: string]: string };

export default function Footer() {
  const primary = colors.hero_bg || '#2563eb';

  const handleSectionClick = (sectionId: string) => {
    if (window.location.pathname !== '/') {
      window.location.href = '/#' + sectionId;
    } else {
      const element = document.querySelector('#' + sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const quickLinks = [
    { name: 'Home', action: () => handleSectionClick('home') },
    { name: 'About Us', action: () => handleSectionClick('about') },
    { name: 'Our Services', action: () => handleSectionClick('services') },
    { name: 'Verification', action: () => handleSectionClick('verification') },
    { name: 'Contact Us', action: () => handleSectionClick('contact') },
  ];

  const services = [
    { name: 'ISO Certification', href: '#' },
    { name: 'Quality Inspection', href: '#' },
    { name: 'Equipment Calibration', href: '#' },
    { name: 'Auditor Training', href: '#' },
    { name: 'Pre-Shipment Inspection', href: '#' },
  ];

  const certifications = [
    'ISO/IEC 17021-1:2015',
    'ISO/IEC 17020:2012',
    'ISO 9001:2015',
    'ISO 14001:2015',
    'ISO 45001:2018',
  ];

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 rounded-full border-2 border-white/40 flex items-center justify-center">
                <span className="text-white text-xl font-bold">I</span>
              </div>
              <div className="leading-tight">
                <div className="text-white text-lg font-semibold">ICQC</div>
                <div className="text-gray-400 text-sm">Certificate Validators</div>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mb-6">
              Industrial Compliance Quality Certifications (ICQC) is an internationally accredited, independent third-party Certification, Inspection, and Calibration Body, headquartered in Pakistan.
            </p>
            
            {/* Accreditation Badges */}
            <div className="space-y-2">
              <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Accredited By
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center px-2 py-1 rounded-md bg-gray-800 text-xs font-medium text-gray-300 border border-gray-700">
                  ISO/IEC 17021
                </span>
                <span className="inline-flex items-center px-2 py-1 rounded-md bg-gray-800 text-xs font-medium text-gray-300 border border-gray-700">
                  ISO/IEC 17020
                </span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={link.action}
                    className="text-gray-300 hover:text-white text-sm transition-colors duration-200 hover:translate-x-1 transform"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6">Our Services</h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.name}>
                  <a
                    href={service.href}
                    className="text-gray-300 hover:text-white text-sm transition-colors duration-200 hover:translate-x-1 transform block"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Certifications */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6">Contact Info</h3>
            <div className="space-y-4 mb-8">
              <div className="flex items-start space-x-3">
                <svg className="w-5 h-5 text-gray-400 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2 5a2 2 0 012-2h1.28a2 2 0 011.9 1.368l.6 1.8a2 2 0 01-.45 2.02l-1.02 1.02a16 16 0 006.58 6.58l1.02-1.02a2 2 0 012.02-.45l1.8.6A2 2 0 0121 18.72V20a2 2 0 01-2 2h-1C9.82 22 2 14.18 2 5z" />
                </svg>
                <div>
                  <a href="tel:+923306963582" className="text-gray-300 hover:text-white text-sm transition-colors">
                    +92 330 6963582
                  </a>
                  <div className="text-xs text-gray-500">24/7 Helpline</div>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <svg className="w-5 h-5 text-gray-400 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 7l9 6 9-6M5 6h14a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2z" />
                </svg>
                <div>
                  <a href="mailto:info@icqc.org" className="text-gray-300 hover:text-white text-sm transition-colors">
                    info@icqc.org
                  </a>
                  <div className="text-xs text-gray-500">Email Support</div>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <svg className="w-5 h-5 text-gray-400 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 12.414a4 4 0 10-5.657 5.657l4.243 4.243a8 8 0 1011.314-11.314z" />
                </svg>
                <div>
                  <span className="text-gray-300 text-sm">Karachi, Pakistan</span>
                  <div className="text-xs text-gray-500">Head Office</div>
                </div>
              </div>
            </div>

            {/* Standards */}
            <div>
              <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
                Standards We Follow
              </h4>
              <div className="space-y-1">
                {certifications.map((cert, index) => (
                  <div key={index} className="text-xs text-gray-400">
                    {cert}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Certificate Verification CTA Strip */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <h4 className="text-lg font-semibold text-white mb-2">
                Need to Verify a Certificate?
              </h4>
              <p className="text-gray-400 text-sm">
                Instantly verify any ICQC certificate through our secure portal
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => handleSectionClick('verification')}
                className="px-6 py-3 bg-gray-800 hover:bg-gray-700 text-white font-semibold rounded-lg transition-colors duration-200 border border-gray-700"
              >
                Learn How
              </button>
              <Link
                href="/verification"
                className="px-6 py-3 text-white font-semibold rounded-lg transition-all duration-300 hover:scale-[1.02] text-center"
                style={{ backgroundColor: primary }}
              >
                Verify Now
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6">
              <p className="text-gray-400 text-sm">
                © {new Date().getFullYear()} Industrial Compliance Quality Certifications (ICQC). All rights reserved.
              </p>
            </div>
            
            <div className="flex items-center space-x-6">
              <Link href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                Terms of Service
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
          
          {/* Social links or additional info */}
          <div className="mt-4 pt-4 border-t border-gray-800">
            <div className="flex flex-col md:flex-row items-center justify-between space-y-2 md:space-y-0">
              <p className="text-xs text-gray-500">
                Internationally accredited certification body serving quality assurance needs globally
              </p>
              <div className="flex items-center space-x-4">
                <span className="text-xs text-gray-500">Trusted by 500+ companies worldwide</span>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  <span className="text-xs text-gray-500">Services Available 24/7</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}