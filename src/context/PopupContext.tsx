'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export interface PopupButton {
  text: string;
  style?: 'default' | 'cancel' | 'destructive';
  onPress?: () => void;
}

export interface PopupOptions {
  title: string;
  message?: string;
  type?: 'success' | 'error' | 'info' | 'confirm';
  buttons?: PopupButton[];
  autoCloseMs?: number;
}

interface PopupContextValue {
  showPopup: (options: PopupOptions) => void;
  closePopup: () => void;
}

const PopupContext = createContext<PopupContextValue>({
  showPopup: () => undefined,
  closePopup: () => undefined,
});

export function usePopup(): PopupContextValue {
  return useContext(PopupContext);
}

export function PopupProvider({ children }: { children: React.ReactNode }) {
  const { t } = useLanguage();
  const [popup, setPopup] = useState<PopupOptions | null>(null);
  const [hovered, setHovered] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const closePopup = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setPopup(null);
  }, []);

  const showPopup = useCallback((options: PopupOptions) => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setHovered(false);
    setPopup(options);
  }, []);

  useEffect(() => {
    if (!popup) return;
    const isConfirm =
      popup.type === 'confirm' || (popup.buttons && popup.buttons.length > 1);
    const isError = popup.type === 'error';
    const duration =
      typeof popup.autoCloseMs === 'number'
        ? popup.autoCloseMs
        : !isConfirm && !isError
          ? 4200
          : 0;

    if (duration <= 0 || hovered) return;

    timerRef.current = setTimeout(() => {
      setPopup(null);
    }, duration);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [hovered, popup]);

  useEffect(() => {
    if (!popup) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        const cancelBtn = popup.buttons?.find((b) => b.style === 'cancel');
        closePopup();
        cancelBtn?.onPress?.();
      } else if (
        event.key === 'Enter' &&
        (!popup.buttons || popup.buttons.length <= 1)
      ) {
        event.stopPropagation();
        const primaryBtn = popup.buttons?.[0];
        closePopup();
        primaryBtn?.onPress?.();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [closePopup, popup]);

  const value = useMemo(
    () => ({ showPopup, closePopup }),
    [showPopup, closePopup]
  );

  const buttons: PopupButton[] =
    popup?.buttons && popup.buttons.length > 0
      ? popup.buttons
      : [{ text: t('okBtn') || 'OK', style: 'default' }];
  const isTwoButtons = buttons.length === 2;
  const isError = popup?.type === 'error';
  const isSuccess = popup?.type === 'success';

  const handleBackdropClick = () => {
    if (!popup) return;
    const cancelBtn = popup.buttons?.find((b) => b.style === 'cancel');
    closePopup();
    cancelBtn?.onPress?.();
  };

  const handleButtonClick = (btn: PopupButton) => {
    closePopup();
    btn.onPress?.();
  };

  return (
    <PopupContext.Provider value={value}>
      {children}
      {popup &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/45 px-4 backdrop-blur-xs"
            onClick={handleBackdropClick}
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="aisa-popup-title"
          >
            <div
              className="aisa-card w-full max-w-sm rounded-3xl p-6 text-center shadow-2xl"
              onClick={(e) => e.stopPropagation()}
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
            >
              <div className="mb-3 flex justify-center">
                <div className="relative inline-flex items-center justify-center">
                  {isError ? (
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-100 text-rose-600">
                      <AlertCircle className="h-6 w-6" />
                    </span>
                  ) : (
                    <>
                      <img
                        src="/images/aisa-mark.png"
                        alt="AISA™"
                        className="h-12 w-12 rounded-2xl object-contain"
                      />
                      {isSuccess && (
                        <span className="absolute -right-1.5 -bottom-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white shadow-xs">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                        </span>
                      )}
                    </>
                  )}
                </div>
              </div>

              <h3
                id="aisa-popup-title"
                className="text-base font-extrabold"
                style={{ color: 'var(--text-dark)' }}
              >
                {popup.title}
              </h3>

              {popup.message && (
                <p
                  className="mt-2 text-xs leading-relaxed sm:text-[13px]"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {popup.message}
                </p>
              )}

              <div
                className={`mt-5 flex gap-2.5 ${
                  isTwoButtons ? 'flex-row' : 'flex-col'
                }`}
              >
                {buttons.map((btn, idx) => {
                  const isCancel = btn.style === 'cancel';
                  const isDestructive = btn.style === 'destructive';
                  const label =
                    !btn.text || btn.text === 'OK'
                      ? t('okBtn') || 'OK'
                      : btn.text;

                  if (isCancel) {
                    return (
                      <button
                        key={`${label}-${idx}`}
                        type="button"
                        onClick={() => handleButtonClick(btn)}
                        className={`rounded-2xl border py-2.5 text-xs font-bold transition hover:opacity-90 ${
                          isTwoButtons ? 'flex-1' : 'w-full'
                        }`}
                        style={{
                          background: 'var(--surface-bg)',
                          borderColor: 'var(--border-light)',
                          color: 'var(--text-muted)',
                        }}
                      >
                        {label}
                      </button>
                    );
                  }

                  return (
                    <button
                      key={`${label}-${idx}`}
                      type="button"
                      onClick={() => handleButtonClick(btn)}
                      className={`rounded-2xl py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:opacity-95 ${
                        isTwoButtons ? 'flex-1' : 'w-full'
                      }`}
                      style={{
                        background: isDestructive
                          ? 'linear-gradient(90deg, #EF4444 0%, #DC2626 100%)'
                          : 'linear-gradient(90deg, var(--primary) 0%, #7C3AED 100%)',
                      }}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>,
          document.body
        )}
    </PopupContext.Provider>
  );
}

