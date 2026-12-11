import React from 'react';
import type { Metadata } from 'next';
import { BackButton } from '@/components/BackButton';
import { WebsiteShell } from '@/components/WebsiteShell';
import { PlansPanel } from '@/components/WorkspacePanels';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'AISA™ Plans & Pricing — Free, Pro & Team Subscriptions',
  description:
    'Compare AISA™ plans: Start free with multilingual AI chat & AI Mall access, or upgrade to AISA™ Pro or Team for priority performance, advanced agents, and enterprise workflows.',
  path: '/plans',
  keywords: ['AISA Plans', 'AISA Pricing', 'AISA Pro', 'AI Mall Subscription'],
});

export default function PlansPage() {
  return (
    <WebsiteShell>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="mb-6">
          <BackButton fallbackHref="/" />
        </div>
        <PlansPanel />
      </div>
    </WebsiteShell>
  );
}
