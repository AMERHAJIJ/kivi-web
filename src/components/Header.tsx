import React, { useState } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { useContent } from './ContentContext';

interface HeaderProps {
  currentPage: string;
  setCurrentPage: (page: 'home' | 'about' | 'services' | 'contact' | 'admin') => void;
  language: 'tr' | 'en' | 'ar';
  setLanguage: (lang: 'tr' | 'en' | 'ar') => void;
}

export function Header({ currentPage, setCurrentPage, language, setLanguage }: HeaderProps) {
  const { content } = useContent();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Ana Sayfa', labelEn: 'Home', labelAr: 'الرئيسية' },
    { id: 'about', label: 'Hakkımızda', labelEn: 'About Us', labelAr: 'معلومات عنا' },
    { id: 'services', label: 'Hizmetlerimiz', labelEn: 'Services', labelAr: 'خدماتنا' },
    { id: 'contact', label: 'İletişim', labelEn: 'Contact', labelAr: 'اتصل بنا' }
  ];

  const handleNavClick = (page: 'home' | 'about' | 'services' | 'contact') => {
    setCurrentPage(page);
    window.location.hash = page;
    setMobileMenuOpen(false);
  };

  const getNavLabel = (item: typeof navItems[0]) => {
    if (language === 'ar') return item.labelAr;
    if (language === 'en') return item.labelEn;
    return item.label;
  };

  const tagline = language === 'ar' ? content.site.taglineAr : language === 'en' ? content.site.taglineEn : content.site.tagline;

  return (
    <header className="bg-black border-b border-[#FDF8CF]/20 sticky top-0 z-50 shadow-2xl">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center space-x-3 hover:opacity-80 transition-opacity group"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-[#FDF8CF] to-[#E5D9A6] rounded-lg flex items-center justify-center shadow-lg group-hover:shadow-[#FDF8CF]/50 transition-shadow">
              <span className="font-bold text-xl text-black tracking-wider">{content.site.name}</span>
            </div>
            <div className="hidden sm:block">
              <div className="font-bold text-xl text-[#FDF8CF] tracking-wide">{content.site.name}</div>
              <div className="text-xs text-[#FDF8CF]/70">
                {tagline}
              </div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id as any)}
                className={`px-5 py-2.5 rounded-lg transition-all font-medium ${
                  currentPage === item.id
                    ? 'bg-[#FDF8CF]/10 text-[#FDF8CF] border border-[#FDF8CF]/30'
                    : 'text-gray-300 hover:bg-[#FDF8CF]/5 hover:text-[#FDF8CF]'
                }`}
              >
                {getNavLabel(item)}
              </button>
            ))}
            
            {/* Language Switcher */}
            <div className="ml-4 flex items-center gap-1 bg-[#FDF8CF]/5 rounded-lg p-1 border border-[#FDF8CF]/20">
              <button
                onClick={() => setLanguage('tr')}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                  language === 'tr'
                    ? 'bg-[#FDF8CF] text-black'
                    : 'text-gray-400 hover:text-[#FDF8CF]'
                }`}
              >
                TR
              </button>
              <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                  language === 'en'
                    ? 'bg-[#FDF8CF] text-black'
                    : 'text-gray-400 hover:text-[#FDF8CF]'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLanguage('ar')}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                  language === 'ar'
                    ? 'bg-[#FDF8CF] text-black'
                    : 'text-gray-400 hover:text-[#FDF8CF]'
                }`}
              >
                AR
              </button>
            </div>
          </nav>

          {/* Mobile Menu Button & Language Switcher */}
          <div className="md:hidden flex items-center gap-2">
            <div className="flex items-center gap-1 bg-[#FDF8CF]/5 rounded-lg p-1 border border-[#FDF8CF]/20">
              <button
                onClick={() => setLanguage('tr')}
                className={`px-2 py-1 rounded-md text-xs font-medium transition-all ${
                  language === 'tr'
                    ? 'bg-[#FDF8CF] text-black'
                    : 'text-gray-400'
                }`}
              >
                TR
              </button>
              <button
                onClick={() => setLanguage('en')}
                className={`px-2 py-1 rounded-md text-xs font-medium transition-all ${
                  language === 'en'
                    ? 'bg-[#FDF8CF] text-black'
                    : 'text-gray-400'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLanguage('ar')}
                className={`px-2 py-1 rounded-md text-xs font-medium transition-all ${
                  language === 'ar'
                    ? 'bg-[#FDF8CF] text-black'
                    : 'text-gray-400'
                }`}
              >
                AR
              </button>
            </div>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg hover:bg-[#FDF8CF]/10 transition-colors text-[#FDF8CF]"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-[#FDF8CF]/10">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id as any)}
                className={`block w-full text-left px-4 py-3 rounded-lg transition-all mb-1 ${
                  currentPage === item.id
                    ? 'bg-[#FDF8CF]/10 text-[#FDF8CF] border border-[#FDF8CF]/30'
                    : 'text-gray-300 hover:bg-[#FDF8CF]/5 hover:text-[#FDF8CF]'
                }`}
              >
                {getNavLabel(item)}
              </button>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}