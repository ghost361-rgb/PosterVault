import { MessageCircle } from 'lucide-react';
import { STORE_INFO } from '../data/catalog';

export function FloatingWhatsApp() {
  return (
    <a
      href={STORE_INFO.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with PosterVault on WhatsApp (${STORE_INFO.whatsappDisplay})`}
      title="WhatsApp only — not for normal calls"
      className="fixed right-4 bottom-4 z-50 inline-flex h-12 items-center gap-2 rounded-full bg-[#25D366] px-4 text-sm font-semibold text-[#041B0D] shadow-[0_12px_28px_-8px_rgba(37,211,102,0.55)] transition-transform duration-150 hover:scale-105 hover:bg-[#2EE070] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0F] sm:right-6 sm:bottom-6 sm:h-12"
    >
      <MessageCircle className="h-5 w-5 shrink-0 fill-current" aria-hidden="true" />
      <span className="hidden whitespace-nowrap sm:inline">WhatsApp</span>
    </a>
  );
}
