import { Footprints, Armchair, Dumbbell, RotateCcw, House } from 'lucide-react';
import { content } from '@/config/content';
import { SectionCard } from './SectionCard';
const icons = [Footprints, Armchair, Dumbbell, RotateCcw, House];
export function ServiceIndicators() {
  const data = content.serviceIndicators;
  return <SectionCard id="quando"><div className="split-layout">
    <div className="sticky-copy"><h2>{data.title}</h2><p>{data.support}</p></div>
    <ul className="indicator-list">{data.items.map((text, index) => {
      const Icon = icons[index] ?? House;
      return <li key={text} className="inner-card indicator-item"><Icon className="content-icon" strokeWidth={1.3} aria-hidden="true" /><p>{text}</p></li>;
    })}</ul>
  </div></SectionCard>;
}
