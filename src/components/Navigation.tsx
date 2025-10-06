'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import colorPalette from '../../colors.json';

const colors = colorPalette as { [key: string]: string };

const Navigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const router = useRouter();

  const navItems = [
    { name: 'Home', href: '#home', isSection: true },
    { name: 'About', href: '#about', isSection: true },
    { name: 'Services', href: '#services', isSection: true },
    { name: 'Verification', href: '#verification', isSection: true },
    { name: 'Contact', href: '#contact', isSection: true },
  ];

  // Handle scroll effect for navbar background
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const threshold = window.innerHeight * 0.95; // 95vh
      setIsScrolled(scrollPosition > threshold);
    };

    window.addEventListener('scroll', handleScroll);
    
    // Check initial scroll position
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleNavClick = (item: typeof navItems[0]) => {
    if (item.isSection) {
      // Check if we're on home page
      if (window.location.pathname !== '/') {
        // Navigate to home page with hash
        router.push('/' + item.href);
      } else {
        // Smooth scroll to section
        const element = document.querySelector(item.href);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    } else {
      // Regular navigation
      router.push(item.href);
    }
  };

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50">
        {/* Thin top highlight bar */}
        <div className="h-0.5" style={{ backgroundColor: colors.hero_bg || '#2563eb' }}></div>
        {/* Navbar with conditional background */}
        <nav 
          className={`py-4 transition-all duration-300 ${
            isScrolled 
              ? 'backdrop-blur-lg shadow-lg' 
              : 'bg-transparent'
          }`}
          style={{
            backgroundColor: isScrolled ? '#051229' : 'transparent'
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              {/* Brand */}
              <Link href="/" className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-full border border-white/40 flex items-center justify-center">
                  <span className="text-white text-xl font-bold">I</span>
                </div>
                <div className="leading-tight">
                  <div className="text-white text-sm font-semibold">ICQC</div>
                  <div className="text-white/70 text-[11px]">Certificate Validators</div>
                </div>
              </Link>

              {/* Center links */}
              <div className="hidden lg:flex items-center space-x-8">
                {navItems.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => handleNavClick(item)}
                    className="group text-white/90 hover:text-white relative text-xs tracking-wider font-semibold"
                  >
                    {item.name}
                    <span className="absolute -bottom-2 left-0 h-[2px] w-0 bg-white/80 group-hover:w-full transition-all duration-300"></span>
                  </button>
                ))}
              </div>

              {/* Right actions */}
              <div className="hidden md:flex items-center space-x-8">
                <a href="tel:+923306963582" aria-label="Call ICQC" className="flex items-center space-x-3 text-white/90 hover:text-white">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2 5a2 2 0 012-2h1.28a2 2 0 011.9 1.368l.6 1.8a2 2 0 01-.45 2.02l-1.02 1.02a16 16 0 006.58 6.58l1.02-1.02a2 2 0 012.02-.45l1.8.6A2 2 0 0121 18.72V20a2 2 0 01-2 2h-1C9.82 22 2 14.18 2 5z" />
                  </svg>
                  <div className="leading-tight">
                    <div className="text-white text-sm font-semibold">+92 330 6963582</div>
                    <div className="text-white/70 text-[11px]">24 x 7 helpline</div>
                  </div>
                </a>
                <Link href="/contact" className="flex items-center space-x-2 text-white/90 hover:text-white text-xs font-semibold">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M18 10c0 3-6 8-6 8s-6-5-6-8a6 6 0 1112 0z" />
                  </svg>
                  <span>Get In Touch</span>
                </Link>
              </div>

              {/* Mobile menu button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden inline-flex items-center justify-center p-2 rounded-md text-white/90 hover:text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
              >
                <span className="sr-only">Open main menu</span>
                {!isMobileMenuOpen ? (
                  <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                ) : (
                  <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </nav>
      </div>

      {/* Mobile dropdown */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed top-[56px] left-0 right-0 z-40 px-4">
          <div className="bg-white/95 backdrop-blur-lg shadow-xl rounded-2xl border border-gray-200/50 p-4">
            <div className="space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => {
                    handleNavClick(item);
                    setIsMobileMenuOpen(false);
                  }}
                  className="block w-full text-left px-4 py-3 text-base font-medium rounded-lg hover:bg-gray-100 transition-colors text-gray-700"
                >
                  {item.name}
                </button>
              ))}
              <div className="flex items-center justify-between pt-2">
                <a href="tel:+923306963582" className="flex items-center space-x-2 text-gray-700 hover:text-gray-900">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2 5a2 2 0 012-2h1.28a2 2 0 011.9 1.368l.6 1.8a2 2 0 01-.45 2.02l-1.02 1.02a16 16 0 006.58 6.58l1.02-1.02a2 2 0 012.02-.45l1.8.6A2 2 0 0121 18.72V20a2 2 0 01-2 2h-1C9.82 22 2 14.18 2 5z" />
                  </svg>
                  <span className="text-sm font-medium">+92 330 6963582</span>
                </a>
                <Link href="/contact" className="text-sm font-semibold" style={{ color: colors.hero_bg || '#2563eb' }}>
                  Get In Touch
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navigation;
