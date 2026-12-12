import { MessageCircle } from 'lucide-react';
import { LOCATION_TEXT, WHATSAPP_NUMBER } from '../data/pujas';
import { SacredImage } from './SacredImage';

export function AboutSection() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}`;

  return (
    <section id="about" className="py-16 lg:py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Vedic Altar Photograph */}
          <div className="lg:col-span-6 flex">
            <div className="w-full rounded-xl overflow-hidden border border-[#CBD5E1] bg-[#F1F5F9] min-h-[300px] lg:min-h-[420px]">
              <SacredImage
                src="/src/assets/images/about_vedic_ritual_1797088670496.jpg"
                alt="तांबे के कलश, आम के पत्तों, रुद्राक्ष माला और दीपक से सुसज्जित वैदिक पूजा वेदी"
                className="w-full h-full object-cover"
                fallbackTitle="वैदिक पूजा वेदी"
              />
            </div>
          </div>

          {/* Right Column: Editorial Introduction */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-semibold text-[#B45309]">
              {LOCATION_TEXT}
            </p>

            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#0F172A] leading-tight">
              पंडित अखिलेश गुरुजी
            </h2>

            <div className="mt-6 space-y-4 text-base leading-[1.85] text-[#334155]">
              <p className="font-semibold text-[#0F172A]">हर हर महादेव!</p>

              <p>
                पंडित अखिलेश गुरुजी की वेबसाइट पर आपका हार्दिक स्वागत है। त्र्यंबकेश्वर
                की पवित्र धार्मिक परंपराओं और पूजा-अर्चना के संबंध में जानकारी एवं
                बुकिंग के लिए संपर्क करें।
              </p>

              <p>
                पूजा की जानकारी, उपलब्धता एवं शुभ समय जानने के लिए सीधे WhatsApp पर
                संपर्क करें। त्र्यंबकेश्वर आने से पूर्व तिथि और संकल्प की पुष्टि कर लेने
                से पूजा की सभी व्यवस्थाएँ सुचारु रूप से पूर्ण होती हैं।
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E2E8F0] flex flex-wrap items-center gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3 text-sm sm:text-base font-semibold text-white bg-[#0F172A] hover:bg-[#1E293B] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]"
              >
                <MessageCircle className="w-4 h-4 shrink-0 text-[#FBBF24]" aria-hidden="true" />
                <span>संपर्क करें</span>
              </a>

              <span className="text-sm text-[#475569]">
                तिथि · मुहूर्त · पूजा विधि परामर्श
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
