'use client';

import React, { useState, useEffect } from 'react';
import colorPalette from '../../colors.json';

const colors = colorPalette as { [key: string]: string };

interface CarouselItem {
  id: string;
  title: string;
  description: string;
  value?: string;
  image?: string;
  icon?: React.ReactNode;
  category?: string;
}

interface CarouselProps {
  items: CarouselItem[];
  autoPlay?: boolean;
  autoPlayInterval?: number;
  showDots?: boolean;
  showArrows?: boolean;
}

const Carousel: React.FC<CarouselProps> = ({ 
  items, 
  autoPlay = true, 
  autoPlayInterval = 4000,
  showDots = true,
  showArrows = true 
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (autoPlay && items.length > 1) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % items.length);
      }, autoPlayInterval);
      
      return () => clearInterval(interval);
    }
  }, [autoPlay, autoPlayInterval, items.length]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % items.length);
  };

  if (!items.length) return null;

  return (
    <div className="relative">
      {/* Main Carousel Container */}
      <div className="relative overflow-hidden rounded-3xl">
        <div 
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {items.map((item) => (
            <div key={item.id} className="w-full flex-shrink-0">
              <div className="bg-white p-12 min-h-[400px] flex items-center justify-between">
                <div className="flex-1 pr-8">
                  {item.category && (
                    <div className="inline-block px-4 py-2 rounded-full mb-4" style={{ backgroundColor: colors.accent + '15' }}>
                      <span className="text-sm font-semibold" style={{ color: colors.accent }}>
                        {item.category}
                      </span>
                    </div>
                  )}
                  
                  <h3 className="text-3xl lg:text-4xl font-bold mb-6" style={{ color: colors.primary }}>
                    {item.title}
                  </h3>
                  
                  <p className="text-lg leading-relaxed mb-8" style={{ color: colors.secondary }}>
                    {item.description}
                  </p>
                  
                  {item.value && (
                    <div className="flex items-center space-x-4">
                      <div className="text-4xl font-bold" style={{ color: colors.success }}>
                        {item.value}
                      </div>
                      <div className="w-16 h-1 rounded-full" style={{ backgroundColor: colors.success }}></div>
                    </div>
                  )}
                </div>
                
                <div className="flex-shrink-0">
                  {item.icon && (
                    <div 
                      className="w-32 h-32 rounded-3xl flex items-center justify-center shadow-xl"
                      style={{ backgroundColor: colors.primary + '10' }}
                    >
                      <div className="text-6xl" style={{ color: colors.primary }}>
                        {item.icon}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Arrows */}
      {showArrows && items.length > 1 && (
        <>
          <button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
            style={{ backgroundColor: colors.background, color: colors.primary }}
          >
            <svg className="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
            style={{ backgroundColor: colors.background, color: colors.primary }}
          >
            <svg className="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </>
      )}

      {/* Dots Indicator */}
      {showDots && items.length > 1 && (
        <div className="flex justify-center space-x-3 mt-8">
          {items.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className="w-3 h-3 rounded-full transition-all duration-300"
              style={{
                backgroundColor: index === currentIndex ? colors.primary : colors.neutral + '40',
                transform: index === currentIndex ? 'scale(1.3)' : 'scale(1)'
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Carousel;
