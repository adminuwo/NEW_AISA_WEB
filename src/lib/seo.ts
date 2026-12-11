import type { Metadata } from 'next';
import { SITE_URL } from '@/constants/env';

export const BRAND_NAME = 'AISA™';
export const BRAND_FULL_NAME = 'AISA™ — Artificial Intelligence Super App & AI Mall';
export const DEFAULT_DESCRIPTION =
  'AISA™ (aisa24.com) is your unified AI assistant and AI Mall marketplace. Chat with AISA in 19+ languages, automate tasks & reminders, analyze documents and images, and discover specialized AI agents including AI Legal, UWO Connect, and AI Education.';

export const CORE_KEYWORDS = [
  'AISA',
  'AISA AI',
  'AISA24',
  'aisa24.com',
  'AISA Super App',
  'AI Mall',
  'AISA AI Assistant',
  'AI Agents Marketplace',
  'AI Legal',
  'AI Education',
  'UWO Connect',
  'Multilingual AI Assistant',
  'Indian AI Assistant',
  'UWO AI',
];

export function buildCanonicalUrl(path = '/'): string {
  const clean = path === '/' ? '' : path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${clean}`;
}

export function buildPageMetadata({
  title,
  description = DEFAULT_DESCRIPTION,
  path = '/',
  keywords = [],
  noIndex = false,
  ogImage = '/images/aisa-logo.png',
}: {
  title: string;
  description?: string;
  path?: string;
  keywords?: string[];
  noIndex?: boolean;
  ogImage?: string;
}): Metadata {
  const canonical = buildCanonicalUrl(path);
  const fullTitle = title.includes('AISA') ? title : `${title} | ${BRAND_NAME}`;
  const imageUrl = ogImage.startsWith('http') ? ogImage : `${SITE_URL}${ogImage}`;

  return {
    title: fullTitle,
    description,
    keywords: Array.from(new Set([...CORE_KEYWORDS, ...keywords])),
    alternates: {
      canonical,
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          googleBot: {
            index: false,
            follow: false,
          },
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
          },
        },
    openGraph: {
      type: 'website',
      url: canonical,
      siteName: BRAND_NAME,
      title: fullTitle,
      description,
      locale: 'en_IN',
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${BRAND_NAME} - Unified AI Super App & Marketplace`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [imageUrl],
    },
  };
}

export function getOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'AISA™',
    alternateName: ['AISA', 'AISA AI', 'AI Mall', 'AISA24'],
    url: SITE_URL,
    logo: `${SITE_URL}/images/aisa-logo.png`,
    sameAs: [
      'https://play.google.com/store/apps/details?id=com.uwo.aisa',
      'https://apps.apple.com/in/app/aisa/id6779135418',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      url: `${SITE_URL}/help`,
      availableLanguage: ['English', 'Hindi'],
    },
  };
}

export function getWebSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'AISA™',
    alternateName: 'AISA AI Super App',
    url: SITE_URL,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_URL}/marketplace?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function getSoftwareApplicationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'AISA™ — AI Assistant & AI Mall',
    applicationCategory: 'ProductivityApplication',
    operatingSystem: 'Web, Android, iOS',
    url: SITE_URL,
    image: `${SITE_URL}/images/aisa-logo.png`,
    description: DEFAULT_DESCRIPTION,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'INR',
    },
  };
}

export function slugifyAgent(name?: string, slug?: string, id?: string): string {
  const base = (slug || name || id || 'agent')
    .toLowerCase()
    .replace(/™|®|©/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return base || String(id || 'agent');
}

