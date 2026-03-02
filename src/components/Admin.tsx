import React, { useState } from 'react';
import { Save, RotateCcw, Eye, Edit3, X, Check, AlertCircle } from 'lucide-react';
import { useContent } from './ContentContext';
import { AdminSlidesWrapper } from './AdminSlidesWrapper';
import { AdminHowWeWork } from './AdminHowWeWork';
import { AdminWhyChooseKivi } from './AdminWhyChooseKivi';
import { AdminTestimonials } from './AdminTestimonials';
import { AdminFAQ } from './AdminFAQ';
import kiviLogo from 'figma:asset/0edeaaffff65078ddf1be90a9bc19b5bbfa9435b.png';

interface AdminProps {
  setCurrentPage: (page: 'home') => void;
}

export function Admin({ setCurrentPage }: AdminProps) {
  const { content, updateContent, resetContent } = useContent();
  const [editedContent, setEditedContent] = useState(content);
  const [activeTab, setActiveTab] = useState<'site' | 'home' | 'about' | 'services' | 'slides' | 'howWeWork' | 'whyChoose' | 'testimonials' | 'faq' | 'contact' | 'sections'>('site');
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');
  const [showPreview, setShowPreview] = useState(false);

  const handleSave = () => {
    setSaveStatus('saving');
    updateContent(editedContent);
    setTimeout(() => {
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 2000);
    }, 500);
  };

  const handleReset = () => {
    if (window.confirm('Tüm değişiklikleri sıfırlamak istediğinizden emin misiniz? Bu işlem geri alınamaz.')) {
      resetContent();
      setEditedContent(content);
      window.location.reload();
    }
  };

  const handlePreview = () => {
    setShowPreview(true);
    setCurrentPage('home');
    window.location.hash = 'home';
  };

  const exportJSON = () => {
    const dataStr = JSON.stringify(editedContent, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'kivi-content.json';
    link.click();
  };

  const tabs = [
    { id: 'site', label: 'Site Genel' },
    { id: 'home', label: 'Ana Sayfa' },
    { id: 'about', label: 'Hakkımızda' },
    { id: 'services', label: 'Hizmetler' },
    { id: 'slides', label: 'Slaytlar' },
    { id: 'howWeWork', label: 'Nasıl Çalışıyoruz' },
    { id: 'whyChoose', label: 'Neden KIVI?' },
    { id: 'testimonials', label: 'Referanslar' },
    { id: 'faq', label: 'Sık Sorulan Sorular' },
    { id: 'contact', label: 'İletişim' },
    { id: 'sections', label: 'Bölüm Ayarları' }
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Admin Header */}
      <div className="bg-gray-900 text-white py-4 sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img src={kiviLogo} alt="KIVI Logo" className="w-12 h-12 brightness-0 invert" />
              <div>
                <h1 className="text-2xl font-bold flex items-center gap-2">
                  KIVI Admin Paneli
                </h1>
                <p className="text-gray-400 text-sm mt-1">İçerik yönetim sistemi - Frontend Only</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={exportJSON}
                className="px-4 py-2 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors text-sm"
              >
                JSON İndir
              </button>
              <button
                onClick={handlePreview}
                className="px-4 py-2 bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                <Eye size={18} />
                Önizleme
              </button>
              <button
                onClick={handleSave}
                disabled={saveStatus === 'saving'}
                className="px-6 py-2 bg-green-600 rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2 disabled:opacity-50"
              >
                {saveStatus === 'saving' ? (
                  <>Kaydediliyor...</>
                ) : saveStatus === 'saved' ? (
                  <>
                    <Check size={18} />
                    Kaydedildi
                  </>
                ) : (
                  <>
                    <Save size={18} />
                    Kaydet
                  </>
                )}
              </button>
              <button
                onClick={handleReset}
                className="px-4 py-2 bg-red-600 rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2"
              >
                <RotateCcw size={18} />
                Sıfırla
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Info Banner */}
      <div className="bg-blue-50 border-b border-blue-200 py-3">
        <div className="container mx-auto px-4">
          <div className="flex items-start gap-3 text-blue-800">
            <AlertCircle size={20} className="mt-0.5 flex-shrink-0" />
            <div className="text-sm">
              <p className="font-medium">Dikkat: Bu bir frontend-only admin paneli</p>
              <p className="text-blue-700 mt-1">
                Değişiklikler tarayıcınızın localStorage'ında saklanır. Tarayıcı verilerini temizlerseniz değişiklikler kaybolur.
                Önemli değişikliklerinizi "JSON İndir" butonuyla yedekleyin.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-40">
        <div className="container mx-auto px-4">
          <div className="flex overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-6 py-3 font-medium border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-gray-900 text-gray-900'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-sm p-8">
          {activeTab === 'site' && (
            <SiteSettings editedContent={editedContent} setEditedContent={setEditedContent} />
          )}
          {activeTab === 'home' && (
            <HomeSettings editedContent={editedContent} setEditedContent={setEditedContent} />
          )}
          {activeTab === 'about' && (
            <AboutSettings editedContent={editedContent} setEditedContent={setEditedContent} />
          )}
          {activeTab === 'services' && (
            <ServicesSettings editedContent={editedContent} setEditedContent={setEditedContent} />
          )}
          {activeTab === 'slides' && (
            <AdminSlidesWrapper editedContent={editedContent} setEditedContent={setEditedContent} />
          )}
          {activeTab === 'howWeWork' && (
            <AdminHowWeWork editedContent={editedContent} setEditedContent={setEditedContent} />
          )}
          {activeTab === 'whyChoose' && (
            <AdminWhyChooseKivi editedContent={editedContent} setEditedContent={setEditedContent} />
          )}
          {activeTab === 'testimonials' && (
            <AdminTestimonials editedContent={editedContent} setEditedContent={setEditedContent} />
          )}
          {activeTab === 'faq' && (
            <AdminFAQ editedContent={editedContent} setEditedContent={setEditedContent} />
          )}
          {activeTab === 'contact' && (
            <ContactSettings editedContent={editedContent} setEditedContent={setEditedContent} />
          )}
          {activeTab === 'sections' && (
            <SectionSettings editedContent={editedContent} setEditedContent={setEditedContent} />
          )}
        </div>
      </div>
    </div>
  );
}

