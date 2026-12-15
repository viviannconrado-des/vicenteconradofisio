import { useEffect } from 'react';

/** Animate only on entry; content is never hidden while waiting or without JS. */
export function EntranceAnimations() {
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const animations = new Set<Animation>();
    const elements = document.querySelectorAll<HTMLElement>(
      '.sticky-copy, .indicator-item, .timeline-item, .pillar-card, .about-copy, .section-photo, .faq-content > h2, .faq-list > .expandable-card, .contact-copy, .site-footer',
    );
    const observer = new IntersectionObserver((entries) => {
      entries.filter(entry => entry.isIntersecting).forEach((entry, index) => {
        const element = entry.target as HTMLElement;
        observer.unobserve(element);
        if (element.dataset['entered']) return;
        element.dataset['entered'] = 'true';
        if (preference.matches) return;
        const style = getComputedStyle(element);
        const animation = element.animate([
          { opacity: 0, transform: 'translateY(12px)' },
          { opacity: 1, transform: 'translateY(0px)' },
        ], {
          duration: Number.parseFloat(style.getPropertyValue('--entrance-duration')) || 450,
          delay: index * (Number.parseFloat(style.getPropertyValue('--entrance-stagger')) || 60),
          easing: style.getPropertyValue('--entrance-easing').trim() || 'cubic-bezier(0.22, 1, 0.36, 1)',
        });
        animations.add(animation);
        animation.finished.then(() => animations.delete(animation)).catch(() => animations.delete(animation));
      });
    }, { threshold: 0, rootMargin: '0px 0px -24px 0px' });
    elements.forEach(element => observer.observe(element));
    const cancelForReducedMotion = () => { if (preference.matches) animations.forEach(animation => animation.cancel()); };
    preference.addEventListener('change', cancelForReducedMotion);
    return () => {
      observer.disconnect();
      preference.removeEventListener('change', cancelForReducedMotion);
      animations.forEach(animation => animation.cancel());
    };
  }, []);
  return null;
}
