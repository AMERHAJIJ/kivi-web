import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface ContentData {
  site: {
    name: string;
    tagline: string;
    taglineEn: string;
    taglineAr: string;
  };
  home: {
    hero: {
      title: string;
      titleEn: string;
      titleAr: string;
      subtitle: string;
      subtitleEn: string;
      subtitleAr: string;
      ctaText: string;
      ctaTextEn: string;
      ctaTextAr: string;
      image: string;
    };
    intro: {
      title: string;
      titleEn: string;
      titleAr: string;
      description: string;
      descriptionEn: string;
      descriptionAr: string;
    };
    whyKivi: {
      title: string;
      titleEn: string;
      titleAr: string;
      items: Array<{
        title: string;
        titleEn: string;
        titleAr: string;
        description: string;
        descriptionEn: string;
        descriptionAr: string;
        icon: string;
      }>;
    };
  };
  about: {
    title: string;
    titleEn: string;
    titleAr: string;
    overview: string;
    overviewEn: string;
    overviewAr: string;
    vision: {
      title: string;
      titleEn: string;
      titleAr: string;
      content: string;
      contentEn: string;
      contentAr: string;
    };
    mission: {
      title: string;
      titleEn: string;
      titleAr: string;
      content: string;
      contentEn: string;
      contentAr: string;
    };
    markets: {
      title: string;
      titleEn: string;
      titleAr: string;
      content: string;
      contentEn: string;
      contentAr: string;
    };
    image: string;
  };
  services: {
    title: string;
    titleEn: string;
    titleAr: string;
    subtitle: string;
    subtitleEn: string;
    subtitleAr: string;
    categories: Array<{
      id: string;
      title: string;
      titleEn: string;
      titleAr: string;
      description: string;
      descriptionEn: string;
      descriptionAr: string;
      icon: string;
      services: Array<{
        name: string;
        nameEn: string;
        nameAr: string;
        description: string;
        descriptionEn: string;
        descriptionAr: string;
      }>;
      slides: Array<{
        id: string;
        title: string;
        titleEn: string;
        titleAr: string;
        description: string;
        descriptionEn: string;
        descriptionAr: string;
        image: string;
        active: boolean;
        features: Array<{
          tr: string;
          en: string;
          ar: string;
        }>;
      }>;
    }>;
  };
  contact: {
    title: string;
    titleEn: string;
    titleAr: string;
    subtitle: string;
    subtitleEn: string;
    subtitleAr: string;
    phone: string;
    email: string;
    whatsapp: string;
    address: string;
    addressEn: string;
    addressAr: string;
    mapEmbed: string;
    form: {
      enabled: boolean;
      nameLabel: string;
      nameLabelEn: string;
      nameLabelAr: string;
      emailLabel: string;
      emailLabelEn: string;
      emailLabelAr: string;
      messageLabel: string;
      messageLabelEn: string;
      messageLabelAr: string;
      submitText: string;
      submitTextEn: string;
      submitTextAr: string;
    };
  };
  footer: {
    description: string;
    descriptionEn: string;
    descriptionAr: string;
    copyright: string;
  };
  sections: {
    showWhyKivi: boolean;
    showContactForm: boolean;
    showMap: boolean;
  };
  howWeWork: {
    title: string;
    titleEn: string;
    titleAr: string;
    steps: Array<{
      id: string;
      number: number;
      title: string;
      titleEn: string;
      titleAr: string;
      description: string;
      descriptionEn: string;
      descriptionAr: string;
      active: boolean;
    }>;
  };
  whyChooseKivi: {
    title: string;
    titleEn: string;
    titleAr: string;
    items: Array<{
      id: string;
      title: string;
      titleEn: string;
      titleAr: string;
      description: string;
      descriptionEn: string;
      descriptionAr: string;
      icon: string;
      active: boolean;
    }>;
  };
  testimonials: {
    title: string;
    titleEn: string;
    titleAr: string;
    items: Array<{
      id: string;
      title: string;
      titleEn: string;
      titleAr: string;
      description: string;
      descriptionEn: string;
      descriptionAr: string;
      active: boolean;
    }>;
  };
  faq: {
    title: string;
    titleEn: string;
    titleAr: string;
    items: Array<{
      id: string;
      question: string;
      questionEn: string;
      questionAr: string;
      answer: string;
      answerEn: string;
      answerAr: string;
      active: boolean;
    }>;
  };
}

