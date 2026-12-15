import type { ReactNode } from 'react';

export function SectionCard({ id, children }: { id: string; children?: ReactNode }) {
  return <section id={id} data-testid={`section-${id}`} className="section-card"><div className="section-container">{children}</div></section>;
}
