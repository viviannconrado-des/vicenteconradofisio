/** Conteúdo deliberadamente vazio nesta etapa de fundação. */
export const content = {
  hero: {}, serviceIndicators: {}, treatmentTimeline: {}, treatmentPillars: {},
  aboutProfessional: {}, faq: {}, contactSection: {}, footer: {},
} as const;

export const navigation = [
  { id: 'inicio', label: 'Início' },
  { id: 'quando', label: 'Quando procurar' },
  { id: 'atendimento', label: 'Como funciona' },
  { id: 'pilares', label: 'O que trabalhamos' },
  { id: 'sobre', label: 'Sobre mim' },
  { id: 'duvidas', label: 'Perguntas frequentes' },
  { id: 'contato', label: 'Contato' },
] as const;
export const desktopNavigation = [
  { id: 'atendimento', label: 'Atendimento' },
  { id: 'sobre', label: 'Sobre mim' },
  { id: 'duvidas', label: 'Dúvidas' },
] as const;
