import type { PujaService } from '../data/pujas';

interface VedicSymbolProps {
  type: PujaService['symbolType'];
  className?: string;
}

export function VedicSymbol({ type, className = 'w-6 h-6' }: VedicSymbolProps) {
  switch (type) {
    case 'trishul':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 2v20" />
          <path d="M6 5c0 4.5 2.5 7 6 7s6-2.5 6-7" />
          <path d="M9 17h6" />
        </svg>
      );
    case 'om':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="4" />
          <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
        </svg>
      );
    case 'kalash':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M8 9h8l1.5 4.5a5.5 5.5 0 0 1-11 0L8 9Z" />
          <path d="M9 9V7h6v2" />
          <path d="M12 4a2.5 2.5 0 0 1 2.5 3h-5A2.5 2.5 0 0 1 12 4Z" />
          <path d="M7 20h10" />
        </svg>
      );
    case 'lotus':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 4c2.2 3 3 6.2 0 10-3-3.8-2.2-7 0-10Z" />
          <path d="M12 14c3.5-1 6-3.8 6.5-7.5-3.2.5-5.5 2.7-6.5 7.5Z" />
          <path d="M12 14c-3.5-1-6-3.8-6.5-7.5 3.2.5 5.5 2.7 6.5 7.5Z" />
          <path d="M4 18h16" />
        </svg>
      );
    case 'lingam':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M9 14V8.5a3 3 0 0 1 6 0V14" />
          <path d="M5 14h14a2 2 0 0 1 0 4H5a2 2 0 0 1 0-4Z" />
          <path d="M8 20h8" />
        </svg>
      );
    case 'diya':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 3c1.6 2 2.2 3.5 0 5.5-2.2-2-1.6-3.5 0-5.5Z" />
          <path d="M4 13h16c-1 4-4 6-8 6s-7-2-8-6Z" />
          <path d="M8 21h8" />
        </svg>
      );
  }
}
