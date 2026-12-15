import heroAsset from '@/assets/vicente-atendimento-enquadrado.webp.asset.json';
import professionalAsset from '@/assets/vicente-retrato.webp.asset.json';
export type Photograph = { src: string | null; position: string; alt: string; width: number; height: number };
export const photographs: { hero: Photograph; professional: Photograph } = {
  hero: { src: heroAsset.url, position: '50% 50%', alt: 'Vicente Conrado de jaleco, conversando e gesticulando durante um atendimento', width: 960, height: 1200 },
  professional: { src: professionalAsset.url, position: '50% 50%', alt: 'Vicente Conrado, fisioterapeuta, sorrindo', width: 960, height: 1200 },
};
