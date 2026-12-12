import { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Pause,
  Phone,
  Play,
} from 'lucide-react';
import { DISPLAY_PHONE, LOCATION_TEXT, WHATSAPP_NUMBER } from '../data/pujas';
import { SacredImage } from './SacredImage';

interface HeroProps {
  onScrollToBooking: () => void;
}

interface HeroMediaItem {
  id: string;
  type: 'image' | 'video';
  src: string;
  alt: string;
  caption: string;
}

const HERO_MEDIA: HeroMediaItem[] = [
  {
    id: 'garbhagriha-aarti-video',
    type: 'video',
    src: '/assets/aistudio/WhatsApp_Video_2026-12-12_at_9.17.32_PM_9c8ca5a7.mp4',
    alt: 'गर्भगृह में भगवान शिव की आरती एवं श्रृंगार दर्शन',
    caption: 'गर्भगृह आरती दर्शन',
  },
  {
    id: 'temple-trishul-sky',
    type: 'image',
    src: '/assets/aistudio/images__33__8960be32.jpg',
    alt: 'त्र्यंबकेश्वर ज्योतिर्लिंग मंदिर एवं पवित्र त्रिशूल दर्शन',
    caption: 'श्री त्र्यंबकेश्वर ज्योतिर्लिंग मंदिर',
  },
  {
    id: 'temple-courtyard',
    type: 'image',
    src: '/assets/aistudio/images__29__b355e7ea.jpg',
    alt: 'त्र्यंबकेश्वर मंदिर प्रांगण एवं श्रद्धालु दर्शन',
    caption: 'त्र्यंबकेश्वर मंदिर प्रांगण',
  },
  {
    id: 'jyotirlinga-mukut',
    type: 'image',
    src: '/assets/aistudio/images__34__cbbcdb9b.jpg',
    alt: 'भगवान त्र्यंबकेश्वर का पुष्प एवं रजत मुकुट श्रृंगार',
    caption: 'बाबा त्र्यंबकेश्वर श्रृंगार दर्शन',
  },
  {
    id: 'brahmagiri-aerial',
    type: 'image',
    src: '/assets/aistudio/images__32__7de270a9.jpg',
    alt: 'ब्रह्मगिरि पर्वत की तलहटी में स्थित त्र्यंबकेश्वर धाम',
    caption: 'ब्रह्मगिरि पर्वत एवं मंदिर परिसर',
  },
];

const ORIENTATION_ITEMS = [
  { label: 'पावन क्षेत्र', value: LOCATION_TEXT },
  { label: 'वैदिक परंपरा', value: 'शास्त्रोक्त विधि एवं संकल्प' },
  { label: 'संपर्क सूत्र', value: DISPLAY_PHONE },
  { label: 'बुकिंग सुविधा', value: 'सीधी WhatsApp एवं कॉल सेवा' },
];

