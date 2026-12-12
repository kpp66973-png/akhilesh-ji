import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, MessageCircle } from 'lucide-react';
import { BOOKING_PUJA_OPTIONS, WHATSAPP_NUMBER } from '../data/pujas';

interface BookingSectionProps {
  selectedPuja: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  puja?: string;
}

export function BookingSection({ selectedPuja }: BookingSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [puja, setPuja] = useState(selectedPuja);
  const [date, setDate] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedText, setSubmittedText] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedPuja) {
      setPuja(selectedPuja);
      setSubmittedUrl(null);
      setErrors((prev) => ({ ...prev, puja: undefined }));
    }
  }, [selectedPuja]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!name.trim()) {
      nextErrors.name = 'कृपया अपना नाम लिखें।';
    }
    const digitsOnly = phone.replace(/[^\d]/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.phone = 'कृपया सही 10 अंकों का मोबाइल नंबर लिखें।';
    }
    if (!puja) {
      nextErrors.puja = 'कृपया पूजा का चयन करें।';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildWhatsAppPayload = () => {
    const formattedText = [
      'Namaste Pandit Akhilesh Guruji',
      '',
      `Name: ${name.trim()}`,
      `Mobile: ${phone.trim()}`,
      `Puja: ${puja}`,
      `Date: ${date || 'तिथि परामर्श हेतु'}`,
      `Message: ${message.trim() || 'पूजा विधि एवं समय की जानकारी चाहिए।'}`,
      '',
      'Mujhe puja booking karwani hai.',
    ].join('\n');

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      formattedText
    )}`;
    return { formattedText, url };
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      return;
    }
    const { formattedText, url } = buildWhatsAppPayload();
    setSubmittedText(formattedText);
    setSubmittedUrl(url);
    setCopied(false);
  };

  const handleCopyMessage = async () => {
    if (!submittedText) return;
    try {
      await navigator.clipboard.writeText(submittedText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="booking" className="py-16 lg:py-24 bg-[#0F172A] text-white">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Booking Guidance */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#FBBF24]">
              त्वरित एवं सरल बुकिंग
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white">
              पूजा बुकिंग करें
            </h2>
            <p className="mt-4 text-base text-[#CBD5E1] leading-[1.8]">
              अपनी जानकारी भरें और सीधे WhatsApp पर भेजें। त्र्यंबकेश्वर में पूजा की
              उपलब्धता, शुभ मुहूर्त एवं आवश्यक सामग्री की जानकारी आपको शीघ्र प्रदान की
              जाएगी।
            </p>

            <div className="mt-8 pt-6 border-t border-[#1E293B] space-y-4 text-sm text-[#CBD5E1]">
              <div>
                <p className="font-semibold text-[#FBBF24]">01. पूजा व तिथि चुनें</p>
                <p className="mt-1 text-[#94A3B8]">
                  अपनी संभावित यात्रा तिथि दर्ज करें या मुहूर्त जानने के लिए तिथि खाली
                  छोड़ दें।
                </p>
              </div>
              <div>
                <p className="font-semibold text-[#FBBF24]">
                  02. WhatsApp पर संदेश भेजें
                </p>
                <p className="mt-1 text-[#94A3B8]">
                  जानकारी भरने के बाद आपका संदेश स्वतः तैयार होकर WhatsApp पर खुल जाएगा।
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Booking Form or Confirmation */}
          <div className="lg:col-span-7">
            <div className="bg-[#1E293B] border border-[#334155] rounded-xl p-6 sm:p-8">
              {!submittedUrl ? (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-sm font-medium text-[#E2E8F0] mb-1.5"
                      >
                        आपका नाम <span className="text-[#FBBF24]">*</span>
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                        }}
                        placeholder="आपका पूरा नाम"
                        aria-invalid={Boolean(errors.name)}
                        className="w-full px-4 py-3 rounded-lg bg-[#F8FAFC] text-[#0F172A] placeholder-[#64748B] border border-[#CBD5E1] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      />
                      {errors.name && (
                        <p role="alert" className="mt-1.5 text-xs font-medium text-[#FCA5A5]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-sm font-medium text-[#E2E8F0] mb-1.5"
                      >
                        आपका मोबाइल नंबर <span className="text-[#FBBF24]">*</span>
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                        }}
                        placeholder="उदा. 9876543210"
                        aria-invalid={Boolean(errors.phone)}
                        className="w-full px-4 py-3 rounded-lg bg-[#F8FAFC] text-[#0F172A] placeholder-[#64748B] border border-[#CBD5E1] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      />
                      {errors.phone && (
                        <p role="alert" className="mt-1.5 text-xs font-medium text-[#FCA5A5]">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="booking-puja"
                        className="block text-sm font-medium text-[#E2E8F0] mb-1.5"
                      >
                        पूजा चुनें <span className="text-[#FBBF24]">*</span>
                      </label>
                      <select
                        id="booking-puja"
                        value={puja}
                        onChange={(e) => {
                          setPuja(e.target.value);
                          if (errors.puja) setErrors((p) => ({ ...p, puja: undefined }));
                        }}
                        aria-invalid={Boolean(errors.puja)}
                        className="w-full px-4 py-3 rounded-lg bg-[#F8FAFC] text-[#0F172A] border border-[#CBD5E1] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      >
                        <option value="">पूजा चुनें</option>
                        {BOOKING_PUJA_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.puja && (
                        <p role="alert" className="mt-1.5 text-xs font-medium text-[#FCA5A5]">
                          {errors.puja}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block text-sm font-medium text-[#E2E8F0] mb-1.5"
                      >
                        संभावित तिथि (वैकल्पिक)
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg bg-[#F8FAFC] text-[#0F172A] border border-[#CBD5E1] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-message"
                      className="block text-sm font-medium text-[#E2E8F0] mb-1.5"
                    >
                      अपना संदेश लिखें
                    </label>
                    <textarea
                      id="booking-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="गोत्र, कुल सदस्यों की संख्या या कोई विशेष प्रश्न लिखें..."
                      className="w-full px-4 py-3 rounded-lg bg-[#F8FAFC] text-[#0F172A] placeholder-[#64748B] border border-[#CBD5E1] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-6 text-base font-semibold text-[#0F172A] bg-[#F59E0B] hover:bg-[#FBBF24] rounded-lg transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FBBF24]"
                  >
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                    <span>WhatsApp पर Booking भेजें</span>
                  </button>
                </form>
              ) : (
                <div className="space-y-5" role="status" aria-live="polite">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#16A34A] text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">
                        आपका बुकिंग संदेश तैयार है
                      </h3>
                      <p className="mt-1 text-sm text-[#CBD5E1]">
                        नीचे दिए गए बटन पर क्लिक करके सीधे पंडित अखिलेश गुरुजी को WhatsApp
                        पर संदेश भेजें।
                      </p>
                    </div>
                  </div>

                  <pre className="p-4 rounded-lg bg-[#0F172A] border border-[#334155] text-sm text-[#E2E8F0] whitespace-pre-wrap font-sans leading-relaxed">
                    {submittedText}
                  </pre>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm sm:text-base font-semibold text-[#0F172A] bg-[#F59E0B] hover:bg-[#FBBF24] rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>WhatsApp खोलें</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-white border border-[#475569] hover:border-[#FBBF24] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>{copied ? 'कॉपी हो गया' : 'संदेश कॉपी करें'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSubmittedUrl(null)}
                      className="px-3 py-3 text-sm font-medium text-[#94A3B8] hover:text-white underline underline-offset-4 cursor-pointer"
                    >
                      विवरण बदलें
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
