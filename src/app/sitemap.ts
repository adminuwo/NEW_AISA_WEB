import type { MetadataRoute } from 'next';
import { API_BASE_URL, SITE_URL } from '@/constants/env';
import { slugifyAgent } from '@/lib/seo';

interface AgentEntry {
  _id?: string;
  id?: string;
  slug?: string;
  agentName?: string;
  updatedAt?: string;
}

async function fetchPublicAgentSlugs(): Promise<Array<{ slug: string; updatedAt?: string }>> {
  try {
    const res = await fetch(`${API_BASE_URL}/agents`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) return [];
    const data = await res.json();
    const list: AgentEntry[] = Array.isArray(data)
      ? data
      : Array.isArray(data?.agents)
        ? data.agents
        : Array.isArray(data?.data)
          ? data.data
          : [];
    const seen = new Set<string>();
    const results: Array<{ slug: string; updatedAt?: string }> = [];
    for (const item of list) {
      const slug = slugifyAgent(item.agentName, item.slug, item._id || item.id);
      if (slug && !seen.has(slug)) {
        seen.add(slug);
        results.push({ slug, updatedAt: item.updatedAt });
      }
    }
    return results;
  } catch {
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/features`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/marketplace`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/chat`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/plans`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/help`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/cookies`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
  ];

  const agentSlugs = await fetchPublicAgentSlugs();
  const agentRoutes: MetadataRoute.Sitemap = agentSlugs.map((a) => ({
    url: `${SITE_URL}/marketplace/${encodeURIComponent(a.slug)}`,
    lastModified: a.updatedAt ? new Date(a.updatedAt) : now,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  return [...staticRoutes, ...agentRoutes];
}

