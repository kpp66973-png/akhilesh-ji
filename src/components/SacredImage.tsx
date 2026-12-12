import { useState } from 'react';

interface SacredImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SacredImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'त्र्यंबकेश्वर धाम',
}: SacredImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#090F1D] text-[#FBBF24] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          className="w-10 h-10 mb-3 opacity-80"
          viewBox="0 0 48 48"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path d="M24 6v36M16 14c0 6 3 9 8 9s8-3 8-9M12 20c0 8 5 12 12 12s12-4 12-12" />
          <path d="M18 42h12" strokeLinecap="round" />
        </svg>
        <span className="text-sm font-medium tracking-wide text-[#F9E8C8]">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
