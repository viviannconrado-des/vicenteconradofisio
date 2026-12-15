import { useCallback, useEffect, useRef, useState } from 'react';
import { useHydrated } from '@tanstack/react-router';
import { desktopNavigation } from '@/config/content';
import { professional } from '@/config/professional';
import { MobileMenu } from './MobileMenu';
import { WhatsAppLink } from './WhatsAppLink';

export function Header({ onMenuChange }: { onMenuChange?: (open: boolean) => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const hydrated = useHydrated();
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  useEffect(() => {
    const element = header.current;
    if (!element) return;
    const observer = new ResizeObserver(() => {
      document.documentElement.style.setProperty('--header-height', `${element.getBoundingClientRect().height}px`);
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      document.documentElement.style.removeProperty('--header-height');
    };
  }, []);
  useEffect(() => { onMenuChange?.(menuOpen); }, [menuOpen, onMenuChange]);
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 900px)');
    const closeOnDesktop = () => { if (desktop.matches) closeMenu(); };
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, [closeMenu]);
  return <>
    <header ref={header} className="site-header">
      <a className="professional-name" href="#inicio" aria-label={`${professional.name}, ${professional.title} — Início`}>
        <span className="font-semibold">{professional.name}</span>{' '}
        <span className="professional-title">| {professional.title}</span>
      </a>
      <nav className="desktop-nav" aria-label="Navegação principal">
        {desktopNavigation.map((item) => <a key={item.id} href={`#${item.id}`}>{item.label}</a>)}
        <WhatsAppLink variant="secondary" />
      </nav>
      <button id="mobile-menu-toggle" className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
        aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen}
        aria-controls="mobile-menu" disabled={!hydrated} onClick={() => setMenuOpen((open) => !open)}>
        <span aria-hidden="true" /><span aria-hidden="true" />
      </button>
    </header>
    {menuOpen && <MobileMenu onClose={closeMenu} />}
  </>;
}
