import React from 'react';
import { useContent } from './ContentContext';

interface FooterProps {
  language: 'tr' | 'en' | 'ar';
}

export function Footer({ language }: FooterProps) {
  const { content } = useContent();

  const navLabels = {
    home: language === 'ar' ? 'الرئيسية' : language === 'en' ? 'Home' : 'Ana Sayfa',
    about: language === 'ar' ? 'معلومات عنا' : language === 'en' ? 'About Us' : 'Hakkımızda',
    services: language === 'ar' ? 'خدماتنا' : language === 'en' ? 'Services' : 'Hizmetlerimiz',
    contact: language === 'ar' ? 'اتصل بنا' : language === 'en' ? 'Contact' : 'İletişim'
  };

  const quickLinksTitle = language === 'ar' ? 'روابط سريعة' : language === 'en' ? 'Quick Links' : 'Hızlı Bağلantılar';
  const contactInfoTitle = language === 'ar' ? 'معلومات الاتصال' : language === 'en' ? 'Contact Information' : 'İletişim Bilgileri';
  const emailLabel = language === 'ar' ? 'البريد الإلكتروني:' : language === 'en' ? 'Email:' : 'E-posta:';
  const phoneLabel = language === 'ar' ? 'الهاتف:' : language === 'en' ? 'Phone:' : 'Telefon:';
  const addressLabel = language === 'ar' ? 'العنوان:' : language === 'en' ? 'Address:' : 'Adres:';

  const description = language === 'ar' ? content.footer.descriptionAr : language === 'en' ? content.footer.descriptionEn : content.footer.description;
  const address = language === 'ar' ? content.contact.addressAr : language === 'en' ? content.contact.addressEn : content.contact.address;

  return (
    <footer className="bg-black text-gray-300 py-12 mt-16 border-t border-[#FDF8CF]/20">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="font-bold text-2xl text-[#FDF8CF] mb-3 tracking-wide">{content.site.name}</div>
            <p className="text-sm text-gray-400 leading-relaxed">
              {description}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-[#FDF8CF] mb-4 text-lg">{quickLinksTitle}</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#home" className="hover:text-[#FDF8CF] transition-colors flex items-center gap-2 group">
                  <span className="w-1 h-1 bg-[#FDF8CF]/50 rounded-full group-hover:bg-[#FDF8CF]"></span>
                  {navLabels.home}
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#FDF8CF] transition-colors flex items-center gap-2 group">
                  <span className="w-1 h-1 bg-[#FDF8CF]/50 rounded-full group-hover:bg-[#FDF8CF]"></span>
                  {navLabels.about}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#FDF8CF] transition-colors flex items-center gap-2 group">
                  <span className="w-1 h-1 bg-[#FDF8CF]/50 rounded-full group-hover:bg-[#FDF8CF]"></span>
                  {navLabels.services}
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#FDF8CF] transition-colors flex items-center gap-2 group">
                  <span className="w-1 h-1 bg-[#FDF8CF]/50 rounded-full group-hover:bg-[#FDF8CF]"></span>
                  {navLabels.contact}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-[#FDF8CF] mb-4 text-lg">{contactInfoTitle}</h4>
            <ul className="space-y-2 text-sm">
              <li className="text-gray-400">
                {emailLabel} <span className="text-gray-300">{content.contact.email}</span>
              </li>
              <li className="text-gray-400">
                {phoneLabel} <span className="text-gray-300">{content.contact.phone}</span>
              </li>
              <li className="text-gray-400">
                {addressLabel} <span className="text-gray-300">
                  {address}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#FDF8CF]/10 pt-6 text-center">
          <p className="text-sm text-gray-500">{content.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}