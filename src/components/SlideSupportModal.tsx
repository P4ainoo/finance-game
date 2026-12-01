import React, { useEffect, useState } from 'react';
import { useGame } from '../context/GameContext';
import { getSlideSupport, TOPIC_PDF_FILES } from '../data/slideSupport';
import { STITCH_IMAGES } from '../data/gameData';
import { GameImage } from './GameImage';

export const SlideSupportModal: React.FC = () => {
  const { slideSupportTarget, closeSlideSupport, openFormulaSheet, playSound } = useGame();
  const [showPdfPreview, setShowPdfPreview] = useState(false);

  useEffect(() => {
    setShowPdfPreview(false);
  }, [slideSupportTarget?.questionId]);

  if (!slideSupportTarget) return null;

  const entry = getSlideSupport(slideSupportTarget.questionId);
  const pdfFile = TOPIC_PDF_FILES[slideSupportTarget.topic];
  const pdfPage = entry?.pdfPage || 1;

  return (
    <div
      className="fixed inset-0 z-[65] bg-on-surface/55 backdrop-blur-sm flex items-end md:items-center justify-center p-0 md:p-6"
      onClick={() => closeSlideSupport()}
    >
      <div
        className="w-full max-w-[620px] max-h-[90vh] overflow-y-auto no-scrollbar rounded-t-3xl md:rounded-3xl bg-surface-container-low shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="pt-3 pb-1 flex justify-center md:hidden">
          <div className="w-12 h-1.5 rounded-full bg-outline-variant" />
        </div>

        {/* Header with Cute Don Euro Coach */}
        <div className="px-4 pt-3 pb-3 flex items-center justify-between gap-3 border-b border-outline-variant/30 bg-surface-container-lowest">
          <div className="flex items-center gap-3 min-w-0">
            <GameImage
              src={STITCH_IMAGES.donEuroHero}
              alt="Don Euro Slide Coach"
              className="w-11 h-11 rounded-full object-cover ring-2 ring-secondary-container shrink-0"
              fallbackIcon="slideshow"
            />
            <div className="min-w-0">
              <span className="text-[11px] font-extrabold text-primary truncate block">
                Topic {slideSupportTarget.topic} · {entry?.sourceRef || slideSupportTarget.source}
              </span>
              <h2 className="font-display text-lg font-bold text-on-surface truncate">
                {entry?.slideTitle || 'Course Slide Support'}
              </h2>
            </div>
          </div>
          <button
            type="button"
            aria-label="Close Course Slide Support"
            onClick={() => {
              playSound('click');
              closeSlideSupport();
            }}
            className="w-10 h-10 rounded-xl bg-surface-container text-on-surface flex items-center justify-center shadow-[0_3px_0_0_#e5ddcc] active:translate-y-0.5 transition-all shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-xl">close</span>
          </button>
        </div>

        {/* Body */}
        <div className="p-4 flex flex-col gap-3.5">
          {entry && (
            <div className="rounded-2xl bg-surface-container-lowest p-4 shadow-[0_4px_0_0_#e5ddcc]">
              <span className="text-[11px] font-black uppercase tracking-wider text-primary block mb-1">
                Slide Principle
              </span>
              <p className="text-sm font-semibold text-on-surface leading-relaxed">
                {entry.conceptRule}
              </p>
            </div>
          )}

          {slideSupportTarget.formula && (
            <div className="rounded-2xl bg-primary-fixed/30 p-3.5">
              <span className="text-[11px] font-black uppercase tracking-wider text-primary block mb-0.5">
                Formula
              </span>
              <p className="text-sm font-extrabold text-primary">{slideSupportTarget.formula}</p>
            </div>
          )}

          {entry?.table && (
            <div className="rounded-2xl bg-surface-container-lowest p-3.5 shadow-[0_4px_0_0_#e5ddcc] overflow-hidden">
              <p className="text-xs font-black text-on-surface-variant uppercase tracking-wider mb-2">
                {entry.table.caption}
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-surface-container text-on-surface">
                      {entry.table.headers.map((h, i) => (
                        <th key={i} className="px-2.5 py-2 font-black border-b border-outline-variant/40">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {entry.table.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="border-b border-outline-variant/20 last:border-none">
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-2.5 py-2 font-semibold ${
                              cIdx === 0 ? 'text-on-surface font-bold' : 'text-on-surface-variant tabular-nums'
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {entry && entry.steps.length > 0 && (
            <div className="rounded-2xl bg-surface-container-lowest p-4 shadow-[0_4px_0_0_#e5ddcc]">
              <span className="text-[11px] font-black uppercase tracking-wider text-tertiary block mb-2">
                Solve Steps
              </span>
              <ol className="flex flex-col gap-2">
                {entry.steps.map((step, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm font-semibold text-on-surface">
                    <span className="w-5 h-5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span className="leading-snug">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {entry?.watchOut && (
            <div className="rounded-2xl bg-secondary-fixed/50 p-3.5 flex items-start gap-2.5">
              <span className="material-symbols-outlined icon-filled text-secondary text-xl shrink-0">
                warning
              </span>
              <p className="text-xs sm:text-sm font-bold text-on-surface">{entry.watchOut}</p>
            </div>
          )}

          {pdfFile && (
            <div className="rounded-2xl bg-surface-container-lowest p-3 shadow-[0_4px_0_0_#e5ddcc] flex flex-col gap-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="material-symbols-outlined icon-filled text-error text-xl shrink-0">
                    picture_as_pdf
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-black text-on-surface truncate">{pdfFile.title}</p>
                    <p className="text-[11px] font-bold text-on-surface-variant">
                      Slide {pdfPage} of {pdfFile.totalPages}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    playSound('click');
                    setShowPdfPreview((v) => !v);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-primary-fixed text-on-primary-fixed text-xs font-black shrink-0 cursor-pointer active:translate-y-0.5 transition-all"
                >
                  {showPdfPreview ? 'Hide PDF' : `View Slide ${pdfPage}`}
                </button>
              </div>

              {showPdfPreview && (
                <div className="w-full h-[340px] rounded-xl overflow-hidden border border-outline-variant/40 bg-surface-container">
                  <iframe
                    title={`${pdfFile.title} Slide ${pdfPage}`}
                    src={`${pdfFile.fileUrl}#page=${pdfPage}&view=FitH`}
                    className="w-full h-full border-0"
                  />
                </div>
              )}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => {
                playSound('click');
                openFormulaSheet(slideSupportTarget.topic);
              }}
              className="min-h-[48px] px-4 rounded-2xl bg-secondary-container text-on-secondary-fixed text-sm font-extrabold shadow-[0_4px_0_0_#b8851b] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg">menu_book</span>
              <span>Topic {slideSupportTarget.topic} Formulas</span>
            </button>
            <button
              type="button"
              onClick={() => {
                playSound('click');
                closeSlideSupport();
              }}
              className="min-h-[48px] px-4 rounded-2xl bg-primary-container text-on-primary text-sm font-extrabold shadow-[0_4px_0_0_#164387] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg">arrow_back</span>
              <span>Back to Question</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
