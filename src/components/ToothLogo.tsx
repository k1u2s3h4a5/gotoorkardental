import React from 'react';

interface ToothLogoProps {
  className?: string;
  inverted?: boolean;
}

export const ToothLogo: React.FC<ToothLogoProps> = ({ className = '', inverted = false }) => {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="36"
          height="36"
          rx="10"
          fill={inverted ? '#0D9488' : '#0B1F3A'}
        />
        <path
          d="M12.2 10.4C10.1 10.4 8.7 12.2 8.7 14.9C8.7 18.2 10.4 20.6 11.4 24.4C11.9 26.2 12.7 27.6 13.8 27.6C14.8 27.6 15.3 25.9 16 23.6C16.5 22.1 17.2 21.3 18 21.3C18.8 21.3 19.5 22.1 20 23.6C20.7 25.9 21.2 27.6 22.2 27.6C23.3 27.6 24.1 26.2 24.6 24.4C25.6 20.6 27.3 18.2 27.3 14.9C27.3 12.2 25.9 10.4 23.8 10.4C21.8 10.4 20.2 11.6 18 11.6C15.8 11.6 14.2 10.4 12.2 10.4Z"
          fill="#FFFFFF"
        />
        <path
          d="M14.2 15.2C15.4 16.4 16.7 16.9 18 16.9C19.3 16.9 20.6 16.4 21.8 15.2"
          stroke={inverted ? '#0B1F3A' : '#0D9488'}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`font-display text-sm sm:text-base font-bold tracking-tight whitespace-nowrap ${
          inverted ? 'text-white' : 'text-navy-900'
        }`}
      >
        GOTOORKAR DENTAL CLINIC
      </span>
    </span>
  );
};
