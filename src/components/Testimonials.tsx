import React, { useState } from 'react';
import { useContent } from './ContentContext';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

interface TestimonialsProps {
  language: 'tr' | 'en' | 'ar';
}

export function Testimonials({ language }: TestimonialsProps) {
  const { content } = useContent();
  const data = content.testimonials;
  const [currentIndex, setCurrentIndex] = useState(0);

  const getTitle = () => {
    if (language === 'ar') return data.titleAr;
    if (language === 'en') return data.titleEn;
    return data.title;
  };

  const activeItems = data.items.filter(item => item.active);

  if (activeItems.length === 0) return null;

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % activeItems.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + activeItems.length) % activeItems.length);
  };

  const currentItem = activeItems[currentIndex];

  return (
    <section className="py-20 bg-black" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 200px' }}>
        <h2 className="text-4xl font-bold text-center mb-16" style={{ color: '#FDF8CF' }}>
          {getTitle()}
        </h2>

        <div className="relative max-w-4xl mx-auto">
          {/* Testimonial Card */}
          <div
            className="bg-gray-900 rounded-2xl p-12 border border-gray-800 relative"
            style={{
              borderColor: 'rgba(253, 248, 207, 0.2)',
              boxShadow: '0 8px 30px rgba(0, 0, 0, 0.4)'
            }}
          >
            {/* Quote Icon */}
            <div className="absolute top-8 left-8 opacity-20">
              <Quote size={60} style={{ color: '#FDF8CF' }} />
            </div>

            {/* Content */}
            <div className="relative z-10 text-center">
              <p className="text-gray-300 text-lg leading-relaxed mb-6 italic">
                "{language === 'ar' ? currentItem.descriptionAr : language === 'en' ? currentItem.descriptionEn : currentItem.description}"
              </p>
              
              <div className="mt-8">
                <p className="font-bold text-xl" style={{ color: '#FDF8CF' }}>
                  {language === 'ar' ? currentItem.titleAr : language === 'en' ? currentItem.titleEn : currentItem.title}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          {activeItems.length > 1 && (
            <>
              <button
                onClick={prevSlide}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-110"
                style={{
                  background: 'linear-gradient(135deg, #FDF8CF 0%, #D4C89D 100%)',
                  color: '#000'
                }}
              >
                <ChevronLeft size={24} />
              </button>

              <button
                onClick={nextSlide}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-110"
                style={{
                  background: 'linear-gradient(135deg, #FDF8CF 0%, #D4C89D 100%)',
                  color: '#000'
                }}
              >
                <ChevronRight size={24} />
              </button>
            </>
          )}

          {/* Indicators */}
          {activeItems.length > 1 && (
            <div className="flex justify-center gap-2 mt-8">
              {activeItems.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className="w-2 h-2 rounded-full transition-all"
                  style={{
                    backgroundColor: index === currentIndex ? '#FDF8CF' : '#444',
                    width: index === currentIndex ? '24px' : '8px'
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
