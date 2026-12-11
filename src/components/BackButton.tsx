'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { LanguageCode } from '@/constants/i18n';
import { useLanguage } from '@/context/LanguageContext';

const BACK_LABELS: Record<LanguageCode, string> = {
  en: 'Back',
  hi: 'वापस',
  mr: 'मागे',
  bn: 'ফিরে যান',
  ta: 'பின்செல்',
  te: 'వెనక్కి',
  gu: 'પાછા',
  pa: 'ਵਾਪਸ',
  kn: 'ಹಿಂದೆ',
  ml: 'മടങ്ങുക',
  sa: 'प्रतिगच्छतु',
  ar: 'رجوع',
  es: 'Atrás',
  fr: 'Retour',
  de: 'Zurück',
  ru: 'Назад',
  zh: '返回',
  ja: '戻る',
  pt: 'Voltar',
};

export function BackButton({
  fallbackHref = '/',
  label,
  iconOnly = false,
  className = '',
}: {
  fallbackHref?: string;
  label?: string;
  iconOnly?: boolean;
  className?: string;
}) {
  const router = useRouter();
  const { languageCode } = useLanguage();
  const resolvedLabel = label || BACK_LABELS[languageCode] || 'Back';

  const handleBack = () => {
    if (typeof window !== 'undefined' && window.history.length > 1) {
      router.back();
    } else {
      router.push(fallbackHref);
    }
  };

  if (iconOnly) {
    return (
      <button
        type="button"
        onClick={handleBack}
        aria-label={resolvedLabel}
        title={resolvedLabel}
        className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition hover:opacity-85 ${className}`}
        style={{
          background: 'var(--input-bg)',
          borderColor: 'var(--border-light)',
          color: 'var(--text-dark)',
        }}
      >
        <ArrowLeft className="h-4 w-4" />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleBack}
      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold shadow-2xs transition hover:opacity-90 ${className}`}
      style={{
        background: 'var(--card-bg)',
        borderColor: 'var(--border-light)',
        color: 'var(--primary-text)',
      }}
    >
      <ArrowLeft className="h-3.5 w-3.5" />
      <span>{resolvedLabel}</span>
    </button>
  );
}

