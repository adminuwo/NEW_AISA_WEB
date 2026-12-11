import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Shared Conversation — AISA™',
  path: '/shared',
  noIndex: true,
});

export default function SharedLayout({ children }: { children: React.ReactNode }) {
  return children;
}

