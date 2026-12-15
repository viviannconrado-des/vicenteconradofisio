import { useEffect, useState } from 'react';
import { WhatsAppLink } from './WhatsAppLink';

export function FloatingWhatsAppCTA({ menuOpen = false }: { menuOpen?: boolean }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const hero = document.querySelector('#inicio .whatsapp-link');
    const contact = document.getElementById('contato');
    if (!hero || !contact) return;
    document.documentElement.classList.add('has-mobile-contact');
    const states = new Map<Element, boolean>();
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => states.set(entry.target, entry.isIntersecting));
      setVisible(states.has(hero) && states.get(hero) === false && states.get(contact) !== true);
    }, { threshold: 0 });
    observer.observe(hero);
    observer.observe(contact);
    return () => {
      observer.disconnect();
      document.documentElement.classList.remove('has-mobile-contact');
    };
  }, []);
  const shown = visible && !menuOpen;
  return <div className={`mobile-contact-dock${shown ? ' is-visible' : ''}`} data-testid="mobile-contact-dock"
    aria-hidden={!shown} inert={!shown}>
    <WhatsAppLink floating label="Falar no WhatsApp" />
  </div>;
}
