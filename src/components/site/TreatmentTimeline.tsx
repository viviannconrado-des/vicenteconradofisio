import { useEffect, useRef, useState } from 'react';
import { content } from '@/config/content';
import { SectionCard } from './SectionCard';
export function TreatmentTimeline() {
  const [active, setActive] = useState<string | null>(null);
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a,b) => a.boundingClientRect.top - b.boundingClientRect.top);
      const current = visible[0];
      if (current) setActive(current.target.id);
    }, { rootMargin: '-49% 0px -49% 0px', threshold: 0 });
    list.current?.querySelectorAll('li').forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);
  return <SectionCard id="atendimento" dark><div className="split-layout">
    <div className="sticky-copy"><h2>{content.treatmentTimeline.title}</h2></div>
    <ol ref={list} className="timeline-list">{content.treatmentTimeline.steps.map((step) => <li key={step.number} id={`etapa-${step.number}`}
      data-testid={`etapa-${step.number}`} className={`timeline-item${active === `etapa-${step.number}` ? ' is-active' : ''}`}>
      <span className="step-number" aria-hidden="true">{step.number}</span>
      <div><h3>{step.title}</h3><p>{step.description}</p></div>
    </li>)}</ol>
  </div></SectionCard>;
}
