import React, { useState } from 'react';
import { ShoppingCart, ChevronLeft, ChevronRight, ArrowLeft } from 'lucide-react';

interface ServiceEcommerceProps {
  language: 'tr' | 'en' | 'ar';
}

export function ServiceEcommerce({ language }: ServiceEcommerceProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const getText = (tr: string, en: string, ar: string) => {
    if (language === 'ar') return ar;
    if (language === 'en') return en;
    return tr;
  };

  const services = [
    {
      name: 'E-ticaret Çözümleri',
      nameEn: 'E-commerce Solutions',
      nameAr: 'حلول التجارة الإلكترونية',
      description: 'Çin ve Türkiye pazarları için entegre e-ticaret çözümleri',
      descriptionEn: 'Integrated e-commerce solutions for China and Turkey markets',
      descriptionAr: 'حلول التجارة الإلكترونية المتكاملة لأسواق الصين وتركيا',
      image: 'https://images.unsplash.com/photo-1612703769284-0103b1e5ef70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBzdG9yZSUyMGRhc2hib2FyZCUyMGVjb21tZXJjZXxlbnwxfHx8fDE3Njk1ODU3NDN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      features: [
        { tr: 'Platform entegrasyonu (Taobao, Tmall, Alibaba)', en: 'Platform integration (Taobao, Tmall, Alibaba)', ar: 'تكامل المنصات (تاوباو، تيمول، علي بابا)' },
        { tr: 'Ürün listeleme ve yönetimi', en: 'Product listing and management', ar: 'إدراج وإدارة المنتجات' },
        { tr: 'Stok ve envanter kontrolü', en: 'Stock and inventory control', ar: 'التحكم في المخزون والمخزون' },
        { tr: 'Sipariş takip sistemleri', en: 'Order tracking systems', ar: 'أنظمة تتبع الطلبات' }
      ]
    },
    {
      name: 'Online Mağaza Kurulumu',
      nameEn: 'Online Store Setup',
      nameAr: 'إعداد المتجر الإلكتروني',
      description: 'Profesyonel online satış kanalları oluşturma ve optimizasyon',
      descriptionEn: 'Creating and optimizing professional online sales channels',
      descriptionAr: 'إنشاء وتحسين قنوات المبيعات الإلكترونية الاحترافية',
      image: 'https://images.unsplash.com/photo-1612703769284-0103b1e5ef70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBzdG9yZSUyMGRhc2hib2FyZCUyMGVjb21tZXJjZXxlbnwxfHx8fDE3Njk1ODU3NDN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      features: [
        { tr: 'E-ticaret sitesi tasarımı', en: 'E-commerce website design', ar: 'تصميم موقع التجارة الإلكترونية' },
        { tr: 'Ödeme sistemi entegrasyonu', en: 'Payment system integration', ar: 'تكامل نظام الدفع' },
        { tr: 'Mobil uyumlu arayüz', en: 'Mobile-responsive interface', ar: 'واجهة متجاوبة مع الأجهزة المحمولة' },
        { tr: 'SEO optimizasyonu', en: 'SEO optimization', ar: 'تحسين محركات البحث' }
      ]
    },
    {
      name: 'Dijital Pazarlama',
      nameEn: 'Digital Marketing',
      nameAr: 'التسويق الرقمي',
      description: 'Hedef kitleye ulaşmak için kapsamlı dijital pazarlama stratejileri',
      descriptionEn: 'Comprehensive digital marketing strategies to reach target audience',
      descriptionAr: 'استراتيجيات تسويق رقمي شاملة للوصول إلى الجمهور المستهدف',
      image: 'https://images.unsplash.com/photo-1599658880436-c61792e70672?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbWFya2V0aW5nJTIwYW5hbHl0aWNzfGVufDF8fHx8MTc2OTQ4MDA2MHww&ixlib=rb-4.1.0&q=80&w=1080',
      features: [
        { tr: 'Google Ads ve sosyal medya reklamları', en: 'Google Ads and social media advertising', ar: 'إعلانات جوجل ووسائل التواصل الاجتماعي' },
        { tr: 'E-posta pazarlama kampanyaları', en: 'Email marketing campaigns', ar: 'حملات التسويق عبر البريد الإلكتروني' },
        { tr: 'İçerik pazarlama stratejileri', en: 'Content marketing strategies', ar: 'استراتيجيات تسويق المحتوى' },
        { tr: 'Performans analizi ve raporlama', en: 'Performance analysis and reporting', ar: 'تحليل الأداء وإعداد التقارير' }
      ]
    },
    {
      name: 'Sosyal Medya Yönetimi',
      nameEn: 'Social Media Management',
      nameAr: 'إدارة وسائل التواصل الاجتماعي',
      description: 'Marka bilinirliğini artırmak için sosyal medya stratejileri',
      descriptionEn: 'Social media strategies to increase brand awareness',
      descriptionAr: 'استراتيجيات وسائل التواصل الاجتماعي لزيادة الوعي بالعلامة التجارية',
      image: 'https://images.unsplash.com/photo-1572814392266-1620040c58be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NpYWwlMjBtZWRpYSUyMGNvbnRlbnQlMjBjcmVhdGlvbnxlbnwxfHx8fDE3Njk0ODcwNDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      features: [
        { tr: 'İçerik planlama ve üretimi', en: 'Content planning and production', ar: 'تخطيط وإنتاج المحتوى' },
        { tr: 'Topluluk yönetimi', en: 'Community management', ar: 'إدارة المجتمع' },
        { tr: 'Influencer işbirlikleri', en: 'Influencer collaborations', ar: 'تعاونات المؤثرين' },
        { tr: 'Sosyal medya reklamları', en: 'Social media advertising', ar: 'الإعلان على وسائل التواصل الاجتماعي' }
      ]
    },
    {
      name: 'Ürün Fotoğrafçılığı & Medya',
      nameEn: 'Product Photography & Media',
      nameAr: 'تصوير المنتجات والإعلام',
      description: 'Profesyonel ürün görselleştirme ve içerik üretimi',
      descriptionEn: 'Professional product visualization and content production',
      descriptionAr: 'تصور احترافي للمنتجات وإنتاج المحتوى',
      image: 'https://images.unsplash.com/photo-1682078234868-412ec5566118?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9kdWN0JTIwcGhvdG9ncmFwaHklMjBzdHVkaW98ZW58MXx8fHwxNzY5NDc4MjcyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      features: [
        { tr: 'Ürün fotoğraf çekimi', en: 'Product photography', ar: 'تصوير المنتجات' },
        { tr: 'Video prodüksiyon', en: 'Video production', ar: 'إنتاج الفيديو' },
        { tr: 'Grafik tasarım', en: 'Graphic design', ar: 'التصميم الجرافيكي' },
        { tr: '360° ürün görselleri', en: '360° product images', ar: 'صور المنتجات بزاوية 360 درجة' }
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
          {/* Back Button */}
          <a
            href="#services"
            className="inline-flex items-center gap-2 text-[#FDF8CF] hover:text-[#E5D9A6] transition-colors mb-8 group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">{getText('Hizmetlere Dön', 'Back to Services', 'العودة إلى الخدمات')}</span>
          </a>

          <div className="flex flex-col md:flex-row items-center gap-12">
            {/* Icon and Title */}
            <div className="flex-shrink-0">
              <div className="w-32 h-32 bg-gradient-to-br from-[#FDF8CF] to-[#E5D9A6] rounded-3xl flex items-center justify-center shadow-2xl">
                <ShoppingCart className="text-black" size={64} />
              </div>
            </div>

            {/* Text Content */}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-5xl md:text-6xl font-bold text-[#FDF8CF] mb-6 tracking-tight">
                {getText('E-Ticaret & Medya', 'E-Commerce & Media', 'التجارة الإلكترونية والإعلام')}
              </h1>
              <p className="text-2xl text-gray-300 leading-relaxed">
                {getText(
                  'Dijital ticaret ve medya çözümleri ile markanızı büyütün',
                  'Grow your brand with digital commerce and media solutions',
                  'نمِّ علامتك التجارية بحلول التجارة الرقمية والإعلام'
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

          {/* Slider Container */}
          <div className="relative max-w-6xl mx-auto">
            {/* Main Slide */}
            <div className="bg-gradient-to-br from-gray-900 to-black border-2 border-[#FDF8CF]/30 rounded-3xl overflow-hidden shadow-2xl">
              <div className="grid md:grid-cols-2">
                {/* Image */}
                <div className="relative h-96 md:h-auto">
                  <img
                    src={currentService.image}
                    alt={getText(currentService.name, currentService.nameEn, currentService.nameAr)}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                </div>

                {/* Content */}
                <div className="p-10 md:p-12 flex flex-col justify-center">
                  <h3 className="text-3xl md:text-4xl font-bold text-[#FDF8CF] mb-6 tracking-tight">
                    {getText(currentService.name, currentService.nameEn, currentService.nameAr)}
                  </h3>
                  <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                    {getText(currentService.description, currentService.descriptionEn, currentService.descriptionAr)}
                  </p>

                  {/* Features List */}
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

            {/* Navigation Arrows */}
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

            {/* Slide Indicators */}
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
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-900">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto bg-gradient-to-br from-gray-900 to-black border-2 border-[#FDF8CF]/30 rounded-3xl p-12 shadow-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-[#FDF8CF] mb-6 tracking-tight">
              {getText(
                'E-Ticaret & Medya Hizmetlerimiz Hakkında Bilgi Alın',
                'Get Information About Our E-Commerce & Media Services',
                'احصل على معلومات حول خدمات التجارة الإلكترونية والإعلام'
              )}
            </h2>
            <p className="text-gray-300 mb-8 text-lg">
              {getText(
                'Dijital dünyada markanızı büyütmek için bizimle iletişime geçin',
                'Contact us to grow your brand in the digital world',
                'اتصل بنا لتنمية علامتك التجارية في العالم الرقمي'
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