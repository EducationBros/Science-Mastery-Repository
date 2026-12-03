import React, { useState } from 'react';
import { SAMPLE_PAPERS } from '../data/samplePapers';
import { SamplePaperQuestion } from '../types/research';
import { downloadDeliverablePdf } from '../utils/pdfGenerator';
import { CheckCircle2, Download, Eye, EyeOff, RotateCcw } from 'lucide-react';

export const SamplePapersView: React.FC = () => {
  const [activePaperId, setActivePaperId] = useState<'paper-1' | 'paper-2' | 'paper-3'>('paper-1');
  const [sectionFilter, setSectionFilter] = useState<
    'All' | 'Section A — Biology' | 'Section B — Chemistry' | 'Section C — Physics'
  >('All');
  const [revealedKeys, setRevealedKeys] = useState<Record<string, boolean>>({});
  const [showAllKeys, setShowAllKeys] = useState(false);
  const [mcqSelections, setMcqSelections] = useState<Record<string, string>>({});
  const [draftNotes, setDraftNotes] = useState<Record<string, string>>({});

  const paper = SAMPLE_PAPERS.find((p) => p.id === activePaperId) ?? SAMPLE_PAPERS[0];

  const filteredQuestions =
    sectionFilter === 'All'
      ? paper.questions
      : paper.questions.filter((q) => q.section === sectionFilter);

  const objectiveQuestions = paper.questions.filter(
    (q) => (q.questionType === 'MCQ' || q.questionType === 'Assertion-Reason') && q.options
  );
  const attemptedObjectives = objectiveQuestions.filter(
    (q) => mcqSelections[`${paper.id}-${q.qNo}`] !== undefined
  ).length;
  const correctObjectives = objectiveQuestions.filter((q) => {
    const picked = mcqSelections[`${paper.id}-${q.qNo}`];
    if (!picked) return false;
    const prefix = picked.slice(0, 3); // "(A)"
    return q.answerKey.summaryAnswer.startsWith(prefix);
  }).length;

  const toggleReveal = (qKey: string) => {
    setRevealedKeys((prev) => ({ ...prev, [qKey]: !prev[qKey] }));
  };

  const resetCurrentPaper = () => {
    setMcqSelections((prev) => {
      const next = { ...prev };
      for (const k of Object.keys(next)) {
        if (k.startsWith(`${paper.id}-`)) delete next[k];
      }
      return next;
    });
    setDraftNotes((prev) => {
      const next = { ...prev };
      for (const k of Object.keys(next)) {
        if (k.startsWith(`${paper.id}-`)) delete next[k];
      }
      return next;
    });
    setShowAllKeys(false);
    setRevealedKeys({});
  };

  const isKeyVisible = (q: SamplePaperQuestion) =>
    showAllKeys || !!revealedKeys[`${paper.id}-${q.qNo}`];

  return (
    <div className="space-y-6">
      {/* Paper Switcher & Export Header */}
      <div className="bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] p-5 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D5D2C8] dark:border-[#444A44] pb-4">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F7F6F1] dark:bg-[#323934] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px]">
            {SAMPLE_PAPERS.map((sp, idx) => (
              <button
                key={sp.id}
                type="button"
                onClick={() => {
                  setActivePaperId(sp.id);
                  setShowAllKeys(false);
                }}
                className={`px-3.5 py-2 text-xs font-medium rounded-[2px] transition-colors whitespace-nowrap cursor-pointer ${
                  activePaperId === sp.id
                    ? 'bg-[#22231F] dark:bg-[#F0EFE8] text-[#FFFFFF] dark:text-[#202522]'
                    : 'text-[#77796C] dark:text-[#B6B9AF] hover:text-[#22231F] dark:hover:text-[#F0EFE8]'
                }`}
              >
                {String(idx + 1).padStart(2, '0')}. {sp.title.split('—')[1]?.trim() ?? sp.title}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => downloadDeliverablePdf(paper.id)}
              className="px-3.5 py-2 text-xs font-medium rounded-[3px] bg-[#B43A32] dark:bg-[#E18B79] text-[#FFFFFF] dark:text-[#202522] hover:bg-[#972F28] dark:hover:bg-[#EAA394] inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              {paper.fileName}
            </button>
            <button
              type="button"
              onClick={() => downloadDeliverablePdf('answer-keys')}
              className="px-3.5 py-2 text-xs font-medium rounded-[3px] border border-[#D5D2C8] dark:border-[#444A44] bg-[#FFFFFF] dark:bg-[#323934] text-[#22231F] dark:text-[#F0EFE8] hover:border-[#77796C] inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              CBSE_Science_Answer_Keys.pdf
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-2">
            <div className="text-xs font-mono text-[#77796C] dark:text-[#B6B9AF]">
              {paper.subtitle}
            </div>
            <h2 className="text-xl font-display font-bold text-[#22231F] dark:text-[#F0EFE8]">
              {paper.title}
            </h2>
            <p className="font-reading text-sm text-[#77796C] dark:text-[#B6B9AF] leading-relaxed">
              {paper.purpose}
            </p>
            <ul className="pl-5 list-disc text-xs font-reading text-[#22231F]/80 dark:text-[#F0EFE8]/80 space-y-1 pt-1">
              {paper.generalInstructions.map((inst, i) => (
                <li key={i}>{inst}</li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 bg-[#F7F6F1] dark:bg-[#323934] border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px] p-4 flex flex-col justify-between space-y-3">
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-[#77796C] dark:text-[#B6B9AF]">Section A — Biology</span>
                <span className="font-mono font-semibold text-[#76566E] dark:text-[#C39CB9]">16 Qs · 30m</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#77796C] dark:text-[#B6B9AF]">Section B — Chemistry</span>
                <span className="font-mono font-semibold text-[#416C65] dark:text-[#7BB5AB]">13 Qs · 25m</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#77796C] dark:text-[#B6B9AF]">Section C — Physics</span>
                <span className="font-mono font-semibold text-[#A16A38] dark:text-[#D6A06E]">10 Qs · 25m</span>
              </div>
              <div className="pt-2 border-t border-[#D5D2C8] dark:border-[#444A44] flex justify-between font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                <span>Total (3 Hours)</span>
                <span className="font-mono">39 Qs · 80 Marks</span>
              </div>
            </div>

            <div className="pt-2 border-t border-[#D5D2C8] dark:border-[#444A44] space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#77796C] dark:text-[#B6B9AF]">Objective Self-Check</span>
                <span className="font-mono font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                  {attemptedObjectives}/{objectiveQuestions.length} · Score {correctObjectives}/{objectiveQuestions.length}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowAllKeys((s) => !s)}
                  className="flex-1 px-3 py-1.5 text-xs font-medium rounded-[3px] border border-[#D5D2C8] dark:border-[#444A44] bg-[#FFFFFF] dark:bg-[#292F2B] text-[#22231F] dark:text-[#F0EFE8] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {showAllKeys ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  {showAllKeys ? 'Hide All Keys' : 'Reveal All Keys'}
                </button>
                <button
                  type="button"
                  onClick={resetCurrentPaper}
                  title="Reset attempt"
                  className="px-2.5 py-1.5 text-xs font-medium rounded-[3px] border border-[#D5D2C8] dark:border-[#444A44] bg-[#FFFFFF] dark:bg-[#292F2B] text-[#77796C] dark:text-[#B6B9AF] hover:text-[#B43A32] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section Filter */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] w-fit">
        {(
          ['All', 'Section A — Biology', 'Section B — Chemistry', 'Section C — Physics'] as const
        ).map((sec) => (
          <button
            key={sec}
            type="button"
            onClick={() => setSectionFilter(sec)}
            className={`px-3 py-1.5 text-xs font-medium rounded-[2px] transition-colors whitespace-nowrap cursor-pointer ${
              sectionFilter === sec
                ? 'bg-[#22231F] dark:bg-[#F0EFE8] text-[#FFFFFF] dark:text-[#202522]'
                : 'text-[#77796C] dark:text-[#B6B9AF] hover:text-[#22231F] dark:hover:text-[#F0EFE8]'
            }`}
          >
            {sec === 'All' ? 'All Sections (Q1–Q39)' : sec}
          </button>
        ))}
      </div>

      {/* Questions List */}
      <div className="space-y-4">
        {filteredQuestions.map((q) => {
          const qKey = `${paper.id}-${q.qNo}`;
          const open = isKeyVisible(q);
          const selectedOpt = mcqSelections[qKey];
          const isObj = (q.questionType === 'MCQ' || q.questionType === 'Assertion-Reason') && q.options;

          return (
            <div
              key={qKey}
              className="bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] p-5 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#77796C] dark:text-[#B6B9AF]">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono font-bold text-[#B43A32] dark:text-[#E18B79]">
                    Q{String(q.qNo).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-[#22231F] dark:text-[#F0EFE8]">{q.section}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    Ch. {String(q.chapterNumber).padStart(2, '0')} ({q.chapterTitle})
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{q.questionType}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[#77796C] dark:text-[#B6B9AF]">{q.competencyTag}</span>
                  <span className="font-mono font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                    {q.marks} Mark{q.marks > 1 ? 's' : ''}
                  </span>
                </div>
              </div>

              <p className="font-reading text-sm font-medium text-[#22231F] dark:text-[#F0EFE8] whitespace-pre-line leading-relaxed">
                {q.prompt}
              </p>

              {q.assertion && q.reason && (
                <div className="bg-[#F7F6F1] dark:bg-[#323934] border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px] p-3.5 text-sm font-reading space-y-1.5 text-[#22231F] dark:text-[#F0EFE8]">
                  <div>
                    <span className="font-semibold">Assertion (A): </span>
                    {q.assertion}
                  </div>
                  <div>
                    <span className="font-semibold">Reason (R): </span>
                    {q.reason}
                  </div>
                </div>
              )}

              {q.diagramHint && (
                <div className="text-xs font-mono text-[#77796C] dark:text-[#B6B9AF]">
                  Diagram Requirement: {q.diagramHint}
                </div>
              )}

              {isObj && q.options ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  {q.options.map((opt) => {
                    const isPicked = selectedOpt === opt;
                    const isCorrectOpt = q.answerKey.summaryAnswer.startsWith(opt.slice(0, 3));
                    let optStyle =
                      'border-[#D5D2C8] dark:border-[#444A44] bg-[#F7F6F1] dark:bg-[#323934] text-[#22231F] dark:text-[#F0EFE8] hover:border-[#77796C]';

                    if (open) {
                      if (isCorrectOpt) {
                        optStyle =
                          'border-[#416C65] dark:border-[#7BB5AB] bg-[#416C65]/10 dark:bg-[#7BB5AB]/15 text-[#22231F] dark:text-[#F0EFE8] font-medium';
                      } else if (isPicked && !isCorrectOpt) {
                        optStyle =
                          'border-[#B43A32] dark:border-[#E18B79] bg-[#B43A32]/10 dark:bg-[#E18B79]/15 text-[#22231F] dark:text-[#F0EFE8]';
                      }
                    } else if (isPicked) {
                      optStyle =
                        'border-[#22231F] dark:border-[#F0EFE8] bg-[#22231F] dark:bg-[#F0EFE8] text-[#FFFFFF] dark:text-[#202522] font-medium';
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setMcqSelections((prev) => ({ ...prev, [qKey]: opt }))}
                        className={`text-left text-xs font-reading p-2.5 rounded-[2px] border transition-colors cursor-pointer ${optStyle}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <>
                  {q.internalChoicePrompt && (
                    <div className="bg-[#F7F6F1] dark:bg-[#323934] border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px] p-3 text-xs font-reading text-[#22231F] dark:text-[#F0EFE8] whitespace-pre-line">
                      <span className="font-semibold text-[#B43A32] dark:text-[#E18B79]">Internal Choice — </span>
                      {q.internalChoicePrompt}
                    </div>
                  )}
                  <textarea
                    rows={2}
                    value={draftNotes[qKey] ?? ''}
                    onChange={(e) => setDraftNotes((prev) => ({ ...prev, [qKey]: e.target.value }))}
                    placeholder="Draft your value points, balanced equations, or numerical steps before checking the marking scheme..."
                    className="w-full text-xs font-reading rounded-[2px] border border-[#D5D2C8] dark:border-[#444A44] p-2.5 bg-[#F7F6F1] dark:bg-[#323934] text-[#22231F] dark:text-[#F0EFE8]"
                  />
                </>
              )}

              <div className="pt-1 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => toggleReveal(qKey)}
                  className="px-3 py-1.5 text-xs font-medium rounded-[3px] border border-[#D5D2C8] dark:border-[#444A44] bg-[#FFFFFF] dark:bg-[#323934] text-[#22231F] dark:text-[#F0EFE8] hover:border-[#22231F] dark:hover:border-[#F0EFE8] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {open ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  {open ? 'Hide Marking Key' : 'Reveal Marking Key'}
                </button>

                {selectedOpt && isObj && (
                  <span className="text-xs font-mono text-[#77796C] dark:text-[#B6B9AF] inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Selected {selectedOpt.slice(0, 3)}
                  </span>
                )}
              </div>

              {open && (
                <div className="bg-[#F7F6F1] dark:bg-[#323934] border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px] p-4 space-y-2 font-reading text-sm">
                  <div className="text-xs font-display font-semibold text-[#B43A32] dark:text-[#E18B79]">
                    Examiner Marking Key — {q.answerKey.summaryAnswer}
                  </div>
                  <ul className="pl-5 list-disc text-xs sm:text-sm text-[#22231F] dark:text-[#F0EFE8] space-y-1">
                    {q.answerKey.markingPoints.map((pt, idx) => (
                      <li key={idx}>{pt}</li>
                    ))}
                  </ul>
                  {q.answerKey.alternativeNote && (
                    <div className="pt-2 border-t border-[#D5D2C8] dark:border-[#444A44] text-xs text-[#22231F]/85 dark:text-[#F0EFE8]/85">
                      <span className="font-semibold">Alternative Choice Key: </span>
                      {q.answerKey.alternativeNote}
                    </div>
                  )}
                  <div className="text-xs font-mono text-[#77796C] dark:text-[#B6B9AF]">
                    Essential Keywords: {q.answerKey.keywords.join(' · ')}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
