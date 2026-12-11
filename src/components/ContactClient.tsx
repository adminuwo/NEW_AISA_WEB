'use client';

import React, { useEffect, useState } from 'react';
import { CheckCircle2, Mail, Send } from 'lucide-react';
import { TranslationStrings } from '@/constants/i18n';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { usePopup } from '@/context/PopupContext';
import { supportApi } from '@/services/userWorkspaceApi';

const INQUIRY_TYPES: ReadonlyArray<{
  value: string;
  labelKey: keyof TranslationStrings;
}> = [
  { value: 'General Inquiry', labelKey: 'helpIssueGeneral' },
  { value: 'Technical Support', labelKey: 'helpIssueTech' },
  { value: 'Account Access', labelKey: 'helpIssueAccount' },
  { value: 'Payment Issue', labelKey: 'helpIssuePayment' },
  { value: 'Refund Request', labelKey: 'helpIssueRefund' },
  { value: 'Other', labelKey: 'helpIssueOther' },
];

export function ContactClient() {
  const { user } = useAuth();
  const { t } = useLanguage();
  const { showPopup } = usePopup();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [issueType, setIssueType] = useState<string>('General Inquiry');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (user?.name) setName((prev) => prev || user.name);
    if (user?.email) setEmail((prev) => prev || user.email);
  }, [user?.email, user?.name]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(null);
    setError(null);
    if (!email.trim() || !message.trim()) {
      const missingMsg = t('helpMissingMsg') || 'Please enter your email and message.';
      setError(missingMsg);
      showPopup({
        type: 'error',
        title: t('helpMissingTitle') || 'Missing Details',
        message: missingMsg,
      });
      return;
    }
    setSubmitting(true);
    try {
      await supportApi.submitTicket({
        email: email.trim(),
        senderName: name.trim() || user?.name || 'Website Visitor',
        issueType,
        subject: issueType,
        message: message.trim(),
        userId: user?.id || user?._id || null,
      });
      setMessage('');
      const doneMsg =
        t('helpSubmittedMsg') || 'Thank you! Your message has been sent to the AISA™ team.';
      setSuccess(doneMsg);
      showPopup({
        type: 'success',
        title: t('helpSubmittedTitle') || 'Message Sent Successfully',
        message: doneMsg,
      });
    } catch (err) {
      const failMsg =
        err instanceof Error ? err.message : 'Could not send message right now.';
      setError(failMsg);
      showPopup({
        type: 'error',
        title: t('helpSupportNotice') || 'Unable to Send Message',
        message: failMsg,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="aisa-card space-y-4 rounded-3xl p-6 sm:p-8"
    >
      <div
        className="flex items-center gap-2 text-lg font-extrabold"
        style={{ color: 'var(--text-dark)' }}
      >
        <Mail className="h-5 w-5" style={{ color: 'var(--primary)' }} />
        <h2>{t('supportDesk') || 'Send us a Message'}</h2>
      </div>

      {success && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{success}</span>
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-rose-300 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-800">
          {error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            className="mb-1 block text-xs font-bold"
            style={{ color: 'var(--text-dark)' }}
          >
            {t('fullName') || 'Full Name'}
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t('fullNamePlaceholder') || 'Your name'}
            className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
            style={{
              background: 'var(--input-bg)',
              borderColor: 'var(--card-border)',
              color: 'var(--text-dark)',
            }}
          />
        </div>
        <div>
          <label
            className="mb-1 block text-xs font-bold"
            style={{ color: 'var(--text-dark)' }}
          >
            {t('emailAddress') || 'Email Address'}
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t('enterYourEmail') || 'you@example.com'}
            className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
            style={{
              background: 'var(--input-bg)',
              borderColor: 'var(--card-border)',
              color: 'var(--text-dark)',
            }}
          />
        </div>
      </div>

      <div>
        <label
          className="mb-1 block text-xs font-bold"
          style={{ color: 'var(--text-dark)' }}
        >
          {t('issueType') || 'Topic'}
        </label>
        <select
          value={issueType}
          onChange={(e) => setIssueType(e.target.value)}
          className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
          style={{
            background: 'var(--input-bg)',
            borderColor: 'var(--card-border)',
            color: 'var(--text-dark)',
          }}
        >
          {INQUIRY_TYPES.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {t(opt.labelKey) || opt.value}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          className="mb-1 block text-xs font-bold"
          style={{ color: 'var(--text-dark)' }}
        >
          {t('describeIssue') || 'Message'}
        </label>
        <textarea
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={t('describeIssuePlaceholder') || 'Tell us how we can help...'}
          className="w-full rounded-xl border p-3.5 text-sm outline-none"
          style={{
            background: 'var(--input-bg)',
            borderColor: 'var(--card-border)',
            color: 'var(--text-dark)',
          }}
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-white shadow-md transition hover:opacity-95 disabled:opacity-60"
        style={{
          background: 'linear-gradient(90deg, #7C3AED 0%, #5B46F6 100%)',
        }}
      >
        <Send className="h-4 w-4" />
        <span>
          {submitting
            ? t('checkingBtn') || 'Sending...'
            : t('submitTicket') || 'Send Message'}
        </span>
      </button>
    </form>
  );
}

