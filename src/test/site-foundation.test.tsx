import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { MobileMenu } from '@/components/site/MobileMenu';
import { WhatsAppLink } from '@/components/site/WhatsAppLink';
import { navigation } from '@/config/content';

afterEach(cleanup);
describe('Contact destination', () => {
  it.each(['primary', 'secondary', 'on-dark'] as const)('%s opens the exact WhatsApp destination', (variant) => {
    render(<WhatsAppLink variant={variant} />);
    expect(screen.getByRole('link', { name: 'WhatsApp' })).toHaveAttribute('href', 'https://wa.me/5585996683642');
  });
});
describe('Mobile menu closing', () => {
  it('closes with Escape', () => {
    const close = vi.fn(); render(<MobileMenu onClose={close} />);
    fireEvent.keyDown(document, { key: 'Escape' }); expect(close).toHaveBeenCalledOnce();
  });
  it('closes on outside click, not inside the panel', () => {
    const close = vi.fn(); const { container } = render(<MobileMenu onClose={close} />);
    fireEvent.click(screen.getByRole('navigation')); expect(close).not.toHaveBeenCalled();
    const backdrop = container.firstElementChild;
    if (!backdrop) throw new Error('Menu absent');
    fireEvent.click(backdrop); expect(close).toHaveBeenCalledOnce();
  });
  it.each(navigation)('closes when selecting $label', (item) => {
    const close = vi.fn(); render(<MobileMenu onClose={close} />);
    fireEvent.click(screen.getByRole('link', { name: item.label })); expect(close).toHaveBeenCalledOnce();
  });
});
