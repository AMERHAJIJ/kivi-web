import React, { useState } from 'react';
import { Truck, ChevronLeft, ChevronRight, ArrowLeft } from 'lucide-react';

interface ServiceLogisticsProps {
  language: 'tr' | 'en' | 'ar';
}

export function ServiceLogistics({ language }: ServiceLogisticsProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const getText = (tr: string, en: string, ar: string) => {
    if (language === 'ar') return ar;
    if (language === 'en') return en;
    return tr;
  };

  const services = [
    {
      name: 'Kapıdan Kapıya Kargo',
      nameEn: 'Door-to-Door Shipping',
      nameAr: 'الشحن من الباب إلى الباب',
      description: 'Çin\'den Türkiye\'ye eksiksiz kapıdan kapıya teslimat hizmeti',
      descriptionEn: 'Complete door-to-door delivery service from China to Turkey',
      descriptionAr: 'خدمة توصيل كاملة من الباب إلى الباب من الصين إلى تركيا',
      image: 'https://images.unsplash.com/photo-1657664042448-c955b411d9d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWxpdmVyeSUyMHRydWNrJTIwbG9naXN0aWNzfGVufDF8fHx8MTc2OTQ5OTQ4M3ww&ixlib=rb-4.1.0&q=80&w=1080',
      features: [
        { tr: 'Hava kargo ile hızlı teslimat', en: 'Fast delivery by air cargo', ar: 'التسليم السريع عن طريق الشحن الجوي' },
        { tr: 'Deniz yolu ile ekonomik nakliye', en: 'Economical shipping by sea', ar: 'الشحن الاقتصادي عن طريق البحر' },
        { tr: 'Kara yolu kombine taşımacılık', en: 'Combined road transportation', ar: 'النقل البري المشترك' },
        { tr: 'Kapsamlı sigorta seçenekleri', en: 'Comprehensive insurance options', ar: 'خيارات تأمين شاملة' },
        { tr: 'Gerçek zamanlı gönderi takibi', en: 'Real-time shipment tracking', ar: 'تتبع الشحنات في الوقت الفعلي' },
        { tr: 'Gümrük işlemleri dahil hizmet', en: 'Service including customs clearance', ar: 'الخدمة تشمل التخليص الجمركي' },
        { tr: 'Depolama ve dağıtım hizmetleri', en: 'Warehousing and distribution services', ar: 'خدمات التخزين والتوزيع' },
        { tr: 'Özel paketleme ve etiketleme', en: 'Custom packaging and labeling', ar: 'التعبئة والتغليف والتوسيم المخصص' }
      ]
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % services.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + services.length) % services.length);
  };

  const currentService = services[currentSlide];

  return (
    <div className="bg-black min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-black via-gray-900 to-black py-24 overflow-hidden border-b border-[#FDF8CF]/20">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'repeating-linear-gradient(45deg, #FDF8CF 0px, #FDF8CF 1px, transparent 1px, transparent 30px)',
          }}></div>
        </div>
        
        <div className="container mx-auto px-4 relative">
          <a
            href="#services"
            className="inline-flex items-center gap-2 text-[#FDF8CF] hover:text-[#E5D9A6] transition-colors mb-8 group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">{getText('Hizmetlere Dön', 'Back to Services', 'العودة إلى الخدمات')}</span>
          </a>

          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-shrink-0">
              <div className="w-32 h-32 bg-gradient-to-br from-[#FDF8CF] to-[#E5D9A6] rounded-3xl flex items-center justify-center shadow-2xl">
                <Truck className="text-black" size={64} />
              </div>
            </div>

            <div className="flex-1 text-center md:text-left">
              <h1 className="text-5xl md:text-6xl font-bold text-[#FDF8CF] mb-6 tracking-tight">
                {getText('Lojistik & Kargo', 'Logistics & Shipping', 'الخدمات اللوجستية والشحن')}
              </h1>
              <p className="text-2xl text-gray-300 leading-relaxed">
                {getText(
                  'Çin\'den Türkiye\'ye hızlı ve güvenli lojistik hizmetleri',
                  'Fast and secure logistics services from China to Turkey',
                  'خدمات لوجستية سريعة وآمنة من الصين إلى تركيا'
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Slider Section */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">
              {getText('Hizmetlerimiz', 'Our Services', 'خدماتنا')}
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#FDF8CF] to-transparent mx-auto"></div>
          </div>

          <div className="relative max-w-6xl mx-auto">
            <div className="bg-gradient-to-br from-gray-900 to-black border-2 border-[#FDF8CF]/30 rounded-3xl overflow-hidden shadow-2xl">
              <div className="grid md:grid-cols-2">
                <div className="relative h-96 md:h-auto">
                  <img
                    src={currentService.image}
                    alt={getText(currentService.name, currentService.nameEn, currentService.nameAr)}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                </div>

                <div className="p-10 md:p-12 flex flex-col justify-center">
                  <h3 className="text-3xl md:text-4xl font-bold text-[#FDF8CF] mb-6 tracking-tight">
                    {getText(currentService.name, currentService.nameEn, currentService.nameAr)}
                  </h3>
                  <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                    {getText(currentService.description, currentService.descriptionEn, currentService.descriptionAr)}
                  </p>

                  <div className="space-y-4">
                    {currentService.features.map((feature, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-[#FDF8CF] rounded-full mt-2 flex-shrink-0"></div>
                        <p className="text-gray-400">
                          {getText(feature.tr, feature.en, feature.ar)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {services.length > 1 && (
              <>
                <button
                  onClick={prevSlide}
                  className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 w-14 h-14 bg-gradient-to-br from-[#FDF8CF] to-[#E5D9A6] rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform text-black"
                  aria-label="Previous slide"
                >
                  <ChevronLeft size={28} />
                </button>
                <button
                  onClick={nextSlide}
                  className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 w-14 h-14 bg-gradient-to-br from-[#FDF8CF] to-[#E5D9A6] rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform text-black"
                  aria-label="Next slide"
                >
                  <ChevronRight size={28} />
                </button>

                <div className="flex justify-center gap-3 mt-10">
                  {services.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className={`transition-all ${
                        currentSlide === index
                          ? 'w-12 h-3 bg-[#FDF8CF]'
                          : 'w-3 h-3 bg-[#FDF8CF]/30 hover:bg-[#FDF8CF]/50'
                      } rounded-full`}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-900">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto bg-gradient-to-br from-gray-900 to-black border-2 border-[#FDF8CF]/30 rounded-3xl p-12 shadow-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-[#FDF8CF] mb-6 tracking-tight">
              {getText(
                'Lojistik & Kargo Hizmetlerimiz Hakkında Bilgi Alın',
                'Get Information About Our Logistics & Shipping Services',
                'احصل على معلومات حول خدمات الخدمات اللوجستية والشحن'
              )}
            </h2>
            <p className="text-gray-300 mb-8 text-lg">
              {getText(
                'Güvenli ve hızlı lojistik çözümleri için bizimle iletişime geçin',
                'Contact us for safe and fast logistics solutions',
                'اتصل بنا للحصول على حلول لوجستية آمنة وسريعة'
              )}
            </p>
            <a
              href="#contact"
              className="inline-block bg-[#FDF8CF] text-black px-10 py-4 rounded-lg font-bold text-lg hover:bg-[#E5D9A6] transition-all shadow-xl hover:scale-105 transform"
            >
              {getText('İletişime Geçin', 'Get In Touch', 'تواصل معنا')}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
