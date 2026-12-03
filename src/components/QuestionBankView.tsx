import React, { useState } from 'react';
import { ChapterData, DifficultyLevel, SubjectArea } from '../types/curriculum';
import { PREDICTED_QUESTION_BANK } from '../data/researchIntelligence';
import { downloadDeliverablePdf } from '../utils/pdfGenerator';
import { getSubjectTextClass } from '../utils/subjectTheme';
import { Download, Eye } from 'lucide-react';

interface QuestionBankViewProps {
  chapters: ChapterData[];
  onOpenChapter: (num: number) => void;
}

const LEVELS: ('All' | DifficultyLevel)[] = [
  'All',
  'Level 1 – Foundation',
  'Level 2 – Application',
  'Level 3 – Analytical',
  'Level 4 – Advanced Board Challenge',
];

export const QuestionBankView: React.FC<QuestionBankViewProps> = ({
  chapters,
  onOpenChapter,
}) => {
  const [bankMode, setBankMode] = useState<'competency' | 'predicted'>('competency');
  const [subjectFilter, setSubjectFilter] = useState<'All' | SubjectArea>('All');
  const [levelFilter, setLevelFilter] = useState<'All' | DifficultyLevel>('All');
  const [predictedTypeFilter, setPredictedTypeFilter] = useState<string>('All');
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [mcqPicks, setMcqPicks] = useState<Record<string, string>>({});

  const allItems = chapters.flatMap((ch) =>
    ch.competencyBank.map((q) => ({
      chapterNum: ch.number,
      chapterTitle: ch.title,
      subjectArea: ch.subjectArea,
      question: q,
    }))
  );

  const filteredCompetency = allItems.filter((item) => {
    const subjOk = subjectFilter === 'All' || item.subjectArea === subjectFilter;
    const lvlOk = levelFilter === 'All' || item.question.level === levelFilter;
    return subjOk && lvlOk;
  });

  const filteredPredicted = PREDICTED_QUESTION_BANK.filter((item) => {
    const subjOk = subjectFilter === 'All' || item.subjectArea === subjectFilter;
    const typeOk = predictedTypeFilter === 'All' || item.questionType === predictedTypeFilter;
    return subjOk && typeOk;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-[#22231F] dark:text-[#F0EFE8]">
              {bankMode === 'competency'
                ? 'Competency-Based Question Bank (Levels 1–4)'
                : '2027 CBSE Predicted Question Bank'}
            </h1>
            <p className="font-reading text-sm text-[#77796C] dark:text-[#B6B9AF] mt-1">
              {bankMode === 'competency'
                ? 'NCERT-aligned foundation, real-world application, data/graph analysis, and advanced board case studies across all 13 chapters.'
                : 'Evidence-based original board-style questions across all 13 rationalised chapters grounded in 10-year pattern intelligence and 50% competency design.'}
            </p>
          </div>

          {bankMode === 'predicted' && (
            <button
              type="button"
              onClick={() => downloadDeliverablePdf('predicted-bank')}
              className="px-3.5 py-2 text-xs font-medium rounded-[3px] bg-[#B43A32] dark:bg-[#E18B79] text-[#FFFFFF] dark:text-[#202522] hover:bg-[#972F28] inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              CBSE_Science_Predicted_Question_Bank.pdf
            </button>
          )}
        </div>

        {/* Mode Toggle */}
        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F7F6F1] dark:bg-[#323934] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] w-fit">
          <button
            type="button"
            onClick={() => setBankMode('competency')}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-[2px] transition-colors whitespace-nowrap cursor-pointer ${
              bankMode === 'competency'
                ? 'bg-[#22231F] dark:bg-[#F0EFE8] text-[#FFFFFF] dark:text-[#202522]'
                : 'text-[#77796C] dark:text-[#B6B9AF] hover:text-[#22231F] dark:hover:text-[#F0EFE8]'
            }`}
          >
            NCERT Competency Bank ({allItems.length})
          </button>
          <button
            type="button"
            onClick={() => setBankMode('predicted')}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-[2px] transition-colors whitespace-nowrap cursor-pointer ${
              bankMode === 'predicted'
                ? 'bg-[#22231F] dark:bg-[#F0EFE8] text-[#FFFFFF] dark:text-[#202522]'
                : 'text-[#77796C] dark:text-[#B6B9AF] hover:text-[#22231F] dark:hover:text-[#F0EFE8]'
            }`}
          >
            2027 Predicted Bank ({PREDICTED_QUESTION_BANK.length})
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F7F6F1] dark:bg-[#323934] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px]">
            {(['All', 'Chemistry', 'Biology', 'Physics', 'Environmental Science'] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSubjectFilter(s)}
                className={`px-3 py-1.5 text-xs font-medium rounded-[2px] transition-colors whitespace-nowrap cursor-pointer ${
                  subjectFilter === s
                    ? 'bg-[#22231F] dark:bg-[#F0EFE8] text-[#FFFFFF] dark:text-[#202522]'
                    : 'text-[#77796C] dark:text-[#B6B9AF] hover:text-[#22231F] dark:hover:text-[#F0EFE8]'
                }`}
              >
                {s === 'Environmental Science' ? 'Environment' : s}
              </button>
            ))}
          </div>

          {bankMode === 'competency' ? (
            <select
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value as 'All' | DifficultyLevel)}
              className="px-3 py-2 text-xs font-medium rounded-[3px] border border-[#D5D2C8] dark:border-[#444A44] bg-[#FFFFFF] dark:bg-[#323934] text-[#22231F] dark:text-[#F0EFE8]"
            >
              {LEVELS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl === 'All' ? 'All Difficulty Levels (1–4)' : lvl}
                </option>
              ))}
            </select>
          ) : (
            <select
              value={predictedTypeFilter}
              onChange={(e) => setPredictedTypeFilter(e.target.value)}
              className="px-3 py-2 text-xs font-medium rounded-[3px] border border-[#D5D2C8] dark:border-[#444A44] bg-[#FFFFFF] dark:bg-[#323934] text-[#22231F] dark:text-[#F0EFE8]"
            >
              <option value="All">All Question Formats</option>
              <option value="MCQ">MCQ (1m)</option>
              <option value="Assertion-Reason">Assertion-Reason (1m)</option>
              <option value="Very Short Answer">Very Short Answer (2m)</option>
              <option value="Short Answer">Short Answer (3m)</option>
              <option value="Numerical">Numerical (3m)</option>
              <option value="Experimental">Experimental (3m)</option>
              <option value="Diagram-Based">Diagram-Based (3m)</option>
              <option value="Case-Based">Case-Based (4m)</option>
              <option value="Long Answer">Long Answer (5m)</option>
            </select>
          )}
        </div>
      </div>

      <div className="text-xs font-mono text-[#77796C] dark:text-[#B6B9AF]">
        Displaying{' '}
        {bankMode === 'competency'
          ? `${filteredCompetency.length} competency items`
          : `${filteredPredicted.length} evidence-based predicted questions`}
      </div>

      {bankMode === 'competency' ? (
        <div className="space-y-4">
          {filteredCompetency.map(({ chapterNum, chapterTitle, subjectArea, question }) => {
            const isOpen = !!revealed[question.id];
            return (
              <div
                key={question.id}
                className="bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#77796C] dark:text-[#B6B9AF]">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono font-semibold text-[#B43A32] dark:text-[#E18B79]">
                      {question.level}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      Ch. {String(chapterNum).padStart(2, '0')}: {chapterTitle}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className={`font-medium ${getSubjectTextClass(subjectArea)}`}>{subjectArea}</span>
                    <span aria-hidden="true">·</span>
                    <span>{question.category}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenChapter(chapterNum)}
                    className="text-[#B43A32] dark:text-[#E18B79] font-medium hover:underline cursor-pointer"
                  >
                    Open Chapter {String(chapterNum).padStart(2, '0')}
                  </button>
                </div>

                <p className="font-reading text-sm font-medium text-[#22231F] dark:text-[#F0EFE8] leading-relaxed">
                  {question.question}
                </p>

                {question.dataTable && (
                  <div className="overflow-x-auto border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px]">
                    <table className="w-full text-left text-xs font-mono tabular-nums">
                      <thead>
                        <tr className="bg-[#F7F6F1] dark:bg-[#323934] border-b border-[#D5D2C8] dark:border-[#444A44]">
                          {question.dataTable.headers.map((h, i) => (
                            <th key={i} className="py-2 px-3 font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#D5D2C8] dark:divide-[#444A44]">
                        {question.dataTable.rows.map((r, rIdx) => (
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
                  value={drafts[question.id] ?? ''}
                  onChange={(e) => setDrafts((p) => ({ ...p, [question.id]: e.target.value }))}
                  placeholder="Write your scientific reasoning before viewing the marking scheme answer..."
                  className="w-full text-xs font-reading rounded-[2px] border border-[#D5D2C8] dark:border-[#444A44] p-2.5 bg-[#F7F6F1] dark:bg-[#323934] text-[#22231F] dark:text-[#F0EFE8]"
                />

                <button
                  type="button"
                  onClick={() => setRevealed((p) => ({ ...p, [question.id]: !p[question.id] }))}
                  className="px-3.5 py-1.5 text-xs font-medium rounded-[3px] bg-[#22231F] dark:bg-[#F0EFE8] text-[#FFFFFF] dark:text-[#202522] hover:opacity-90 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  {isOpen ? 'Hide Answer' : 'Reveal Examiner Answer'}
                </button>

                {isOpen && (
                  <div className="bg-[#F7F6F1] dark:bg-[#323934] border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px] p-4 font-reading text-sm text-[#22231F] dark:text-[#F0EFE8] leading-relaxed">
                    {question.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredPredicted.map((item) => {
            const isOpen = !!revealed[item.id];
            const picked = mcqPicks[item.id];
            return (
              <div
                key={item.id}
                className="bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#77796C] dark:text-[#B6B9AF]">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono font-semibold text-[#B43A32] dark:text-[#E18B79]">
                      {item.marks} Mark{item.marks > 1 ? 's' : ''} · {item.questionType}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      Ch. {String(item.chapterNumber).padStart(2, '0')}: {item.chapterTitle}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className={`font-medium ${getSubjectTextClass(item.subjectArea)}`}>
                      {item.subjectArea}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.inclusionBasis}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenChapter(item.chapterNumber)}
                    className="text-[#B43A32] dark:text-[#E18B79] font-medium hover:underline cursor-pointer"
                  >
                    Open Chapter {String(item.chapterNumber).padStart(2, '0')}
                  </button>
                </div>

                <div className="text-xs font-mono text-[#77796C] dark:text-[#B6B9AF]">
                  Concept Focus: {item.concept} ({item.difficulty})
                </div>

                <p className="font-reading text-sm font-medium text-[#22231F] dark:text-[#F0EFE8] leading-relaxed">
                  {item.question}
                </p>

                {item.options && item.options.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {item.options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setMcqPicks((p) => ({ ...p, [item.id]: opt }))}
                        className={`text-left text-xs font-reading p-2.5 rounded-[2px] border transition-colors cursor-pointer ${
                          picked === opt
                            ? 'border-[#22231F] dark:border-[#F0EFE8] bg-[#22231F] dark:bg-[#F0EFE8] text-[#FFFFFF] dark:text-[#202522] font-medium'
                            : 'border-[#D5D2C8] dark:border-[#444A44] bg-[#F7F6F1] dark:bg-[#323934] text-[#22231F] dark:text-[#F0EFE8]'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                ) : (
                  <textarea
                    rows={2}
                    value={drafts[item.id] ?? ''}
                    onChange={(e) => setDrafts((p) => ({ ...p, [item.id]: e.target.value }))}
                    placeholder="Draft your equations, sign steps, or key reasoning before revealing the marking outline..."
                    className="w-full text-xs font-reading rounded-[2px] border border-[#D5D2C8] dark:border-[#444A44] p-2.5 bg-[#F7F6F1] dark:bg-[#323934] text-[#22231F] dark:text-[#F0EFE8]"
                  />
                )}

                <button
                  type="button"
                  onClick={() => setRevealed((p) => ({ ...p, [item.id]: !p[item.id] }))}
                  className="px-3.5 py-1.5 text-xs font-medium rounded-[3px] bg-[#22231F] dark:bg-[#F0EFE8] text-[#FFFFFF] dark:text-[#202522] hover:opacity-90 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  {isOpen ? 'Hide Answer Outline' : 'Reveal Marking Outline'}
                </button>

                {isOpen && (
                  <div className="bg-[#F7F6F1] dark:bg-[#323934] border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px] p-4 space-y-1.5 font-reading text-sm text-[#22231F] dark:text-[#F0EFE8]">
                    <div className="text-xs font-display font-semibold text-[#B43A32] dark:text-[#E18B79]">
                      Examiner Marking Outline
                    </div>
                    <ul className="pl-5 list-disc space-y-1 text-xs sm:text-sm">
                      {item.answerOutline.map((pt, i) => (
                        <li key={i}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

