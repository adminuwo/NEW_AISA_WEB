'use client';

import React, { useMemo, useState } from 'react';
import { ArrowRight, Check, HelpCircle, PenLine } from 'lucide-react';
import { LanguageCode } from '@/constants/i18n';
import {
  ClarifyingQuestion,
  formatClarifyingAnswers,
  getClarifyingUiCopy,
} from '@/utils/clarifyingQuestions';

interface ClarifyingQuestionsCardProps {
  questions: ClarifyingQuestion[];
  languageCode: LanguageCode;
  isActive: boolean;
  disabled?: boolean;
  onSubmitAnswers: (formattedReply: string) => void;
  onSkip: (skipPrompt: string) => void;
}

export function ClarifyingQuestionsCard({
  questions,
  languageCode,
  isActive,
  disabled = false,
  onSubmitAnswers,
  onSkip,
}: ClarifyingQuestionsCardProps) {
  const ui = useMemo(() => getClarifyingUiCopy(languageCode), [languageCode]);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [customOpen, setCustomOpen] = useState<Record<string, boolean>>({});
  const [customAnswers, setCustomAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const locked = !isActive || submitted || disabled;

  const formattedReply = useMemo(
    () => formatClarifyingAnswers(questions, selectedOptions, customAnswers),
    [customAnswers, questions, selectedOptions]
  );

  const hasAnyAnswer = formattedReply.trim().length > 0;

  const handleSelectOption = (qId: string, option: string) => {
    if (locked) return;
    setCustomOpen((prev) => ({ ...prev, [qId]: false }));
    setCustomAnswers((prev) => ({ ...prev, [qId]: '' }));
    setSelectedOptions((prev) => ({
      ...prev,
      [qId]: prev[qId] === option ? '' : option,
    }));
  };

  const handleToggleOther = (qId: string) => {
    if (locked) return;
    setSelectedOptions((prev) => ({ ...prev, [qId]: '' }));
    setCustomOpen((prev) => ({ ...prev, [qId]: !prev[qId] }));
  };

  const handleSubmit = () => {
    if (locked || !hasAnyAnswer) return;
    setSubmitted(true);
    onSubmitAnswers(formattedReply);
  };

  const handleSkipClick = () => {
    if (locked) return;
    setSubmitted(true);
    onSkip(ui.skipPrompt);
  };

  return (
    <div
      className="aisa-card mt-3 w-full max-w-2xl rounded-2xl p-4 sm:p-5"
      style={{
        background: 'var(--surface-bg)',
        borderColor: 'var(--card-border)',
      }}
    >
      <div className="mb-3.5 flex items-center justify-between gap-2">
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold"
          style={{
            background: 'var(--pill-bg)',
            color: 'var(--primary-text)',
          }}
        >
          <HelpCircle className="h-3.5 w-3.5" />
          <span>{ui.badge}</span>
        </span>

        {(!isActive || submitted) && (
          <span
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold"
            style={{
              background: 'var(--pill-bg)',
              color: 'var(--primary-text)',
            }}
          >
            <Check className="h-3 w-3" />
            <span>{ui.answeredBadge}</span>
          </span>
        )}
      </div>

      <div className="space-y-4">
        {questions.map((q, idx) => {
          const picked = selectedOptions[q.id] || '';
          const isOtherActive = Boolean(customOpen[q.id]);
          const customVal = customAnswers[q.id] || '';

          return (
            <div key={q.id} className="space-y-2">
              <div
                className="text-xs font-bold sm:text-[13px]"
                style={{ color: 'var(--text-dark)' }}
              >
                {idx + 1}. {q.question}
              </div>

              <div className="flex flex-wrap gap-2">
                {q.options.map((opt) => {
                  const selected = picked === opt && !isOtherActive;
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={locked}
                      onClick={() => handleSelectOption(q.id, opt)}
                      className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition disabled:cursor-default"
                      style={{
                        background: selected ? 'var(--primary)' : 'var(--card-bg)',
                        borderColor: selected ? 'var(--primary)' : 'var(--card-border)',
                        color: selected ? '#FFFFFF' : 'var(--text-dark)',
                        opacity: locked && !selected ? 0.72 : 1,
                      }}
                    >
                      {selected && <Check className="h-3 w-3 shrink-0" />}
                      <span>{opt}</span>
                    </button>
                  );
                })}

                {isActive && !submitted && (
                  <button
                    type="button"
                    disabled={locked}
                    onClick={() => handleToggleOther(q.id)}
                    className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition"
                    style={{
                      background: isOtherActive ? 'var(--pill-bg)' : 'var(--card-bg)',
                      borderColor: isOtherActive
                        ? 'var(--primary)'
                        : 'var(--card-border)',
                      color: isOtherActive ? 'var(--primary-text)' : 'var(--text-muted)',
                    }}
                  >
                    <PenLine className="h-3 w-3 shrink-0" />
                    <span>{ui.otherChip}</span>
                  </button>
                )}
              </div>

              {isOtherActive && isActive && !submitted && (
                <input
                  type="text"
                  value={customVal}
                  disabled={locked}
                  onChange={(e) =>
                    setCustomAnswers((prev) => ({
                      ...prev,
                      [q.id]: e.target.value,
                    }))
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleSubmit();
                    }
                  }}
                  placeholder={ui.otherPlaceholder}
                  className="mt-1 w-full rounded-xl border px-3 py-2 text-xs outline-none"
                  style={{
                    background: 'var(--input-bg)',
                    borderColor: 'var(--card-border)',
                    color: 'var(--text-dark)',
                  }}
                  autoFocus
                />
              )}
            </div>
          );
        })}
      </div>

      {isActive && !submitted && (
        <div
          className="mt-4 flex items-center justify-end gap-2 border-t pt-3.5"
          style={{ borderColor: 'var(--border-light)' }}
        >
          <button
            type="button"
            disabled={locked}
            onClick={handleSkipClick}
            className="rounded-xl border px-3.5 py-2 text-xs font-bold transition hover:opacity-90 disabled:opacity-50"
            style={{
              background: 'var(--card-bg)',
              borderColor: 'var(--card-border)',
              color: 'var(--text-muted)',
            }}
          >
            {ui.skipBtn}
          </button>

          <button
            type="button"
            disabled={locked || !hasAnyAnswer}
            onClick={handleSubmit}
            className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-white shadow-xs transition hover:opacity-95 disabled:opacity-40"
            style={{ background: 'var(--primary)' }}
          >
            <span>{ui.continueBtn}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}

