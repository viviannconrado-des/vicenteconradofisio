import { MapPin } from 'lucide-react';
import { content } from '@/config/content';
import { photographs } from '@/config/photographs';
import { SectionCard } from './SectionCard';
import { WhatsAppLink } from './WhatsAppLink';
import { ProfessionalPhoto } from './ProfessionalPhoto';
export function Hero() {
  const hero = content.hero;
  return <SectionCard id="inicio" className={`hero-section${photographs.hero.src ? ' has-photo' : ''}`}>
    <div className="hero-layout">
      <div className="hero-copy">
        <div className="location-chip"><MapPin size={22} strokeWidth={1.3} aria-hidden="true" /><span>{hero.location}</span></div>
        <h1>{hero.title.split('ativo, seguro e independente')[0]}<span className="text-primary">ativo, seguro e independente</span></h1>
        <p className="hero-subtitle">{hero.subtitle}</p>
        <WhatsAppLink label={hero.button} />
      </div>
      <ProfessionalPhoto photo={photographs.hero} priority />
    </div>
  </SectionCard>;
}
