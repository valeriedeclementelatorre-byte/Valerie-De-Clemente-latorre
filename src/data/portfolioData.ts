export interface LookbookItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  category: string;
  deliverables: string;
  recommendedPlan: string;
}

export interface ServicePlan {
  id: string;
  tierLabel: string;
  badgeText?: string;
  name: string;
  price: string;
  period: string;
  description: string;
  perk?: {
    icon: string;
    text: string;
  };
  features: string[];
  ctaLabel: string;
  variant: 'base' | 'pro' | 'advanced';
  filledChecks?: boolean;
}

export interface CarouselSlide {
  index: number;
  title: string;
  note: string;
}

export const CONTACT_EMAIL = 'valeriedeclementelatorre@gmail.com';

export const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    id: 'video-vertical',
    title: 'Producción de Video Vertical',
    description:
      'Grabación y dirección de video vertical adaptada al tono de tu marca para lograr alcance orgánico y conexión real.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBwB6uJ2wNT3IwY4Eu9vyzfOvj8vYhYi2gXv8_8DTPurR8enE62ia_LiKDUzkUYsbtwQCUU6C8zpB5D_07Td2xH118S8OtxxWbNNitAj1HVo_8HMF0UBlH53N3gjcIYyo6hQAMpK34-vRRMCPtKhVpe7QO7LFZizSiJ50e4SQJ65kDP_7MWiZkTwjd6jpWhoKPXdGpfAfKrG5GUuVYdJRofFnE7LBEGV0cT1pV7nNOy_bOgOOMDpwgZag',
    imageAlt:
      'Creadora de contenido grabando video vertical con teléfono en trípode dentro de un estudio luminoso',
    category: 'Reels & TikTok · 9:16',
    deliverables: 'Guion visual, grabación con luz natural, edición rítmica y corrección de color',
    recommendedPlan: 'Plan Pro',
  },
  {
    id: 'identidad-visual',
    title: 'Identidad Visual Coherente',
    description:
      'Composiciones limpias, piezas para historias y visuales de estilo de vida diseñados según la estética de tu marca.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrD63RzEC3XjoXNMyaoG0TksKSEi0TVAYIHigw7XcLq8qnJK5PmTGLDWZG-GY_fXD1ZyZy1zlGtlKnW42k0keFAgtG2YHgQ0RIprmqWNo4kQkNFNYFTgzqEqju5lL5VGpI3w_KLdx6sfLRTp2x41WdPiQV4-Daf7ngJdRKbpCrjVNnTgjKW4C8h2q1iBusEfVxEVHNHcSQMSXqJwMvnslsPIuR06mjjpJZ3HYBisskeSgQfuyQXsYBrZVEc',
    imageAlt:
      'Collage visual de bienestar y estilo de vida con composiciones de rutina diaria',
    category: 'Carruseles & Historias · 4:5',
    deliverables: 'Dirección de arte editorial, fotografía de producto y plantillas coherentes',
    recommendedPlan: 'Plan Base',
  },
  {
    id: 'estrategia-campanas',
    title: 'Estrategia y Campañas',
    description:
      'Guías visuales, listas de tomas y piezas de campaña planificadas para impulsar los lanzamientos de tu marca.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAeMdtfb7nCiPBYVy5WmqNumjgiA9bLSk_-hhYeJGuXTVIrFKzQzaZ2Pll8SzoF4q_1_xVLpNqp_J4iQ2as6uM5YDlYYgXM156HgobPf5lHxzooKZMH5fnUmOlVgcjs2Iotlr_PqrobK-5MmcQT9cohIwqEgP6zP0ZfGTLT69oEP_bzyzfrA4NhRfPVzxj08nPkzj7P2ydWFdNRBC0uDAUPvFdVinPL45Dmq_tcJqb8PVQR1ZwX_jqs9R0',
    imageAlt:
      'Mesa de trabajo de dirección creativa con computadora portátil, cámara y tarjetas impresas de marca',
    category: 'Dirección Creativa · Campaña',
    deliverables: 'Calendario editorial mensual, lista de tomas y anuncios en Meta',
    recommendedPlan: 'Plan Pro Avanzado',
  },
];

