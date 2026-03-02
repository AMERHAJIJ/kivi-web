import React from 'react';
import { ShoppingCart, Package, Truck, FileText, ArrowRight } from 'lucide-react';
import { useContent } from './ContentContext';

const iconMap = {
  ShoppingCart: ShoppingCart,
  Package: Package,
  Truck: Truck,
  FileText: FileText
};

interface ServicesProps {
  language: 'tr' | 'en' | 'ar';
}

export function Services({ language }: ServicesProps) {
  const { content } = useContent();

  const getText = (tr: string, en: string, ar: string) => {
    if (language === 'ar') return ar;
    if (language === 'en') return en;
    return tr;
  };

  const serviceLinks = [
    { id: 'ecommerce', route: '#service-ecommerce' },
    { id: 'import', route: '#service-import' },
    { id: 'logistics', route: '#service-logistics' },
    { id: 'consulting', route: '#service-consulting' }
  ];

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
            {getText(content.services.title, content.services.titleEn, content.services.titleAr)}
          </h1>
          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-[#FDF8CF] to-transparent mx-auto mb-8"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            {getText(content.services.subtitle, content.services.subtitleEn, content.services.subtitleAr)}
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-black relative">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle, #FDF8CF 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }}></div>
        </div>
        
        <div className="container mx-auto px-4 relative">
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {content.services.categories.map((category, index) => {
              const IconComponent = iconMap[category.icon as keyof typeof iconMap] || Package;
              const link = serviceLinks[index];

              return (
                <a
                  key={category.id}
                  href={link.route}
                  className="group block"
                >
                  <div className="bg-gradient-to-br from-gray-900 to-black border-2 border-[#FDF8CF]/20 rounded-3xl p-10 hover:border-[#FDF8CF]/60 transition-all duration-300 h-full shadow-2xl hover:shadow-[#FDF8CF]/30 hover:transform hover:scale-[1.03] hover:-translate-y-2">
                    <div className="flex flex-col items-center text-center">
                      {/* Icon */}
                      <div className="w-24 h-24 bg-gradient-to-br from-[#FDF8CF] to-[#E5D9A6] rounded-2xl flex items-center justify-center mb-8 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                        <IconComponent className="text-black" size={48} />
                      </div>

                      {/* Title */}
                      <h2 className="text-3xl font-bold text-white mb-4 group-hover:text-[#FDF8CF] transition-colors duration-300 tracking-tight">
                        {getText(category.title, category.titleEn, category.titleAr)}
                      </h2>

                      {/* Description */}
                      <p className="text-gray-400 text-lg leading-relaxed mb-6 group-hover:text-gray-300 transition-colors duration-300">
                        {getText(category.description, category.descriptionEn, category.descriptionAr)}
                      </p>

                      {/* Service Count */}
                      <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#FDF8CF]/10 border border-[#FDF8CF]/30 rounded-full mb-6 group-hover:bg-[#FDF8CF]/20 group-hover:border-[#FDF8CF]/50 transition-all duration-300">
                        <span className="text-[#FDF8CF] font-semibold text-sm">
                          {category.services.length} {getText('Hizmet', 'Services', 'خدمات')}
                        </span>
                      </div>

                      {/* View Details Button */}
                      <div className="flex items-center gap-2 text-[#FDF8CF] font-bold group-hover:gap-4 transition-all duration-300">
                        <span>{getText('Detayları Görüntüle', 'View Details', 'عرض التفاصيل')}</span>
                        <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
                      </div>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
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
                'Hizmetlerimiz Hakkında Daha Fazla Bilgi Almak İster misiniz?',
                'Would You Like More Information About Our Services?',
                'هل ترغب في الحصول على مزيد من المعلومات حول خدماتنا؟'
              )}
            </h2>
            <p className="text-gray-300 mb-8 text-lg leading-relaxed">
              {getText(
                'Uzman ekibimiz, ihtiyaçlarınıza özel çözümler sunmak için hazır',
                'Our expert team is ready to provide customized solutions for your needs',
                'فريقنا من الخبراء جاهز لتقديم حلول مخصصة لاحتياجاتك'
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