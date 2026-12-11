import React from 'react';
import type { Metadata } from 'next';
import { BackButton } from '@/components/BackButton';
import { LegalPoliciesView } from '@/components/LegalPoliciesView';
import { WebsiteShell } from '@/components/WebsiteShell';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Cookie Policy — AISA™',
  description:
    'Learn how AISA™ (aisa24.com) and AI Mall™ use essential and preference cookies and local browser storage.',
  path: '/cookies',
});

export default function CookiesPage() {
  return (
    <WebsiteShell>
      <article className="mx-auto max-w-4xl space-y-6 px-4 py-10 sm:px-6">
        <BackButton fallbackHref="/" />
        <LegalPoliciesView initialTab="cookies" showPageTitle={true} />
      </article>
    </WebsiteShell>
  );
}

