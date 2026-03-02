import React, { useState } from 'react';
import { Package, ChevronLeft, ChevronRight, ArrowLeft } from 'lucide-react';

interface ServiceImportProps {
  language: 'tr' | 'en' | 'ar';
}

export function ServiceImport({ language }: ServiceImportProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const getText = (tr: string, en: string, ar: string) => {
    if (language === 'ar') return ar;
    if (language === 'en') return en;
    return tr;
  };

  const services = [
    {
      name: "Çin'den Türkiye'ye İthalat",
      nameEn: 'Import from China to Turkey',
      nameAr: 'الاستيراد من الصين إلى تركيا',
      description: 'Müşterilerimiz adına Çin\'den kapsamlı ithalat hizmetleri',
      descriptionEn: 'Comprehensive import services from China on behalf of our customers',
      descriptionAr: 'خدمات استيراد شاملة من الصين نيابة عن عملائنا',
      image: 'https://images.unsplash.com/photo-1611224111800-0eaf3e53aa45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaGlwcGluZyUyMHBvcnQlMjBjb250YWluZXJzJTIwY2FyZ298ZW58MXx8fHwxNzY5NDk5Mzg0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      features: [
        { tr: 'Güvenilir tedarikçi bulma ve değerlendirme', en: 'Finding and evaluating reliable suppliers', ar: 'إيجاد وتقييم موردين موثوقين' },
        { tr: 'Fiyat pazarlığı ve sipariş yönetimi', en: 'Price negotiation and order management', ar: 'التفاوض على الأسعار وإدارة الطلبات' },
        { tr: 'Kalite kontrol ve ürün denetimi', en: 'Quality control and product inspection', ar: 'مراقبة الجودة وفحص المنتجات' },
        { tr: 'Uluslararası nakliye koordinasyonu', en: 'International shipping coordination', ar: 'تنسيق الشحن الدولي' }
      ]
    },
    {
      name: 'E-ticaret ve Toptan Ürün Tedariği',
      nameEn: 'E-commerce & Wholesale Product Supply',
      nameAr: 'توريد منتجات التجارة الإلكترونية والجملة',
      description: 'Online satış ve toptan satış için ürün temin ve tedarik',
      descriptionEn: 'Product procurement and supply for online and wholesale sales',
      descriptionAr: 'شراء وتوريد المنتجات للمبيعات الإلكترونية وبالجملة',
      image: 'https://images.unsplash.com/photo-1740914994657-f1cdffdc418e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXJlaG91c2UlMjBwYWNrYWdpbmclMjBsb2dpc3RpY3N8ZW58MXx8fHwxNzY5NTg1Nzg5fDA&ixlib=rb-4.1.0&q=80&w=1080',
      features: [
        { tr: 'Trend ürün araştırması ve tedariki', en: 'Trending product research and procurement', ar: 'البحث عن المنتجات الرائجة وشرائها' },
        { tr: 'Toplu sipariş ve stok yönetimi', en: 'Bulk ordering and inventory management', ar: 'الطلب بالجملة وإدارة المخزون' },
        { tr: 'Özel etiket ve paketleme hizmetleri', en: 'Private label and packaging services', ar: 'خدمات العلامات الخاصة والتعبئة' },
        { tr: 'Dropshipping çözümleri', en: 'Dropshipping solutions', ar: 'حلول الدروبشيبينغ' }
      ]
    },
    {
      name: 'Fabrikalar İçin Hammadde Tedariği',
      nameEn: 'Raw Material Supply for Factories',
      nameAr: 'توريد المواد الخام للمصانع',
      description: 'Üretim süreçleri için kaliteli hammadde tedarik zinciri',
      descriptionEn: 'Quality raw material supply chain for production processes',
      descriptionAr: 'سلسلة توريد مواد خام عالية الجودة لعمليات الإنتاج',
      image: 'https://images.unsplash.com/photo-1764046155508-de958b4eccec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyYXclMjBtYXRlcmlhbHMlMjBpbmR1c3RyaWFsfGVufDF8fHx8MTc2OTUwMTUyMXww&ixlib=rb-4.1.0&q=80&w=1080',
      features: [
        { tr: 'Tekstil, plastik, metal hammaddeler', en: 'Textile, plastic, metal raw materials', ar: 'مواد خام نسيجية وبلاستيكية ومعدنية' },
        { tr: 'Kimyasal ve endüstriyel malzemeler', en: 'Chemical and industrial materials', ar: 'مواد كيميائية وصناعية' },
        { tr: 'Kalite sertifikaları ve test raporları', en: 'Quality certificates and test reports', ar: 'شهادات الجودة وتقارير الاختبار' },
        { tr: 'Düzenli tedarik ve zamanında teslimat', en: 'Regular supply and timely delivery', ar: 'التوريد المنتظم والتسليم في الوقت المحدد' }
      ]
    },
    {
      name: 'Endüstriyel Makine Tedariği',
      nameEn: 'Industrial Machinery Supply',
      nameAr: 'توريد الآلات الصناعية',
      description: 'Üretim ve sanayi sektörü için makine ve ekipman temini',
      descriptionEn: 'Machinery and equipment procurement for production and industrial sectors',
      descriptionAr: 'شراء الآلات والمعدات لقطاعات الإنتاج والصناعة',
      image: 'https://images.unsplash.com/photo-1761519609252-3b868e540398?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwbWFjaGluZXJ5JTIwZmFjdG9yeXxlbnwxfHx8fDE3Njk1ODU3OTB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      features: [
        { tr: 'Üretim makineleri ve ekipmanları', en: 'Production machines and equipment', ar: 'آلات ومعدات الإنتاج' },
        { tr: 'Fabrika kurulumu ve otomasyon', en: 'Factory setup and automation', ar: 'إعداد المصنع والأتمتة' },
        { tr: 'Teknik destek ve yedek parça temini', en: 'Technical support and spare parts supply', ar: 'الدعم الفني وتوريد قطع الغيار' },
        { tr: 'Montaj ve devreye alma hizmetleri', en: 'Installation and commissioning services', ar: 'خدمات التركيب والتشغيل' }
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
                <Package className="text-black" size={64} />
              </div>
            </div>

            <div className="flex-1 text-center md:text-left">
              <h1 className="text-5xl md:text-6xl font-bold text-[#FDF8CF] mb-6 tracking-tight">
                {getText('İthalat & Tedarik', 'Import & Supply', 'الاستيراد والتوريد')}
              </h1>
              <p className="text-2xl text-gray-300 leading-relaxed">
                {getText(
                  'Çin\'den Türkiye\'ye güvenilir ithalat ve tedarik çözümleri',
                  'Reliable import and supply solutions from China to Turkey',
                  'حلول استيراد وتوريد موثوقة من الصين إلى تركيا'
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
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-900">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto bg-gradient-to-br from-gray-900 to-black border-2 border-[#FDF8CF]/30 rounded-3xl p-12 shadow-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-[#FDF8CF] mb-6 tracking-tight">
              {getText(
                'İthalat & Tedarik Hizmetlerimiz Hakkında Bilgi Alın',
                'Get Information About Our Import & Supply Services',
                'احصل على معلومات حول خدمات الاستيراد والتوريد'
              )}
            </h2>
            <p className="text-gray-300 mb-8 text-lg">
              {getText(
                'Çin\'den güvenilir ithalat için bizimle iletişime geçin',
                'Contact us for reliable import from China',
                'اتصل بنا للحصول على استيراد موثوق من الصين'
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