// Input Components
function InputField({ label, value, onChange, placeholder = '', type = 'text' }: any) {
  return (
    <div className="mb-6">
      <label className="block text-sm font-medium text-gray-900 mb-2">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none"
      />
    </div>
  );
}

function TextAreaField({ label, value, onChange, placeholder = '', rows = 4 }: any) {
  return (
    <div className="mb-6">
      <label className="block text-sm font-medium text-gray-900 mb-2">{label}</label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none resize-none"
      />
    </div>
  );
}

function CheckboxField({ label, checked, onChange }: any) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="w-5 h-5 rounded border-gray-300 text-gray-900 focus:ring-gray-900"
      />
      <label className="text-sm font-medium text-gray-900">{label}</label>
    </div>
  );
}

// Settings Components
function SiteSettings({ editedContent, setEditedContent }: any) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Site Genel Ayarları</h2>
      <InputField
        label="Site Adı"
        value={editedContent.site.name}
        onChange={(val: string) => setEditedContent({
          ...editedContent,
          site: { ...editedContent.site, name: val }
        })}
      />
      <InputField
        label="Site Sloganı"
        value={editedContent.site.tagline}
        onChange={(val: string) => setEditedContent({
          ...editedContent,
          site: { ...editedContent.site, tagline: val }
        })}
      />
      <TextAreaField
        label="Footer Açıklaması"
        value={editedContent.footer.description}
        onChange={(val: string) => setEditedContent({
          ...editedContent,
          footer: { ...editedContent.footer, description: val }
        })}
        rows={2}
      />
      <InputField
        label="Telif Hakkı Metni"
        value={editedContent.footer.copyright}
        onChange={(val: string) => setEditedContent({
          ...editedContent,
          footer: { ...editedContent.footer, copyright: val }
        })}
      />
    </div>
  );
}

