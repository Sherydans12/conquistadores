import type { ImageMetadata } from 'astro';
import heroImage from '../assets/images/home/fachada-colegio-conquistadores-hero.webp';
import workshopImage from '../assets/images/home/taller-de-musica.webp';
import academyImage from '../assets/images/home/academia-de-teatro.webp';
import videoImage from '../assets/images/home/video-un-mundo-de-diferencias.webp';
import wroImage from '../assets/images/activities/world-robot-olympiad-2025.webp';
import galaImage from '../assets/images/activities/2026/gala-raiz-folclorica-2026/featured.webp';
import familyImage from '../assets/images/activities/dia-de-la-familia-2025.webp';
import { enrollmentGuideHref } from './enrollment';
import { familyPortal } from './family-portal';

export interface Activity {
  title: string;
  date: string;
  dateLabel: string;
  category: string;
  href: string;
  image: ImageMetadata;
  alt: string;
}

export const home = {
  announcement: {
    visible: true,
    text: 'Ya comenzó el proceso de pago de matrículas 2027',
    href: enrollmentGuideHref,
  },
  hero: {
    image: heroImage,
    alt: 'Fachada azul del Colegio Conquistadores en Coquimbo',
    eyebrow: 'Comunidad educativa en Coquimbo',
    title: 'Colegio Conquistadores',
    tagline: 'Aprender con alegría',
    primaryCta: {
      label: 'Ir al Portal de Pagos',
      href: familyPortal.url,
      external: true,
    },
    secondaryCta: {
      label: 'Conoce Matrículas 2027',
      href: '/matriculas-2027/',
    },
  },
  quickAccess: [
    {
      label: 'Matrículas 2027',
      icon: 'calendar',
      description: 'Orientación y documentos del proceso.',
      href: '/matriculas-2027/',
      external: false,
    },
    {
      label: 'Documentos',
      icon: 'documents',
      description: 'Calendarios, planes y reglamentos.',
      href: '/documentos/',
      external: false,
    },
    {
      label: 'Portal de pagos',
      icon: 'payments',
      description: 'Pagos y certificados para familias.',
      href: familyPortal.url,
      external: true,
    },
    {
      label: 'Contacto',
      icon: 'contact',
      description: 'Ubicación y canales oficiales.',
      href: '#contacto',
      external: false,
    },
  ],
  introduction: {
    eyebrow: 'Nuestro colegio',
    title: 'Una educación que reconoce a cada estudiante',
    body: 'Somos una comunidad educativa particular con una visión moderna e inclusiva. Promovemos aprendizajes alegres y efectivos, valorando la diversidad, las capacidades y el trabajo conjunto de estudiantes, familias y docentes.',
  },
  institutional: [
    {
      icon: 'history',
      title: 'Historia',
      body: 'El Colegio Conquistadores fue fundado en 2018 por el profesor Arturo Galleguillos Trigo. Comenzó con cursos de 1° a 3° básico y ha ampliado progresivamente su propuesta educativa con un equipo comprometido y metodologías lúdicas.',
    },
    {
      icon: 'mission',
      title: 'Misión',
      body: 'Brindar una educación integral e inclusiva, fomentando habilidades cognitivas, afectivas, artísticas y deportivas en un ambiente de alegría y respeto.',
    },
    {
      icon: 'vision',
      title: 'Visión',
      body: 'Formar personas íntegras, con sólidos valores y capacidades académicas, que generen oportunidades y contribuyan activamente a la sociedad.',
    },
    {
      icon: 'values',
      title: 'Valores',
      body: 'Respeto, solidaridad, innovación y compromiso guían el aprendizaje, el trabajo en equipo, el conocimiento y la inclusión.',
    },
  ],
  attributes: [
    {
      id: 'integral',
      title: 'Educación integral',
      body: 'Aprendizajes académicos, afectivos, artísticos y deportivos que acompañan el desarrollo de cada estudiante.',
    },
    {
      id: 'inclusive',
      title: 'Comunidad inclusiva',
      body: 'Una cultura de respeto que reconoce la diversidad y promueve la participación de toda la comunidad.',
    },
    {
      id: 'active',
      title: 'Aprendizaje activo',
      body: 'Metodologías lúdicas y experiencias que conectan conocimiento, creatividad y colaboración.',
    },
  ],
  activities: [
    {
      title: 'Gala de Raíz Folclórica 2026',
      date: '2026-10-02',
      dateLabel: '2 de octubre de 2026',
      category: 'Comunidad',
      href: '/2026/10/02/gala-raiz-folclorica-2026/',
      image: galaImage,
      alt: 'Estudiantes en escena durante la Gala de Raíz Folclórica 2026',
    },
    {
      title:
        'Colegio Conquistadores lleva su innovación a la World Robot Olympiad Chile',
      date: '2025-10-06',
      dateLabel: '6 de octubre de 2025',
      category: 'Innovación',
      href: '/2025/10/06/colegio-conquistadores-lleva-su-innovacion-a-la-world-robot-olympiad-chile/',
      image: wroImage,
      alt: 'Estudiantes del Colegio Conquistadores en la World Robot Olympiad Chile',
    },
    {
      title: 'Día de la Familia 2025',
      date: '2025-05-19',
      dateLabel: '19 de mayo de 2025',
      category: 'Convivencia',
      href: '/2025/05/19/dia-de-la-familia-2025/',
      image: familyImage,
      alt: 'Comunidad del Colegio Conquistadores durante el Día de la Familia 2025',
    },
  ] satisfies Activity[],
  enrichment: [
    {
      title: 'Talleres',
      body: 'Experiencias divertidas y educativas que incluyen música, motricidad y el mundo de saberes.',
      href: '/talleres/',
      linkLabel: 'Conocer talleres',
      image: workshopImage,
      alt: 'Estudiantes participando en un taller de música',
    },
    {
      title: 'Academias',
      body: 'Programas deportivos, artísticos y de bienestar para explorar intereses, crear y compartir.',
      href: '/academias/',
      linkLabel: 'Conocer academias',
      image: academyImage,
      alt: 'Estudiantes participando en una academia de teatro',
    },
  ],
  video: {
    title: 'Un mundo de diferencias',
    description:
      'Una mirada a una experiencia artística de nuestra comunidad educativa.',
    youtubeId: 'Ff5jlg1Ez98',
    externalUrl: 'https://www.youtube.com/watch?v=Ff5jlg1Ez98',
    thumbnail: videoImage,
    alt: 'Miniatura del video institucional Un mundo de diferencias',
  },
} as const;
