import React, { Suspense } from 'react';
import { ChatWorkspace } from '@/components/ChatWorkspace';

export default function ChatAppPage() {
  return (
    <Suspense
      fallback={
        <div
          className="aisa-gradient-bg flex min-h-screen items-center justify-center text-sm font-medium"
          style={{ color: 'var(--text-muted)' }}
        >
          Loading AISA™ Workspace...
        </div>
      }
    >
      <ChatWorkspace />
    </Suspense>
  );
}

