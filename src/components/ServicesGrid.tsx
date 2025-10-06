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
  gradient: string;
  accentColor: string;
}

interface ServicesGridProps {
  items: ServiceItem[];
}

type CSSVars = React.CSSProperties & { ['--tw-ring-color']?: string };

const ServicesGrid: React.FC<ServicesGridProps> = ({ items }) => {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  return (
    <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-8">
      {items.map((item, index) => {
        const isHovered = hoveredCard === item.id;
        
        return (
          <div
            key={item.id}
            className={`relative group cursor-pointer transition-all duration-500 transform ${
              isHovered ? 'scale-105 z-10' : 'hover:scale-102'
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
              
              {/* Background Overlay */}
              <div 
                className={`absolute inset-0 opacity-0 transition-opacity duration-500 ${
                  isHovered ? 'opacity-5' : ''
                }`}
                style={{ backgroundColor: item.accentColor }}
              />
              
              {/* Animated Border */}
              <div className={`absolute inset-0 rounded-3xl transition-all duration-500 ${
                isHovered ? 'ring-2 ring-offset-2' : ''
              }`} style={{ ['--tw-ring-color']: item.accentColor } as CSSVars} />
              
              {/* Content */}
              <div className="relative z-10">
                {/* Icon Section */}
                <div className="flex items-center justify-between mb-6">
                  <div 
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-500 ${
                      isHovered ? 'scale-110 rotate-3' : ''
                    }`}
                    style={{ 
                      backgroundColor: isHovered ? item.accentColor : `${item.accentColor}15`,
                      color: isHovered ? 'white' : item.accentColor
                    }}
                  >
                    {item.icon}
                  </div>
                  
                  {/* Service Number */}
                  <div className={`text-6xl font-bold opacity-10 transition-all duration-500 ${
                    isHovered ? 'opacity-20 scale-110' : ''
                  }`} style={{ color: item.accentColor }}>
                    0{index + 1}
                  </div>
                </div>
                
                {/* Title */}
                <h3 className={`text-2xl font-bold mb-4 transition-colors duration-300 ${
                  isHovered ? 'text-white' : ''
                }`} style={{ 
                  color: isHovered ? 'white' : colors.primary 
                }}>
                  {item.title}
                </h3>
                
                {/* Description */}
                <p className={`text-lg leading-relaxed mb-6 transition-colors duration-300 ${
                  isHovered ? 'text-white/90' : ''
                }`} style={{ 
                  color: isHovered ? 'white' : colors.secondary 
                }}>
                  {item.content}
                </p>
                
                {/* Stats Grid */}
                {item.stats && (
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    {item.stats.map((stat, statIndex) => (
                      <div key={statIndex} className={`text-center p-3 rounded-xl transition-all duration-300 ${
                        isHovered ? 'bg-white/10 backdrop-blur' : ''
                      }`} style={{ 
                        backgroundColor: !isHovered ? colors.surface : undefined 
                      }}>
                        <div className={`text-xl font-bold mb-1 transition-colors duration-300`} style={{ 
                          color: isHovered ? 'white' : item.accentColor 
                        }}>
                          {stat.value}
                        </div>
                        <div className={`text-xs font-medium transition-colors duration-300`} style={{ 
                          color: isHovered ? 'white/80' : colors.secondary 
                        }}>
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                
                {/* CTA Button */}
                <div className="flex items-center justify-between">
                  <button className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform ${
                    isHovered ? 'bg-white text-gray-900 scale-105' : 'hover:scale-105'
                  }`} style={{
                    backgroundColor: !isHovered ? `${item.accentColor}15` : undefined,
                    color: !isHovered ? item.accentColor : undefined
                  }}>
                    Learn More
                  </button>
                  
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                    isHovered ? 'bg-white/20 rotate-45' : ''
                  }`} style={{
                    backgroundColor: !isHovered ? `${item.accentColor}10` : undefined
                  }}>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{
                      color: isHovered ? 'white' : item.accentColor
                    }}>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </div>
              
              {/* Animated Background for Hover */}
              <div 
                className={`absolute inset-0 transition-opacity duration-500 ${
                  isHovered ? 'opacity-100' : 'opacity-0'
                }`}
                style={{ backgroundColor: item.accentColor }}
              />
            </div>
            
            {/* Floating Elements */}
            <div className={`absolute -top-2 -right-2 w-6 h-6 rounded-full transition-all duration-500 ${
              isHovered ? 'scale-150 opacity-100' : 'scale-100 opacity-60'
            }`} style={{ backgroundColor: item.accentColor }} />
            
            <div className={`absolute -bottom-2 -left-2 w-4 h-4 rounded-full transition-all duration-700 ${
              isHovered ? 'scale-125 opacity-100' : 'scale-100 opacity-40'
            }`} style={{ backgroundColor: item.accentColor }} />
          </div>
        );
      })}
    </div>
  );
};

export default ServicesGrid;