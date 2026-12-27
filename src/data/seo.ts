// SEO: výchozí titulek, náhledový obrázek a strukturovaná data (schema.org JSON-LD).
// Veřejná metadata obsahují jen informace zveřejněné na úvodu.
import { site } from './site';
const name = site.name;

export const SITE_URL = 'https://suchanek.dev';

// Titulky drž do ~60 znaků, popisy do ~155. Doména v titulku úvodu pomáhá na dotazy
// typu „suchanek dev“, které jinak vyhrává GitHub repo se stejným názvem.
export const defaultTitle = 'Mariusz Suchanek – vývojář webových aplikací | suchanek.dev';

// Náhled při sdílení (LinkedIn, Messenger, WhatsApp…). Generuje ho scripts/generate-assets.sh.
export const ogImage = {
  path: '/og.png',
  width: 1200,
  height: 630,
  alt: `${name} – vývojář a projektový manažer`,
};

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const person = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name,
  givenName: 'Mariusz',
  familyName: 'Suchanek',
  url: `${SITE_URL}/`,
  email: `mailto:${site.email}`,
  jobTitle: ['Vývojář', 'Projektový manažer'],
  sameAs: [site.linkedin, site.github],
};

const website = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: 'suchanek.dev',
  alternateName: name,
  inLanguage: 'cs',
  author: { '@id': PERSON_ID },
};

export const homeSchema = {
  '@context': 'https://schema.org',
  '@graph': [website, person],
};

export const cvSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    website,
    person,
    {
      '@type': 'ProfilePage',
      '@id': `${SITE_URL}/cv#webpage`,
      url: `${SITE_URL}/cv`,
      name: `CV – ${name}`,
      inLanguage: 'cs',
      isPartOf: { '@id': WEBSITE_ID },
      mainEntity: { '@id': PERSON_ID },
    },
  ],
};
