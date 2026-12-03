import React, { useState } from 'react';
import { ChapterData, DifficultyLevel, SubjectArea } from '../types/curriculum';
import { getSubjectTextClass } from '../utils/subjectTheme';
import { Eye } from 'lucide-react';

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
  const [subjectFilter, setSubjectFilter] = useState<'All' | SubjectArea>('All');
  const [levelFilter, setLevelFilter] = useState<'All' | DifficultyLevel>('All');
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [drafts, setDrafts] = useState<Record<string, string>>({});

  const allItems = chapters.flatMap((ch) =>
    ch.competencyBank.map((q) => ({
      chapterNum: ch.number,
      chapterTitle: ch.title,
      subjectArea: ch.subjectArea,
      question: q,
    }))
  );

  const filtered = allItems.filter((item) => {
    const subjOk = subjectFilter === 'All' || item.subjectArea === subjectFilter;
    const lvlOk = levelFilter === 'All' || item.question.level === levelFilter;
    return subjOk && lvlOk;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] p-6 space-y-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-[#22231F] dark:text-[#F0EFE8]">
            Competency-Based Question Bank (Levels 1–4)
          </h1>
          <p className="font-reading text-sm text-[#77796C] dark:text-[#B6B9AF] mt-1">
            NCERT-aligned foundation, real-world application, data/graph analysis, and advanced board case studies without out-of-syllabus Class 11–12 concepts.
          </p>
        </div>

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
        </div>
      </div>

      <div className="text-xs font-mono text-[#77796C] dark:text-[#B6B9AF]">
        Displaying {filtered.length} competency items
      </div>

      <div className="space-y-4">
        {filtered.map(({ chapterNum, chapterTitle, subjectArea, question }) => {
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
    </div>
  );
};
