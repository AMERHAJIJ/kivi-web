import React, { useState, useEffect } from 'react';
import { Home } from './components/Home';
import { About } from './components/About';
import { Services } from './components/Services';
import { ServiceEcommerce } from './components/ServiceEcommerce';
import { ServiceImport } from './components/ServiceImport';
import { ServiceLogistics } from './components/ServiceLogistics';
import { ServiceConsulting } from './components/ServiceConsulting';
import { Contact } from './components/Contact';
import { Admin } from './components/Admin';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ContentProvider } from './components/ContentContext';

type Page = 'home' | 'about' | 'services' | 'contact' | 'admin' | 'service-ecommerce' | 'service-import' | 'service-logistics' | 'service-consulting';
type Language = 'tr' | 'en' | 'ar';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [language, setLanguage] = useState<Language>('tr');

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1) as Page;
      if (['home', 'about', 'services', 'contact', 'admin', 'service-ecommerce', 'service-import', 'service-logistics', 'service-consulting'].includes(hash)) {
        setCurrentPage(hash);
      } else {
        setCurrentPage('home');
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const isAdminPage = currentPage === 'admin';
  const isRTL = language === 'ar';

  return (
    <ContentProvider>
      <div className="min-h-screen bg-black flex flex-col" dir={isRTL ? 'rtl' : 'ltr'}>
        {!isAdminPage && <Header currentPage={currentPage} setCurrentPage={setCurrentPage} language={language} setLanguage={setLanguage} />}
        
        <main className="flex-1">
          {currentPage === 'home' && <Home setCurrentPage={setCurrentPage} language={language} />}
          {currentPage === 'about' && <About language={language} />}
          {currentPage === 'services' && <Services language={language} />}
          {currentPage === 'service-ecommerce' && <ServiceEcommerce language={language} />}
          {currentPage === 'service-import' && <ServiceImport language={language} />}
          {currentPage === 'service-logistics' && <ServiceLogistics language={language} />}
          {currentPage === 'service-consulting' && <ServiceConsulting language={language} />}
          {currentPage === 'contact' && <Contact language={language} />}
          {currentPage === 'admin' && <Admin setCurrentPage={setCurrentPage} />}
        </main>

        {!isAdminPage && <Footer language={language} />}
      </div>
    </ContentProvider>
  );
}