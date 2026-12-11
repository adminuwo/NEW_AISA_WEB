import { API_BASE_URL } from '@/constants/env';
import { slugifyAgent } from '@/lib/seo';
import { ApiAgent, normalizeAgent, NormalizedAgent } from '@/services/aiMallApi';
import { sortAllCategoryAgents } from '@/utils/marketplaceAgents';

const FALLBACK_FLAGSHIP_AGENTS: ApiAgent[] = [
  {
    _id: 'aisa',
    slug: 'aisa',
    agentName: 'AISA™',
    category: 'Business OS',
    description:
      'Your intelligent personal AI assistant for multilingual chat, workflow automation, document & image analysis, and smart reminders.',
    url: 'https://aisa24.com',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.uwo.aisa',
    appStoreUrl: 'https://apps.apple.com/in/app/aisa/id6779135418',
    pricing: { type: 'Free' },
  },
  {
    _id: 'ai-legal',
    slug: 'ai-legal',
    agentName: 'AI Legal',
    category: 'Business OS',
    description:
      'Intelligent legal research, contract drafting, case summary, and compliance guidance powered by AISA™.',
    url: 'https://ailegal.aisa24.com',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.uwo.ailegal',
    appStoreUrl: 'https://apps.apple.com/in/app/ai-legal/id6797449251',
    pricing: { type: 'Freemium' },
  },
  {
    _id: 'uwo-connect',
    slug: 'uwo-connect',
    agentName: 'UWO Connect',
    category: 'Business OS',
    description:
      'Unified communication and smart collaboration workspace for modern teams and enterprises.',
    url: 'https://uwo24.com',
    pricing: { type: 'Free' },
  },
  {
    _id: 'ai-education',
    slug: 'ai-education',
    agentName: 'AI Education',
    category: 'Business OS',
    description:
      "UWO's smart AI-powered learning, concept simplification, and academic productivity companion.",
    url: 'https://aischool.aisa24.com',
    pricing: { type: 'Free' },
  },
];

function extractRawList(data: unknown): ApiAgent[] {
  if (Array.isArray(data)) return data as ApiAgent[];
  if (typeof data === 'object' && data !== null) {
    const obj = data as { agents?: unknown; data?: unknown };
    if (Array.isArray(obj.agents)) return obj.agents as ApiAgent[];
    if (Array.isArray(obj.data)) return obj.data as ApiAgent[];
  }
  return [];
}

export async function fetchServerMarketplaceAgents(): Promise<NormalizedAgent[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/agents`, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(3000),
    });
    if (res.ok) {
      const json = await res.json();
      const rawList = extractRawList(json);
      if (rawList.length > 0) {
        return sortAllCategoryAgents(rawList.map(normalizeAgent));
      }
    }
  } catch {
    // Fallback to flagship agents during offline build or transient outage
  }

  return sortAllCategoryAgents(FALLBACK_FLAGSHIP_AGENTS.map(normalizeAgent));
}

export async function findServerAgentBySlug(
  slug: string
): Promise<NormalizedAgent | null> {
  const agents = await fetchServerMarketplaceAgents();
  const target = decodeURIComponent(slug).toLowerCase();
  const found = agents.find((a) => {
    const generatedSlug = slugifyAgent(a.agentName, a.slug, a._id || a.id);
    return (
      generatedSlug === target ||
      (a.slug && a.slug.toLowerCase() === target) ||
      (a._id && a._id.toLowerCase() === target) ||
      (a.id && a.id.toLowerCase() === target)
    );
  });
  return found || null;
}
