import React from 'react';
import { COMPANY_CONFIG } from '../config/company';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'light' }) => {
  const textColor = variant === 'dark' ? 'text-white' : 'text-neutral-900';
  const strokeColor = variant === 'dark' ? '#FFFFFF' : '#171717';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${textColor}`}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="2" y="4" width="28" height="24" rx="3" stroke={strokeColor} strokeWidth="2.2" />
        <path
          d="M9 10C11.5 10 11.5 13 9 13C11.5 13 11.5 16 9 16C11.5 16 11.5 19 9 19C11.5 19 11.5 22 9 22"
          stroke="#DC2626"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <line x1="16" y1="8.5" x2="16" y2="23.5" stroke={strokeColor} strokeWidth="2" strokeLinecap="round" />
        <path
          d="M23 10C20.5 10 20.5 13 23 13C20.5 13 20.5 16 23 16C20.5 16 20.5 19 23 19C20.5 19 20.5 22 23 22"
          stroke="#DC2626"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
      <span className="font-display text-xl font-extrabold tracking-tight">
        {COMPANY_CONFIG.name}
      </span>
    </span>
  );
};
