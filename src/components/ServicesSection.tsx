import { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, X, Check } from 'lucide-react';
import { PUJA_SERVICES, type PujaService } from '../data/pujas';
import { SacredImage } from './SacredImage';
import { VedicSymbol } from './VedicSymbol';

interface ServicesSectionProps {
  onSelectPujaForBooking: (pujaTitle: string) => void;
}

export function ServicesSection({ onSelectPujaForBooking }: ServicesSectionProps) {
  const [activeRitual, setActiveRitual] = useState<PujaService | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveRitual(null);
      }
    };
    if (activeRitual) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeRitual]);

  const kalsarp = PUJA_SERVICES[0];
  const standardPhotoPujas = PUJA_SERVICES.slice(1, 7);
  const otherPujas = PUJA_SERVICES[7];

  const handleBookClick = (pujaTitle: string) => {
    setActiveRitual(null);
    onSelectPujaForBooking(pujaTitle);
  };

  return (
    <section id="services" className="py-16 lg:py-24 bg-[#F1F5F9] border-y border-[#CBD5E1]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-[#B45309]">वैदिक अनुष्ठान सेवाएँ</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#0F172A]">
            हमारी धार्मिक सेवाएँ
          </h2>
          <p className="mt-3 text-base text-[#475569] leading-relaxed">
            पूजा एवं धार्मिक अनुष्ठानों की विधि, मुहूर्त व बुकिंग जानकारी के लिए किसी भी
            पूजा का विवरण देखें या सीधे बुकिंग के लिए चुनें।
          </p>
        </div>

        {/* Asymmetric Bento Grid (3-col Desktop, 2-col Tablet, 1-col Mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* 01. Marquee Split Card (2 Columns) */}
          <article className="md:col-span-2 bg-white border border-[#CBD5E1] rounded-xl overflow-hidden grid grid-cols-1 md:grid-cols-12 transition-transform duration-200 hover:-translate-y-0.5">
            <div className="md:col-span-5 min-h-[220px] bg-[#0F172A]">
              <SacredImage
                src={kalsarp.image ?? ''}
                alt={kalsarp.imageAlt ?? kalsarp.titleHi}
                className="w-full h-full object-cover"
                fallbackTitle={kalsarp.titleHi}
              />
            </div>

            <div className="md:col-span-7 p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 text-xs font-medium text-[#475569]">
                  <span className="tabular-nums">
                    {kalsarp.index}. {kalsarp.category}
                  </span>
                  <VedicSymbol type={kalsarp.symbolType} className="w-5 h-5 text-[#B45309]" />
                </div>

                <h3 className="mt-3 text-2xl font-bold text-[#0F172A]">
                  {kalsarp.titleHi}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-[#64748B]">
                  {kalsarp.titleEn}
                </p>

                <p className="mt-3 text-sm sm:text-base text-[#334155] leading-relaxed">
                  {kalsarp.summary}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleBookClick(kalsarp.titleHi)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#1E293B] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]"
                >
                  <span>बुकिंग करें</span>
                  <ArrowRight className="w-4 h-4 text-[#FBBF24]" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => setActiveRitual(kalsarp)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-[#334155] hover:text-[#B45309] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309]"
                >
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                  <span>विधि व तैयारी देखें</span>
                </button>
              </div>
            </div>
          </article>

          {/* 02–07. Illustrated Puja Cards */}
          {standardPhotoPujas.map((puja) => (
            <article
              key={puja.id}
              className="bg-white border border-[#CBD5E1] rounded-xl overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div>
                <div className="h-44 bg-[#0F172A]">
                  <SacredImage
                    src={puja.image ?? ''}
                    alt={puja.imageAlt ?? puja.titleHi}
                    className={`w-full h-full object-center ${
                      puja.imageFit === 'contain' ? 'object-contain bg-[#F8FAFC]' : 'object-cover'
                    }`}
                    fallbackTitle={puja.titleHi}
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-4 text-xs font-medium text-[#475569]">
                    <span className="tabular-nums">
                      {puja.index}. {puja.category}
                    </span>
                    <VedicSymbol
                      type={puja.symbolType}
                      className="w-5 h-5 text-[#B45309]"
                    />
                  </div>

                  <h3 className="mt-2.5 text-xl font-bold text-[#0F172A]">
                    {puja.titleHi}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-[#64748B]">
                    {puja.titleEn}
                  </p>
                  <p className="mt-2.5 text-sm text-[#334155] leading-relaxed">
                    {puja.summary}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => handleBookClick(puja.titleHi)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B45309] hover:text-[#92400E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>बुकिंग करें</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveRitual(puja)}
                  className="text-sm font-medium text-[#475569] hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  विवरण देखें
                </button>
              </div>
            </article>
          ))}

          {/* 08. Other Vedic Pujas (Balances Row 3 on lg & Full-width on md) */}
          <article className="md:col-span-2 lg:col-span-1 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl p-6 sm:p-7 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5">
            <div>
              <div className="flex items-center justify-between gap-4 text-xs font-medium text-[#475569]">
                <span className="tabular-nums">
                  {otherPujas.index}. {otherPujas.category}
                </span>
                <VedicSymbol
                  type={otherPujas.symbolType}
                  className="w-5 h-5 text-[#B45309]"
                />
              </div>

              <h3 className="mt-3 text-xl font-bold text-[#0F172A]">
                {otherPujas.titleHi}
              </h3>
              <p className="mt-0.5 text-sm font-medium text-[#64748B]">
                {otherPujas.titleEn}
              </p>
              <p className="mt-3 text-sm text-[#334155] leading-relaxed">
                {otherPujas.summary}
              </p>

              <ul className="mt-5 pt-4 border-t border-[#CBD5E1] space-y-2">
                {otherPujas.details.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs sm:text-sm text-[#334155]"
                  >
                    <Check
                      className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-[#CBD5E1] flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => handleBookClick('अन्य पूजा')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B45309] hover:text-[#92400E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>बुकिंग करें</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setActiveRitual(otherPujas)}
                className="text-sm font-medium text-[#475569] hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                विवरण देखें
              </button>
            </div>
          </article>
        </div>
      </div>

      {/* Ritual Details Modal */}
      {activeRitual && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#090F1D]/70 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ritual-modal-title"
          onClick={() => setActiveRitual(null)}
        >
          <div
            className="w-full max-w-lg bg-white border border-[#CBD5E1] rounded-xl shadow-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-5 bg-[#0F172A] text-white flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#FBBF24] tabular-nums">
                  {activeRitual.index} · {activeRitual.category}
                </p>
                <h3 id="ritual-modal-title" className="mt-1 text-2xl font-bold">
                  {activeRitual.titleHi}
                </h3>
                <p className="text-sm text-[#CBD5E1]">{activeRitual.titleEn}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveRitual(null)}
                aria-label="Close ritual details"
                className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg text-[#CBD5E1] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <p className="text-base text-[#334155] leading-relaxed">
                {activeRitual.summary}
              </p>

              <div>
                <h4 className="text-sm font-semibold text-[#0F172A] mb-2.5">
                  मुख्य बिंदु एवं व्यवस्था
                </h4>
                <ul className="space-y-2">
                  {activeRitual.details.map((detail) => (
                    <li
                      key={detail}
                      className="flex items-start gap-2.5 text-sm text-[#334155]"
                    >
                      <Check
                        className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-lg bg-[#F1F5F9] border border-[#CBD5E1]">
                <p className="text-xs font-semibold text-[#B45309]">
                  श्रद्धालुओं हेतु मार्गदर्शन
                </p>
                <p className="mt-1 text-sm text-[#334155] leading-relaxed">
                  {activeRitual.guidanceNote}
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveRitual(null)}
                  className="px-4 py-2.5 text-sm font-medium text-[#475569] hover:text-[#0F172A] cursor-pointer"
                >
                  बंद करें
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleBookClick(
                      activeRitual.id === 'other-pujas'
                        ? 'अन्य पूजा'
                        : activeRitual.titleHi
                    )
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#1E293B] rounded-lg transition-colors cursor-pointer"
                >
                  <span>इस पूजा की बुकिंग करें</span>
                  <ArrowRight className="w-4 h-4 text-[#FBBF24]" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
