import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { SacredImage } from './SacredImage';

const GALLERY_IMAGES = [
  {
    src: '/assets/aistudio/image_e6687da5.png',
    alt: 'कालसर्प दोष पूजा एवं त्र्यंबकेश्वर मंदिर दर्शन',
  },
  {
    src: '/assets/aistudio/image_525847bb.png',
    alt: 'त्र्यंबकेश्वर शिवलिंग पुष्प श्रृंगार एवं जल कुंड',
  },
  {
    src: '/assets/aistudio/image_a80fe204.png',
    alt: 'बाबा त्र्यंबकेश्वर मुकुट एवं पुष्प आराधना',
  },
  {
    src: '/src/assets/images/regenerated_image_1797141302253.jpg',
    alt: 'त्र्यंबकेश्वर मंदिर शिखर दर्शन एवं भगवा ध्वज',
  },
  {
    src: '/assets/aistudio/image_fc993ef5.png',
    alt: 'कालसर्प पूजन चांदी के नाग एवं पुष्प थाल',
  },
  {
    src: '/assets/aistudio/image_bd238c7c.png',
    alt: 'श्री त्र्यंबकेश्वर देवस्थान ट्रस्ट प्रवेश द्वार',
  },
  {
    src: '/assets/aistudio/images__20__efd703e4.jpg',
    alt: 'सामूहिक वैदिक पूजा अनुष्ठान एवं कलश स्थापना',
  },
  {
    src: '/assets/aistudio/images__21__eb1b0dae.jpg',
    alt: 'त्र्यंबकेश्वर में पंडितों द्वारा विधि-विधान से पूजन',
  },
  {
    src: '/assets/aistudio/images__6__038b1d78.jpg',
    alt: 'वैदिक पिंडदान एवं तर्पण पूजन सामग्री',
  },
];

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? 0 : (prev + 1) % GALLERY_IMAGES.length
        );
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? 0
            : (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  return (
    <section
      id="gallery"
      aria-label="Gallery"
      className="py-16 lg:py-20 bg-white border-b border-[#CBD5E1]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {GALLERY_IMAGES.map((item, idx) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              aria-label={`View photo ${idx + 1}`}
              className="group relative aspect-[4/3] w-full rounded-xl overflow-hidden border border-[#CBD5E1] bg-[#0F172A] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]"
            >
              <SacredImage
                src={item.src}
                alt={item.alt}
                className="w-full h-full object-cover object-center transition-transform duration-200 group-hover:scale-[1.03]"
                fallbackTitle="त्र्यंबकेश्वर दर्शन"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal (No Title) */}
      {selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#090F1D]/90 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image preview"
          onClick={() => setSelectedIndex(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            aria-label="Close image preview"
            className="absolute top-4 right-4 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex(
                (selectedIndex - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length
              );
            }}
            aria-label="Previous image"
            className="absolute left-3 sm:left-6 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div
            className="max-w-4xl max-h-[82vh] w-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <SacredImage
              src={GALLERY_IMAGES[selectedIndex].src}
              alt={GALLERY_IMAGES[selectedIndex].alt}
              className="max-h-[82vh] max-w-full w-auto h-auto object-contain rounded-xl border border-white/15"
              fallbackTitle="त्र्यंबकेश्वर दर्शन"
            />
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex((selectedIndex + 1) % GALLERY_IMAGES.length);
            }}
            aria-label="Next image"
            className="absolute right-3 sm:right-6 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  );
}
