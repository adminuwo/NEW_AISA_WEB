'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  COUNTRY_REGIONS,
  CountryRegionOption,
  getTranslation,
  LANGUAGE_OPTIONS,
  LanguageCode,
  LanguageOption,
  resolveCountryByInput,
  resolveLanguageCodeFromInput,
  TranslationStrings,
} from '@/constants/i18n';
import { useAuth } from './AuthContext';
import {
  getStoredLocalePreference,
  getStoredVoicePreference,
  setStoredLocalePreference,
  setStoredVoicePreference,
  StoredVoicePreference,
} from '@/services/webStorage';
import {
  updatePersonalizations,
  updateUserProfile,
} from '@/services/userWorkspaceApi';
import { DEFAULT_VOICE_PREFERENCE } from '@/utils/voiceSettings';

interface LanguageContextValue {
  country: CountryRegionOption;
  language: LanguageOption;
  languageCode: LanguageCode;
  regionalLanguages: LanguageOption[];
  allLanguages: LanguageOption[];
  voicePref: StoredVoicePreference;
  setVoicePref: (
    next:
      | Partial<StoredVoicePreference>
      | ((prev: StoredVoicePreference) => StoredVoicePreference)
  ) => void;
  setCountryByCode: (countryCode: string) => void;
  setLanguageByCode: (langCode: LanguageCode) => void;
  t: (key: keyof TranslationStrings) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const DEFAULT_COUNTRY = COUNTRY_REGIONS[0];

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const { user, isAuthenticated, updateLocalUser } = useAuth();
  const [countryCode, setCountryCodeState] = useState<string>(DEFAULT_COUNTRY.code);
  const [languageCode, setLanguageCodeState] = useState<LanguageCode>('en');
  const [voicePref, setVoicePrefState] = useState<StoredVoicePreference>(
    DEFAULT_VOICE_PREFERENCE
  );
  const [hydratedLocal, setHydratedLocal] = useState(false);
  const hasExplicitLocalPrefRef = React.useRef(false);

  useEffect(() => {
    const stored = getStoredLocalePreference();
    const storedVoice = getStoredVoicePreference();
    if (storedVoice) {
      setVoicePrefState({ ...storedVoice, autoSpeakReplies: false });
    }
    if (stored) {
      hasExplicitLocalPrefRef.current = true;
      const matchedCountry = resolveCountryByInput(stored.countryCode);
      if (matchedCountry) {
        setCountryCodeState(matchedCountry.code);
      }
      const matchedLang = resolveLanguageCodeFromInput(stored.languageCode);
      if (matchedLang) {
        setLanguageCodeState(matchedLang);
      }
    }
    setHydratedLocal(true);
  }, []);

  useEffect(() => {
    const remoteCountrySetting = (
      user as { profile?: { settings?: { country?: string } } } | null
    )?.profile?.settings?.country;
    if (
      !hydratedLocal ||
      hasExplicitLocalPrefRef.current ||
      !isAuthenticated ||
      (!user?.personalizations && !remoteCountrySetting)
    ) {
      return;
    }
    const p = (user?.personalizations || {}) as {
      countryCode?: string;
      region?: string;
      languageCode?: string;
      language?: string;
      general?: { region?: string; language?: string };
    };
    const remoteCountry =
      resolveCountryByInput(p.countryCode) ||
      resolveCountryByInput(p.region) ||
      resolveCountryByInput(p.general?.region) ||
      resolveCountryByInput(remoteCountrySetting);
    const remoteLang =
      resolveLanguageCodeFromInput(p.languageCode) ||
      resolveLanguageCodeFromInput(p.language) ||
      resolveLanguageCodeFromInput(p.general?.language);

    if (remoteCountry) setCountryCodeState(remoteCountry.code);
    if (remoteLang) setLanguageCodeState(remoteLang);
    if (remoteCountry || remoteLang) {
      hasExplicitLocalPrefRef.current = true;
      setStoredLocalePreference({
        countryCode: remoteCountry?.code || countryCode,
        languageCode: remoteLang || languageCode,
      });
    }
  }, [countryCode, hydratedLocal, isAuthenticated, languageCode, user]);

