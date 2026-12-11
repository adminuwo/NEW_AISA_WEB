'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';

const APP_VERSION = '1.0.14';

interface AboutAisaViewProps {
  onClose?: () => void;
  showHeaderCard?: boolean;
}

export function AboutAisaView({
  onClose,
  showHeaderCard = true,
}: AboutAisaViewProps) {
  const { t } = useLanguage();

  return (
    <div className="space-y-5">
      {showHeaderCard && (
        <div
          className="flex items-center gap-3.5 rounded-3xl border p-4 sm:p-5"
          style={{
            background: 'var(--surface-bg)',
            borderColor: 'var(--border-light)',
          }}
        >
          <img
            src="/images/aisa-mark.png"
            alt="AISA™"
            className="h-11 w-11 shrink-0 rounded-2xl object-contain"
          />
          <div className="min-w-0">
            <h2
              className="text-base font-extrabold sm:text-lg"
              style={{ color: 'var(--text-dark)' }}
            >
              {t('aboutTitle') || 'About AISA™'}
            </h2>
            <p
              className="mt-0.5 text-xs font-bold"
              style={{ color: 'var(--primary-text)' }}
            >
              {t('aboutVersionPrefix') || 'Version'} {APP_VERSION} •{' '}
              {t('aboutEcosystemSuffix') || 'UWO™ Ecosystem'}
            </p>
          </div>
        </div>
      )}

      <div
        className="space-y-4 rounded-3xl border p-5 sm:p-6"
        style={{
          background: 'var(--surface-bg)',
          borderColor: 'var(--border-light)',
        }}
      >
        <section className="space-y-1.5">
          <h3
            className="text-sm font-extrabold sm:text-[15px]"
            style={{ color: 'var(--primary-text)' }}
          >
            {t('aboutUnifiedTitle')}
          </h3>
          <p
            className="text-[13.5px] leading-[1.6]"
            style={{ color: 'var(--text-muted)' }}
          >
            {t('aboutUnifiedBody')}
          </p>
        </section>

        <div
          className="h-px w-full"
          style={{ background: 'var(--border-light)' }}
        />

        <section className="space-y-1.5">
          <h3
            className="text-sm font-extrabold sm:text-[15px]"
            style={{ color: 'var(--primary-text)' }}
          >
            {t('aboutCapabilitiesTitle')}
          </h3>
          <div
            className="space-y-1.5 whitespace-pre-line text-[13.5px] leading-[1.6]"
            style={{ color: 'var(--text-muted)' }}
          >
            <p>{t('aboutCap1')}</p>
            <p>{t('aboutCap2')}</p>
            <p>{t('aboutCap3')}</p>
            <p>{t('aboutCap4')}</p>
          </div>
        </section>

        <div
          className="h-px w-full"
          style={{ background: 'var(--border-light)' }}
        />

        <section className="space-y-1.5">
          <h3
            className="text-sm font-extrabold sm:text-[15px]"
            style={{ color: 'var(--primary-text)' }}
          >
            {t('aboutPlatformsTitle')}
          </h3>
          <div
            className="space-y-1 text-[13.5px] leading-[1.6]"
            style={{ color: 'var(--text-muted)' }}
          >
            <p>
              {t('aboutAiMallWebsite')}{' '}
              <a
                href="https://aimall24.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold underline"
                style={{ color: 'var(--primary-text)' }}
              >
                https://aimall24.com
              </a>
            </p>
            <p>
              {t('aboutUwoWebsite')}{' '}
              <a
                href="https://uwo24.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold underline"
                style={{ color: 'var(--primary-text)' }}
              >
                https://uwo24.com
              </a>
            </p>
            <p>
              © {new Date().getFullYear()} {t('aboutRightsReserved')}
            </p>
          </div>
        </section>
      </div>

      {onClose && (
        <div className="flex gap-2.5 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-2xl border py-2.5 text-xs font-bold transition hover:opacity-90"
            style={{
              background: 'var(--surface-bg)',
              borderColor: 'var(--border-light)',
              color: 'var(--text-muted)',
            }}
          >
            {t('close') || 'Close'}
          </button>

          <a
            href="https://aimall24.com"
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="flex flex-1 items-center justify-center rounded-2xl py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:opacity-95"
            style={{
              background: 'linear-gradient(90deg, var(--primary) 0%, #7C3AED 100%)',
            }}
          >
            {t('visitWebsite') || 'Visit Website'}
          </a>
        </div>
      )}
    </div>
  );
}

