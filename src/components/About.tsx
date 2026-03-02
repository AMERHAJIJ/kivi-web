import React from 'react';
import { Target, Eye, Globe, Compass, Globe2, Shield, Award, Users } from 'lucide-react';
import { useContent } from './ContentContext';

interface AboutProps {
  language: 'tr' | 'en' | 'ar';
}

export function About({ language }: AboutProps) {
  const { content } = useContent();

  const getText = (tr: string, en: string, ar: string) => {
    if (language === 'ar') return ar;
    if (language === 'en') return en;
    return tr;
  };

  return (
    <div className="bg-black">
      {/* Page Header */}
      <section className="relative bg-gradient-to-br from-black via-gray-900 to-black py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'repeating-linear-gradient(45deg, #FDF8CF 0px, #FDF8CF 1px, transparent 1px, transparent 30px)',
          }}></div>
        </div>
        
        <div className="container mx-auto px-4 text-center relative">
          <h1 className="text-5xl md:text-6xl font-bold text-[#FDF8CF] mb-6 tracking-tight">
            {getText(content.about.title, content.about.titleEn, content.about.titleAr)}
          </h1>
          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-[#FDF8CF] to-transparent mx-auto mb-8"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            {getText(content.about.overview, content.about.overviewEn, content.about.overviewAr)}
          </p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-black relative">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle, #FDF8CF 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }}></div>
        </div>
        
        <div className="container mx-auto px-4 relative">
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Vision */}
            <div className="bg-gradient-to-br from-gray-900 to-black border-2 border-[#FDF8CF]/20 rounded-3xl p-10 hover:border-[#FDF8CF]/40 transition-all shadow-2xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-[#FDF8CF] to-[#E5D9A6] rounded-2xl flex items-center justify-center shadow-xl">
                  <Target className="text-black" size={32} />
                </div>
                <h2 className="text-3xl font-bold text-[#FDF8CF] tracking-tight">
                  {getText(content.about.vision.title, content.about.vision.titleEn, content.about.vision.titleAr)}
                </h2>
              </div>
              <p className="text-gray-300 text-lg leading-relaxed">
                {getText(content.about.vision.content, content.about.vision.contentEn, content.about.vision.contentAr)}
              </p>
            </div>

            {/* Mission */}
            <div className="bg-gradient-to-br from-gray-900 to-black border-2 border-[#FDF8CF]/20 rounded-3xl p-10 hover:border-[#FDF8CF]/40 transition-all shadow-2xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-[#FDF8CF] to-[#E5D9A6] rounded-2xl flex items-center justify-center shadow-xl">
                  <Compass className="text-black" size={32} />
                </div>
                <h2 className="text-3xl font-bold text-[#FDF8CF] tracking-tight">
                  {getText(content.about.mission.title, content.about.mission.titleEn, content.about.mission.titleAr)}
                </h2>
              </div>
              <p className="text-gray-300 text-lg leading-relaxed">
                {getText(content.about.mission.content, content.about.mission.contentEn, content.about.mission.contentAr)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900 relative">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-gray-900 to-black border-2 border-[#FDF8CF]/20 rounded-3xl p-12 shadow-2xl">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 bg-gradient-to-br from-[#FDF8CF] to-[#E5D9A6] rounded-2xl flex items-center justify-center shadow-xl">
                  <Globe2 className="text-black" size={32} />
                </div>
                <h2 className="text-3xl font-bold text-[#FDF8CF] tracking-tight">
                  {getText(content.about.markets.title, content.about.markets.titleEn, content.about.markets.titleAr)}
                </h2>
              </div>
              <p className="text-gray-300 text-lg leading-relaxed">
                {getText(content.about.markets.content, content.about.markets.contentEn, content.about.markets.contentAr)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'repeating-linear-gradient(45deg, #FDF8CF 0px, #FDF8CF 1px, transparent 1px, transparent 20px)',
          }}></div>
        </div>
        
        <div className="container mx-auto px-4 relative">
          <h2 className="text-4xl font-bold text-[#FDF8CF] text-center mb-4 tracking-tight">
            {getText('Değerlerimiz', 'Our Values', 'قيمنا')}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#FDF8CF] to-transparent mx-auto mb-16"></div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-[#FDF8CF] to-[#E5D9A6] rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl group-hover:shadow-[#FDF8CF]/50 transition-all group-hover:scale-110">
                <Shield className="text-black" size={36} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-[#FDF8CF] transition-colors">
                {getText('Güvenilirlik', 'Reliability', 'الموثوقية')}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {getText(
                  'Müşterilerimize karşı her zaman dürüst ve şeffaf olmak',
                  'Always being honest and transparent with our customers',
                  'أن نكون دائماً صادقين وشفافين مع عملائنا'
                )}
              </p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-[#FDF8CF] to-[#E5D9A6] rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl group-hover:shadow-[#FDF8CF]/50 transition-all group-hover:scale-110">
                <Award className="text-black" size={36} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-[#FDF8CF] transition-colors">
                {getText('Kalite', 'Quality', 'الجودة')}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {getText(
                  'Her süreçte mükemmelliği hedeflemek',
                  'Aiming for excellence in every process',
                  'السعي للتميز في كل عملية'
                )}
              </p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-[#FDF8CF] to-[#E5D9A6] rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl group-hover:shadow-[#FDF8CF]/50 transition-all group-hover:scale-110">
                <Users className="text-black" size={36} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-[#FDF8CF] transition-colors">
                {getText('Müşteri Odaklı', 'Customer Focused', 'التركيز على العملاء')}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {getText(
                  'Müşteri memnuniyetini her şeyin üstünde tutmak',
                  'Putting customer satisfaction above everything',
                  'وضع رضا العملاء فوق كل شيء'
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle, #FDF8CF 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}></div>
        </div>
        
        <div className="container mx-auto px-4 text-center relative">
          <div className="max-w-3xl mx-auto bg-gradient-to-br from-gray-900 to-black border-2 border-[#FDF8CF]/30 rounded-3xl p-12 shadow-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-[#FDF8CF] mb-6 tracking-tight">
              {getText(
                'Bizimle Çalışmaya Başlayın',
                'Start Working With Us',
                'ابدأ العمل م��نا'
              )}
            </h2>
            <p className="text-gray-300 mb-8 text-lg leading-relaxed">
              {getText(
                'Uluslararası ticaret hedeflerinize ulaşmak için bugün iletişime geçin',
                'Contact us today to reach your international trade goals',
                'اتصل بنا اليوم للوصول إلى أهداف التجارة الدولية الخاصة بك'
              )}
            </p>
            <a
              href="#contact"
              className="inline-block bg-[#FDF8CF] text-black px-10 py-4 rounded-lg font-bold text-lg hover:bg-[#E5D9A6] transition-all shadow-xl hover:shadow-[#FDF8CF]/30 hover:scale-105 transform"
            >
              {getText('İletişime Geçin', 'Get In Touch', 'تواصل معنا')}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}