function HomeSettings({ editedContent, setEditedContent }: any) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Ana Sayfa Ayarları</h2>
      
      {/* Hero Section */}
      <div className="bg-gray-50 rounded-lg p-6 mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Hero Bölümü</h3>
        <InputField
          label="Başlık"
          value={editedContent.home.hero.title}
          onChange={(val: string) => setEditedContent({
            ...editedContent,
            home: {
              ...editedContent.home,
              hero: { ...editedContent.home.hero, title: val }
            }
          })}
        />
        <TextAreaField
          label="Alt Başlık"
          value={editedContent.home.hero.subtitle}
          onChange={(val: string) => setEditedContent({
            ...editedContent,
            home: {
              ...editedContent.home,
              hero: { ...editedContent.home.hero, subtitle: val }
            }
          })}
          rows={3}
        />
        <InputField
          label="CTA Buton Metni"
          value={editedContent.home.hero.ctaText}
          onChange={(val: string) => setEditedContent({
            ...editedContent,
            home: {
              ...editedContent.home,
              hero: { ...editedContent.home.hero, ctaText: val }
            }
          })}
        />
      </div>

      {/* Intro Section */}
      <div className="bg-gray-50 rounded-lg p-6 mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Tanıtım Bölümü</h3>
        <InputField
          label="Başlık"
          value={editedContent.home.intro.title}
          onChange={(val: string) => setEditedContent({
            ...editedContent,
            home: {
              ...editedContent.home,
              intro: { ...editedContent.home.intro, title: val }
            }
          })}
        />
        <TextAreaField
          label="Açıklama"
          value={editedContent.home.intro.description}
          onChange={(val: string) => setEditedContent({
            ...editedContent,
            home: {
              ...editedContent.home,
              intro: { ...editedContent.home.intro, description: val }
            }
          })}
          rows={4}
        />
      </div>

      {/* Why KIVI Section */}
      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Neden KIVI Bölümü</h3>
        <InputField
          label="Başlık"
          value={editedContent.home.whyKivi.title}
          onChange={(val: string) => setEditedContent({
            ...editedContent,
            home: {
              ...editedContent.home,
              whyKivi: { ...editedContent.home.whyKivi, title: val }
            }
          })}
        />
        
        {editedContent.home.whyKivi.items.map((item: any, index: number) => (
          <div key={index} className="bg-white rounded-lg p-4 mb-4">
            <h4 className="font-medium text-gray-900 mb-3">Özellik {index + 1}</h4>
            <InputField
              label="Başlık"
              value={item.title}
              onChange={(val: string) => {
                const newItems = [...editedContent.home.whyKivi.items];
                newItems[index] = { ...newItems[index], title: val };
                setEditedContent({
                  ...editedContent,
                  home: {
                    ...editedContent.home,
                    whyKivi: { ...editedContent.home.whyKivi, items: newItems }
                  }
                });
              }}
            />
            <TextAreaField
              label="Açıklama"
              value={item.description}
              onChange={(val: string) => {
                const newItems = [...editedContent.home.whyKivi.items];
                newItems[index] = { ...newItems[index], description: val };
                setEditedContent({
                  ...editedContent,
                  home: {
                    ...editedContent.home,
                    whyKivi: { ...editedContent.home.whyKivi, items: newItems }
                  }
                });
              }}
              rows={2}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function AboutSettings({ editedContent, setEditedContent }: any) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Hakkımızda Ayarları</h2>
      
      <InputField
        label="Sayfa Başlığı"
        value={editedContent.about.title}
        onChange={(val: string) => setEditedContent({
          ...editedContent,
          about: { ...editedContent.about, title: val }
        })}
      />
      
      <TextAreaField
        label="Genel Tanıtım"
        value={editedContent.about.overview}
        onChange={(val: string) => setEditedContent({
          ...editedContent,
          about: { ...editedContent.about, overview: val }
        })}
        rows={4}
      />

      <div className="bg-gray-50 rounded-lg p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Vizyon</h3>
        <InputField
          label="Başlık"
          value={editedContent.about.vision.title}
          onChange={(val: string) => setEditedContent({
            ...editedContent,
            about: {
              ...editedContent.about,
              vision: { ...editedContent.about.vision, title: val }
            }
          })}
        />
        <TextAreaField
          label="İçerik"
          value={editedContent.about.vision.content}
          onChange={(val: string) => setEditedContent({
            ...editedContent,
            about: {
              ...editedContent.about,
              vision: { ...editedContent.about.vision, content: val }
            }
          })}
          rows={3}
        />
      </div>

      <div className="bg-gray-50 rounded-lg p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Misyon</h3>
        <InputField
          label="Başlık"
          value={editedContent.about.mission.title}
          onChange={(val: string) => setEditedContent({
            ...editedContent,
            about: {
              ...editedContent.about,
              mission: { ...editedContent.about.mission, title: val }
            }
          })}
        />
        <TextAreaField
          label="İçerik"
          value={editedContent.about.mission.content}
          onChange={(val: string) => setEditedContent({
            ...editedContent,
            about: {
              ...editedContent.about,
              mission: { ...editedContent.about.mission, content: val }
            }
          })}
          rows={3}
        />
      </div>

      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Faaliyet Alanları</h3>
        <InputField
          label="Başlık"
          value={editedContent.about.markets.title}
          onChange={(val: string) => setEditedContent({
            ...editedContent,
            about: {
              ...editedContent.about,
              markets: { ...editedContent.about.markets, title: val }
            }
          })}
        />
        <TextAreaField
          label="İçerik"
          value={editedContent.about.markets.content}
          onChange={(val: string) => setEditedContent({
            ...editedContent,
            about: {
              ...editedContent.about,
              markets: { ...editedContent.about.markets, content: val }
            }
          })}
          rows={3}
        />
      </div>
    </div>
  );
}

function ServicesSettings({ editedContent, setEditedContent }: any) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Hizmetler Ayarları</h2>
      
      <InputField
        label="Sayfa Başlığı"
        value={editedContent.services.title}
        onChange={(val: string) => setEditedContent({
          ...editedContent,
          services: { ...editedContent.services, title: val }
        })}
      />
      
      <TextAreaField
        label="Alt Başlık"
        value={editedContent.services.subtitle}
        onChange={(val: string) => setEditedContent({
          ...editedContent,
          services: { ...editedContent.services, subtitle: val }
        })}
        rows={2}
      />

      <div className="mt-8 space-y-6">
        {editedContent.services.categories.map((service: any, index: number) => (
          <div key={service.id} className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Hizmet {index + 1}: {service.title}
            </h3>
            <InputField
              label="Başlık"
              value={service.title}
              onChange={(val: string) => {
                const newCategories = [...editedContent.services.categories];
                newCategories[index] = { ...newCategories[index], title: val };
                setEditedContent({
                  ...editedContent,
                  services: { ...editedContent.services, categories: newCategories }
                });
              }}
            />
            <TextAreaField
              label="Açıklama"
              value={service.description}
              onChange={(val: string) => {
                const newCategories = [...editedContent.services.categories];
                newCategories[index] = { ...newCategories[index], description: val };
                setEditedContent({
                  ...editedContent,
                  services: { ...editedContent.services, categories: newCategories }
                });
              }}
              rows={3}
            />
            <InputField
              label="Görsel URL"
              value={service.image}
              onChange={(val: string) => {
                const newCategories = [...editedContent.services.categories];
                newCategories[index] = { ...newCategories[index], image: val };
                setEditedContent({
                  ...editedContent,
                  services: { ...editedContent.services, categories: newCategories }
                });
              }}
              placeholder="Varsayılan görsel kullanmak için boş bırakın"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function ContactSettings({ editedContent, setEditedContent }: any) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">İletişim Ayarları</h2>
      
      <InputField
        label="Sayfa Başlığı"
        value={editedContent.contact.title}
        onChange={(val: string) => setEditedContent({
          ...editedContent,
          contact: { ...editedContent.contact, title: val }
        })}
      />
      
      <TextAreaField
        label="Alt Başlık"
        value={editedContent.contact.subtitle}
        onChange={(val: string) => setEditedContent({
          ...editedContent,
          contact: { ...editedContent.contact, subtitle: val }
        })}
        rows={2}
      />

      <div className="bg-gray-50 rounded-lg p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">İletişim Bilgileri</h3>
        <InputField
          label="Telefon"
          value={editedContent.contact.phone}
          onChange={(val: string) => setEditedContent({
            ...editedContent,
            contact: { ...editedContent.contact, phone: val }
          })}
        />
        <InputField
          label="E-posta"
          type="email"
          value={editedContent.contact.email}
          onChange={(val: string) => setEditedContent({
            ...editedContent,
            contact: { ...editedContent.contact, email: val }
          })}
        />
        <InputField
          label="WhatsApp Numarası"
          value={editedContent.contact.whatsapp}
          onChange={(val: string) => setEditedContent({
            ...editedContent,
            contact: { ...editedContent.contact, whatsapp: val }
          })}
          placeholder="+905551234567"
        />
        <InputField
          label="Adres"
          value={editedContent.contact.address}
          onChange={(val: string) => setEditedContent({
            ...editedContent,
            contact: { ...editedContent.contact, address: val }
          })}
        />
        <TextAreaField
          label="Google Maps Embed URL"
          value={editedContent.contact.mapEmbed}
          onChange={(val: string) => setEditedContent({
            ...editedContent,
            contact: { ...editedContent.contact, mapEmbed: val }
          })}
          rows={3}
        />
      </div>

      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">İletişim Formu</h3>
        <CheckboxField
          label="İletişim formunu göster"
          checked={editedContent.contact.form.enabled}
          onChange={(val: boolean) => setEditedContent({
            ...editedContent,
            contact: {
              ...editedContent.contact,
              form: { ...editedContent.contact.form, enabled: val }
            }
          })}
        />
        <InputField
          label="İsim Etiketi"
          value={editedContent.contact.form.nameLabel}
          onChange={(val: string) => setEditedContent({
            ...editedContent,
            contact: {
              ...editedContent.contact,
              form: { ...editedContent.contact.form, nameLabel: val }
            }
          })}
        />
        <InputField
          label="E-posta Etiketi"
          value={editedContent.contact.form.emailLabel}
          onChange={(val: string) => setEditedContent({
            ...editedContent,
            contact: {
              ...editedContent.contact,
              form: { ...editedContent.contact.form, emailLabel: val }
            }
          })}
        />
        <InputField
          label="Mesaj Etiketi"
          value={editedContent.contact.form.messageLabel}
          onChange={(val: string) => setEditedContent({
            ...editedContent,
            contact: {
              ...editedContent.contact,
              form: { ...editedContent.contact.form, messageLabel: val }
            }
          })}
        />
        <InputField
          label="Gönder Butonu Metni"
          value={editedContent.contact.form.submitText}
          onChange={(val: string) => setEditedContent({
            ...editedContent,
            contact: {
              ...editedContent.contact,
              form: { ...editedContent.contact.form, submitText: val }
            }
          })}
        />
      </div>
    </div>
  );
}

function SectionSettings({ editedContent, setEditedContent }: any) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Bölüm Görünürlük Ayarları</h2>
      <p className="text-gray-600 mb-8">
        Bu ayarlar ile site bölümlerini aktif/pasif edebilirsiniz
      </p>

      <div className="space-y-4 bg-gray-50 rounded-lg p-6">
        <CheckboxField
          label="Ana Sayfada 'Neden KIVI?' bölümünü göster"
          checked={editedContent.sections.showWhyKivi}
          onChange={(val: boolean) => setEditedContent({
            ...editedContent,
            sections: { ...editedContent.sections, showWhyKivi: val }
          })}
        />
        <CheckboxField
          label="İletişim sayfasında iletişim formunu göster"
          checked={editedContent.sections.showContactForm}
          onChange={(val: boolean) => setEditedContent({
            ...editedContent,
            sections: { ...editedContent.sections, showContactForm: val }
          })}
        />
        <CheckboxField
          label="İletişim sayfasında harita göster"
          checked={editedContent.sections.showMap}
          onChange={(val: boolean) => setEditedContent({
            ...editedContent,
            sections: { ...editedContent.sections, showMap: val }
          })}
        />
      </div>

      <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <p className="text-sm text-yellow-800">
          <strong>İpucu:</strong> Değişikliklerinizi kaydetmeyi unutmayın. Kaydetmezseniz sayfayı yenilediğinizde değişiklikler kaybolur.
        </p>
      </div>
    </div>
  );
}