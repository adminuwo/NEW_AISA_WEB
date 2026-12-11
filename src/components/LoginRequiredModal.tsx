'use client';

import React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { LogIn, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface LoginRequiredModalProps {
  visible: boolean;
  actionLabel?: string;
  onClose: () => void;
  onSignIn?: () => void;
}

export function LoginRequiredModal({
  visible,
  actionLabel,
  onClose,
  onSignIn,
}: LoginRequiredModalProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { t } = useLanguage();

  if (!visible) return null;

  const isMarketplace = pathname?.startsWith('/marketplace');

  const handleSignIn = () => {
    onClose();
    if (onSignIn) {
      onSignIn();
    } else {
      router.push('/login');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#12111A]/50 px-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative w-full max-w-sm rounded-3xl border p-6 text-center shadow-2xl"
        style={{
          background: 'var(--modal-gradient)',
          borderColor: 'var(--card-border)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3.5 right-3.5 flex h-8 w-8 items-center justify-center rounded-full transition hover:opacity-85"
          style={{ background: 'var(--card-bg)', color: 'var(--text-muted)' }}
          aria-label={t('close') || 'Close'}
        >
          <X className="h-4 w-4" />
        </button>

        <img
          src={isMarketplace ? '/images/aimall-logo.png' : '/images/aisa-logo.png'}
          alt={isMarketplace ? 'AI Mall' : 'AISA™'}
          className="mx-auto mb-3 h-14 w-auto object-contain"
        />

        <h2 className="text-xl font-extrabold" style={{ color: 'var(--text-dark)' }}>
          {t('signInModalTitle') || 'Sign in to AISA™'}
        </h2>
        <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          {t('signInModalSubtitle') ||
            (actionLabel
              ? `Sign in to ${actionLabel}. Guests can browse freely, and signing in unlocks full AI chat & agent actions.`
              : 'Guests can browse freely, and signing in unlocks full AI chat & agent actions.')}
        </p>

        <div className="mt-5 space-y-2.5">
          <button
            type="button"
            onClick={handleSignIn}
            className="flex w-full items-center justify-center gap-2 rounded-2xl py-3 text-sm font-bold text-white shadow-md transition hover:opacity-95"
            style={{
              background: 'linear-gradient(90deg, #4F46E5 0%, #7C3AED 100%)',
            }}
          >
            <LogIn className="h-4 w-4" />
            <span>{t('signIn') || 'Sign In'}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-2xl border py-2.5 text-xs font-bold transition hover:opacity-90"
            style={{
              background: 'var(--card-bg)',
              borderColor: 'var(--card-border)',
              color: 'var(--text-muted)',
            }}
          >
            {t('maybeLater') || 'Maybe Later'}
          </button>
        </div>
      </div>
    </div>
  );
}

