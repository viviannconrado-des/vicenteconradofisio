import { content } from '@/config/content';
import { SectionCard } from './SectionCard';
import { WhatsAppLink } from './WhatsAppLink';
import { Footer } from './Footer';
export function ContactSection() {
  const data = content.contactSection;
  return <SectionCard id="contato" dark className="contact-section"><div className="contact-copy">
    <h2>{data.title}</h2><p>{data.support}</p><WhatsAppLink variant="on-dark" label={data.button} />
  </div><Footer /></SectionCard>;
}
