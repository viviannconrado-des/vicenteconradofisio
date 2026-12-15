import { useEffect, useRef } from 'react';
import { navigation } from '@/config/content';

export function MobileMenu({ onClose }: { onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const toggleButton = document.getElementById('mobile-menu-toggle');
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panel.current?.querySelector<HTMLAnchorElement>('a')?.focus();
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key !== 'Tab') return;
      const links = panel.current?.querySelectorAll<HTMLAnchorElement>('a');
      const first = links?.[0];
      const last = links?.[links.length - 1];
      const toggle = document.getElementById('mobile-menu-toggle');
      if (event.shiftKey && document.activeElement === toggle) { event.preventDefault(); last?.focus(); }
      else if (event.shiftKey && document.activeElement === first) { event.preventDefault(); toggle?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); toggle?.focus(); }
      else if (!event.shiftKey && document.activeElement === toggle) { event.preventDefault(); first?.focus(); }
    };
    document.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKey);
      toggleButton?.focus({ preventScroll: true });
    };
  }, [onClose]);

  return <div className="mobile-menu-backdrop" onClick={onClose}>
    <div ref={panel} id="mobile-menu" className="mobile-menu-panel" onClick={(event) => event.stopPropagation()}>
      <nav aria-label="Navegação móvel">
        {navigation.map((item) => <a key={item.id} href={`#${item.id}`} onClick={onClose}>{item.label}</a>)}
      </nav>
    </div>
  </div>;
}
