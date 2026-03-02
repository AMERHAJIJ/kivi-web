import React from 'react';
import { useContent } from './ContentContext';
import * as Icons from 'lucide-react';

interface WhyChooseKiviProps {
  language: 'tr' | 'en' | 'ar';
}

export function WhyChooseKivi({ language }: WhyChooseKiviProps) {
  const { content } = useContent();
  const data = content.whyChooseKivi;

  const getTitle = () => {
    if (language === 'ar') return data.titleAr;
    if (language === 'en') return data.titleEn;
    return data.title;
  };

  const activeItems = data.items.filter(item => item.active);

  if (activeItems.length === 0) return null;

  const getIcon = (iconName: string) => {
    const IconComponent = (Icons as any)[iconName] || Icons.Star;
    return <IconComponent size={40} />;
  };

  return (
    <section className="py-20 bg-gray-950" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 200px' }}>
        <h2 className="text-4xl font-bold text-center mb-16" style={{ color: '#FDF8CF' }}>
          {getTitle()}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {activeItems.map((item) => (
            <div
              key={item.id}
              className="bg-gray-900 rounded-2xl p-8 border border-gray-800 hover:border-opacity-60 transition-all duration-300 group hover:shadow-xl"
              style={{
                borderColor: 'rgba(253, 248, 207, 0.1)',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
              }}
            >
              <div
                className="mb-6 transition-transform duration-300 group-hover:scale-110"
                style={{ color: '#FDF8CF' }}
              >
                {getIcon(item.icon)}
              </div>

              <h3 className="text-xl font-bold mb-3" style={{ color: '#FDF8CF' }}>
                {language === 'ar' ? item.titleAr : language === 'en' ? item.titleEn : item.title}
              </h3>

              <p className="text-gray-400 text-sm leading-relaxed">
                {language === 'ar' ? item.descriptionAr : language === 'en' ? item.descriptionEn : item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