export function Hero({ onScrollToBooking }: HeroProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const bgVideoRef = useRef<HTMLVideoElement | null>(null);
  const cardVideoRef = useRef<HTMLVideoElement | null>(null);
  const audioUnlockedRef = useRef(false);
  const currentIndexRef = useRef(currentIndex);
  const isPausedRef = useRef(isPaused);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  currentIndexRef.current = currentIndex;
  isPausedRef.current = isPaused;

  const currentMedia = HERO_MEDIA[currentIndex];

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % HERO_MEDIA.length);
  };

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + HERO_MEDIA.length) % HERO_MEDIA.length);
  };

  // Auto-advance slides one by one
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || isPaused) {
      return;
    }

    const delay = currentMedia.type === 'video' ? 19000 : 4500;
    const timer = window.setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_MEDIA.length);
    }, delay);

    return () => window.clearTimeout(timer);
  }, [currentIndex, currentMedia.type, isPaused]);

  // Unlock sound on genuine click/tap/keydown (ignoring scroll swipes so video never stalls)
  useEffect(() => {
    const unlockVideoAudio = () => {
      const bgVideo = bgVideoRef.current;
      if (!bgVideo) return;

      const isVideoActive = HERO_MEDIA[currentIndexRef.current]?.type === 'video';
      if (!isVideoActive || isPausedRef.current) return;

      if (!bgVideo.muted && !bgVideo.paused) {
        audioUnlockedRef.current = true;
        return;
      }

      bgVideo.muted = false;
      bgVideo.volume = 1;
      bgVideo
        .play()
        .then(() => {
          audioUnlockedRef.current = true;
        })
        .catch(() => {
          // Keep playing muted rather than letting browser pause the video
          bgVideo.muted = true;
          if (bgVideo.paused) {
            bgVideo.play().catch(() => {});
          }
        });
    };

    const handleTouchStart = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (touch) {
        touchStartRef.current = { x: touch.clientX, y: touch.clientY };
      }
    };

    const handleTouchEnd = (e: TouchEvent) => {
      const start = touchStartRef.current;
      const touch = e.changedTouches[0];
      touchStartRef.current = null;
      if (!start || !touch) return;

      const dx = Math.abs(touch.clientX - start.x);
      const dy = Math.abs(touch.clientY - start.y);
      // Only treat as a genuine tap (not a scroll/swipe)
      if (dx < 10 && dy < 10) {
        unlockVideoAudio();
      }
    };

    document.addEventListener('click', unlockVideoAudio, { capture: true });
    document.addEventListener('keydown', unlockVideoAudio, { capture: true });
    document.addEventListener('touchstart', handleTouchStart, {
      capture: true,
      passive: true,
    });
    document.addEventListener('touchend', handleTouchEnd, {
      capture: true,
      passive: true,
    });

    return () => {
      document.removeEventListener('click', unlockVideoAudio, true);
      document.removeEventListener('keydown', unlockVideoAudio, true);
      document.removeEventListener('touchstart', handleTouchStart, true);
      document.removeEventListener('touchend', handleTouchEnd, true);
    };
  }, []);

  // Synchronize video playback on slide entry & play/pause toggle
  useEffect(() => {
    const bgVideo = bgVideoRef.current;
    const cardVideo = cardVideoRef.current;

    if (currentMedia.type === 'video') {
      if (bgVideo) {
        if (isPaused) {
          bgVideo.pause();
        } else {
          // Reset to start only when entering video slide (not when resuming from pause)
          if (bgVideo.ended) {
            bgVideo.currentTime = 0;
          }
          bgVideo.muted = false;
          bgVideo.volume = 1;
          bgVideo
            .play()
            .then(() => {
              audioUnlockedRef.current = true;
            })
            .catch(() => {
              // Browser blocked unmuted autoplay before first tap: play muted seamlessly
              bgVideo.muted = true;
              bgVideo.play().catch(() => {});
            });
        }
      }

      if (cardVideo) {
        cardVideo.muted = true;
        if (isPaused) {
          cardVideo.pause();
        } else {
          if (cardVideo.ended) {
            cardVideo.currentTime = 0;
          }
          cardVideo.play().catch(() => {});
        }
      }
    } else {
      [bgVideo, cardVideo].forEach((videoEl) => {
        if (videoEl) {
          videoEl.pause();
          videoEl.currentTime = 0;
        }
      });
    }
  }, [currentIndex, currentMedia.type, isPaused]);

  const whatsappDirectUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Namaste Guruji, mujhe puja booking karwani hai.'
  )}`;

  return (
    <section id="home" className="relative bg-[#090F1D]">
      {/* Rotating Full-Bleed Background Media + Crisp Foreground Showcase */}
      <div className="relative min-h-[560px] lg:min-h-[620px] flex items-center overflow-hidden">
        {/* Background Media Stack (One-by-One Flip Transition) */}
        <div className="absolute inset-0 z-0" aria-hidden="true">
          {HERO_MEDIA.map((item, idx) => {
            const isActive = idx === currentIndex;
            return (
              <div
                key={item.id}
                className={`absolute inset-0 transition-all duration-700 ease-out will-change-[opacity,transform] ${
                  isActive
                    ? 'opacity-100 scale-100'
                    : 'opacity-0 scale-105 pointer-events-none'
                }`}
              >
                {item.type === 'video' ? (
                  <video
                    ref={bgVideoRef}
                    src={item.src}
                    playsInline
                    preload="auto"
                    onCanPlay={(e) => {
                      const vid = e.currentTarget;
                      if (isActive && !isPaused && vid.paused) {
                        vid.muted = !audioUnlockedRef.current;
                        vid.play().catch(() => {
                          vid.muted = true;
                          vid.play().catch(() => {});
                        });
                      }
                    }}
                    onEnded={() => {
                      if (isActive) goToNext();
                    }}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <SacredImage
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover object-center"
                    fallbackTitle="त्र्यंबकेश्वर शिव मंदिर"
                  />
                )}
              </div>
            );
          })}

          {/* Calibrated Indigo Contrast Scrims */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#090F1D]/92 via-[#0F172A]/78 to-[#0F172A]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090F1D]/85 via-transparent to-[#090F1D]/30" />
        </div>

        {/* Hero Foreground Content */}
        <div className="relative z-10 w-full max-w-[1200px] mx-auto px-5 sm:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-7">
              <p className="text-sm sm:text-base font-semibold tracking-[0.2em] text-[#FBBF24]">
                ॥ हर हर महादेव ॥
              </p>

              <h1 className="mt-4 font-display text-[clamp(2.35rem,4.5vw,3.85rem)] font-bold leading-[1.12] tracking-tight text-white">
                Pandit Akhilesh Guruji
              </h1>

              <p className="mt-5 text-base sm:text-lg leading-[1.8] text-[#E2E8F0] max-w-[60ch]">
                त्र्यंबकेश्वर की पावन भूमि पर पूजा-पाठ एवं वैदिक धार्मिक अनुष्ठानों
                के लिए संपर्क करें। भगवान शिव की कृपा सदैव आप सभी पर बनी रहे।
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#0F172A] bg-[#F59E0B] hover:bg-[#FBBF24] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FBBF24]"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Book Puja on WhatsApp</span>
                </a>

                <a
                  href={`tel:${DISPLAY_PHONE.replace(/\s+/g, '')}`}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-medium text-white border border-white/40 hover:border-[#FBBF24] hover:text-[#FBBF24] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FBBF24]"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Call Guruji</span>
                </a>

                <button
                  type="button"
                  onClick={onScrollToBooking}
                  className="text-sm font-medium text-[#FBBF24] hover:text-white underline underline-offset-4 py-2 px-1 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FBBF24]"
                >
                  बुकिंग फॉर्म भरें
                </button>
              </div>

              {/* Clean Slide Controls */}
              <div className="mt-8 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 max-w-xl">
                <p className="text-xs sm:text-sm font-medium text-[#CBD5E1]">
                  {currentMedia.caption}
                </p>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-[#94A3B8] tabular-nums mr-1">
                    0{currentIndex + 1} / 0{HERO_MEDIA.length}
                  </span>

                  <button
                    type="button"
                    onClick={goToPrev}
                    aria-label="Previous darshan slide"
                    className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg border border-white/25 text-white hover:border-[#FBBF24] hover:text-[#FBBF24] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsPaused((prev) => !prev)}
                    aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
                    className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg border border-white/25 text-white hover:border-[#FBBF24] hover:text-[#FBBF24] transition-colors cursor-pointer"
                  >
                    {isPaused ? (
                      <Play className="w-3.5 h-3.5" />
                    ) : (
                      <Pause className="w-3.5 h-3.5" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={goToNext}
                    aria-label="Next darshan slide"
                    className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg border border-white/25 text-white hover:border-[#FBBF24] hover:text-[#FBBF24] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Crisp Framed Active Darshan Preview */}
            <div className="hidden lg:flex lg:col-span-5 justify-end">
              <div className="relative w-full max-w-[340px] aspect-[4/5] rounded-xl overflow-hidden border border-white/20 bg-[#0F172A] shadow-2xl">
                {HERO_MEDIA.map((item, idx) => {
                  const isActive = idx === currentIndex;
                  return (
                    <div
                      key={item.id}
                      className={`absolute inset-0 transition-all duration-700 ease-out will-change-[opacity,transform] ${
                        isActive
                          ? 'opacity-100 scale-100'
                          : 'opacity-0 scale-105 pointer-events-none'
                      }`}
                    >
                      {item.type === 'video' ? (
                        <video
                          ref={cardVideoRef}
                          src={item.src}
                          muted
                          playsInline
                          preload="auto"
                          className="w-full h-full object-cover object-center"
                        />
                      ) : (
                        <SacredImage
                          src={item.src}
                          alt={item.alt}
                          className="w-full h-full object-cover object-center"
                          fallbackTitle={item.caption}
                        />
                      )}
                    </div>
                  );
                })}

                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#090F1D]/90 via-[#090F1D]/45 to-transparent pointer-events-none"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 flex items-center justify-between gap-2 text-xs text-white">
                  <span className="font-medium truncate">{currentMedia.caption}</span>
                  <span className="text-[#FBBF24] font-semibold tabular-nums shrink-0">
                    0{currentIndex + 1}/0{HERO_MEDIA.length}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Column Orientation Strip Below Hero */}
      <div className="bg-[#EFF3F8] border-b border-[#CBD5E1]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#CBD5E1]">
            {ORIENTATION_ITEMS.map((item) => (
              <div key={item.label} className="py-5 sm:px-6 first:sm:pl-0 last:sm:pr-0">
                <p className="text-xs font-medium text-[#475569]">{item.label}</p>
                <p className="mt-1 text-sm sm:text-base font-semibold text-[#0F172A] tabular-nums">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
