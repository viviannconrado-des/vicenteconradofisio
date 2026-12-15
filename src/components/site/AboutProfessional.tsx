import { Fragment } from 'react';
import { content } from '@/config/content';
import { photographs } from '@/config/photographs';
import { SectionCard } from './SectionCard';
import { ProfessionalPhoto } from './ProfessionalPhoto';
const emphasis = ['Vicente Conrado da Silva', 'CREFITO-CE 229723-F', 'Universidade Federal do Ceará', 'Centro Universitário Estácio do Ceará'];
function HighlightedText({ text }: { text: string }) {
  return <>{text.split(new RegExp(`(${emphasis.join('|')})`, 'g')).map((part, index) => <Fragment key={index}>{emphasis.includes(part) ? <strong>{part}</strong> : part}</Fragment>)}</>;
}
export function AboutProfessional() {
  return <SectionCard id="sobre" className={photographs.professional.src ? 'has-photo' : ''}><div className="about-layout">
    <ProfessionalPhoto photo={photographs.professional} />
    <div className="about-copy"><h2>{content.aboutProfessional.title}</h2>
      {content.aboutProfessional.paragraphs.map((text) => <p key={text}><HighlightedText text={text} /></p>)}
    </div>
  </div></SectionCard>;
}
