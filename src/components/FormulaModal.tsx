import React, { useEffect, useState } from 'react';
import { config, formulas } from '../data/questions';
import { useGame } from '../context/GameContext';

interface FormulaSheetContentProps {
  onClose?: () => void;
  isModal?: boolean;
  initialTopic?: number;
}

const TOPIC_BADGES: Record<number, { label: string; badgeClass: string }> = {
  1: { label: 'Topic 1 • La Judería', badgeClass: 'bg-primary-fixed text-on-primary-fixed' },
  2: { label: 'Topic 2 • Hotel Mirador', badgeClass: 'bg-tertiary-fixed text-on-tertiary-fixed' },
  3: { label: 'Topic 3 • Paseos Mirador', badgeClass: 'bg-secondary-fixed text-on-secondary-fixed' },
  4: { label: 'Topic 4 • Ribera Clara', badgeClass: 'bg-primary-fixed text-on-primary-fixed' },
  5: { label: 'Topic 5 • Patios Escena', badgeClass: 'bg-tertiary-fixed text-on-tertiary-fixed' },
  6: { label: 'Topic 6 • Sierra Walks', badgeClass: 'bg-secondary-fixed text-on-secondary-fixed' },
};

export const FormulaSheetContent: React.FC<FormulaSheetContentProps> = ({
  onClose,
  isModal = false,
  initialTopic = 0,
}) => {
  const { playSound } = useGame();
  const [topicFilter, setTopicFilter] = useState<number>(initialTopic);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    setTopicFilter(initialTopic);
  }, [initialTopic]);

  const visibleFormulas = formulas.filter(
    (item) => topicFilter === 0 || item.topic === topicFilter
  );

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2000);
  };

  const handleCopy = (text: string) => {
    playSound('click');
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    showToast('Formula copied to clipboard!');
  };

  return (
    <div className="bg-surface-container-low rounded-2xl shadow-xl overflow-hidden flex flex-col">
      {isModal && (
        <div className="pt-3 pb-1 flex justify-center">
          <div className="w-12 h-1.5 rounded-full bg-outline-variant" />
        </div>
      )}

      <div className="px-4 pt-3 pb-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-11 h-11 rounded-xl bg-secondary-container text-on-secondary-container flex items-center justify-center shadow-[0_3px_0_0_#7b5800] shrink-0">
            <span className="material-symbols-outlined icon-filled text-2xl">menu_book</span>
          </div>
          <div className="min-w-0">
            <h2 className="text-xl font-extrabold text-on-surface truncate">
              Formula Cheat Sheet
            </h2>
            <p className="text-sm font-semibold text-on-surface-variant truncate">
              Universidad de Córdoba • {formulas.length} Course Formulas
            </p>
          </div>
        </div>
        {onClose && (
          <button
            type="button"
            aria-label="Close Formula Sheet"
            onClick={() => {
              playSound('click');
              onClose();
            }}
            className="w-11 h-11 rounded-xl bg-surface-container-lowest text-on-surface flex items-center justify-center shadow-[0_3px_0_0_#d9d6ff] active:translate-y-1 active:shadow-none transition-all shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-xl">keyboard_arrow_down</span>
          </button>
        )}
      </div>

      {/* Topic Filter Tabs */}
      <div className="px-4 pb-4 flex items-center gap-2 overflow-x-auto no-scrollbar">
        <button
          type="button"
          onClick={() => {
            playSound('click');
            setTopicFilter(0);
          }}
          className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-extrabold whitespace-nowrap shrink-0 transition-all cursor-pointer active:translate-y-0.5 active:shadow-none ${
            topicFilter === 0
              ? 'bg-primary-container text-on-primary shadow-[0_3px_0_0_#00479c]'
              : 'bg-surface-container-lowest text-on-surface shadow-[0_3px_0_0_#d9d6ff]'
          }`}
        >
          All ({formulas.length})
        </button>
        {config.topics.map((t) => {
          const active = topicFilter === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                playSound('click');
                setTopicFilter(t.id);
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-extrabold whitespace-nowrap shrink-0 transition-all cursor-pointer active:translate-y-0.5 active:shadow-none ${
                active
                  ? 'bg-primary-container text-on-primary shadow-[0_3px_0_0_#00479c]'
                  : 'bg-surface-container-lowest text-on-surface shadow-[0_3px_0_0_#d9d6ff]'
              }`}
            >
              T{t.id}: {t.district}
            </button>
          );
        })}
      </div>

      {/* Formula Cards */}
      <div className="px-4 pb-6 grid grid-cols-1 gap-3">
        {visibleFormulas.map((formula, idx) => {
          const meta = TOPIC_BADGES[formula.topic] || TOPIC_BADGES[1];
          return (
            <div
              key={`${formula.topic}-${formula.name}-${idx}`}
              className="rounded-xl bg-surface-container-lowest text-on-surface p-4 shadow-[0_4px_0_0_#d9d6ff]"
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-extrabold ${meta.badgeClass}`}>
                  {meta.label}
                </span>
                <button
                  type="button"
                  aria-label={`Copy ${formula.name} Formula`}
                  onClick={() => handleCopy(`${formula.name}: ${formula.formula}`)}
                  className="w-9 h-9 rounded-lg bg-surface-container text-on-surface-variant flex items-center justify-center active:translate-y-0.5 transition-all cursor-pointer"
                >
                  <span className="material-symbols-outlined text-lg">content_copy</span>
                </button>
              </div>
              <h3 className="text-base font-extrabold text-on-surface mb-1.5">{formula.name}</h3>
              <div className="rounded-lg bg-surface-container p-2.5">
                <p className="text-sm font-extrabold text-primary text-center">
                  {formula.formula}
                </p>
              </div>
            </div>
          );
        })}

        {onClose && (
          <button
            type="button"
            onClick={() => {
              playSound('click');
              onClose();
            }}
            className="w-full min-h-[52px] rounded-xl bg-primary-container text-on-primary text-base font-extrabold shadow-[0_4px_0_0_#00479c] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2 cursor-pointer mt-1"
          >
            <span className="material-symbols-outlined text-xl">arrow_back</span>
            Back to Challenge
          </button>
        )}
      </div>

      {toastMsg && (
        <div className="fixed bottom-24 md:bottom-6 left-1/2 -translate-x-1/2 z-[70] px-4 py-2 rounded-full bg-inverse-surface text-inverse-on-surface text-sm font-extrabold shadow-xl flex items-center gap-1.5">
          <span className="material-symbols-outlined icon-filled text-lg text-secondary-fixed-dim">
            check_circle
          </span>
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
};

export const FormulaModal: React.FC = () => {
  const { formulaModalOpen, setFormulaModalOpen, formulaModalTopic } = useGame();
  if (!formulaModalOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[60] bg-on-surface/50 backdrop-blur-sm flex items-end md:items-center justify-center p-0 md:p-6"
      onClick={() => setFormulaModalOpen(false)}
    >
      <div
        className="w-full max-w-[540px] max-h-[88vh] overflow-y-auto no-scrollbar rounded-t-3xl md:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <FormulaSheetContent
          isModal
          initialTopic={formulaModalTopic}
          onClose={() => setFormulaModalOpen(false)}
        />
      </div>
    </div>
  );
};
