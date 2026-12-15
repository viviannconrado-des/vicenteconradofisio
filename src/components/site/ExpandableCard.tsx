import { useState, type ReactNode } from 'react';
import { Plus } from 'lucide-react';
export function ExpandableCard({ id, title, children, icon, initiallyOpen = false, desktopAlwaysOpen = false }: {
  id: string; title: string; children: ReactNode; icon?: ReactNode; initiallyOpen?: boolean; desktopAlwaysOpen?: boolean;
}) {
  const [open, setOpen] = useState(initiallyOpen);
  return <div className={`inner-card expandable-card${open ? ' is-open' : ''}${desktopAlwaysOpen ? ' pillar-card' : ''}`}>
    <h3><button type="button" id={`${id}-trigger`} aria-expanded={open} aria-controls={`${id}-panel`} onClick={() => setOpen((value) => !value)}>
      {icon}<span>{title}</span><Plus className="expand-icon" size={24} strokeWidth={1.3} aria-hidden="true" />
    </button>{desktopAlwaysOpen && <span className="pillar-desktop-heading">{icon}<span>{title}</span></span>}</h3>
    <div id={`${id}-panel`} className="expand-panel" role="region" aria-labelledby={`${id}-trigger`} inert={desktopAlwaysOpen ? undefined : !open}>
      <div className="expand-panel-inner"><div className="expand-description">{children}</div></div>
    </div>
  </div>;
}
