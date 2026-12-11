import React from 'react';
import type { Metadata } from 'next';
import { BackButton } from '@/components/BackButton';
import { LegalPoliciesView } from '@/components/LegalPoliciesView';
import { WebsiteShell } from '@/components/WebsiteShell';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Terms of Service — AISA™',
  description:
    'Review the Terms of Service for using AISA™ (aisa24.com), UWO™, and AI Mall™ platforms.',
  path: '/terms',
});

export default function TermsPage() {
  return (
    <WebsiteShell>
      <article className="mx-auto max-w-4xl space-y-6 px-4 py-10 sm:px-6">
        <BackButton fallbackHref="/" />
        <LegalPoliciesView initialTab="terms" showPageTitle={true} />
      </article>
    </WebsiteShell>
  );
}

