'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { Bell, Check, Trash2 } from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { BackButton } from '@/components/BackButton';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import {
  BackendNotification,
  deleteAllNotifications,
  deleteNotification,
  getNotifications,
  markNotificationRead,
} from '@/services/userWorkspaceApi';

export default function NotificationsPage() {
  const { isAuthenticated, isBootstrapping } = useAuth();
  const { t } = useLanguage();
  const [items, setItems] = useState<BackendNotification[]>([]);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    if (!isAuthenticated) return;
    setLoading(true);
    try {
      const list = await getNotifications();
      setItems(list);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <AppShell showSidebarByDefault={true}>
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <div className="mb-4">
          <BackButton fallbackHref="/chat" />
        </div>
        <div className="mb-6 flex items-center justify-between gap-3">
          <h1 className="text-2xl font-extrabold" style={{ color: 'var(--text-dark)' }}>
            {t('notifications') || 'Notifications'}
          </h1>
          {items.length > 0 && (
            <button
              type="button"
              onClick={async () => {
                await deleteAllNotifications();
                setItems([]);
              }}
              className="rounded-xl border px-3 py-1.5 text-xs font-semibold text-rose-600 transition hover:bg-rose-50"
              style={{ borderColor: 'var(--card-border)' }}
            >
              {t('notifDeleteAllBtn') || 'Delete All'}
            </button>
          )}
        </div>

        {!isBootstrapping && !isAuthenticated ? (
          <div className="aisa-card rounded-3xl p-8 text-center">
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              {t('signInModalSubtitle') || 'Sign in to view your notifications.'}
            </p>
            <Link
              href="/login"
              className="mt-4 inline-block rounded-xl px-5 py-2.5 text-xs font-bold text-white"
              style={{ background: 'var(--primary)' }}
            >
              {t('signIn') || 'Sign In'}
            </Link>
          </div>
        ) : loading ? (
          <div className="py-10 text-center text-xs" style={{ color: 'var(--text-muted)' }}>
            {t('checkingBtn') || 'Loading...'}
          </div>
        ) : items.length === 0 ? (
          <div className="aisa-card rounded-3xl p-10 text-center text-sm" style={{ color: 'var(--text-muted)' }}>
            <Bell className="mx-auto mb-2 h-6 w-6 opacity-50" />
            {t('notifEmptyTitle') || t('noNotifications') || 'No notifications'}
          </div>
        ) : (
          <div className="space-y-3">
            {items.map((n) => {
              const id = String(n._id || n.id);
              const isRead = Boolean(n.read || n.isRead);
              return (
                <div
                  key={id}
                  className="aisa-card flex items-start justify-between gap-3 rounded-2xl p-4"
                  style={!isRead ? { borderColor: 'var(--primary)' } : undefined}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h2 className="text-sm font-bold" style={{ color: 'var(--text-dark)' }}>
                        {n.title || 'AISA™ Update'}
                      </h2>
                      {!isRead && (
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ background: 'var(--primary)' }}
                        />
                      )}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                      {n.message || n.body}
                    </p>
                    {n.createdAt && (
                      <div className="mt-1.5 text-[10px]" style={{ color: 'var(--text-subtle)' }}>
                        {new Date(n.createdAt).toLocaleString()}
                      </div>
                    )}
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    {!isRead && (
                      <button
                        type="button"
                        onClick={async () => {
                          await markNotificationRead(id);
                          await load();
                        }}
                        title="Mark as read"
                        className="rounded-lg p-1.5 text-emerald-600 hover:bg-emerald-500/10"
                      >
                        <Check className="h-4 w-4" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={async () => {
                        await deleteNotification(id);
                        await load();
                      }}
                      title={t('deleteLabel') || 'Delete'}
                      className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-500/10"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AppShell>
  );
}

