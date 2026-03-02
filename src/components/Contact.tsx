import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import { useContent } from './ContentContext';

interface ContactProps {
  language: 'tr' | 'en' | 'ar';
}

export function Contact({ language }: ContactProps) {
  const { content } = useContent();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const getText = (tr: string, en: string, ar: string) => {
    if (language === 'ar') return ar;
    if (language === 'en') return en;
    return tr;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(getText(
      'Mesajınız alındı! En kısa sürede size dönüş yapacağız.',
      'Your message has been received! We will get back to you as soon as possible.',
      'تم استلام رسالتك! سنعود إليك في أقرب وقت ممكن.'
    ));
    setFormData({ name: '', email: '', message: '' });
  };

  const handleWhatsAppClick = () => {
    const phone = content.contact.whatsapp.replace(/\D/g, '');
    window.open(`https://wa.me/${phone}`, '_blank');
  };

  const contactInfoTitle = getText('İletişim Bilgileri', 'Contact Information', 'معلومات الاتصال');
  const sendMessageTitle = getText('Mesaj Gönderin', 'Send Message', 'إرسال رسالة');
  const locationTitle = getText('Konum', 'Location', 'الموقع');
  const phoneLabel = getText('Telefon', 'Phone', 'الهاتف');
  const emailLabel = getText('E-posta', 'Email', 'البريد الإلكتروني');
  const addressLabel = getText('Adres', 'Address', 'العنوان');
  const whatsappButton = getText('WhatsApp ile İletişime Geç', 'Contact via WhatsApp', 'تواصل عبر واتساب');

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
            {getText(content.contact.title, content.contact.titleEn, content.contact.titleAr)}
          </h1>
          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-[#FDF8CF] to-transparent mx-auto mb-8"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            {getText(content.contact.subtitle, content.contact.subtitleEn, content.contact.subtitleAr)}
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold text-[#FDF8CF] mb-10 tracking-tight">
                {contactInfoTitle}
              </h2>

              <div className="space-y-6">
                {/* Phone */}
                <div className="flex items-start gap-6 p-6 bg-gradient-to-br from-gray-900 to-black border border-[#FDF8CF]/20 rounded-2xl hover:border-[#FDF8CF]/40 transition-all group">
                  <div className="w-14 h-14 bg-gradient-to-br from-[#FDF8CF] to-[#E5D9A6] rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                    <Phone className="text-black" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-2 text-lg">{phoneLabel}</h3>
                    <a
                      href={`tel:${content.contact.phone}`}
                      className="text-gray-300 hover:text-[#FDF8CF] transition-colors text-lg"
                    >
                      {content.contact.phone}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-6 p-6 bg-gradient-to-br from-gray-900 to-black border border-[#FDF8CF]/20 rounded-2xl hover:border-[#FDF8CF]/40 transition-all group">
                  <div className="w-14 h-14 bg-gradient-to-br from-[#FDF8CF] to-[#E5D9A6] rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                    <Mail className="text-black" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-2 text-lg">{emailLabel}</h3>
                    <a
                      href={`mailto:${content.contact.email}`}
                      className="text-gray-300 hover:text-[#FDF8CF] transition-colors text-lg"
                    >
                      {content.contact.email}
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-6 p-6 bg-gradient-to-br from-gray-900 to-black border border-[#FDF8CF]/20 rounded-2xl hover:border-[#FDF8CF]/40 transition-all group">
                  <div className="w-14 h-14 bg-gradient-to-br from-[#FDF8CF] to-[#E5D9A6] rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                    <MapPin className="text-black" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-2 text-lg">{addressLabel}</h3>
                    <p className="text-gray-300 text-lg">
                      {getText(content.contact.address, content.contact.addressEn, content.contact.addressAr)}
                    </p>
                  </div>
                </div>
              </div>

              {/* WhatsApp Button */}
              <div className="mt-8">
                <button
                  onClick={handleWhatsAppClick}
                  className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white px-8 py-5 rounded-2xl font-bold hover:from-green-700 hover:to-green-800 transition-all flex items-center justify-center gap-3 shadow-2xl hover:scale-105 transform text-lg"
                >
                  <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                  {whatsappButton}
                </button>
              </div>
            </div>

            {/* Contact Form */}
            {content.sections.showContactForm && (
              <div>
                <h2 className="text-3xl font-bold text-[#FDF8CF] mb-10 tracking-tight">
                  {sendMessageTitle}
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-bold text-[#FDF8CF] mb-3 tracking-wide">
                      {getText(content.contact.form.nameLabel, content.contact.form.nameLabelEn, content.contact.form.nameLabelAr)}
                    </label>
                    <input
                      type="text"
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="w-full px-6 py-4 bg-gray-900 border-2 border-[#FDF8CF]/20 rounded-xl focus:ring-2 focus:ring-[#FDF8CF] focus:border-transparent outline-none transition-all text-white placeholder-gray-500"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-bold text-[#FDF8CF] mb-3 tracking-wide">
                      {getText(content.contact.form.emailLabel, content.contact.form.emailLabelEn, content.contact.form.emailLabelAr)}
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="w-full px-6 py-4 bg-gray-900 border-2 border-[#FDF8CF]/20 rounded-xl focus:ring-2 focus:ring-[#FDF8CF] focus:border-transparent outline-none transition-all text-white placeholder-gray-500"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-bold text-[#FDF8CF] mb-3 tracking-wide">
                      {getText(content.contact.form.messageLabel, content.contact.form.messageLabelEn, content.contact.form.messageLabelAr)}
                    </label>
                    <textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                      rows={6}
                      className="w-full px-6 py-4 bg-gray-900 border-2 border-[#FDF8CF]/20 rounded-xl focus:ring-2 focus:ring-[#FDF8CF] focus:border-transparent outline-none transition-all resize-none text-white placeholder-gray-500"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full bg-[#FDF8CF] text-black px-8 py-5 rounded-2xl font-bold hover:bg-[#E5D9A6] transition-all flex items-center justify-center gap-3 shadow-2xl hover:scale-105 transform text-lg"
                  >
                    {getText(content.contact.form.submitText, content.contact.form.submitTextEn, content.contact.form.submitTextAr)}
                    <Send size={20} />
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Map */}
      {content.sections.showMap && (
        <section className="py-20 bg-gradient-to-b from-black to-gray-900">
          <div className="container mx-auto px-4 max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-bold text-[#FDF8CF] mb-10 text-center tracking-tight">
              {locationTitle}
            </h2>
            <div className="rounded-3xl overflow-hidden shadow-2xl border-2 border-[#FDF8CF]/20">
              <iframe
                src={content.contact.mapEmbed}
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="KIVI Location"
              />
            </div>
          </div>
        </section>
      )}
    </div>
  );
}