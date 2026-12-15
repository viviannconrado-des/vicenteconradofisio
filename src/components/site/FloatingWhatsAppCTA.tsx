import { useEffect, useState } from 'react';
import { WhatsAppLink } from './WhatsAppLink';
export function FloatingWhatsAppCTA() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const links = document.querySelectorAll('#inicio .whatsapp-link, #contato .whatsapp-link');
    const inView = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) inView.add(entry.target);
        else inView.delete(entry.target);
      });
      setVisible(inView.size === 0);
    }, { threshold: 0 });
    links.forEach((link) => observer.observe(link));
    return () => observer.disconnect();
  }, []);
  return visible ? <WhatsAppLink floating /> : null;
}
