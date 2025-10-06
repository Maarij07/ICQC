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

interface VerticalServicesAccordionProps {
  items: ServiceItem[];
}

const VerticalServicesAccordion: React.FC<VerticalServicesAccordionProps> = ({ items }) => {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  return (
    <div className="grid lg:grid-cols-5 md:grid-cols-3 grid-cols-1 gap-8">
      {items.map((item, index) => {
        const isHovered = hoveredCard === item.id;
        
        return (
          <div
            key={item.id}
            className={`relative group cursor-pointer transition-all duration-500 transform ${
              isHovered ? 'scale-105' : 'hover:scale-102'
            }`}
            onMouseEnter={() => setHoveredCard(item.id)}
            onMouseLeave={() => setHoveredCard(null)}
            style={{
              animationDelay: `${index * 100}ms`,
              animation: 'fadeInUp 0.6s ease-out forwards'
            }}
          >
            {/* Main Card */}
            <div className={`relative bg-white rounded-3xl p-8 h-full shadow-lg transition-all duration-500 overflow-hidden ${
              isHovered ? 'shadow-2xl' : 'shadow-lg hover:shadow-xl'
            }`}>
              
              {/* Content */}
              <div className="relative z-10">
                {/* Icon Section */}
                <div className="flex flex-col items-center text-center mb-6">
                  <div 
                    className={`w-20 h-20 rounded-2xl flex items-center justify-center transition-all duration-500 mb-4 ${
                      isHovered ? 'scale-110' : ''
                    }`}
                    style={{ 
                      backgroundColor: `${item.accentColor}15`,
                      color: item.accentColor
                    }}
                  >
                    {item.icon}
                  </div>
                  
                  {/* Service Number */}
                  <div className={`text-sm font-semibold mb-2 opacity-60 transition-all duration-500`} style={{ 
                    color: item.accentColor 
                  }}>
                    SERVICE {String(index + 1).padStart(2, '0')}
                  </div>
                </div>
                
                {/* Service Title */}
                <div className="text-center mb-6">
                  <h3 
                    className="text-xl font-bold leading-tight"
                    style={{ color: colors.primary }}
                  >
                    {item.title}
                  </h3>
                </div>
                
                {/* Expandable Content */}
                <div 
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    isHovered ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  {/* Description */}
                  <div className="border-t pt-6 mb-6" style={{ borderColor: colors.neutral + '20' }}>
                    <p className="text-sm leading-relaxed mb-4" style={{ color: colors.secondary }}>
                      {item.content}
                    </p>
                    
                    {/* Stats */}
                    {item.stats && (
                      <div className="space-y-3">
                        {item.stats.map((stat, statIndex) => (
                          <div key={statIndex} className="flex justify-between items-center p-2 rounded-lg" style={{ 
                            backgroundColor: colors.surface 
                          }}>
                            <div className="text-xs font-medium" style={{ color: colors.secondary }}>
                              {stat.label}
                            </div>
                            <div className="text-sm font-bold" style={{ color: item.accentColor }}>
                              {stat.value}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                    
                    {/* CTA Button */}
                    <div className="mt-6">
                      <button 
                        className="w-full py-3 rounded-xl font-semibold text-sm transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2" 
                        style={{
                          backgroundColor: `${item.accentColor}10`,
                          color: item.accentColor,
                          border: `1px solid ${item.accentColor}20`
                        }}
                      >
                        <span>Learn More</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
                
                {/* Professional Action Icon */}
                <div className="flex items-center justify-center mt-4">
                  <div 
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isHovered ? 'rotate-90' : ''
                    }`} 
                    style={{
                      backgroundColor: `${item.accentColor}10`,
                      border: `1px solid ${item.accentColor}20`
                    }}
                  >
                    <svg 
                      className="w-4 h-4 transition-transform duration-300" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                      style={{ color: item.accentColor }}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Professional Corner Indicators */}
            <div className={`absolute top-4 right-4 w-3 h-3 rounded-full transition-all duration-500 ${
              isHovered ? 'scale-150 opacity-100' : 'scale-100 opacity-40'
            }`} style={{ backgroundColor: item.accentColor }} />
            
            <div className={`absolute bottom-4 left-4 w-2 h-2 rounded-full transition-all duration-700 ${
              isHovered ? 'scale-125 opacity-100' : 'scale-100 opacity-30'
            }`} style={{ backgroundColor: item.accentColor }} />
          </div>
        );
      })}
    </div>
  );
};

export default VerticalServicesAccordion;