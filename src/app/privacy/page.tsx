import React from 'react';
import type { Metadata } from 'next';
import { BackButton } from '@/components/BackButton';
import { LegalPoliciesView } from '@/components/LegalPoliciesView';
import { WebsiteShell } from '@/components/WebsiteShell';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Privacy Policy — AISA™',
  description:
    'Read the AISA™ (aisa24.com) Privacy Policy covering data collection, usage, encrypted token storage, and user privacy controls.',
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <WebsiteShell>
      <article className="mx-auto max-w-4xl space-y-6 px-4 py-10 sm:px-6">
        <BackButton fallbackHref="/" />
        <LegalPoliciesView initialTab="privacy" showPageTitle={true} />
      </article>
    </WebsiteShell>
  );
}

