'use client';

import React, { useState } from 'react';
import colorPalette from '../../colors.json';

const colors = colorPalette as { [key: string]: string };

interface ServiceItem {
  id: string;
  title: string;
  content: string;
  icon?: React.ReactNode;
  stats?: { label: string; value: string }[];
  accentColor: string;
}

interface HorizontalServicesAccordionProps {
  items: ServiceItem[];
}

const HorizontalServicesAccordion: React.FC<HorizontalServicesAccordionProps> = ({ items }) => {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const handleMouseEnter = (cardId: string) => {
    setHoveredCard(cardId);
  };

  const handleMouseLeave = () => {
    setHoveredCard(null);
  };

  return (
    <div className="flex h-[500px] gap-4 w-full">
      {items.map((item, index) => {
        const isHovered = hoveredCard === item.id;
        const isAnyHovered = hoveredCard !== null;
        
        return (
          <div
            key={item.id}
            className="relative cursor-pointer overflow-hidden rounded-2xl shadow-lg"
            onMouseEnter={() => handleMouseEnter(item.id)}
            onMouseLeave={handleMouseLeave}
            style={{
              width: isHovered ? '60%' : isAnyHovered ? '12%' : '20%',
              backgroundColor: isHovered ? colors.hero_bg : 'white',
              transform: 'translateZ(0)', // Force GPU acceleration
              transition: 'width 0.5s ease-in-out, background-color 0.3s ease',
              willChange: 'width, background-color'
            }}
          >
            {/* Collapsed State - Vertical Label */}
            <div 
              className="absolute inset-0 flex flex-col items-center justify-center p-4 space-y-6 transition-opacity duration-300"
              style={{ opacity: isHovered ? 0 : 1, pointerEvents: isHovered ? 'none' : 'auto' }}
            >
              <div 
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ 
                  backgroundColor: `${item.accentColor}15`,
                  color: item.accentColor
                }}
              >
                {item.icon}
              </div>
              
              <div className="flex-1 flex items-center justify-center">
                <h3 
                  className="text-xl font-bold whitespace-nowrap select-none"
                  style={{ 
                    color: colors.primary,
                    transform: 'rotate(-90deg)',
                    transformOrigin: 'center'
                  }}
                >
                  {item.title}
                </h3>
              </div>
              
              <div 
                className="text-sm font-semibold opacity-60"
                style={{ color: item.accentColor }}
              >
                0{index + 1}
              </div>
            </div>
            
            {/* Expanded State - Full Content */}
            <div 
              className="absolute inset-0 p-8 flex flex-col justify-between transition-opacity duration-300"
              style={{ opacity: isHovered ? 1 : 0, pointerEvents: isHovered ? 'auto' : 'none' }}
            >
              {/* Header */}
              <div>
                <div className="flex items-center justify-between mb-8">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center bg-white/10 backdrop-blur">
                    <div className="text-white text-2xl">
                      {item.icon}
                    </div>
                  </div>
                  <div className="text-5xl font-bold text-white/20">
                    0{index + 1}
                  </div>
                </div>
                
                <h3 className="text-3xl font-bold mb-6 text-white leading-tight">
                  {item.title}
                </h3>
                
                <p className="text-blue-100 text-lg leading-relaxed mb-8">
                  {item.content}
                </p>
              </div>
              
              {/* CTA Button */}
              <button className="w-full py-4 rounded-xl font-semibold bg-white/20 backdrop-blur text-white hover:bg-white/30 transition-all duration-200 flex items-center justify-center space-x-3 border border-white/30">
                <span>Learn More</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default HorizontalServicesAccordion;