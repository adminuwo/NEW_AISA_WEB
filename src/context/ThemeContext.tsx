'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { getStoredTheme, setStoredTheme } from '@/services/webStorage';

export type AppThemeName = 'Light' | 'Dark';

export interface ThemePalette {
  name: AppThemeName;
  isDark: boolean;
  bgTop: string;
  bgMid: string;
  bgBottom: string;
  cardBg: string;
  cardBorder: string;
  surfaceBg: string;
  primary: string;
  primaryText: string;
  pillBg: string;
  textDark: string;
  textMuted: string;
  textSubtle: string;
  borderLight: string;
  inputBg: string;
}

const PALETTES: Record<AppThemeName, ThemePalette> = {
  Light: {
    name: 'Light',
    isDark: false,
    bgTop: '#FFFFFF',
    bgMid: '#F8FAFC',
    bgBottom: '#F1F5F9',
    cardBg: '#FFFFFF',
    cardBorder: '#E2E8F0',
    surfaceBg: '#F8FAFC',
    primary: '#4F46E5',
    primaryText: '#4338CA',
    pillBg: '#EEF2FF',
    textDark: '#0F172A',
    textMuted: '#475569',
    textSubtle: '#94A3B8',
    borderLight: '#E2E8F0',
    inputBg: '#FFFFFF',
  },
  Dark: {
    name: 'Dark',
    isDark: true,
    bgTop: '#0B0D14',
    bgMid: '#121524',
    bgBottom: '#181C2E',
    cardBg: '#1E2235',
    cardBorder: 'rgba(167, 139, 250, 0.22)',
    surfaceBg: '#15192B',
    primary: '#7C3AED',
    primaryText: '#C4B5FD',
    pillBg: 'rgba(124, 58, 237, 0.24)',
    textDark: '#F8FAFC',
    textMuted: '#CBD5E1',
    textSubtle: '#94A3B8',
    borderLight: 'rgba(148, 163, 184, 0.2)',
    inputBg: '#1E2235',
  },
};

interface ThemeContextValue {
  themeName: AppThemeName;
  colors: ThemePalette;
  setThemeName: (next: AppThemeName) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeName, setThemeState] = useState<AppThemeName>('Light');

  useEffect(() => {
    const savedLocal = getStoredTheme();
    if (savedLocal === 'Dark') {
      setThemeState('Dark');
    } else {
      setThemeState('Light');
      if (savedLocal === 'Lavender') {
        setStoredTheme('Light');
      }
    }
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', themeName);
    }
  }, [themeName]);

  const setThemeName = useCallback((next: AppThemeName) => {
    setThemeState(next);
    setStoredTheme(next);
  }, []);

  return (
    <ThemeContext.Provider
      value={{
        themeName,
        colors: PALETTES[themeName],
        setThemeName,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    return {
      themeName: 'Light' as AppThemeName,
      colors: PALETTES.Light,
      setThemeName: () => {},
    };
  }
  return ctx;
}

