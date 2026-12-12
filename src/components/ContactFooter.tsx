import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { DISPLAY_PHONE, LOCATION_TEXT, WHATSAPP_NUMBER } from '../data/pujas';

export function ContactFooter() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}`;
  const telUrl = `tel:${DISPLAY_PHONE.replace(/\s+/g, '')}`;

  return (
    <>
      <section id="contact" className="py-16 lg:py-20 bg-[#F8FAFC]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="bg-white border border-[#CBD5E1] rounded-xl p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <p className="text-sm font-semibold text-[#B45309]">सीधा संपर्क</p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#0F172A]">
                संपर्क करें
              </h2>
              <p className="mt-3 text-lg font-medium text-[#334155]">
                Pandit Akhilesh Guruji
              </p>

              <div className="mt-5 space-y-2.5 text-sm sm:text-base text-[#475569]">
                <p className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-[#B45309] shrink-0" aria-hidden="true" />
                  <span>{LOCATION_TEXT}</span>
                </p>
                <p className="flex items-center gap-2.5 tabular-nums">
                  <Phone className="w-4 h-4 text-[#B45309] shrink-0" aria-hidden="true" />
                  <a
                    href={telUrl}
                    className="hover:text-[#0F172A] transition-colors font-medium"
                  >
                    {DISPLAY_PHONE}
                  </a>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <a
                href={telUrl}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#0F172A] border border-[#CBD5E1] hover:border-[#0F172A] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call Now</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Now</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#090F1D] text-[#E2E8F0] border-t border-[#1E293B]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <p className="font-display text-lg font-semibold text-[#FBBF24]">
              Pandit Akhilesh Guruji
            </p>
            <p className="mt-1 text-sm text-[#94A3B8]">॥ ॐ नमः शिवाय ॥</p>
          </div>

          <div className="flex items-center gap-6 text-sm text-[#94A3B8]">
            <a href="#home" className="hover:text-white transition-colors">
              Home
            </a>
            <a href="#about" className="hover:text-white transition-colors">
              About
            </a>
            <a href="#services" className="hover:text-white transition-colors">
              Puja
            </a>
            <a href="#booking" className="hover:text-white transition-colors">
              Booking
            </a>
          </div>

          <p className="text-xs text-[#64748B] tabular-nums">
            © 2026 Pandit Akhilesh Guruji · All Rights Reserved
          </p>
        </div>
      </footer>

      {/* Compact Floating WhatsApp Action (<= 15% mobile sticky cap combined with header) */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-4 right-4 z-20 inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-full shadow-lg transition-transform duration-150 hover:scale-[1.02] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>WhatsApp Booking</span>
      </a>
    </>
  );
}
