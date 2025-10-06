'use client';

import React, { useState } from 'react';
import colorPalette from '../../colors.json';

const colors = colorPalette as { [key: string]: string };

const items = [
  { title: 'CERTIFICATION', subtitle: 'ISO Standards & Audits', icon: 'cert' },
  { title: 'INSPECTION', subtitle: 'Third-party inspections', icon: 'inspect' },
  { title: 'CALIBRATION', subtitle: 'In-house & on-site', icon: 'calibrate' },
  { title: 'TRAININGS', subtitle: 'CQI-IRCA approved', icon: 'train', highlight: true },
  { title: 'PRE-SHIPMENT', subtitle: 'Quality checks', icon: 'shipment' },
];

function Icon({ name, className }: { name: string; className?: string }) {
  switch (name) {
    case 'cert':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="8" r="4"/>
          <path d="M8 14l-2 6 4-2 4 2-2-6"/>
        </svg>
      );
    case 'inspect':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="10" cy="10" r="5"/>
          <path d="M21 21l-5.5-5.5"/>
        </svg>
      );
    case 'calibrate':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M4 7h10M4 12h16M4 17h8"/>
          <circle cx="12" cy="7" r="2"/>
          <circle cx="8" cy="17" r="2"/>
          <circle cx="18" cy="12" r="2"/>
        </svg>
      );
    case 'train':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M3 10l9-5 9 5-9 5-9-5z"/>
          <path d="M7 12v5l5-3 5 3v-5"/>
        </svg>
      );
    case 'shipment':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M3 9l9-5 9 5-9 5-9-5z"/>
          <path d="M3 9v6l9 5 9-5V9"/>
          <path d="M12 14V8"/>
        </svg>
      );
    default:
      return null;
  }
}

export default function FiveServiceCards() {
  const primary = colors.hero_bg || '#2563eb';
  const [hovered, setHovered] = useState<number | null>(null);
  const defaultActiveIndex = (() => {
    const i = items.findIndex((it) => !!it.highlight);
    return i === -1 ? 0 : i;
  })();
  const activeIndex = hovered === null ? defaultActiveIndex : hovered;

  return (
    <div className="mx-auto w-full max-w-6xl">
      <div className="relative rounded-2xl shadow-2xl border border-gray-200/60 bg-white/95 overflow-hidden pb-6 md:pb-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 md:gap-0">
          {items.map((item, idx) => {
            const isActive = hovered === idx || (hovered === null && !!item.highlight);
            return (
              <div
                key={item.title}
                onMouseEnter={() => setHovered(idx)}
                onMouseLeave={() => setHovered(null)}
                className={[
                  'relative cursor-pointer flex flex-col items-center justify-center',
                  'h-40 sm:h-48 md:h-56 px-3 sm:px-4 md:px-6 text-center',
                  'transition-all duration-300',
                  'md:rounded-none rounded-lg',
                  isActive
                    ? 'text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-50',
                  // Desktop borders
                  idx !== items.length - 1 && idx !== activeIndex - 1 && idx !== activeIndex ? 'md:border-r border-gray-200' : '',
                  // Mobile: span full width for 5th card on small screens
                  idx === items.length - 1 ? 'col-span-2 sm:col-span-1' : '',
                ].join(' ')}
                style={isActive ? { backgroundColor: primary } : {}}
              >
                <Icon name={item.icon} className={isActive ? 'w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 text-white/95 mb-2 md:mb-3' : 'w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 text-gray-300 mb-2 md:mb-3'} />
                <div className={isActive ? 'text-xs sm:text-xs md:text-xs font-extrabold tracking-wider' : 'text-xs sm:text-xs md:text-xs font-extrabold tracking-wider text-blue-800'}>
                  {item.title}
                </div>
                <div className={isActive ? 'text-[10px] sm:text-[11px] opacity-90' : 'text-[10px] sm:text-[11px] text-gray-500'}>
                  {item.subtitle}
                </div>
                {isActive && (
                  <div className="absolute -bottom-4 left-1/2 -translate-x-1/2">
                    <button
                      className="w-9 h-9 rounded-full bg-white text-gray-800 flex items-center justify-center shadow-md hover:shadow-lg transition"
                      aria-label="Open details"
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8 5l8 7-8 7" />
                      </svg>
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
