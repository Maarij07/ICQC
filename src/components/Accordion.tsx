'use client';

import React, { useState } from 'react';
import colorPalette from '../../colors.json';

const colors = colorPalette as { [key: string]: string };

interface AccordionItem {
  id: string;
  title: string;
  content: string;
  icon?: React.ReactNode;
  stats?: { label: string; value: string }[];
}

interface AccordionProps {
  items: AccordionItem[];
  allowMultiple?: boolean;
}

const Accordion: React.FC<AccordionProps> = ({ items, allowMultiple = false }) => {
  const [openItems, setOpenItems] = useState<string[]>([items[0]?.id || '']);

  const toggleItem = (itemId: string) => {
    if (allowMultiple) {
      setOpenItems(prev => 
        prev.includes(itemId) 
          ? prev.filter(id => id !== itemId)
          : [...prev, itemId]
      );
    } else {
      setOpenItems(prev => 
        prev.includes(itemId) ? [] : [itemId]
      );
    }
  };

  return (
    <div className="space-y-4">
      {items.map((item) => {
        const isOpen = openItems.includes(item.id);
        
        return (
          <div key={item.id} className="bg-white rounded-2xl shadow-lg border border-gray-50 overflow-hidden">
            <button
              onClick={() => toggleItem(item.id)}
              className="w-full p-8 text-left flex items-center justify-between hover:bg-gray-50 transition-all duration-300"
            >
              <div className="flex items-center space-x-6">
                {item.icon && (
                  <div 
                    className="w-16 h-16 rounded-xl flex items-center justify-center transition-transform duration-300"
                    style={{ 
                      backgroundColor: colors.primary + '15',
                      color: colors.primary,
                      transform: isOpen ? 'scale(1.1)' : 'scale(1)'
                    }}
                  >
                    {item.icon}
                  </div>
                )}
                <div>
                  <h3 className="text-2xl font-bold mb-2" style={{ color: colors.primary }}>
                    {item.title}
                  </h3>
                  <p className="text-sm" style={{ color: colors.secondary }}>
                    Click to {isOpen ? 'collapse' : 'expand'} details
                  </p>
                </div>
              </div>
              
              <div 
                className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300"
                style={{ 
                  backgroundColor: colors.primary + '10',
                  transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)'
                }}
              >
                <svg 
                  className="w-5 h-5" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                  style={{ color: colors.primary }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </button>
            
            <div 
              className="overflow-hidden transition-all duration-500 ease-in-out"
              style={{ 
                maxHeight: isOpen ? '1000px' : '0px',
                opacity: isOpen ? 1 : 0
              }}
            >
              <div className="p-8 pt-0 border-t border-gray-100">
                <p className="text-lg leading-relaxed mb-6" style={{ color: colors.secondary }}>
                  {item.content}
                </p>
                
                {item.stats && (
                  <div className="grid md:grid-cols-3 gap-6">
                    {item.stats.map((stat, index) => (
                      <div key={index} className="text-center p-4 rounded-xl" style={{ backgroundColor: colors.surface }}>
                        <div className="text-2xl font-bold mb-2" style={{ color: colors.primary }}>
                          {stat.value}
                        </div>
                        <div className="text-sm font-medium" style={{ color: colors.secondary }}>
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Accordion;