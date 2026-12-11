'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { Bell, CheckCircle2, Circle, Plus, Trash2 } from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { BackButton } from '@/components/BackButton';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { usePopup } from '@/context/PopupContext';
import {
  completeReminder,
  createPersonalTask,
  createReminder,
  deletePersonalTask,
  deleteReminder,
  getPersonalTasks,
  getReminders,
  PersonalTaskItem,
  ReminderItem,
  updatePersonalTask,
} from '@/services/userWorkspaceApi';

export default function TasksPage() {
  const { isAuthenticated, isBootstrapping } = useAuth();
  const { t } = useLanguage();
  const { showPopup } = usePopup();
  const [tab, setTab] = useState<'tasks' | 'reminders'>('tasks');
  const [tasks, setTasks] = useState<PersonalTaskItem[]>([]);
  const [reminders, setReminders] = useState<ReminderItem[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [remindAt, setRemindAt] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadAll = useCallback(async () => {
    if (!isAuthenticated) return;
    setLoading(true);
    try {
      const [tList, rList] = await Promise.all([getPersonalTasks(), getReminders()]);
      setTasks(tList);
      setReminders(rList);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load tasks.');
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setError(null);
    try {
      if (tab === 'tasks') {
        await createPersonalTask({
          title: title.trim(),
          description: description.trim() || undefined,
        });
      } else {
        await createReminder({
          title: title.trim(),
          description: description.trim() || undefined,
          remindAt: remindAt ? new Date(remindAt).toISOString() : undefined,
        });
      }
      const addedTitle = title.trim();
      setTitle('');
      setDescription('');
      setRemindAt('');
      await loadAll();
      showPopup({
        type: 'success',
        title: t('savedTitle') || 'Saved',
        message: addedTitle,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create item.');
    }
  };

  return (
    <AppShell showSidebarByDefault={true}>
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <div className="mb-4">
          <BackButton fallbackHref="/chat" />
        </div>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold sm:text-3xl" style={{ color: 'var(--text-dark)' }}>
              {t('tasksReminders') || 'Tasks & Reminders'}
            </h1>
          </div>
          <div
            className="inline-flex rounded-2xl border p-1"
            style={{ background: 'var(--card-bg)', borderColor: 'var(--card-border)' }}
          >
            <button
              type="button"
              onClick={() => setTab('tasks')}
              className="rounded-xl px-4 py-1.5 text-xs font-bold transition"
              style={{
                background: tab === 'tasks' ? 'var(--primary)' : 'transparent',
                color: tab === 'tasks' ? '#FFFFFF' : 'var(--text-muted)',
              }}
            >
              {t('personalTasksTab') || 'Personal Tasks'} ({tasks.length})
            </button>
            <button
              type="button"
              onClick={() => setTab('reminders')}
              className="rounded-xl px-4 py-1.5 text-xs font-bold transition"
              style={{
                background: tab === 'reminders' ? 'var(--primary)' : 'transparent',
                color: tab === 'reminders' ? '#FFFFFF' : 'var(--text-muted)',
              }}
            >
              {t('remindersTab') || 'Reminders'} ({reminders.length})
            </button>
          </div>
        </div>

        {!isBootstrapping && !isAuthenticated ? (
          <div className="aisa-card rounded-3xl p-8 text-center">
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              {t('signInModalSubtitle') ||
                'Sign in to view and manage your synced tasks and reminders.'}
            </p>
            <Link
              href="/login"
              className="mt-4 inline-block rounded-xl px-5 py-2.5 text-xs font-bold text-white"
              style={{ background: 'var(--primary)' }}
            >
              {t('signIn') || 'Sign In'}
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {error && (
              <div className="rounded-xl border border-rose-300 bg-rose-50 px-3 py-2 text-xs text-rose-700">
                {error}
              </div>
            )}

            <form onSubmit={handleCreate} className="aisa-card space-y-3 rounded-3xl p-5">
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={
                    tab === 'tasks'
                      ? t('addTaskPlaceholder') || 'New task title...'
                      : t('addReminderPlaceholder') || 'New reminder title...'
                  }
                  className="rounded-xl border px-3 py-2.5 text-sm outline-none"
                  style={{
                    background: 'var(--input-bg)',
                    borderColor: 'var(--border-light)',
                    color: 'var(--text-dark)',
                  }}
                />
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="..."
                  className="rounded-xl border px-3 py-2.5 text-sm outline-none"
                  style={{
                    background: 'var(--input-bg)',
                    borderColor: 'var(--border-light)',
                    color: 'var(--text-dark)',
                  }}
                />
              </div>
              {tab === 'reminders' && (
                <input
                  type="datetime-local"
                  value={remindAt}
                  onChange={(e) => setRemindAt(e.target.value)}
                  className="w-full rounded-xl border px-3 py-2 text-xs outline-none sm:w-auto"
                  style={{
                    background: 'var(--input-bg)',
                    borderColor: 'var(--border-light)',
                    color: 'var(--text-dark)',
                  }}
                />
              )}
              <div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-white"
                  style={{ background: 'var(--primary)' }}
                >
                  <Plus className="h-4 w-4" />
                  <span>{t('save') || 'Save'}</span>
                </button>
              </div>
            </form>

            {loading ? (
              <div className="py-8 text-center text-xs" style={{ color: 'var(--text-muted)' }}>
                {t('checkingBtn') || 'Loading...'}
              </div>
            ) : tab === 'tasks' ? (
              <div className="space-y-2.5">
                {tasks.length === 0 ? (
                  <div className="aisa-card rounded-2xl p-8 text-center text-xs" style={{ color: 'var(--text-muted)' }}>
                    {t('noTasks') || 'No tasks yet.'}
                  </div>
                ) : (
                  tasks.map((task) => {
                    const id = String(task._id || task.id);
                    const done = Boolean(task.completed || task.status === 'completed');
                    return (
                      <div
                        key={id}
                        className="aisa-card flex items-center justify-between gap-3 rounded-2xl p-4"
                      >
                        <button
                          type="button"
                          onClick={async () => {
                            await updatePersonalTask(id, {
                              completed: !done,
                              status: !done ? 'completed' : 'pending',
                            });
                            await loadAll();
                          }}
                          className="flex min-w-0 flex-1 items-start gap-3 text-left"
                        >
                          {done ? (
                            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                          ) : (
                            <Circle className="mt-0.5 h-5 w-5 shrink-0" style={{ color: 'var(--primary)' }} />
                          )}
                          <div className="min-w-0">
                            <div
                              className={`text-sm font-semibold ${done ? 'line-through opacity-60' : ''}`}
                              style={{ color: 'var(--text-dark)' }}
                            >
                              {task.title}
                            </div>
                            {task.description && (
                              <div className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                                {task.description}
                              </div>
                            )}
                          </div>
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            await deletePersonalTask(id);
                            await loadAll();
                          }}
                          className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-500/10"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    );
                  })
                )}
              </div>
            ) : (
              <div className="space-y-2.5">
                {reminders.length === 0 ? (
                  <div className="aisa-card rounded-2xl p-8 text-center text-xs" style={{ color: 'var(--text-muted)' }}>
                    {t('noReminders') || 'No reminders yet.'}
                  </div>
                ) : (
                  reminders.map((rem) => {
                    const id = String(rem._id || rem.id);
                    const done = Boolean(rem.completed || rem.isCompleted);
                    const dateStr = rem.remindAt || rem.dueDate;
                    return (
                      <div
                        key={id}
                        className="aisa-card flex items-center justify-between gap-3 rounded-2xl p-4"
                      >
                        <button
                          type="button"
                          onClick={async () => {
                            if (!done) {
                              await completeReminder(id);
                              await loadAll();
                            }
                          }}
                          className="flex min-w-0 flex-1 items-start gap-3 text-left"
                        >
                          {done ? (
                            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                          ) : (
                            <Bell className="mt-0.5 h-5 w-5 shrink-0" style={{ color: 'var(--primary)' }} />
                          )}
                          <div className="min-w-0">
                            <div
                              className={`text-sm font-semibold ${done ? 'line-through opacity-60' : ''}`}
                              style={{ color: 'var(--text-dark)' }}
                            >
                              {rem.title}
                            </div>
                            {rem.description && (
                              <div className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                                {rem.description}
                              </div>
                            )}
                            {dateStr && (
                              <div className="mt-1 text-[11px]" style={{ color: 'var(--text-subtle)' }}>
                                {new Date(dateStr).toLocaleString()}
                              </div>
                            )}
                          </div>
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            await deleteReminder(id);
                            await loadAll();
                          }}
                          className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-500/10"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    );
                  })
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </AppShell>
  );
}