  const country = useMemo(
    () => COUNTRY_REGIONS.find((c) => c.code === countryCode) || DEFAULT_COUNTRY,
    [countryCode]
  );

  const language = useMemo(
    () => LANGUAGE_OPTIONS[languageCode] || LANGUAGE_OPTIONS.en,
    [languageCode]
  );

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.lang = language.code;
    document.documentElement.dir = language.isRTL ? 'rtl' : 'ltr';
  }, [language.code, language.isRTL]);

  const regionalLanguages = useMemo(
    () => country.languages.map((code) => LANGUAGE_OPTIONS[code]).filter(Boolean),
    [country]
  );

  const allLanguages = useMemo(() => Object.values(LANGUAGE_OPTIONS), []);

  const persistRemoteLocale = useCallback(
    async (nextCountry: CountryRegionOption, nextLang: LanguageOption) => {
      if (!isAuthenticated) return;
      const nextPersonalizations = {
        ...(user?.personalizations || {}),
        language: nextLang.name,
        languageCode: nextLang.code,
        region: nextCountry.name,
        countryCode: nextCountry.code,
      };
      updateLocalUser({ personalizations: nextPersonalizations });
      try {
        await Promise.allSettled([
          updatePersonalizations(nextPersonalizations),
          updateUserProfile({
            settings: {
              country: `${nextCountry.name} (${nextLang.name})`,
            },
          }),
        ]);
      } catch {
        // Keep local preference even if remote sync fails
      }
    },
    [isAuthenticated, updateLocalUser, user?.personalizations]
  );

  const setVoicePref = useCallback(
    (
      next:
        | Partial<StoredVoicePreference>
        | ((prev: StoredVoicePreference) => StoredVoicePreference)
    ) => {
      setVoicePrefState((prev) => {
        const updated =
          typeof next === 'function' ? next(prev) : { ...prev, ...next };
        setStoredVoicePreference(updated);
        return updated;
      });
    },
    []
  );

  const setCountryByCode = useCallback(
    (nextCode: string) => {
      hasExplicitLocalPrefRef.current = true;
      const nextCountry = resolveCountryByInput(nextCode) || DEFAULT_COUNTRY;
      // Match mobile app: switching Country/Region automatically switches to its primary/default language
      const nextLangCode = nextCountry.defaultLanguage;
      const nextLang = LANGUAGE_OPTIONS[nextLangCode] || LANGUAGE_OPTIONS.en;

      setCountryCodeState(nextCountry.code);
      if (nextLang.code !== languageCode && voicePref.voiceIdentifier) {
        setVoicePref({ voiceIdentifier: '' });
      }
      setLanguageCodeState(nextLang.code);
      setStoredLocalePreference({
        countryCode: nextCountry.code,
        languageCode: nextLang.code,
      });
      void persistRemoteLocale(nextCountry, nextLang);
    },
    [languageCode, persistRemoteLocale, setVoicePref, voicePref.voiceIdentifier]
  );

  const setLanguageByCode = useCallback(
    (nextLangCode: LanguageCode) => {
      hasExplicitLocalPrefRef.current = true;
      const validCode = LANGUAGE_OPTIONS[nextLangCode] ? nextLangCode : 'en';
      if (validCode !== languageCode && voicePref.voiceIdentifier) {
        setVoicePref({ voiceIdentifier: '' });
      }
      setLanguageCodeState(validCode);
      setStoredLocalePreference({
        countryCode: country.code,
        languageCode: validCode,
      });
      void persistRemoteLocale(country, LANGUAGE_OPTIONS[validCode]);
    },
    [country, languageCode, persistRemoteLocale, setVoicePref, voicePref.voiceIdentifier]
  );

  const t = useCallback(
    (key: keyof TranslationStrings) => getTranslation(languageCode, key),
    [languageCode]
  );

  return (
    <LanguageContext.Provider
      value={{
        country,
        language,
        languageCode,
        regionalLanguages,
        allLanguages,
        voicePref,
        setVoicePref,
        setCountryByCode,
        setLanguageByCode,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used inside LanguageProvider');
  }
  return ctx;
}

