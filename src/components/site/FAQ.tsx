import { content } from '@/config/content';
import { SectionCard } from './SectionCard';
import { ExpandableCard } from './ExpandableCard';
export function FAQ() {
  return <SectionCard id="duvidas"><div className="faq-content"><h2>{content.faq.title}</h2>
    <div className="faq-list">{content.faq.items.map((item, index) => <ExpandableCard key={item.question} id={`pergunta-${index+1}`} title={item.question}>
      <p>{item.answer}</p>
    </ExpandableCard>)}</div>
  </div></SectionCard>;
}
