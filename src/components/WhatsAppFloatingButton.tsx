import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/company';

export const WhatsAppFloatingButton: React.FC = () => {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a empresa pelo WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex h-13 items-center gap-2.5 rounded-full bg-red-600 px-4 text-sm font-bold text-white shadow-lg transition-transform duration-150 hover:scale-[1.03] hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline whitespace-nowrap">WhatsApp</span>
    </a>
  );
};
