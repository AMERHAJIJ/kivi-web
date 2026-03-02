import React from 'react';
import { useContent } from './ContentContext';

interface HowWeWorkProps {
  language: 'tr' | 'en' | 'ar';
}

export function HowWeWork({ language }: HowWeWorkProps) {
  const { content } = useContent();
  const data = content.howWeWork;

  const getTitle = () => {
    if (language === 'ar') return data.titleAr;
    if (language === 'en') return data.titleEn;
    return data.title;
  };

  const activeSteps = data.steps.filter(step => step.active);

  if (activeSteps.length === 0) return null;

  return (
    <section className="py-20 bg-black" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 200px' }}>
        <h2 className="text-4xl font-bold text-center mb-16" style={{ color: '#FDF8CF' }}>
          {getTitle()}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {activeSteps.map((step, index) => (
            <div
              key={step.id}
              className="relative group"
            >
              {/* Step Number Circle */}
              <div className="flex items-center justify-center mb-6">
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center text-3xl font-bold transition-all duration-300 group-hover:scale-110"
                  style={{
                    background: 'linear-gradient(135deg, #FDF8CF 0%, #D4C89D 100%)',
                    color: '#000',
                    boxShadow: '0 4px 20px rgba(253, 248, 207, 0.3)'
                  }}
                >
                  {step.number}
                </div>
              </div>

              {/* Step Content */}
              <div className="text-center">
                <h3 className="text-xl font-bold mb-3" style={{ color: '#FDF8CF' }}>
                  {language === 'ar' ? step.titleAr : language === 'en' ? step.titleEn : step.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {language === 'ar' ? step.descriptionAr : language === 'en' ? step.descriptionEn : step.description}
                </p>
              </div>

              {/* Connector Line (except for last item) */}
              {index < activeSteps.length - 1 && (
                <div
                  className="hidden lg:block absolute top-10 left-full w-full h-0.5 bg-gradient-to-r from-gray-700 to-gray-800"
                  style={{ transform: 'translateX(-50%)' }}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
