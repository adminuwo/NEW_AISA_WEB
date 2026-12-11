import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'AISA™ — Artificial Intelligence Super App & AI Mall',
    short_name: 'AISA™',
    description:
      'Chat with AISA™ in 19+ languages, automate tasks, and explore specialized AI agents in the AI Mall marketplace.',
    start_url: '/',
    display: 'standalone',
    background_color: '#F7F4FF',
    theme_color: '#4F46E5',
    icons: [
      {
        src: '/icon.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/favicon.png',
        sizes: '192x192',
        type: 'image/png',
      },
    ],
  };
}