export const BRANDING_SHOWCASE = {
  imageUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrDFeV7NQa7D7gbdIFxyybQJnLEiGw468VwflwsWZK7onRtrHxcrALXpzTvQKwRSCmZQBVJgU60zvghsnSiC68xwVrsezj3s7IojLSxKD7lpOQOwAy6cL9CBDN2evF2DFgnuQ5RIjqpHzIzDqOmXrEEsM7FnTHmffVv813RVMwzHxPP7ghHFHqg2fzIdh4MTG13sMBFBoMpyQeHqI70Yrz2FyW-Q8JuqtiX3cGO7rU4bJZZ6dkbbsmXv-x4',
  imageAlt:
    'Gráfico editorial de marca con texto Amar a tu marca también significa cuidarla',
  title: 'Estrategia y Cuidado de Marca',
  subtitle: 'Identidad visual, contenido con propósito y gestión mensual',
  badge: 'Marca',
};

export const CAROUSEL_SLIDES: CarouselSlide[] = [
  {
    index: 1,
    title: 'Portada Editorial',
    note: 'Gancho visual limpio con tipografía de marca para detener el scroll.',
  },
  {
    index: 2,
    title: 'Detalle y Textura',
    note: 'Fotografía macro de producto acompañada de beneficios clave.',
  },
  {
    index: 3,
    title: 'Cierre e Interacción',
    note: 'Invitación directa a guardar, comentar o visitar tu catálogo.',
  },
];

export const SERVICE_PLANS: ServicePlan[] = [
  {
    id: 'plan-base',
    tierLabel: 'Inicial',
    name: 'Plan Base',
    price: '$65',
    period: '/ mes',
    description:
      'Renovación visual esencial para creadoras, emprendedoras y nuevos lanzamientos.',
    features: [
      '4 publicaciones por semana: 2 videos cortos, 1 carrusel y 1 fotografía editorial',
      'Edición de color, retoque profesional e historias de apoyo',
      'Elementos interactivos básicos para historias',
      'Publicidad en Meta incluida para promocionar publicaciones',
      'Entrega de galería en 5 días',
    ],
    ctaLabel: 'Reservar Plan Base',
    variant: 'base',
    filledChecks: false,
  },
  {
    id: 'plan-pro',
    tierLabel: 'Crecimiento',
    badgeText: 'Más Popular',
    name: 'Plan Pro',
    price: '$100',
    period: '/ mes',
    description:
      'Producción audiovisual de alto valor, estrategia mensual y dinámicas interactivas para acelerar tu crecimiento.',
    perk: {
      icon: 'workspace_premium',
      text: 'Incluye sesión mensual de estrategia 1 a 1',
    },
    features: [
      '3 publicaciones por semana (fotos, carruseles y Reels)',
      '8 Reels dinámicos editados al mes de alto impacto',
      'Elementos interactivos para historias y publicaciones',
      'Publicidad en Meta incluida para promocionar publicaciones',
      'Gestión y creación de página de TikTok incluida',
      'Textos incluidos y entrega prioritaria en 4 días',
    ],
    ctaLabel: 'Elegir Plan Pro',
    variant: 'pro',
    filledChecks: true,
  },
  {
    id: 'plan-pro-avanzado',
    tierLabel: 'Estudio Completo',
    badgeText: 'Nivel Máximo',
    name: 'Plan Pro Avanzado',
    price: '$120',
    period: '/ mes',
    description:
      'Nuestro nivel definitivo: máximo volumen mensual, dirección creativa integral y derechos comerciales totales.',
    perk: {
      icon: 'verified',
      text: 'Entrega prioritaria y derechos comerciales totales',
    },
    features: [
      '5 videos dinámicos tipo Reel y 2 carruseles por semana (28+ piezas al mes)',
      '12 fotografías editoriales extra, sets con utilería y tomas de apoyo',
      'Sesión mensual 1 a 1, guion visual y elementos interactivos',
      'Publicidad en Meta incluida para promocionar publicaciones',
      'Entrega prioritaria en 24–48 h y licencia comercial completa',
    ],
    ctaLabel: 'Reservar Pro Avanzado',
    variant: 'advanced',
    filledChecks: true,
  },
];
