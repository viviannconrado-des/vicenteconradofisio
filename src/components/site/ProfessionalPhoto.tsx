import type { Photograph } from '@/config/photographs';
export function ProfessionalPhoto({ photo, priority = false }: { photo: Photograph; priority?: boolean }) {
  if (!photo.src) return null;
  return <img className="section-photo" src={photo.src} alt={photo.alt} width={photo.width} height={photo.height}
    style={{ objectPosition: photo.position }} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} decoding="async" />;
}
