import { MessageCircle } from 'lucide-react';
import { whatsapp } from '@/config/whatsapp';

export function WhatsAppLink({ variant = 'primary', floating = false, label = 'WhatsApp' }: {
  variant?: 'primary' | 'secondary' | 'on-dark'; floating?: boolean; label?: string;
}) {
  return (
    <a href={whatsapp.url} target="_blank" rel="noopener noreferrer"
      className={`whatsapp-link whatsapp-${variant}${floating ? ' floating-whatsapp' : ''}`}
      aria-label={floating ? 'Conversar pelo WhatsApp' : undefined}>
      <MessageCircle size={24} strokeWidth={1.3} aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
