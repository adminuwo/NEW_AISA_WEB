'use client';

import React, { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import {
  CookieConsentChoice,
  getStoredCookieConsent,
  setStoredCookieConsent,
} from '@/services/webStorage';

export function CookieConsentModal() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const existing = getStoredCookieConsent();
    if (!existing) {
      setVisible(true);
    }
  }, []);

  const handleChoice = (choice: CookieConsentChoice) => {
    setVisible(false);
    setStoredCookieConsent(choice);
  };

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#12111A]/55 px-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-sm rounded-3xl border p-6 text-center shadow-2xl"
        style={{
          background: 'var(--modal-gradient)',
          borderColor: 'var(--card-border)',
        }}
      >
        <img
          src="/images/aisa-logo.png"
          alt="AISA™"
          className="mx-auto mb-3 h-12 w-auto object-contain"
        />

        <h2 className="text-lg font-extrabold" style={{ color: 'var(--text-dark)' }}>
          {t('cookieTitle') || 'Cookie & Storage Preferences'}
        </h2>
        <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          {t('cookieDesc') ||
            'We use essential storage to keep you signed in and remember your preferences.'}
        </p>

        <div
          className="mt-4 space-y-1.5 rounded-2xl border p-3 text-left text-xs"
          style={{
            background: 'var(--card-bg)',
            borderColor: 'var(--card-border)',
            color: 'var(--text-dark)',
          }}
        >
          <p>
            • <strong>{t('cookieEssentialLabel') || 'Essential:'}</strong>{' '}
            {t('cookieEssentialDesc') || 'Authentication, security & language settings.'}
          </p>
          <p>
            • <strong>{t('cookieNonEssentialLabel') || 'Analytics:'}</strong>{' '}
            {t('cookieNonEssentialDesc') || 'Helps us improve AISA™ experience.'}
          </p>
        </div>

        <div className="mt-5 space-y-2.5">
          <button
            type="button"
            onClick={() => handleChoice('all')}
            className="flex w-full items-center justify-center gap-2 rounded-2xl py-3 text-sm font-bold text-white shadow-md transition hover:opacity-95"
            style={{
              background: 'linear-gradient(90deg, #4F46E5 0%, #7C3AED 100%)',
            }}
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>{t('acceptAll') || 'Accept All'}</span>
          </button>

          <button
            type="button"
            onClick={() => handleChoice('essential')}
            className="w-full rounded-2xl border py-2.5 text-xs font-bold transition hover:opacity-90"
            style={{
              background: 'var(--card-bg)',
              borderColor: 'var(--card-border)',
              color: 'var(--text-muted)',
            }}
          >
            {t('rejectNonEssential') || 'Reject Non-Essential'}
          </button>
        </div>
      </div>
    </div>
  );
}

