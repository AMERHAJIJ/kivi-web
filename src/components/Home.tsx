import React from "react";
import {
  ArrowRight,
  Users,
  Shield,
  TrendingDown,
  Clock,
} from "lucide-react";
import { useContent } from "./ContentContext";
import { HowWeWork } from "./HowWeWork";
import { WhyChooseKivi } from "./WhyChooseKivi";
import { Testimonials } from "./Testimonials";
import { FAQ } from "./FAQ";

const iconMap = {
  Users: Users,
  Shield: Shield,
  TrendingDown: TrendingDown,
  Clock: Clock,
};

interface HomeProps {
  setCurrentPage: (page: "contact") => void;
  language: "tr" | "en" | "ar";
}

export function Home({ setCurrentPage, language }: HomeProps) {
  const { content } = useContent();

  const handleContactClick = () => {
    setCurrentPage("contact");
    window.location.hash = "contact";
  };

  const handleServiceClick = () => {
    window.location.hash = "services";
  };

  const getText = (tr: string, en: string, ar: string) => {
    if (language === "ar") return ar;
    if (language === "en") return en;
    return tr;
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-black text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black"></div>
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1644134913822-1cd030b3d148?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaGlwcGluZyUyMGNvbnRhaW5lciUyMHBvcnQlMjBsb2dpc3RpY3N8ZW58MXx8fHwxNzY5NTEwNDQ0fDA&ixlib=rb-4.1.0&q=80&w=1080)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>

        <div className="relative container mx-auto px-4 py-32 md:py-40">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block mb-6 px-6 py-2 bg-[#FDF8CF]/10 border border-[#FDF8CF]/30 rounded-full">
              <span className="text-[#FDF8CF] text-sm font-medium tracking-wider">
                {getText(
                  content.site.tagline,
                  content.site.taglineEn,
                  content.site.taglineAr,
                )}
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 tracking-tight">
              <span className="text-white">
                {getText(
                  content.home.hero.title,
                  content.home.hero.titleEn,
                  content.home.hero.titleAr,
                )}
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed max-w-3xl mx-auto">
              {getText(
                content.home.hero.subtitle,
                content.home.hero.subtitleEn,
                content.home.hero.subtitleAr,
              )}
            </p>

            <button
              onClick={handleContactClick}
              className="bg-[#FDF8CF] text-black px-10 py-4 rounded-lg font-bold text-lg hover:bg-[#E5D9A6] transition-all inline-flex items-center gap-3 shadow-2xl hover:shadow-[#FDF8CF]/20 hover:scale-105 transform"
            >
              {getText(
                content.home.hero.ctaText,
                content.home.hero.ctaTextEn,
                content.home.hero.ctaTextAr,
              )}
              <ArrowRight size={24} />
            </button>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent"></div>
      </section>

      {/* Company Intro */}
      <section className="py-20 bg-black relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#FDF8CF]/5 via-transparent to-transparent"></div>
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-[#FDF8CF] mb-8 tracking-tight">
              {getText(
                content.home.intro.title,
                content.home.intro.titleEn,
                content.home.intro.titleAr,
              )}
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#FDF8CF] to-transparent mx-auto mb-8"></div>
            <p className="text-xl text-gray-300 leading-relaxed">
              {getText(
                content.home.intro.description,
                content.home.intro.descriptionEn,
                content.home.intro.descriptionAr,
              )}
            </p>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, #FDF8CF 0px, #FDF8CF 1px, transparent 1px, transparent 20px)",
            }}
          ></div>
        </div>

        <div className="container mx-auto px-4 relative">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#FDF8CF] mb-6 tracking-tight">
              {getText(
                content.services.title,
                content.services.titleEn,
                content.services.titleAr,
              )}
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              {getText(
                content.services.subtitle,
                content.services.subtitleEn,
                content.services.subtitleAr,
              )}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {content.services.categories.map((service) => (
              <div
                key={service.id}
                className="bg-gradient-to-br from-gray-900 to-black border border-[#FDF8CF]/20 rounded-2xl p-8 hover:border-[#FDF8CF]/50 transition-all cursor-pointer group hover:transform hover:scale-105 shadow-xl hover:shadow-[#FDF8CF]/10"
                onClick={handleServiceClick}
              >
                <div className="w-16 h-16 bg-[#FDF8CF]/10 border border-[#FDF8CF]/30 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#FDF8CF]/20 transition-all">
                  <div className="w-8 h-8 bg-[#FDF8CF]/30 rounded-lg" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-[#FDF8CF] transition-colors">
                  {getText(
                    service.title,
                    service.titleEn,
                    service.titleAr,
                  )}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {getText(
                    service.description,
                    service.descriptionEn,
                    service.descriptionAr,
                  )}
                </p>
                <button className="text-[#FDF8CF] font-semibold text-sm inline-flex items-center gap-2 group-hover:gap-3 transition-all">
                  {getText(
                    "Detaylı Bilgi",
                    "Learn More",
                    "معرفة المزيد",
                  )}
                  <ArrowRight size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work Section */}
      <HowWeWork language={language} />

      {/* Why Choose KIVI Section */}
      <WhyChooseKivi language={language} />

      {/* Testimonials Section */}
      <Testimonials language={language} />

      {/* FAQ Section */}
      <FAQ language={language} />

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-gray-900 via-black to-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle, #FDF8CF 1px, transparent 1px)",
              backgroundSize: "50px 50px",
            }}
          ></div>
        </div>

        <div className="container mx-auto px-4 text-center relative">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
            {getText(
              "Projenizi Konuşalım",
              "Let's Discuss Your Project",
              "دعنا نناقش مشروعك",
            )}
          </h2>
          <p className="text-xl text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
            {getText(
              "Uluslararası ticaret ve lojistik ihtiyaçlarınız için bizimle iletişime geçin",
              "Contact us for your international trade and logistics needs",
              "اتصل بنا لتلبية احتياجاتك من التجارة الدولية والخدمات اللوجستية",
            )}
          </p>
          <button
            onClick={handleContactClick}
            className="bg-[#FDF8CF] text-black px-10 py-4 rounded-lg font-bold text-lg hover:bg-[#E5D9A6] transition-all inline-flex items-center gap-3 shadow-2xl hover:shadow-[#FDF8CF]/30 hover:scale-105 transform"
          >
            {getText(
              "İletişime Geçin",
              "Get In Touch",
              "تواصل معنا",
            )}
            <ArrowRight size={24} />
          </button>
        </div>
      </section>
    </div>
  );
}