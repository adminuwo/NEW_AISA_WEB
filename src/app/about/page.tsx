import React from 'react';
import type { Metadata } from 'next';
import { AboutUs } from '@/components/AboutUs';
import { WebsiteShell } from '@/components/WebsiteShell';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'About AISA™ — an AI assistant by UWO™ (Unified Web Options & Services Pvt. Ltd.)',
  description:
    'AISA™ is an AI assistant made by Unified Web Options & Services Private Limited (UWO™), Jabalpur. Chat in 19 languages, analyse files and images, and use one account on web, Android and iOS.',
  path: '/about',
  keywords: [
    'About AISA',
    'What is AISA',
    'UWO',
    'Unified Web Options & Services Private Limited',
    'AI assistant India',
    'aisa24.com',
  ],
});

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'AISA™',
  legalName: 'Unified Web Options & Services Private Limited',
  alternateName: 'UWO™',
  url: 'https://aisa24.com',
  email: 'admin@uwo24.com',
  telephone: '+91-8358990909',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Jabalpur',
    addressRegion: 'Madhya Pradesh',
    addressCountry: 'IN',
  },
};

export default function AboutPage() {
  return (
    <WebsiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
      <article className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-20">
        <AboutUs />
      </article>
    </WebsiteShell>
  );
}
