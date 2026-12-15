import type { ReactNode } from 'react';

export function SectionCard({ id, children, dark = false, className = '' }: {
  id: string; children?: ReactNode; dark?: boolean; className?: string;
}) {
  return <section id={id} data-testid={`section-${id}`} className={`section-card${dark ? ' section-dark' : ''} ${className}`}><div className="section-container">{children}</div></section>;
}