const defaultContent: ContentData = {
  site: {
    name: "KIVI",
    tagline: "Çin - Türkiye Ticaret Köprüsü",
    taglineEn: "China - Turkey Trade Bridge",
    taglineAr: "جسر التجارة الصين - تركيا"
  },
  home: {
    hero: {
      title: "Küresel Ticarette Güvenilir Ortağınız",
      titleEn: "Your Trusted Partner in Global Trade",
      titleAr: "شريكك الموثوق في التجارة العالمية",
      subtitle: "Çin ve Türkiye arasında e-ticaret, ithalat, lojistik ve danışmanlık hizmetleriyle işinizi büyütüyoruz",
      subtitleEn: "Expanding your business with e-commerce, import, logistics and consulting services between China and Turkey",
      subtitleAr: "نوسع أعمالك من خلال خدمات التجارة الإلكترونية والاستيراد والخدمات اللوجستية والاستشارات بين الصين وتركيا",
      ctaText: "Bize Ulaşın",
      ctaTextEn: "Contact Us",
      ctaTextAr: "اتصل بنا",
      image: ""
    },
    intro: {
      title: "KIVI Hakkında",
      titleEn: "About KIVI",
      titleAr: "حول KIVI",
      description: "KIVI, Çin ve Türkiye arasında köprü kuran, uluslararası ticaret ve lojistik alanında uzmanlaşmış profesyonel bir firmadır. E-ticaret, ithalat, kapıdan kapıya teslimat ve gümrük danışmanlığı konularında entegre çözümler sunuyoruz.",
      descriptionEn: "KIVI is a professional company specializing in international trade and logistics, bridging China and Turkey. We provide integrated solutions in e-commerce, import, door-to-door delivery, and customs consultancy.",
      descriptionAr: "KIVI هي شركة محترفة متخصصة في التجارة الدولية والخدمات اللوجستية، تربط بين الصين وتركيا. نقدم حلولاً متكاملة في التجارة الإلكترونية والاستيراد والتوصيل من الباب إلى الباب والاستشارات الجمركية."
    },
    whyKivi: {
      title: "Neden KIVI?",
      titleEn: "Why KIVI?",
      titleAr: "لماذا KIVI؟",
      items: [
        {
          title: "Deneyimli Ekip",
          titleEn: "Experienced Team",
          titleAr: "فريق ذو خبرة",
          description: "Uluslararası ticaret ve lojistik konusunda uzman kadromuz",
          descriptionEn: "Our expert staff in international trade and logistics",
          descriptionAr: "فريقنا الخبير في التجارة الدولية والخدمات اللوجستية",
          icon: "Users"
        },
        {
          title: "Güvenilir Hizmet",
          titleEn: "Reliable Service",
          titleAr: "خدمة موثوقة",
          description: "Şeffaf süreçler ve zamanında teslimat garantisi",
          descriptionEn: "Transparent processes and on-time delivery guarantee",
          descriptionAr: "عمليات شفافة وضمان التسليم في الوقت المحدد",
          icon: "Shield"
        },
        {
          title: "Rekabetçi Fiyatlar",
          titleEn: "Competitive Prices",
          titleAr: "أسعار تنافسية",
          description: "Kaliteden ödün vermeden en uygun maliyetli çözümler",
          descriptionEn: "Most cost-effective solutions without compromising quality",
          descriptionAr: "حلول فعالة من حيث التكلفة دون المساومة على الجودة",
          icon: "TrendingDown"
        },
        {
          title: "7/24 Destek",
          titleEn: "24/7 Support",
          titleAr: "دعم 24/7",
          description: "Her zaman yanınızdayız, ihtiyacınız olduğunda",
          descriptionEn: "We're always here when you need us",
          descriptionAr: "نحن دائماً هنا عندما تحتاجنا",
          icon: "Clock"
        }
      ]
    }
  },
  about: {
    title: "Hakkımızda",
    titleEn: "About Us",
    titleAr: "معلومات عنا",
    overview: "KIVI, Çin ve Türkiye pazarları arasında güçlü ticari bağlar kuran, yenilikçi ve müşteri odaklı bir uluslararası ticaret şirketidir. Yılların deneyimiyle, ithalat, ihracat, e-ticaret entegrasyonu ve lojistik çözümler konusunda sektörde öncü konumdayız.",
    overviewEn: "KIVI is an innovative and customer-focused international trade company establishing strong commercial ties between Chinese and Turkish markets. With years of experience, we are industry leaders in import, export, e-commerce integration, and logistics solutions.",
    overviewAr: "KIVI هي شركة تجارة دولية مبتكرة تركز على العملاء وتؤسس روابط تجارية قوية بين الأسواق الصينية والتركية. مع سنوات من الخبرة، نحن رواد الصناعة في الاستيراد والتصدير وتكامل التجارة الإلكترونية والحلول اللوجستية.",
    vision: {
      title: "Vizyonumuz",
      titleEn: "Our Vision",
      titleAr: "رؤيتنا",
      content: "Çin-Türkiye ticaret koridorunda en güvenilir ve yenilikçi lojistik ve ticaret çözümleri sağlayıcısı olmak, müşterilerimizin küresel pazarlarda sürdürülebilir büyümelerine katkıda bulunmak.",
      contentEn: "To be the most reliable and innovative provider of logistics and trade solutions in the China-Turkey trade corridor, contributing to our customers' sustainable growth in global markets.",
      contentAr: "أن نكون المزود الأكثر موثوقية وابتكاراً لحلول الخدمات اللوجستية والتجارية في ممر التجارة بين الصين وتركيا، والمساهمة في النمو المستدام لعملائنا في الأسواق العالمية."
    },
    mission: {
      title: "Misyonumuz",
      titleEn: "Our Mission",
      titleAr: "مهمتنا",
      content: "Müşterilerimize kaliteli, hızlı ve maliyet etkin ticaret ve lojistik hizmetleri sunarak, uluslararası ticarette karşılaştıkları zorlukları minimuma indirmek ve rekabet avantajı sağlamak.",
      contentEn: "To minimize challenges faced in international trade and provide competitive advantages by offering quality, fast, and cost-effective trade and logistics services to our customers.",
      contentAr: "تقليل التحديات التي يواجهها العملاء في التجارة الدولية وتوفير مزايا تنافسية من خلال تقديم خدمات تجارية ولوجستية عالية الجودة وسريعة وفعالة من حيث التكلفة."
    },
    markets: {
      title: "Faaliyet Alanlarımız",
      titleEn: "Our Service Areas",
      titleAr: "مجالات خدماتنا",
      content: "Çin'den Türkiye'ye ithalat, Türkiye'den Çin'e ihracat, her iki ülkede e-ticaret platformlarıyla entegrasyon, gümrük işlemleri, depolama ve dağıtım hizmetleri konularında faaliyet gösteriyoruz.",
      contentEn: "We operate in import from China to Turkey, export from Turkey to China, e-commerce platform integration in both countries, customs operations, warehousing, and distribution services.",
      contentAr: "نعمل في الاستيراد من الصين إلى تركيا، والتصدير من تركيا إلى الصين، وتكامل منصات التجارة الإلكترونية في كلا البلدين، والعمليات الجمركية، والتخزين، وخدمات التوزيع."
    },
    image: ""
  },
  services: {
    title: "Hizmetlerimiz",
    titleEn: "Our Services",
    titleAr: "خدماتنا",
    subtitle: "Uluslararası ticaretinizi kolaylaştıran entegre çözümler",
    subtitleEn: "Integrated solutions to facilitate your international trade",
    subtitleAr: "حلول متكاملة لتسهيل تجارتك الدولية",
    categories: [
      {
        id: "ecommerce",
        title: "E-Ticaret & Medya",
        titleEn: "E-Commerce & Media",
        titleAr: "التجارة الإلكترونية والإعلام",
        description: "Dijital ticaret ve medya çözümleri ile markanızı büyütün",
        descriptionEn: "Grow your brand with digital commerce and media solutions",
        descriptionAr: "نمِّ علامتك التجارية بحلول التجارة الرقمية والإعلام",
        icon: "ShoppingCart",
        services: [
          {
            name: "E-ticaret Hizmetleri",
            nameEn: "E-commerce Services",
            nameAr: "خدمات التجارة الإلكترونية",
            description: "Çin ve Türkiye'deki e-ticaret platformlarına entegrasyon ve yönetim",
            descriptionEn: "Integration and management of e-commerce platforms in China and Turkey",
            descriptionAr: "التكامل والإدارة لمنصات التجارة الإلكترونية في الصين وتركيا"
          },
          {
            name: "Online Mağaza Kurulumu",
            nameEn: "Online Store Setup",
            nameAr: "إعداد المتجر الإلكتروني",
            description: "Profesyonel online satış kanalları oluşturma ve optimizasyon",
            descriptionEn: "Creating and optimizing professional online sales channels",
            descriptionAr: "إنشاء وتحسين قنوات المبيعات الإلكترونية الاحترافية"
          },
          {
            name: "Dijital Pazarlama",
            nameEn: "Digital Marketing",
            nameAr: "التسويق الرقمي",
            description: "Hedef kitleye ulaşmak için kapsamlı dijital pazarlama stratejileri",
            descriptionEn: "Comprehensive digital marketing strategies to reach target audience",
            descriptionAr: "استراتيجيات تسويق رقمي شاملة للوصول إلى الجمهور المستهدف"
          },
          {
            name: "Sosyal Medya Yönetimi",
            nameEn: "Social Media Management",
            nameAr: "إدارة وسائل التواصل الاجتماعي",
            description: "Marka bilinirliğini artırmak için sosyal medya stratejileri",
            descriptionEn: "Social media strategies to increase brand awareness",
            descriptionAr: "استراتيجيات وسائل التواصل الاجتماعي لزيادة الوعي بالعلامة التجارية"
          },
          {
            name: "Ürün Fotoğrafçılığı & Medya",
            nameEn: "Product Photography & Media",
            nameAr: "تصوير المنتجات والإعلام",
            description: "Profesyonel ürün görselleştirme ve içerik üretimi",
            descriptionEn: "Professional product visualization and content production",
            descriptionAr: "تصور احترافي للمنتجات وإنتاج المحتوى"
          }
        ],
        slides: [
          {
            id: "slide1",
            title: "E-Ticaret Platformları",
            titleEn: "E-Commerce Platforms",
            titleAr: "منصات التجارة الإلكترونية",
            description: "Çin ve Türkiye'deki popüler e-ticaret platformlarına entegrasyon",
            descriptionEn: "Integration with popular e-commerce platforms in China and Turkey",
            descriptionAr: "التكامل مع منصات التجارة الإلكترونية الشائعة في الصين وتركيا",
            image: "https://example.com/image1.jpg",
            active: true,
            features: [
              {
                tr: "Çin'deki Alibaba",
                en: "Alibaba in China",
                ar: "Alibaba في الصين"
              },
              {
                tr: "Türkiye'deki Trendyol",
                en: "Trendyol in Turkey",
                ar: "Trendyol في تركيا"
              }
            ]
          },
          {
            id: "slide2",
            title: "Online Mağaza Kurulumu",
            titleEn: "Online Store Setup",
            titleAr: "إعداد المتجر الإلكتروني",
            description: "Profesyonel online satış kanalları oluşturma ve optimizasyon",
            descriptionEn: "Creating and optimizing professional online sales channels",
            descriptionAr: "إنشاء وتحسين قنوات المبيعات الإلكترونية الاحترافية",
            image: "https://example.com/image2.jpg",
            active: false,
            features: [
              {
                tr: "SEO Optimizasyonu",
                en: "SEO Optimization",
                ar: "تحسين محركات البحث"
              },
              {
                tr: "Mobil Uyumluluk",
                en: "Mobile Compatibility",
                ar: "توافق المحمول"
              }
            ]
          }
        ]
      },
      {
        id: "import",
        title: "İthalat & Tedarik",
        titleEn: "Import & Supply",
        titleAr: "الاستيراد والتوريد",
        description: "Çin'den Türkiye'ye güvenilir ithalat ve tedarik çözümleri",
        descriptionEn: "Reliable import and supply solutions from China to Turkey",
        descriptionAr: "حلول استيراد وتوريد موثوقة من الصين إلى تركيا",
        icon: "Package",
        services: [
          {
            name: "Üçüncü Şahıslar İçin Çin'den İthalat",
            nameEn: "Import from China for Third Parties",
            nameAr: "الاستيراد من الصين للأطراف الثالثة",
            description: "Müşterilerimiz adına Çin'den kapsamlı ithalat hizmetleri",
            descriptionEn: "Comprehensive import services from China on behalf of our customers",
            descriptionAr: "خدمات استيراد شاملة من الصين نيابة عن عملائنا"
          },
          {
            name: "E-ticaret & Toptan Ürün Tedariki",
            nameEn: "E-commerce & Wholesale Product Supply",
            nameAr: "توريد منتجات التجارة الإلكترونية والجملة",
            description: "Online satış ve toptan satış için ürün temin ve tedarik",
            descriptionEn: "Product procurement and supply for online and wholesale sales",
            descriptionAr: "شراء وتوريد المنتجات للمبيعات الإلكترونية وبالجملة"
          },
          {
            name: "Fabrikalar İçin Hammadde Tedariki",
            nameEn: "Raw Material Supply for Factories",
            nameAr: "توريد المواد الخام للمصانع",
            description: "Üretim süreçleri için kaliteli hammadde tedarik zinciri",
            descriptionEn: "Quality raw material supply chain for production processes",
            descriptionAr: "سلسلة توريد مواد خام عالية الجودة لعمليات الإنتاج"
          },
          {
            name: "Endüstriyel Makine Tedariki",
            nameEn: "Industrial Machinery Supply",
            nameAr: "توريد الآلات الصناعية",
            description: "Üretim ve sanayi sektörü için makine ve ekipman temini",
            descriptionEn: "Machinery and equipment procurement for production and industrial sectors",
            descriptionAr: "شراء الآلات والمعدات لقطاعات الإنتاج والصناعة"
          }
        ],
        slides: [
          {
            id: "slide1",
            title: "Üçüncü Şahıslar İçin İthalat",
            titleEn: "Import for Third Parties",
            titleAr: "الاستيراد للأطراف الثالثة",
            description: "Müşterilerimiz adına Çin'den kapsamlı ithalat hizmetleri",
            descriptionEn: "Comprehensive import services from China on behalf of our customers",
            descriptionAr: "خدمات استيراد شاملة من الصين نيابة عن عملائنا",
            image: "https://example.com/import1.jpg",
            active: true,
            features: [
              {
                tr: "Tedarikçi bulma",
                en: "Supplier sourcing",
                ar: "البحث عن الموردين"
              },
              {
                tr: "Kalite kontrol",
                en: "Quality control",
                ar: "مراقبة الجودة"
              }
            ]
          }
        ]
      },
      {
        id: "logistics",
        title: "Lojistik & Kargo",
        titleEn: "Logistics & Shipping",
        titleAr: "الخدمات اللوجستية والشحن",
        description: "Çin'den Türkiye'ye hızlı ve güvenli lojistik hizmetleri",
        descriptionEn: "Fast and secure logistics services from China to Turkey",
        descriptionAr: "خدمات لوجستية سريعة وآمنة من الصين إلى تركيا",
        icon: "Truck",
        services: [
          {
            name: "Kapıdan Kapıya Kargo",
            nameEn: "Door-to-Door Shipping",
            nameAr: "الشحن من الباب إلى الباب",
            description: "Çin'den Türkiye'ye eksiksiz kapıdan kapıya teslimat hizmeti",
            descriptionEn: "Complete door-to-door delivery service from China to Turkey",
            descriptionAr: "خدمة توصيل كاملة من الباب إلى الباب من الصين إلى تركيا"
          }
        ],
        slides: [
          {
            id: "slide1",
            title: "Kapıdan Kapıya Teslimat",
            titleEn: "Door-to-Door Delivery",
            titleAr: "التسليم من الباب إلى الباب",
            description: "Çin'den Türkiye'ye eksiksiz kapıdan kapıya teslimat hizmeti",
            descriptionEn: "Complete door-to-door delivery service from China to Turkey",
            descriptionAr: "خدمة توصيل كاملة من الباب إلى الباب من الصين إلى تركيا",
            image: "https://example.com/logistics1.jpg",
            active: true,
            features: [
              {
                tr: "Hava kargo",
                en: "Air cargo",
                ar: "الشحن الجوي"
              },
              {
                tr: "Deniz yolu",
                en: "Sea freight",
                ar: "الشحن البحري"
              }
            ]
          }
        ]
      },
      {
        id: "consulting",
        title: "Danışmanlık & Gümrük",
        titleEn: "Consulting & Customs",
        titleAr: "الاستشارات والجمارك",
        description: "İthalat süreçlerinizde profesyonel danışmanlık",
        descriptionEn: "Professional consultancy in your import processes",
        descriptionAr: "استشارات احترافية في عمليات الاستيراد الخاصة بك",
        icon: "FileText",
        services: [
          {
            name: "İthalat Danışmanlığı",
            nameEn: "Import Consulting",
            nameAr: "استشارات الاستيراد",
            description: "İthalat süreçlerinde stratejik planlama ve danışmanlık",
            descriptionEn: "Strategic planning and consultancy in import processes",
            descriptionAr: "التخطيط الاستراتيجي والاستشارات في عمليات الاستيراد"
          },
          {
            name: "Türkiye'de Gümrük İşlemleri",
            nameEn: "Customs Clearance in Turkey",
            nameAr: "التخليص الجمركي في تركيا",
            description: "Gümrük prosedürlerinde profesyonel destek ve işlem takibi",
            descriptionEn: "Professional support and process tracking in customs procedures",
            descriptionAr: "دعم احترافي وتتبع العمليات في الإجراءات الجمركية"
          }
        ],
        slides: [
          {
            id: "slide1",
            title: "İthalat Danışmanlığı",
            titleEn: "Import Consulting",
            titleAr: "استشارات الاستيراد",
            description: "İthalat süreçlerinde stratejik planlama ve danışmanlık",
            descriptionEn: "Strategic planning and consultancy in import processes",
            descriptionAr: "التخطيط الاستراتيجي والاستشارات في عمليات الاستيراد",
            image: "https://example.com/consulting1.jpg",
            active: true,
            features: [
              {
                tr: "Pazar araştırması",
                en: "Market research",
                ar: "أبحاث السوق"
              },
              {
                tr: "Maliyet analizi",
                en: "Cost analysis",
                ar: "تحليل التكلفة"
              }
            ]
          },
          {
            id: "slide2",
            title: "Gümrük İşlemleri",
            titleEn: "Customs Clearance",
            titleAr: "التخليص الجمركي",
            description: "Gümrük prosedürlerinde profesyonel destek ve işlem takibi",
            descriptionEn: "Professional support and process tracking in customs procedures",
            descriptionAr: "دعم احترافي وتتبع العمليات في الإجراءات الجمركية",
            image: "https://example.com/customs1.jpg",
            active: true,
            features: [
              {
                tr: "Gümrük beyannamesi",
                en: "Customs declaration",
                ar: "الإقرار الجمركي"
              },
              {
                tr: "Vergi hesaplama",
                en: "Tax calculation",
                ar: "حساب الضرائب"
              }
            ]
          }
        ]
      }
    ]
  },
  contact: {
    title: "İletişim",
    titleEn: "Contact",
    titleAr: "اتصل بنا",
    subtitle: "Sorularınız için bize ulaşın, size en kısa sürede dönüş yapalım",
    subtitleEn: "Contact us with your questions, we'll get back to you as soon as possible",
    subtitleAr: "اتصل بنا مع أسئلتك، وسنعود إليك في أقرب وقت ممكن",
    phone: "+90 555 123 45 67",
    email: "info@kivi.com.tr",
    whatsapp: "+905551234567",
    address: "İstanbul, Türkiye",
    addressEn: "Istanbul, Turkey",
    addressAr: "إسطنبول، تركيا",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3009.891573415087!2d28.97639931541992!3d41.01224797929851!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cab9be6672cfb9%3A0x537d5e3ff1e64843!2sSultanahmet%2C%20Istanbul!5e0!3m2!1sen!2str!4v1234567890",
    form: {
      enabled: true,
      nameLabel: "Adınız Soyadınız",
      nameLabelEn: "Your Name",
      nameLabelAr: "اسمك",
      emailLabel: "E-posta Adresiniz",
      emailLabelEn: "Your Email",
      emailLabelAr: "بريدك الإلكتروني",
      messageLabel: "Mesajınız",
      messageLabelEn: "Your Message",
      messageLabelAr: "رسالتك",
      submitText: "Gönder",
      submitTextEn: "Send",
      submitTextAr: "إرسال"
    }
  },
  footer: {
    description: "Çin ve Türkiye arasında güvenilir ticaret ve lojistik çözümler.",
    descriptionEn: "Reliable trade and logistics solutions between China and Turkey.",
    descriptionAr: "حلول تجارية ولوجستية موثوقة بين الصين وتركيا.",
    copyright: "2024 KIVI. Tüm hakları saklıdır."
  },
  sections: {
    showWhyKivi: true,
    showContactForm: true,
    showMap: true
  },
  howWeWork: {
    title: "Çalışma Şeklimiz",
    titleEn: "How We Work",
    titleAr: "كيف نعمل",
    steps: [
      {
        id: "step1",
        number: 1,
        title: "İstek Analizi",
        titleEn: "Request Analysis",
        titleAr: "تحليل الطلب",
        description: "Müşteri ihtiyaçlarını anlamak ve çözüm önerileri sunmak",
        descriptionEn: "Understanding customer needs and offering solution proposals",
        descriptionAr: "فهم احتياجات العملاء وتقديم اقتراحات للحلول",
        active: true
      },
      {
        id: "step2",
        number: 2,
        title: "Planlama",
        titleEn: "Planning",
        titleAr: "التخطيط",
        description: "Stratejik planlama ve süreç geliştirme",
        descriptionEn: "Strategic planning and process development",
        descriptionAr: "التخطيط الاستراتيجي وتطوير العملية",
        active: true
      },
      {
        id: "step3",
        number: 3,
        title: "Uygulama",
        titleEn: "Implementation",
        titleAr: "التنفيذ",
        description: "Planların uygulanması ve süreçlerin başlatılması",
        descriptionEn: "Implementing plans and initiating processes",
        descriptionAr: "تنفيذ الخطط وبدء العمليات",
        active: true
      },
      {
        id: "step4",
        number: 4,
        title: "İzleme ve Değerlendirme",
        titleEn: "Monitoring and Evaluation",
        titleAr: "الرصد والتقييم",
        description: "Süreçlerin izlenmesi ve performansın değerlendirilmesi",
        descriptionEn: "Monitoring processes and evaluating performance",
        descriptionAr: "رصد العمليات وتقييم الأداء",
        active: true
      }
    ]
  },
  whyChooseKivi: {
    title: "Neden KIVI?",
    titleEn: "Why KIVI?",
    titleAr: "لماذا KIVI؟",
    items: [
      {
        id: "item1",
        title: "Deneyimli Ekip",
        titleEn: "Experienced Team",
        titleAr: "فريق ذو خبرة",
        description: "Uluslararası ticaret ve lojistik konusunda uzman kadromuz",
        descriptionEn: "Our expert staff in international trade and logistics",
        descriptionAr: "فريقنا الخبير في التجارة الدولية والخدمات اللوجستية",
        icon: "Users",
        active: true
      },
      {
        id: "item2",
        title: "Güvenilir Hizmet",
        titleEn: "Reliable Service",
        titleAr: "خدمة موثوقة",
        description: "Şeffaf süreçler ve zamanında teslimat garantisi",
        descriptionEn: "Transparent processes and on-time delivery guarantee",
        descriptionAr: "عمليات شفافة وضمان التسليم في الوقت المحدد",
        icon: "Shield",
        active: true
      },
      {
        id: "item3",
        title: "Rekabetçi Fiyatlar",
        titleEn: "Competitive Prices",
        titleAr: "أسعار تنافسية",
        description: "Kaliteden ödün vermeden en uygun maliyetli çözümler",
        descriptionEn: "Most cost-effective solutions without compromising quality",
        descriptionAr: "حلول فعالة من حيث التكلفة دون المساومة على الجودة",
        icon: "TrendingDown",
        active: true
      },
      {
        id: "item4",
        title: "7/24 Destek",
        titleEn: "24/7 Support",
        titleAr: "دعم 24/7",
        description: "Her zaman yanınızdayız, ihtiyacınız olduğunda",
        descriptionEn: "We're always here when you need us",
        descriptionAr: "نحن دائماً هنا عندما تحتاجنا",
        icon: "Clock",
        active: true
      }
    ]
  },
  testimonials: {
    title: "Müşteri Yorumları",
    titleEn: "Customer Testimonials",
    titleAr: "آراء العملاء",
    items: [
      {
        id: "testimonial1",
        title: "Müşteri 1",
        titleEn: "Customer 1",
        titleAr: "عميل 1",
        description: "KIVI, ithalat sürecimizi kolaylaştırdı ve zamanımızı tasarruf etmemize yardımcı oldu.",
        descriptionEn: "KIVI simplified our import process and helped us save time.",
        descriptionAr: "ساعد KIVI في تبسيط عملية استيرادنا وساعدنا على توفير الوقت.",
        active: true
      },
      {
        id: "testimonial2",
        title: "Müşteri 2",
        titleEn: "Customer 2",
        titleAr: "عميل 2",
        description: "KIVI'nin profesyonel danışmanlığı sayesinde, ithalat sürecimizdeki zorlukları aşmayı başardık.",
        descriptionEn: "With KIVI's professional consultancy, we were able to overcome the challenges in our import process.",
        descriptionAr: "بفضل استشارات KIVI المهنية، نجحت في التغلب على التحديات في عملية استيرادنا.",
        active: true
      },
      {
        id: "testimonial3",
        title: "Müşteri 3",
        titleEn: "Customer 3",
        titleAr: "عميل 3",
        description: "KIVI'nin hızlı ve güvenli lojistik hizmetleri, ürünleri zamanında teslim etmemize yardımcı oldu.",
        descriptionEn: "KIVI's fast and secure logistics services helped us deliver our products on time.",
        descriptionAr: "خدمات اللوجستية السريعة والآمنة لـ KIVI ساعدتنا في تسليم منتجاتنا في الوقت المحدد.",
        active: true
      }
    ]
  },
  faq: {
    title: "Sık Sorulan Sorular",
    titleEn: "Frequently Asked Questions",
    titleAr: "الأسئلة الشائعة",
    items: [
      {
        id: "faq1",
        question: "KIVI'nin hizmetleri nelerdir?",
        questionEn: "What services does KIVI offer?",
        questionAr: "ما هي خدمات KIVI؟",
        answer: "KIVI, e-ticaret, ithalat, lojistik ve danışmanlık hizmetleri sunar.",
        answerEn: "KIVI offers e-commerce, import, logistics, and consulting services.",
        answerAr: "تقدم KIVI خدمات التجارة الإلكترونية والاستيراد والخدمات اللوجستية والاستشارات.",
        active: true
      },
      {
        id: "faq2",
        question: "KIVI'nin deneyimi ne kadar uzundur?",
        questionEn: "How long has KIVI been in business?",
        questionAr: "كم من الوقت يعمل KIVI؟",
        answer: "KIVI, uluslararası ticaret ve lojistik alanında uzmanlaşmış 10 yıldır.",
        answerEn: "KIVI has been specializing in international trade and logistics for 10 years.",
        answerAr: "لقد كان KIVI متخصصاً في التجارة الدولية والخدمات اللوجستية لـ 10 سنوات.",
        active: true
      },
      {
        id: "faq3",
        question: "KIVI'nin müşteri odaklı yaklaşımı nedir?",
        questionEn: "What is KIVI's customer-focused approach?",
        questionAr: "ما هو подход KIVI المتركز على العملاء؟",
        answer: "KIVI, müşteri ihtiyaçlarını anlamak ve onlara en iyi çözümleri sunmak için sürekli olarak müşteri odaklı çalışmaktadır.",
        answerEn: "KIVI continuously works in a customer-focused manner to understand their needs and provide the best solutions.",
        answerAr: "يعمل KIVI باستمرار بطريقة متركزة على العملاء لفهم احتياجاتهم وتقديم أفضل الحلول.",
        active: true
      }
    ]
  }
};

interface ContentContextType {
  content: ContentData;
  updateContent: (newContent: ContentData) => void;
  resetContent: () => void;
}

const ContentContext = createContext<ContentContextType | undefined>(undefined);

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<ContentData>(defaultContent);

  useEffect(() => {
    const stored = localStorage.getItem('kivi-content');
    if (stored) {
      try {
        setContent(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse stored content:', e);
      }
    }
  }, []);

  const updateContent = (newContent: ContentData) => {
    setContent(newContent);
    localStorage.setItem('kivi-content', JSON.stringify(newContent));
  };

  const resetContent = () => {
    setContent(defaultContent);
    localStorage.removeItem('kivi-content');
  };

  return (
    <ContentContext.Provider value={{ content, updateContent, resetContent }}>
      {children}
    </ContentContext.Provider>
  );
}

export function useContent() {
  const context = useContext(ContentContext);
  if (!context) {
    throw new Error('useContent must be used within ContentProvider');
  }
  return context;
}