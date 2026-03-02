import React, { useState } from 'react';
import { useContent } from './ContentContext';
import { ChevronDown } from 'lucide-react';

interface FAQProps {
  language: 'tr' | 'en' | 'ar';
}

export function FAQ({ language }: FAQProps) {
  const { content } = useContent();
  const data = content.faq;
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const getTitle = () => {
    if (language === 'ar') return data.titleAr;
    if (language === 'en') return data.titleEn;
    return data.title;
  };

  const activeItems = data.items.filter(item => item.active);

  if (activeItems.length === 0) return null;

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-gray-950" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 200px' }}>
        <h2 className="text-4xl font-bold text-center mb-16" style={{ color: '#FDF8CF' }}>
          {getTitle()}
        </h2>

        <div className="max-w-3xl mx-auto space-y-4">
          {activeItems.map((item, index) => (
            <div
              key={item.id}
              className="bg-gray-900 rounded-xl border border-gray-800 overflow-hidden transition-all duration-300 hover:shadow-lg"
              style={{
                borderColor: 'rgba(253, 248, 207, 0.1)',
                boxShadow: openIndex === index ? '0 4px 20px rgba(253, 248, 207, 0.1)' : '0 2px 10px rgba(0, 0, 0, 0.3)'
              }}
            >
              {/* Question */}
              <button
                onClick={() => toggleAccordion(index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left transition-colors hover:bg-gray-800"
              >
                <span className="font-semibold text-lg" style={{ color: '#FDF8CF' }}>
                  {language === 'ar' ? item.questionAr : language === 'en' ? item.questionEn : item.question}
                </span>
                <ChevronDown
                  size={24}
                  style={{ color: '#FDF8CF' }}
                  className={`transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`}
                />
              </button>

              {/* Answer */}
              <div
                className="overflow-hidden transition-all duration-300"
                style={{
                  maxHeight: openIndex === index ? '500px' : '0'
                }}
              >
                <div className="px-6 pb-5 pt-2">
                  <p className="text-gray-400 leading-relaxed">
                    {language === 'ar' ? item.answerAr : language === 'en' ? item.answerEn : item.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
