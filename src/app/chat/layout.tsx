import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'AISA™ App — AI Chat Workspace',
  description:
    'Chat with AISA™ in 19+ languages, upload images & documents, use voice input, and manage synced conversations.',
  path: '/chat',
});

export default function ChatLayout({ children }: { children: React.ReactNode }) {
  return children;
}

