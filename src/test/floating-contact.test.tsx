import { act, cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { FloatingWhatsAppCTA } from '@/components/site/FloatingWhatsAppCTA';

afterEach(() => { cleanup(); vi.unstubAllGlobals(); });
it('keeps the floating link away while an in-section contact button is visible', () => {
  let callback: IntersectionObserverCallback | undefined;
  vi.stubGlobal('IntersectionObserver', class {
    constructor(cb: IntersectionObserverCallback) { callback = cb; }
    observe() {} disconnect() {}
  });
  render(<><section id="inicio"><a className="whatsapp-link" href="https://wa.me/5585996683642">Contato</a></section><FloatingWhatsAppCTA /></>);
  const contact = screen.getByRole('link', { name: 'Contato' });
  const entry = (isIntersecting: boolean): IntersectionObserverEntry => ({ target: contact, isIntersecting, boundingClientRect: contact.getBoundingClientRect(), intersectionRatio: isIntersecting ? 1 : 0, intersectionRect: contact.getBoundingClientRect(), rootBounds: null, time: 0 });
  act(() => callback?.([entry(true)], {} as IntersectionObserver));
  expect(screen.queryByRole('link', { name: 'Conversar pelo WhatsApp' })).not.toBeInTheDocument();
  act(() => callback?.([entry(false)], {} as IntersectionObserver));
  expect(screen.getByRole('link', { name: 'Conversar pelo WhatsApp' })).toHaveAttribute('href', 'https://wa.me/5585996683642');
});
