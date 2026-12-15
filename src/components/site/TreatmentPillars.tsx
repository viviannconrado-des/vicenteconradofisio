import { Dumbbell, Scale, Move, Armchair, ShieldCheck } from 'lucide-react';
import { content } from '@/config/content';
import { SectionCard } from './SectionCard';
import { ExpandableCard } from './ExpandableCard';
const icons = [Dumbbell, Scale, Move, Armchair, ShieldCheck];
export function TreatmentPillars() {
  return <SectionCard id="pilares"><div className="split-layout pillars-layout">
    <div className="sticky-copy"><h2>{content.treatmentPillars.title}</h2></div>
    <div className="pillars-grid">{content.treatmentPillars.items.map((item, index) => {
      const Icon = icons[index] ?? ShieldCheck;
      return <ExpandableCard key={item.title} id={`pilar-${index + 1}`} title={item.title} initiallyOpen={index === 0} desktopAlwaysOpen
        icon={<Icon className="pillar-icon" strokeWidth={1.1} aria-hidden="true" />}><p>{item.description}</p></ExpandableCard>;
    })}</div>
  </div></SectionCard>;
}
