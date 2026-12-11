import type { NormalizedAgent } from '@/services/aiMallApi';

export interface AgentAppLinks {
  playStore: string;
  appStore: string;
  web: string;
}

export interface AgentDownloadTarget {
  url: string;
  platform: 'android' | 'ios';
  accessibilityLabel: string;
}

export function buildLaunchUrl(raw?: string): string {
  if (!raw) return '';
  const trimmed = raw.trim();
  if (!trimmed || trimmed === '/') return '';
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

export function getAgentAppLinks(agent: NormalizedAgent): AgentAppLinks {
  const name = (agent.agentName || '').toLowerCase();
  const slug = (agent.slug || '').toLowerCase();
  const url = (agent.url || agent.access?.redirectUrl || '').toLowerCase();
  const androidCandidate = buildLaunchUrl(
    agent.playStoreUrl || agent.androidUrl || agent.apkUrl || agent.downloadUrl
  );
  const iosCandidate = buildLaunchUrl(agent.appStoreUrl || agent.iosUrl);

  if (name.includes('legal') || slug.includes('legal') || url.includes('ailegal')) {
    return {
      playStore:
        androidCandidate ||
        'https://play.google.com/store/apps/details?id=com.uwo.ailegal',
      appStore:
        iosCandidate ||
        'https://apps.apple.com/in/app/ai-legal/id6797449251',
      web: buildLaunchUrl(agent.url || 'https://ailegal.aisa24.com'),
    };
  }

  if (name.trim() === 'aisa' || name.includes('aisa™') || slug === 'aisa') {
    return {
      playStore:
        androidCandidate ||
        'https://play.google.com/store/apps/details?id=com.uwo.aisa',
      appStore:
        iosCandidate ||
        'https://apps.apple.com/in/app/aisa/id6779135418',
      web: buildLaunchUrl(agent.url || 'https://aisa24.com'),
    };
  }

  if (name.includes('school') || slug.includes('school') || url.includes('aischool')) {
    return {
      playStore: androidCandidate,
      appStore: iosCandidate,
      web: buildLaunchUrl(agent.url || 'https://aischool.aisa24.com'),
    };
  }

  return {
    playStore: androidCandidate,
    appStore: iosCandidate,
    web: buildLaunchUrl(agent.access?.redirectUrl || agent.url),
  };
}

export function getAgentDownloadTarget(
  agent: NormalizedAgent
): AgentDownloadTarget | null {
  const links = getAgentAppLinks(agent);

  if (links.playStore) {
    return {
      url: links.playStore,
      platform: 'android',
      accessibilityLabel: `Download ${agent.agentName} for Android`,
    };
  }
  if (links.appStore) {
    return {
      url: links.appStore,
      platform: 'ios',
      accessibilityLabel: `Download ${agent.agentName} on App Store`,
    };
  }
  return null;
}

function cleanAgentKey(value?: string | null): string {
  return (value || '').toLowerCase().replace(/[^a-z0-9]/g, '');
}

export function getAllCategoryAgentPriority(agent: NormalizedAgent): number {
  const nameKey = cleanAgentKey(agent.agentName);
  const slugKey = cleanAgentKey(agent.slug);

  if (nameKey.startsWith('aieducation') || slugKey.startsWith('aieducation')) return 0;
  if (nameKey.startsWith('ailegal') || slugKey.startsWith('ailegal')) return 1;
  if (nameKey.startsWith('uwoconnect') || slugKey.startsWith('uwoconnect')) return 2;
  if (nameKey === 'aisa' || slugKey === 'aisa') return 3;
  return Number.MAX_SAFE_INTEGER;
}

export function sortAllCategoryAgents(
  list: NormalizedAgent[]
): NormalizedAgent[] {
  return list
    .map((agent, index) => ({
      agent,
      index,
      rank: getAllCategoryAgentPriority(agent),
    }))
    .sort((a, b) => (a.rank !== b.rank ? a.rank - b.rank : a.index - b.index))
    .map((entry) => entry.agent);
}

export function getFlagshipAgentLocalLogo(
  name: string,
  uri?: string | null
): string | null {
  const nameKey = cleanAgentKey(name);
  const lowerUri = (uri || '').toLowerCase();

  if (
    nameKey === 'aisa' ||
    (nameKey.includes('aisa') && !nameKey.includes('connect')) ||
    lowerUri.includes('aisalogo.svg')
  ) {
    return '/images/aisa-logo.png';
  }
  if (nameKey.startsWith('ailegal')) {
    return '/images/ai-legal-logo.png';
  }
  if (nameKey.startsWith('uwoconnect') || lowerUri.includes('uwo-connect')) {
    return '/images/uwo-connect-logo.png';
  }
  if (nameKey.startsWith('aieducation') || lowerUri.includes('ai-education')) {
    return '/images/ai-education-logo.png';
  }
  return null;
}

