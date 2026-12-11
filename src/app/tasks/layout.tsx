import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Tasks & Reminders — AISA™',
  path: '/tasks',
  noIndex: true,
});

export default function TasksLayout({ children }: { children: React.ReactNode }) {
  return children;
}

