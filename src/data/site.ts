import {
  PRODUCTION_HOST,
  PRODUCTION_URL,
  resolveSiteConfig,
  STAGING_HOST,
  STAGING_URL,
} from './site-config';

const resolvedSiteConfig = resolveSiteConfig({
  SITE_ENV: import.meta.env.SITE_ENV,
  SITE_URL: import.meta.env.SITE_URL,
});

export const site = {
  name: 'Colegio Conquistadores',
  shortName: 'Conquistadores',
  tagline: 'Aprender con alegría',
  baseUrl: resolvedSiteConfig.baseUrl,
  environment: resolvedSiteConfig.environment,
  canonicalHost: resolvedSiteConfig.canonicalHost,
  isProduction: resolvedSiteConfig.isProduction,
  indexingAllowed: resolvedSiteConfig.indexingAllowed,
  productionHost: PRODUCTION_HOST,
  productionUrl: PRODUCTION_URL,
  stagingHost: STAGING_HOST,
  stagingUrl: STAGING_URL,
  responsible: 'Arturo Javier Galleguillos Trigo',
  email: {
    display: 'galleguillostrigo@gmail.com',
    href: 'mailto:galleguillostrigo@gmail.com',
  },
  phone: {
    display: '(51) 223 4652',
    href: 'tel:+56512234652',
    international: '+56 51 223 4652',
  },
  address: {
    street: 'Las Azucenas 690',
    locality: 'Coquimbo',
    country: 'Chile',
    display: 'Las Azucenas 690, Coquimbo',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Las%20Azucenas%20690%2C%20Coquimbo',
    mapsPlaceUrl: 'https://maps.app.goo.gl/CJ8yQhXgfdu69gyM7',
    mapsDirectionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=-29.9833166%2C-71.3453063',
    mapsEmbed: {
      street: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3455.8647535825476!2d-71.34530629999999!3d-29.9833166!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9691c9206af2da67%3A0x56da5e7a020c2ea3!2sColegio%20Conquistadores!5e0!3m2!1ses-419!2scl!4v1795705000316!5m2!1ses-419!2scl',
      satellite: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3239.873206483638!2d-71.34530629999999!3d-29.9833166!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9691c9206af2da67%3A0x56da5e7a020c2ea3!2sColegio%20Conquistadores!5e1!3m2!1ses-419!2scl!4v1795705047501!5m2!1ses-419!2scl',
    },
  },
  social: {
    instagram: {
      label: 'Instagram',
      url: 'https://www.instagram.com/colegioconquistadorescoquimbo/',
    },
    youtube: {
      label: 'YouTube',
      url: 'https://www.youtube.com/watch?v=Ff5jlg1Ez98',
    },
  },
  seo: {
    defaultTitle: 'Colegio Conquistadores | Aprender con alegría',
    defaultDescription:
      'Colegio Conquistadores de Coquimbo: educación integral e inclusiva, aprendizaje con alegría y una comunidad comprometida.',
    defaultImage: '/images/brand/colegio-conquistadores-og.webp',
    themeColor: '#1d2f70',
    locale: 'es_CL',
  },
} as const;

export function absoluteUrl(path: string): string {
  return new URL(path, site.baseUrl).toString();
}

export function canonicalUrl(path: string): string {
  const url = new URL(path, site.baseUrl);
  url.search = '';
  url.hash = '';
  return url.toString();
}
