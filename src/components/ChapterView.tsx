import React, { useState } from 'react';
import { ChapterData, ChapterProgress } from '../types/curriculum';
import { InteractiveDiagrams } from './InteractiveDiagrams';
import { getSubjectTextClass, getSubjectTopRuleClass } from '../utils/subjectTheme';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
} from 'lucide-react';

interface ChapterViewProps {
  chapter: ChapterData;
  progress: ChapterProgress;
  onUpdateProgress: (chapterNumber: number, updater: (prev: ChapterProgress) => ChapterProgress) => void;
  onNavigateChapter: (num: number) => void;
  onBackToChapters: () => void;
}

type ChapterTab = 'notes' | 'diagrams' | 'formulas' | 'practice' | 'drill';

export const ChapterView: React.FC<ChapterViewProps> = ({
  chapter,
  progress,
  onUpdateProgress,
  onNavigateChapter,
  onBackToChapters,
}) => {
  const [activeTab, setActiveTab] = useState<ChapterTab>('notes');
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [studentDrafts, setStudentDrafts] = useState<Record<string, string>>({});
  const [numericInputs, setNumericInputs] = useState<Record<string, string>>({});
  const [numericChecked, setNumericChecked] = useState<Record<string, boolean>>({});
  const [mcqSubmitted, setMcqSubmitted] = useState<boolean>(progress.mcqAttempted);

  const toggleReveal = (id: string, isCompetency = false) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
    if (isCompetency && !progress.competencyRevealedIds.includes(id)) {
      onUpdateProgress(chapter.number, (prev) => ({
        ...prev,
        competencyRevealedIds: [...prev.competencyRevealedIds, id],
      }));
    }
  };

  const handleMcqOption = (questionId: string, optionIdx: number) => {
    if (mcqSubmitted) return;
    onUpdateProgress(chapter.number, (prev) => ({
      ...prev,
      mcqSelectedAnswers: { ...prev.mcqSelectedAnswers, [questionId]: optionIdx },
    }));
  };

  const handleSubmitMcqs = () => {
    let score = 0;
    const missedConcepts: string[] = [];
    chapter.mcqDrill.forEach((q) => {
      const chosen = progress.mcqSelectedAnswers[q.id];
      if (chosen === q.correctIndex) {
        score += 1;
      } else {
        missedConcepts.push(q.conceptTag);
      }
    });
    setMcqSubmitted(true);
    onUpdateProgress(chapter.number, (prev) => ({
      ...prev,
      mcqAttempted: true,
      mcqScore: score,
      weakConcepts: Array.from(new Set([...prev.weakConcepts, ...missedConcepts])),
    }));
  };

  const handleResetMcqs = () => {
    setMcqSubmitted(false);
    onUpdateProgress(chapter.number, (prev) => ({
      ...prev,
      mcqAttempted: false,
      mcqScore: null,
      mcqSelectedAnswers: {},
    }));
  };

  const handleCheckNumeric = (numId: string, expected?: number) => {
    setNumericChecked((prev) => ({ ...prev, [numId]: true }));
    if (expected !== undefined) {
      const val = parseFloat(numericInputs[numId] ?? '');
      if (!Number.isNaN(val) && Math.abs(val - expected) <= Math.max(0.15, Math.abs(expected) * 0.03)) {
        if (!progress.numericalSolvedIds.includes(numId)) {
          onUpdateProgress(chapter.number, (prev) => ({
            ...prev,
            numericalSolvedIds: [...prev.numericalSolvedIds, numId],
          }));
        }
      }
    }
  };

  const renderBoldText = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, idx) =>
      part.startsWith('**') && part.endsWith('**') ? (
        <strong key={idx} className="font-semibold text-[#22231F] dark:text-[#F0EFE8]">
          {part.slice(2, -2)}
        </strong>
      ) : (
        <React.Fragment key={idx}>{part}</React.Fragment>
      )
    );
  };

  const allMcqsAnswered = chapter.mcqDrill.every(
    (q) => progress.mcqSelectedAnswers[q.id] !== undefined
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Breadcrumb & Sequential Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackToChapters}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#77796C] dark:text-[#B6B9AF] hover:text-[#22231F] dark:hover:text-[#F0EFE8] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          All 13 Chapters
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={chapter.number <= 1}
            onClick={() => onNavigateChapter(chapter.number - 1)}
            className="px-3 py-1.5 text-xs font-medium rounded-[3px] border border-[#D5D2C8] dark:border-[#444A44] bg-[#FFFFFF] dark:bg-[#292F2B] text-[#22231F] dark:text-[#F0EFE8] hover:border-[#77796C] disabled:opacity-40 whitespace-nowrap cursor-pointer"
          >
            Previous Chapter
          </button>
          <button
            type="button"
            disabled={chapter.number >= 13}
            onClick={() => onNavigateChapter(chapter.number + 1)}
            className="px-3 py-1.5 text-xs font-medium rounded-[3px] border border-[#D5D2C8] dark:border-[#444A44] bg-[#FFFFFF] dark:bg-[#292F2B] text-[#22231F] dark:text-[#F0EFE8] hover:border-[#77796C] disabled:opacity-40 inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
          >
            Next Chapter
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Chapter Title Masthead */}
      <div
        className={`bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] ${getSubjectTopRuleClass(
          chapter.subjectArea
        )} rounded-[3px] p-6 space-y-3`}
      >
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#77796C] dark:text-[#B6B9AF]">
          <span className={`font-semibold ${getSubjectTextClass(chapter.subjectArea)}`}>
            Unit {chapter.unitId}: {chapter.unitName}
          </span>
          <span aria-hidden="true">·</span>
          <span>{chapter.subjectArea}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono text-[#22231F] dark:text-[#F0EFE8]">{chapter.examStatus}</span>
        </div>

        <div className="flex flex-wrap items-baseline gap-3">
          <span className={`font-mono text-2xl sm:text-3xl font-bold tabular-nums ${getSubjectTextClass(chapter.subjectArea)}`}>
            {String(chapter.number).padStart(2, '0')}.
          </span>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-[#22231F] dark:text-[#F0EFE8] tracking-tight">
            {chapter.title}
          </h1>
        </div>

        <p className="text-xs font-mono text-[#77796C] dark:text-[#B6B9AF]">
          {chapter.masterNotes.ncertChapterRef}
        </p>

        {chapter.formativeOnlyNotes && (
          <div className="mt-3 p-3.5 rounded-[2px] bg-[#F7F6F1] dark:bg-[#323934] border border-[#B43A32]/40 dark:border-[#E18B79]/40 text-xs font-reading text-[#22231F] dark:text-[#F0EFE8] leading-relaxed">
            <strong className="font-semibold text-[#B43A32] dark:text-[#E18B79]">
              CBSE 2026–27 Syllabus Demarcation:{' '}
            </strong>
            {chapter.formativeOnlyNotes}
          </div>
        )}
      </div>

      {/* Chapter Section Navigation */}
      <div className="flex items-center gap-1 p-1 bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] overflow-x-auto">
        {[
          { id: 'notes', label: '01. Overview & Master Notes' },
          { id: 'diagrams', label: '02. Diagrams & Visual Lab' },
          { id: 'formulas', label: '03. Formulas & Practicals' },
          { id: 'practice', label: '04. Numericals & Competency' },
          { id: 'drill', label: '05. 5-MCQ Drill & PYQ Trends' },
        ].map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as ChapterTab)}
              className={`px-3.5 py-2 text-xs font-medium rounded-[2px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-[#B43A32] dark:bg-[#E18B79] text-[#FFFFFF] dark:text-[#202522]'
                  : 'text-[#77796C] dark:text-[#B6B9AF] hover:text-[#22231F] dark:hover:text-[#F0EFE8]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: Overview & One-Page Master Notes + 30s Recap */}
      {activeTab === 'notes' && (
        <div className="space-y-6">
          {/* 60-Second Big Picture */}
          <section className="bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] p-6 space-y-5">
            <div className="flex items-center justify-between gap-4 border-b border-[#D5D2C8] dark:border-[#444A44] pb-3">
              <h2 className="text-xl font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                60-Second Big Picture
              </h2>
              <span className="text-xs font-mono text-[#77796C] dark:text-[#B6B9AF]">Chapter Orientation</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-reading">
              <div className="space-y-1.5">
                <h3 className="text-sm font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                  What This Chapter Covers
                </h3>
                <p className="text-sm text-[#77796C] dark:text-[#B6B9AF] leading-relaxed">
                  {chapter.bigPicture.about}
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                  Examination Relevance
                </h3>
                <p className="text-sm text-[#77796C] dark:text-[#B6B9AF] leading-relaxed">
                  {chapter.bigPicture.whyImportant}
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                  Real-World Phenomena
                </h3>
                <p className="text-sm text-[#77796C] dark:text-[#B6B9AF] leading-relaxed">
                  {chapter.bigPicture.realWorldConnection}
                </p>
              </div>
              <div className="bg-[#F7F6F1] dark:bg-[#323934] border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px] p-4 space-y-1.5">
                <h3 className="text-sm font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                  Core Concept Takeaway
                </h3>
                <p className="text-sm text-[#22231F] dark:text-[#F0EFE8] leading-relaxed">
                  {chapter.bigPicture.keyTakeaway}
                </p>
              </div>
            </div>
          </section>

          {/* One-Page NCERT Master Notes */}
          <section className="bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D5D2C8] dark:border-[#444A44] pb-3">
              <div>
                <h2 className="text-xl font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                  One-Page NCERT Master Notes
                </h2>
                <p className="text-xs font-mono text-[#77796C] dark:text-[#B6B9AF] mt-0.5">
                  {chapter.masterNotes.ncertChapterRef}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onUpdateProgress(chapter.number, (prev) => ({
                    ...prev,
                    notesRead: !prev.notesRead,
                  }))
                }
                className={`px-3.5 py-2 text-xs font-medium rounded-[3px] border transition-colors whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer ${
                  progress.notesRead
                    ? 'bg-[#416C65] dark:bg-[#7BB5AB] border-[#416C65] dark:border-[#7BB5AB] text-[#FFFFFF] dark:text-[#202522]'
                    : 'bg-[#22231F] dark:bg-[#F0EFE8] border-[#22231F] dark:border-[#F0EFE8] text-[#FFFFFF] dark:text-[#202522]'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                {progress.notesRead ? 'Notes Completed' : 'Mark Notes Complete'}
              </button>
            </div>

            {/* Structured Concepts */}
            <div className="space-y-6 font-reading">
              {chapter.masterNotes.coreConcepts.map((block, idx) => (
                <div key={idx} className="space-y-2.5">
                  <h3 className="text-base font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                    {block.heading}
                  </h3>
                  <ul className="space-y-2 pl-5 list-disc text-sm text-[#22231F]/85 dark:text-[#F0EFE8]/85 leading-relaxed">
                    {block.points.map((pt, pIdx) => (
                      <li key={pIdx}>{renderBoldText(pt)}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Key NCERT Definitions */}
            <div className="space-y-3 pt-2">
              <h3 className="text-base font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                Key NCERT Definitions & Principles
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {chapter.masterNotes.definitions.map((def, dIdx) => (
                  <blockquote
                    key={dIdx}
                    className="bg-[#F7F6F1] dark:bg-[#323934] border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px] p-4 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                        {def.term}
                      </span>
                      <span className="text-xs font-mono text-[#77796C] dark:text-[#B6B9AF]">
                        {def.sourceRef}
                      </span>
                    </div>
                    <p className="font-reading text-sm text-[#22231F]/85 dark:text-[#F0EFE8]/85 leading-relaxed">
                      {def.statement}
                    </p>
                  </blockquote>
                ))}
              </div>
            </div>

            {/* Comparison Tables */}
            {chapter.masterNotes.comparisons.map((table, tIdx) => (
              <div key={tIdx} className="space-y-2.5 pt-2">
                <h3 className="text-base font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                  {table.title}
                </h3>
                <div className="overflow-x-auto border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px]">
                  <table className="w-full text-left border-collapse text-sm font-reading">
                    <thead>
                      <tr className="bg-[#F7F6F1] dark:bg-[#323934] border-b border-[#D5D2C8] dark:border-[#444A44]">
                        {table.headers.map((h, hIdx) => (
                          <th
                            key={hIdx}
                            className="py-2.5 px-3.5 font-display font-semibold text-[#22231F] dark:text-[#F0EFE8] text-xs"
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#D5D2C8] dark:divide-[#444A44]">
                      {table.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className="py-2.5 px-3.5 text-[#22231F]/85 dark:text-[#F0EFE8]/85 align-top"
                            >
                              {renderBoldText(cell)}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}

            {/* Everyday Applications & Frequently Confused */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 font-reading">
              <div className="space-y-2">
                <h3 className="text-base font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                  Everyday Applications
                </h3>
                <ul className="space-y-2 pl-5 list-disc text-sm text-[#22231F]/85 dark:text-[#F0EFE8]/85 leading-relaxed">
                  {chapter.masterNotes.everydayApplications.map((app, aIdx) => (
                    <li key={aIdx}>{renderBoldText(app)}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5">
                <h3 className="text-base font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                  Frequently Confused Concepts
                </h3>
                <div className="space-y-2.5">
                  {chapter.masterNotes.frequentlyConfused.map((fc, fIdx) => (
                    <div
                      key={fIdx}
                      className="bg-[#F7F6F1] dark:bg-[#323934] border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px] p-3.5 text-sm space-y-1"
                    >
                      <div className="font-medium text-[#B43A32] dark:text-[#E18B79]">
                        Common Trap: {fc.misconception}
                      </div>
                      <div className="text-[#22231F]/85 dark:text-[#F0EFE8]/85">
                        {renderBoldText(fc.clarification)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 30-Second Easy Recap */}
          <section className="bg-[#22231F] dark:bg-[#292F2B] border border-[#22231F] dark:border-[#444A44] text-[#F0EFE8] rounded-[3px] p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#444A44] pb-3">
              <h2 className="text-xl font-display font-semibold text-[#F0EFE8]">30-Second Easy Recap</h2>
              <span className="text-xs font-mono text-[#E18B79]">Rapid Summary</span>
            </div>
            <ul className="space-y-2 pl-5 list-disc font-reading text-sm text-[#F0EFE8]/90 leading-relaxed">
              {chapter.recap30Sec.essentialPoints.map((pt, i) => (
                <li key={i}>{pt}</li>
              ))}
            </ul>
            <div className="pt-3 border-t border-[#444A44] grid grid-cols-1 md:grid-cols-2 gap-4 text-sm font-reading">
              <div>
                <div className="text-xs font-mono font-semibold text-[#E18B79] mb-1">Memory Trick</div>
                <p className="text-[#F0EFE8]">{chapter.recap30Sec.memoryTrick}</p>
              </div>
              <div>
                <div className="text-xs font-mono font-semibold text-[#E18B79] mb-1">Cross-Chapter Connection</div>
                <p className="text-[#F0EFE8]">{chapter.recap30Sec.conceptConnection}</p>
              </div>
            </div>
            <div className="text-xs font-mono text-[#B6B9AF] pt-1">
              Keywords: {chapter.recap30Sec.keywords.join(' · ')}
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: Scientific Diagrams & Visual Learning */}
      {activeTab === 'diagrams' && (
        <div className="space-y-6">
          <InteractiveDiagrams
            diagram={chapter.diagram}
            onDiagramComplete={() =>
              onUpdateProgress(chapter.number, (prev) => ({ ...prev, diagramDone: true }))
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Indirect Diagram Question */}
            <div className="bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] p-5 space-y-3">
              <div className="text-xs font-mono font-semibold text-[#77796C] dark:text-[#B6B9AF]">
                Indirect Diagram Reasoning
              </div>
              <p className="font-reading text-sm font-medium text-[#22231F] dark:text-[#F0EFE8] leading-relaxed">
                {chapter.diagram.indirectQuestion.question}
              </p>
              <textarea
                rows={2}
                value={studentDrafts['diag-ind'] ?? ''}
                onChange={(e) => setStudentDrafts((p) => ({ ...p, 'diag-ind': e.target.value }))}
                placeholder="Write your reasoning before revealing the model answer..."
                className="w-full text-xs font-reading rounded-[2px] border border-[#D5D2C8] dark:border-[#444A44] p-2.5 text-[#22231F] dark:text-[#F0EFE8] bg-[#F7F6F1] dark:bg-[#323934]"
              />
              <button
                type="button"
                onClick={() => toggleReveal('diag-ind')}
                className="px-3.5 py-1.5 text-xs font-medium rounded-[3px] bg-[#22231F] dark:bg-[#F0EFE8] text-[#FFFFFF] dark:text-[#202522] hover:opacity-90 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                {revealedIds['diag-ind'] ? 'Hide Answer' : 'Reveal Model Answer'}
              </button>
              {revealedIds['diag-ind'] && (
                <div className="p-3.5 rounded-[2px] bg-[#F7F6F1] dark:bg-[#323934] border border-[#D5D2C8] dark:border-[#444A44] font-reading text-sm text-[#22231F] dark:text-[#F0EFE8] leading-relaxed">
                  {renderBoldText(chapter.diagram.indirectQuestion.answer)}
                </div>
              )}
            </div>

            {/* High-Difficulty Visual Challenge */}
            <div className="bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] p-5 space-y-3">
              <div className="text-xs font-mono font-semibold text-[#B43A32] dark:text-[#E18B79]">
                High-Difficulty Visual Application
              </div>
              <p className="font-reading text-sm font-medium text-[#22231F] dark:text-[#F0EFE8] leading-relaxed">
                {chapter.diagram.difficultQuestion.question}
              </p>
              <textarea
                rows={2}
                value={studentDrafts['diag-diff'] ?? ''}
                onChange={(e) => setStudentDrafts((p) => ({ ...p, 'diag-diff': e.target.value }))}
                placeholder="Write your multi-step conclusion before checking..."
                className="w-full text-xs font-reading rounded-[2px] border border-[#D5D2C8] dark:border-[#444A44] p-2.5 text-[#22231F] dark:text-[#F0EFE8] bg-[#F7F6F1] dark:bg-[#323934]"
              />
              <button
                type="button"
                onClick={() => toggleReveal('diag-diff')}
                className="px-3.5 py-1.5 text-xs font-medium rounded-[3px] bg-[#22231F] dark:bg-[#F0EFE8] text-[#FFFFFF] dark:text-[#202522] hover:opacity-90 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                {revealedIds['diag-diff'] ? 'Hide Answer' : 'Reveal Model Answer'}
              </button>
              {revealedIds['diag-diff'] && (
                <div className="p-3.5 rounded-[2px] bg-[#F7F6F1] dark:bg-[#323934] border border-[#D5D2C8] dark:border-[#444A44] font-reading text-sm text-[#22231F] dark:text-[#F0EFE8] leading-relaxed">
                  {renderBoldText(chapter.diagram.difficultQuestion.answer)}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Formulas, Reactions, Laws & Practical Experiments */}
      {activeTab === 'formulas' && (
        <div className="space-y-6">
          <section className="bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D5D2C8] dark:border-[#444A44] pb-3">
              <h2 className="text-xl font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                Important Formulas, Reactions & Laws
              </h2>
              <span className="text-xs font-mono text-[#77796C] dark:text-[#B6B9AF]">Revision Sheet</span>
            </div>

            {chapter.formulaReactionSheet.chemistryEquations && (
              <div className="overflow-x-auto border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px]">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#F7F6F1] dark:bg-[#323934] border-b border-[#D5D2C8] dark:border-[#444A44] text-xs text-[#77796C] dark:text-[#B6B9AF]">
                      <th className="py-2.5 px-3.5 font-semibold">Reaction</th>
                      <th className="py-2.5 px-3.5 font-semibold">Balanced Chemical Equation</th>
                      <th className="py-2.5 px-3.5 font-semibold">Type & Conditions</th>
                      <th className="py-2.5 px-3.5 font-semibold">Observation</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#D5D2C8] dark:divide-[#444A44]">
                    {chapter.formulaReactionSheet.chemistryEquations.map((eq, idx) => (
                      <tr key={idx}>
                        <td className="py-3 px-3.5 font-medium text-[#22231F] dark:text-[#F0EFE8] align-top">
                          {eq.name}
                        </td>
                        <td className="py-3 px-3.5 font-mono text-xs text-[#416C65] dark:text-[#7BB5AB] bg-[#F7F6F1]/70 dark:bg-[#323934]/60 align-top">
                          {eq.equation}
                        </td>
                        <td className="py-3 px-3.5 text-[#22231F]/85 dark:text-[#F0EFE8]/85 align-top">
                          <div className="font-medium text-[#22231F] dark:text-[#F0EFE8]">{eq.type}</div>
                          <div className="text-xs text-[#77796C] dark:text-[#B6B9AF]">{eq.conditions}</div>
                        </td>
                        <td className="py-3 px-3.5 font-reading text-[#22231F]/85 dark:text-[#F0EFE8]/85 align-top">
                          {eq.observation}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {chapter.formulaReactionSheet.physicsFormulas && (
              <div className="overflow-x-auto border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px]">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#F7F6F1] dark:bg-[#323934] border-b border-[#D5D2C8] dark:border-[#444A44] text-xs text-[#77796C] dark:text-[#B6B9AF]">
                      <th className="py-2.5 px-3.5 font-semibold">Law / Quantity</th>
                      <th className="py-2.5 px-3.5 font-semibold">Formula</th>
                      <th className="py-2.5 px-3.5 font-semibold">Variables & SI Unit</th>
                      <th className="py-2.5 px-3.5 font-semibold">Common Calculation Mistake</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#D5D2C8] dark:divide-[#444A44]">
                    {chapter.formulaReactionSheet.physicsFormulas.map((pf, idx) => (
                      <tr key={idx}>
                        <td className="py-3 px-3.5 font-medium text-[#22231F] dark:text-[#F0EFE8] align-top">
                          {pf.name}
                          <div className="text-xs text-[#77796C] dark:text-[#B6B9AF] font-normal mt-0.5">
                            {pf.conditions}
                          </div>
                        </td>
                        <td className="py-3 px-3.5 font-mono text-xs text-[#A16A38] dark:text-[#D6A06E] bg-[#F7F6F1]/70 dark:bg-[#323934]/60 align-top">
                          {pf.formula}
                        </td>
                        <td className="py-3 px-3.5 font-reading text-[#22231F]/85 dark:text-[#F0EFE8]/85 align-top">
                          <div>{pf.variables}</div>
                          <div className="text-xs font-mono font-semibold text-[#22231F] dark:text-[#F0EFE8] mt-1">
                            SI Unit: {pf.siUnit}
                          </div>
                        </td>
                        <td className="py-3 px-3.5 text-[#B43A32] dark:text-[#E18B79] text-xs font-reading align-top">
                          {pf.commonMistake}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {chapter.formulaReactionSheet.biologyPathways && (
              <div className="space-y-3">
                {chapter.formulaReactionSheet.biologyPathways.map((bp, idx) => (
                  <div
                    key={idx}
                    className="bg-[#F7F6F1] dark:bg-[#323934] border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px] p-4 space-y-1.5"
                  >
                    <div className="text-sm font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                      {bp.title}
                    </div>
                    <div className="font-mono text-xs text-[#76566E] dark:text-[#C39CB9]">{bp.pathway}</div>
                    <div className="text-xs font-reading text-[#77796C] dark:text-[#B6B9AF]">
                      Key Agents: {bp.keyAgents} · Outcome: {bp.outcome}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <blockquote className="bg-[#F7F6F1] dark:bg-[#323934] border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px] p-4 font-reading text-sm text-[#22231F] dark:text-[#F0EFE8]">
              <strong className="font-semibold text-[#B43A32] dark:text-[#E18B79]">Examiner Memory Rule: </strong>
              {chapter.formulaReactionSheet.memoryRule}
            </blockquote>
          </section>

          {/* Practical & Experimental Understanding */}
          <section className="bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D5D2C8] dark:border-[#444A44] pb-3">
              <div>
                <h2 className="text-xl font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                  Practical & Experimental Understanding
                </h2>
                <p className="text-xs font-mono text-[#77796C] dark:text-[#B6B9AF] mt-0.5">
                  NCERT Lab Manual & CBSE Practical Skills
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onUpdateProgress(chapter.number, (prev) => ({
                    ...prev,
                    practicalsDone: !prev.practicalsDone,
                  }))
                }
                className={`px-3.5 py-2 text-xs font-medium rounded-[3px] border whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer ${
                  progress.practicalsDone
                    ? 'bg-[#416C65] dark:bg-[#7BB5AB] border-[#416C65] dark:border-[#7BB5AB] text-[#FFFFFF] dark:text-[#202522]'
                    : 'bg-[#FFFFFF] dark:bg-[#323934] border-[#D5D2C8] dark:border-[#444A44] text-[#22231F] dark:text-[#F0EFE8]'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                {progress.practicalsDone ? 'Practicals Reviewed' : 'Mark Practicals Reviewed'}
              </button>
            </div>

            {chapter.practicals.map((exp, idx) => {
              const qKey = `prac-${idx}`;
              return (
                <div key={idx} className="space-y-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                      {exp.title}
                    </h3>
                    <span className="text-xs font-mono text-[#77796C] dark:text-[#B6B9AF]">{exp.sourceRef}</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm font-reading">
                    <div className="bg-[#F7F6F1] dark:bg-[#323934] border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px] p-4 space-y-2">
                      <div>
                        <strong className="text-[#22231F] dark:text-[#F0EFE8]">Objective:</strong>{' '}
                        <span className="text-[#22231F]/85 dark:text-[#F0EFE8]/85">{exp.objective}</span>
                      </div>
                      <div>
                        <strong className="text-[#22231F] dark:text-[#F0EFE8]">Scientific Principle:</strong>{' '}
                        <span className="text-[#22231F]/85 dark:text-[#F0EFE8]/85">{exp.principle}</span>
                      </div>
                      <div>
                        <strong className="text-[#22231F] dark:text-[#F0EFE8]">Variables Involved:</strong>{' '}
                        <span className="text-[#22231F]/85 dark:text-[#F0EFE8]/85">{exp.variables}</span>
                      </div>
                      <div>
                        <strong className="text-[#22231F] dark:text-[#F0EFE8]">Apparatus:</strong>{' '}
                        <span className="text-[#22231F]/85 dark:text-[#F0EFE8]/85">{exp.apparatus.join(', ')}</span>
                      </div>
                    </div>
                    <div className="bg-[#F7F6F1] dark:bg-[#323934] border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px] p-4 space-y-2">
                      <div>
                        <strong className="text-[#22231F] dark:text-[#F0EFE8]">Procedure Summary:</strong>{' '}
                        <span className="text-[#22231F]/85 dark:text-[#F0EFE8]/85">{exp.procedureSummary}</span>
                      </div>
                      <div>
                        <strong className="text-[#22231F] dark:text-[#F0EFE8]">Expected Observation:</strong>{' '}
                        <span className="text-[#22231F]/85 dark:text-[#F0EFE8]/85">{exp.expectedObservation}</span>
                      </div>
                      <div>
                        <strong className="text-[#22231F] dark:text-[#F0EFE8]">Inference:</strong>{' '}
                        <span className="text-[#22231F]/85 dark:text-[#F0EFE8]/85">{exp.inference}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5 font-reading">
                    <div className="text-xs font-semibold text-[#77796C] dark:text-[#B6B9AF]">
                      Mandatory Lab Precautions
                    </div>
                    <ul className="pl-5 list-disc text-sm text-[#22231F]/85 dark:text-[#F0EFE8]/85 space-y-1">
                      {exp.precautions.map((p, pIdx) => (
                        <li key={pIdx}>{p}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-[#F7F6F1] dark:bg-[#323934] border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px] p-4 space-y-2.5">
                    <div className="text-xs font-mono font-semibold text-[#77796C] dark:text-[#B6B9AF]">
                      Practical Examination / Viva Question
                    </div>
                    <p className="font-reading text-sm font-medium text-[#22231F] dark:text-[#F0EFE8]">
                      {exp.practicalQuestion.question}
                    </p>
                    <button
                      type="button"
                      onClick={() => toggleReveal(qKey)}
                      className="px-3 py-1.5 text-xs font-medium rounded-[3px] bg-[#22231F] dark:bg-[#F0EFE8] text-[#FFFFFF] dark:text-[#202522] hover:opacity-90 inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      {revealedIds[qKey] ? 'Hide Explanation' : 'Reveal Explanation'}
                    </button>
                    {revealedIds[qKey] && (
                      <p className="font-reading text-sm text-[#22231F]/90 dark:text-[#F0EFE8]/90 pt-1">
                        {exp.practicalQuestion.answer}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </section>
        </div>
      )}

      {/* TAB 4: Numericals & High-Difficulty Competency Bank */}
      {activeTab === 'practice' && (
        <div className="space-y-6">
          {/* Numerical Practice */}
          <section className="bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D5D2C8] dark:border-[#444A44] pb-3">
              <h2 className="text-xl font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                Numerical & Quantitative Practice
              </h2>
              <span className="text-xs font-mono text-[#77796C] dark:text-[#B6B9AF]">
                Given → Formula → Substitution → Calculation → SI Unit
              </span>
            </div>

            {chapter.numericals.length === 0 ? (
              <p className="font-reading text-sm text-[#77796C] dark:text-[#B6B9AF]">
                This chapter is evaluated conceptually through structural diagrams, hormonal pathways, and experimental reasoning rather than quantitative numericals in the CBSE 086 syllabus. Proceed to the Competency Bank below.
              </p>
            ) : (
              <div className="space-y-5">
                {chapter.numericals.map((num, nIdx) => {
                  const isSolved = progress.numericalSolvedIds.includes(num.id);
                  const val = parseFloat(numericInputs[num.id] ?? '');
                  const checked = numericChecked[num.id];
                  const isMatch =
                    checked &&
                    num.expectedNumericValue !== undefined &&
                    !Number.isNaN(val) &&
                    Math.abs(val - num.expectedNumericValue) <= Math.max(0.15, Math.abs(num.expectedNumericValue) * 0.03);

                  return (
                    <div
                      key={num.id}
                      className="border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px] p-5 space-y-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#77796C] dark:text-[#B6B9AF]">
                        <span>Problem {String(nIdx + 1).padStart(2, '0')} · {num.tier}</span>
                        {isSolved && (
                          <span className="text-[#416C65] dark:text-[#7BB5AB] font-semibold">
                            Verified Correct
                          </span>
                        )}
                      </div>
                      <p className="font-reading text-sm font-medium text-[#22231F] dark:text-[#F0EFE8] leading-relaxed">
                        {num.problem}
                      </p>

                      {num.expectedNumericValue !== undefined && (
                        <div className="flex flex-wrap items-center gap-2.5">
                          <input
                            type="number"
                            step="any"
                            value={numericInputs[num.id] ?? ''}
                            onChange={(e) => {
                              setNumericInputs((p) => ({ ...p, [num.id]: e.target.value }));
                              setNumericChecked((p) => ({ ...p, [num.id]: false }));
                            }}
                            placeholder={`Enter numeric value (${num.expectedUnit ?? ''})`}
                            className="px-3 py-1.5 text-xs font-mono tabular-nums rounded-[2px] border border-[#D5D2C8] dark:border-[#444A44] bg-[#F7F6F1] dark:bg-[#323934] text-[#22231F] dark:text-[#F0EFE8] w-56"
                          />
                          <span className="text-xs text-[#77796C] dark:text-[#B6B9AF] font-mono">
                            {num.expectedUnit}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCheckNumeric(num.id, num.expectedNumericValue)}
                            className="px-3 py-1.5 text-xs font-medium rounded-[3px] bg-[#B43A32] dark:bg-[#E18B79] text-[#FFFFFF] dark:text-[#202522] hover:bg-[#972F28] whitespace-nowrap cursor-pointer"
                          >
                            Check Answer
                          </button>
                          {checked && (
                            <span
                              className={`text-xs font-semibold ${
                                isMatch
                                  ? 'text-[#416C65] dark:text-[#7BB5AB]'
                                  : 'text-[#B43A32] dark:text-[#E18B79]'
                              }`}
                            >
                              {isMatch
                                ? 'Correct — review full board steps below.'
                                : 'Not quite — inspect the step-by-step method.'}
                            </span>
                          )}
                        </div>
                      )}

                      <div>
                        <button
                          type="button"
                          onClick={() => toggleReveal(num.id)}
                          className="px-3.5 py-1.5 text-xs font-medium rounded-[3px] bg-[#22231F] dark:bg-[#F0EFE8] text-[#FFFFFF] dark:text-[#202522] hover:opacity-90 inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          {revealedIds[num.id] ? 'Hide Step-by-Step Solution' : 'Show Board-Format Solution'}
                        </button>
                      </div>

                      {revealedIds[num.id] && (
                        <div className="bg-[#F7F6F1] dark:bg-[#323934] border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px] p-4 space-y-2 text-xs font-mono tabular-nums text-[#22231F] dark:text-[#F0EFE8]">
                          <div><strong>Given:</strong> {num.given.join(' | ')}</div>
                          <div><strong>Formula:</strong> {num.formula}</div>
                          <div><strong>Substitution:</strong> {num.substitution}</div>
                          <div><strong>Calculation:</strong> {num.calculation}</div>
                          <div className="text-sm font-semibold text-[#B43A32] dark:text-[#E18B79] pt-1">
                            Final Answer: {num.finalAnswer}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Competency-Based & Indirect Question Bank */}
          <section className="bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D5D2C8] dark:border-[#444A44] pb-3">
              <h2 className="text-xl font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                Competency-Based & Indirect Questions (Levels 1–4)
              </h2>
              <span className="text-xs font-mono text-[#77796C] dark:text-[#B6B9AF]">
                Attempt before revealing explanation
              </span>
            </div>

            <div className="space-y-4">
              {chapter.competencyBank.map((q) => {
                const open = !!revealedIds[q.id];
                return (
                  <div
                    key={q.id}
                    className="border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px] p-5 space-y-3"
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#77796C] dark:text-[#B6B9AF] font-medium">
                      <span className="font-mono text-[#B43A32] dark:text-[#E18B79] font-semibold">
                        {q.level}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{q.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>Concept: {q.conceptTag}</span>
                    </div>

                    <p className="font-reading text-sm font-medium text-[#22231F] dark:text-[#F0EFE8] leading-relaxed">
                      {q.question}
                    </p>

                    {q.dataTable && (
                      <div className="overflow-x-auto border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px]">
                        <table className="w-full text-left text-xs font-mono tabular-nums">
                          <thead>
                            <tr className="bg-[#F7F6F1] dark:bg-[#323934] border-b border-[#D5D2C8] dark:border-[#444A44]">
                              {q.dataTable.headers.map((h, i) => (
                                <th key={i} className="py-2 px-3 font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#D5D2C8] dark:divide-[#444A44]">
                            {q.dataTable.rows.map((r, rIdx) => (
                              <tr key={rIdx}>
                                {r.map((c, cIdx) => (
                                  <td key={cIdx} className="py-2 px-3 text-[#22231F]/85 dark:text-[#F0EFE8]/85">
                                    {c}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                    <textarea
                      rows={2}
                      value={studentDrafts[q.id] ?? ''}
                      onChange={(e) => setStudentDrafts((p) => ({ ...p, [q.id]: e.target.value }))}
                      placeholder="Jot down your key reasoning points first..."
                      className="w-full text-xs font-reading rounded-[2px] border border-[#D5D2C8] dark:border-[#444A44] p-2.5 bg-[#F7F6F1] dark:bg-[#323934] text-[#22231F] dark:text-[#F0EFE8]"
                    />

                    <button
                      type="button"
                      onClick={() => toggleReveal(q.id, true)}
                      className="px-3.5 py-1.5 text-xs font-medium rounded-[3px] bg-[#22231F] dark:bg-[#F0EFE8] text-[#FFFFFF] dark:text-[#202522] hover:opacity-90 inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      {open ? 'Hide Examiner Answer' : 'Reveal Examiner Answer'}
                    </button>

                    {open && (
                      <div className="bg-[#F7F6F1] dark:bg-[#323934] border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px] p-4 font-reading text-sm text-[#22231F] dark:text-[#F0EFE8] leading-relaxed">
                        {renderBoldText(q.answer)}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* TAB 5: 5-MCQ Board Drill & PYQ Trend Analysis + Completion Checklist */}
      {activeTab === 'drill' && (
        <div className="space-y-6">
          {/* 5-MCQ Board Drill */}
          <section className="bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D5D2C8] dark:border-[#444A44] pb-3">
              <div>
                <h2 className="text-xl font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                  5-MCQ Board Drill
                </h2>
                <p className="text-xs font-reading text-[#77796C] dark:text-[#B6B9AF] mt-0.5">
                  Attempt all 5 questions before submitting to unlock the answer key and explanations.
                </p>
              </div>
              {mcqSubmitted && progress.mcqScore !== null && (
                <div className="text-sm font-mono font-bold text-[#B43A32] dark:text-[#E18B79] tabular-nums">
                  Score: {progress.mcqScore} / 5
                </div>
              )}
            </div>

            <div className="space-y-5">
              {chapter.mcqDrill.map((q) => {
                const chosen = progress.mcqSelectedAnswers[q.id];
                return (
                  <div
                    key={q.id}
                    className="border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px] p-5 space-y-3"
                  >
                    <div className="text-xs font-mono font-semibold text-[#77796C] dark:text-[#B6B9AF]">
                      {q.slotLabel} · {q.conceptTag}
                    </div>
                    <p className="font-reading text-sm font-medium text-[#22231F] dark:text-[#F0EFE8]">
                      {q.question}
                    </p>

                    {q.assertion && q.reason && (
                      <div className="bg-[#F7F6F1] dark:bg-[#323934] border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px] p-3.5 font-reading text-sm space-y-1 text-[#22231F] dark:text-[#F0EFE8]">
                        <div><strong>Assertion (A):</strong> {q.assertion}</div>
                        <div><strong>Reason (R):</strong> {q.reason}</div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {q.options.map((opt, oIdx) => {
                        const isSelected = chosen === oIdx;
                        const isCorrect = oIdx === q.correctIndex;
                        let style =
                          'bg-[#FFFFFF] dark:bg-[#292F2B] border-[#D5D2C8] dark:border-[#444A44] text-[#22231F] dark:text-[#F0EFE8] hover:border-[#77796C]';
                        if (!mcqSubmitted && isSelected) {
                          style =
                            'bg-[#F7F6F1] dark:bg-[#323934] border-[#B43A32] dark:border-[#E18B79] text-[#22231F] dark:text-[#F0EFE8] font-medium';
                        } else if (mcqSubmitted) {
                          if (isCorrect) {
                            style =
                              'bg-[#416C65]/10 dark:bg-[#7BB5AB]/15 border-[#416C65] dark:border-[#7BB5AB] text-[#22231F] dark:text-[#F0EFE8] font-medium';
                          } else if (isSelected && !isCorrect) {
                            style =
                              'bg-[#B43A32]/10 dark:bg-[#E18B79]/15 border-[#B43A32] dark:border-[#E18B79] text-[#22231F] dark:text-[#F0EFE8]';
                          } else {
                            style =
                              'bg-[#FFFFFF] dark:bg-[#292F2B] border-[#D5D2C8] dark:border-[#444A44] text-[#77796C] dark:text-[#B6B9AF]';
                          }
                        }

                        return (
                          <button
                            key={oIdx}
                            type="button"
                            disabled={mcqSubmitted}
                            onClick={() => handleMcqOption(q.id, oIdx)}
                            className={`text-left p-3 rounded-[2px] border text-xs sm:text-sm font-reading transition-colors cursor-pointer ${style}`}
                          >
                            <span className="font-mono font-semibold mr-2">
                              ({String.fromCharCode(97 + oIdx)})
                            </span>
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {mcqSubmitted && (
                      <div className="bg-[#F7F6F1] dark:bg-[#323934] border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px] p-3 text-xs font-reading text-[#22231F] dark:text-[#F0EFE8] leading-relaxed">
                        <strong
                          className={
                            chosen === q.correctIndex
                              ? 'text-[#416C65] dark:text-[#7BB5AB]'
                              : 'text-[#B43A32] dark:text-[#E18B79]'
                          }
                        >
                          {chosen === q.correctIndex
                            ? 'Correct'
                            : `Incorrect (Answer: ${String.fromCharCode(97 + q.correctIndex)})`}
                          :
                        </strong>{' '}
                        {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {!mcqSubmitted ? (
                <button
                  type="button"
                  disabled={!allMcqsAnswered}
                  onClick={handleSubmitMcqs}
                  className="px-4 py-2 text-xs font-medium rounded-[3px] bg-[#B43A32] dark:bg-[#E18B79] text-[#FFFFFF] dark:text-[#202522] hover:bg-[#972F28] disabled:opacity-40 transition-colors cursor-pointer"
                >
                  {allMcqsAnswered ? 'Submit 5-MCQ Drill & View Key' : 'Answer all 5 questions to submit'}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleResetMcqs}
                  className="px-4 py-2 text-xs font-medium rounded-[3px] border border-[#D5D2C8] dark:border-[#444A44] bg-[#FFFFFF] dark:bg-[#323934] text-[#22231F] dark:text-[#F0EFE8] hover:border-[#77796C] transition-colors cursor-pointer"
                >
                  Retake 5-MCQ Drill
                </button>
              )}
            </div>
          </section>

          {/* Previous CBSE Board Question Trend Analysis */}
          <section className="bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] p-6 space-y-4">
            <div className="border-b border-[#D5D2C8] dark:border-[#444A44] pb-3">
              <h2 className="text-xl font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                Previous CBSE Board Question Trend Analysis
              </h2>
              <p className="text-xs font-mono text-[#77796C] dark:text-[#B6B9AF] mt-0.5">
                {chapter.pyqTrends.sourceSummary}
              </p>
            </div>

            <div className="overflow-x-auto border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px]">
              <table className="w-full text-left border-collapse text-sm font-reading">
                <thead>
                  <tr className="bg-[#F7F6F1] dark:bg-[#323934] border-b border-[#D5D2C8] dark:border-[#444A44] text-xs text-[#77796C] dark:text-[#B6B9AF]">
                    <th className="py-2.5 px-3.5 font-semibold">Category</th>
                    <th className="py-2.5 px-3.5 font-semibold">Observed / Sample Paper Trend</th>
                    <th className="py-2.5 px-3.5 font-semibold">Source Attribution</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D5D2C8] dark:divide-[#444A44]">
                  {chapter.pyqTrends.rows.map((r, idx) => (
                    <tr key={idx}>
                      <td className="py-3 px-3.5 font-display font-semibold text-[#22231F] dark:text-[#F0EFE8] align-top whitespace-nowrap">
                        {r.category}
                      </td>
                      <td className="py-3 px-3.5 text-[#22231F]/85 dark:text-[#F0EFE8]/85 align-top">
                        {r.analysis}
                      </td>
                      <td className="py-3 px-3.5 font-mono text-xs text-[#77796C] dark:text-[#B6B9AF] align-top">
                        {r.evidenceSource}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-[#F7F6F1] dark:bg-[#323934] border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px] p-4 space-y-1.5 font-reading">
              <div className="text-xs font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                Examiner Priority Focus
              </div>
              <ul className="pl-5 list-disc text-sm text-[#22231F]/85 dark:text-[#F0EFE8]/85 space-y-1">
                {chapter.pyqTrends.priorityFocus.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </div>
          </section>

          {/* Chapter Completion Checklist */}
          <section className="bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] p-6 space-y-4">
            <div className="border-b border-[#D5D2C8] dark:border-[#444A44] pb-3 flex items-center justify-between">
              <h2 className="text-xl font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                Chapter Completion Checklist
              </h2>
              <span className="text-xs font-mono text-[#77796C] dark:text-[#B6B9AF]">Self-Audit</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              {[
                { key: 'notesRead', label: 'Master Notes Studied', checked: progress.notesRead },
                { key: 'diagramDone', label: 'Diagram Labels Verified', checked: progress.diagramDone },
                { key: 'practicalsDone', label: 'Practical Manual Reviewed', checked: progress.practicalsDone },
                { key: 'revisionComplete', label: 'Chapter Ready for Board', checked: progress.revisionComplete },
              ].map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() =>
                    onUpdateProgress(chapter.number, (prev) => ({
                      ...prev,
                      [item.key]: !prev[item.key as keyof ChapterProgress],
                    }))
                  }
                  className={`p-3 rounded-[2px] border text-left font-medium flex items-center gap-2 transition-colors cursor-pointer ${
                    item.checked
                      ? 'bg-[#416C65]/15 dark:bg-[#7BB5AB]/15 border-[#416C65] dark:border-[#7BB5AB] text-[#22231F] dark:text-[#F0EFE8]'
                      : 'bg-[#F7F6F1] dark:bg-[#323934] border-[#D5D2C8] dark:border-[#444A44] text-[#77796C] dark:text-[#B6B9AF]'
                  }`}
                >
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 ${
                      item.checked ? 'text-[#416C65] dark:text-[#7BB5AB]' : 'text-[#77796C] dark:text-[#B6B9AF]'
                    }`}
                  />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
