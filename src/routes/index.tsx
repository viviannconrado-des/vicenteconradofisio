import { useState } from 'react';
import { EntranceAnimations } from '@/components/site/EntranceAnimations';
import { createFileRoute } from '@tanstack/react-router';
import { Header } from '@/components/site/Header';
import { Hero } from '@/components/site/Hero';
import { ServiceIndicators } from '@/components/site/ServiceIndicators';
import { TreatmentTimeline } from '@/components/site/TreatmentTimeline';
import { TreatmentPillars } from '@/components/site/TreatmentPillars';
import { AboutProfessional } from '@/components/site/AboutProfessional';
import { FAQ } from '@/components/site/FAQ';
import { ContactSection } from '@/components/site/ContactSection';
import { FloatingWhatsAppCTA } from '@/components/site/FloatingWhatsAppCTA';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Vicente Conrado | Fisioterapeuta' },
    { name: 'description', content: 'Fisioterapia domiciliar para pessoas idosas em Fortaleza (CE). Vicente Conrado, fisioterapeuta.' },
    { property: 'og:title', content: 'Vicente Conrado | Fisioterapeuta' },
    { property: 'og:description', content: 'Fisioterapia domiciliar para pessoas idosas em Fortaleza (CE).' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary' },
  ] }),
  component: Index,
});

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  return <>
    <Header onMenuChange={setMenuOpen} />
    <EntranceAnimations />
    <main className="page-sections">
      <Hero />
      <ServiceIndicators />
      <TreatmentTimeline />
      <TreatmentPillars />
      <AboutProfessional />
      <FAQ />
      <ContactSection />
    </main>
    <FloatingWhatsAppCTA menuOpen={menuOpen} />
  </>;
}
