import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft } from 'lucide-react';
import { AgentDetailActions } from '@/components/AgentDetailActions';
import { AppShell } from '@/components/AppShell';
import { SITE_URL } from '@/constants/env';
import { buildPageMetadata, slugifyAgent } from '@/lib/seo';
import { findServerAgentBySlug } from '@/lib/serverAgents';
import { getAgentAppLinks, getFlagshipAgentLocalLogo } from '@/utils/marketplaceAgents';

export const revalidate = 300;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const agent = await findServerAgentBySlug(slug);
  if (!agent) {
    return buildPageMetadata({
      title: 'AI Agent Not Found',
      path: `/marketplace/${slug}`,
      noIndex: true,
    });
  }

  const canonicalSlug = slugifyAgent(agent.agentName, agent.slug, agent._id || agent.id);
  const desc =
    agent.description ||
    `Explore ${agent.agentName} on AISA™ AI Mall (aisa24.com). Launch on web, Android, or iOS.`;

  return buildPageMetadata({
    title: `${agent.agentName} — AISA™ AI Mall Agent`,
    description: desc,
    path: `/marketplace/${canonicalSlug}`,
    keywords: [agent.agentName, 'AISA', 'AI Mall', agent.category || 'AI Agent'],
  });
}

export default async function AgentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const agent = await findServerAgentBySlug(slug);
  if (!agent) {
    notFound();
  }

  const links = getAgentAppLinks(agent);
  const localLogo = getFlagshipAgentLocalLogo(agent.agentName, agent.resolvedAvatar);
  const logoSrc =
    (agent.resolvedAvatar && !agent.resolvedAvatar.toLowerCase().includes('aisalogo.svg')
      ? agent.resolvedAvatar
      : null) ||
    localLogo ||
    '/images/aisa-mark.png';

  const canonicalSlug = slugifyAgent(agent.agentName, agent.slug, agent._id || agent.id);

  const softwareJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: agent.agentName,
    applicationCategory: agent.category || 'BusinessApplication',
    operatingSystem: 'Web, Android, iOS',
    url: `${SITE_URL}/marketplace/${canonicalSlug}`,
    description:
      agent.description || `${agent.agentName} is an AI agent in the AISA™ AI Mall ecosystem.`,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'INR',
    },
  };

  return (
    <AppShell showSidebarByDefault={true}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <Link
          href="/marketplace"
          className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold hover:underline"
          style={{ color: 'var(--primary-text)' }}
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to AI Mall Marketplace
        </Link>

        <article className="aisa-card rounded-3xl p-6 shadow-lg sm:p-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <img
              src={logoSrc}
              alt={`${agent.agentName} logo`}
              className="h-20 w-20 rounded-2xl border object-contain p-2"
              style={{ borderColor: 'var(--border-light)', background: 'var(--input-bg)' }}
            />
            <div>
              <span
                className="inline-block rounded-full px-3 py-0.5 text-xs font-bold uppercase tracking-wider"
                style={{ background: 'var(--pill-bg)', color: 'var(--primary-text)' }}
              >
                {agent.category || 'AI Agent'}
              </span>
              <h1
                className="mt-2 text-3xl font-extrabold tracking-tight"
                style={{ color: 'var(--text-dark)' }}
              >
                {agent.agentName}
              </h1>
            </div>
          </div>

          <p
            className="mt-6 text-sm leading-relaxed sm:text-base"
            style={{ color: 'var(--text-muted)' }}
          >
            {agent.description ||
              `${agent.agentName} is part of the AISA™ AI Mall ecosystem, built to supercharge productivity and specialized workflows.`}
          </p>

          <AgentDetailActions
            agentName={agent.agentName}
            webUrl={links.web}
            playStoreUrl={links.playStore}
            appStoreUrl={links.appStore}
          />
        </article>
      </div>
    </AppShell>
  );
}

