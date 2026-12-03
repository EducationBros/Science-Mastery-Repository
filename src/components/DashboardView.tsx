import React, { useState } from 'react';
import { ChapterData, ChapterProgress, SubjectArea } from '../types/curriculum';
import { UNIT_BLUEPRINT, COMPETENCY_WEIGHTAGE, FORMATIVE_ONLY_TOPICS } from '../data/syllabus';
import { getSubjectTextClass, getSubjectTopRuleClass } from '../utils/subjectTheme';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

interface DashboardViewProps {
  chapters: ChapterData[];
  progressMap: Record<number, ChapterProgress>;
  onSelectChapter: (chapterNum: number) => void;
  onOpenExamTrends: () => void;
  onOpenQuestionBank: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  chapters,
  progressMap,
  onSelectChapter,
  onOpenExamTrends,
  onOpenQuestionBank,
}) => {
  const [subjectFilter, setSubjectFilter] = useState<'All' | SubjectArea>('All');

  const filteredChapters =
    subjectFilter === 'All'
      ? chapters
      : chapters.filter((c) => c.subjectArea === subjectFilter);

  const completedChaptersCount = chapters.filter(
    (c) => progressMap[c.number]?.revisionComplete
  ).length;
  const totalMcqAttempted = chapters.filter(
    (c) => progressMap[c.number]?.mcqAttempted
  ).length;
  const totalMcqCorrect = chapters.reduce(
    (sum, c) => sum + (progressMap[c.number]?.mcqScore ?? 0),
    0
  );
  const weakConceptsCount = chapters.reduce(
    (sum, c) => sum + (progressMap[c.number]?.weakConcepts.length ?? 0),
    0
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Swiss Editorial Hero Grid */}
      <section className="bg-[#FFFFFF]/92 dark:bg-[#252B28]/90 backdrop-blur-[6px] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between space-y-6 lg:border-r border-b lg:border-b-0 border-[#D5D2C8] dark:border-[#444A44]">
          <div className="space-y-3">
            <div className="text-xs font-mono text-[#77796C] dark:text-[#B6B9AF]">
              CBSE Subject Code 086 · 2026–27 Prescribed Syllabus · 80 Marks Theory
            </div>
            <h1 className="text-3xl sm:text-4xl font-display font-bold text-[#22231F] dark:text-[#F0EFE8] tracking-tight">
              Class 10 Science Board Mastery System
            </h1>
            <p className="font-reading text-sm sm:text-base text-[#77796C] dark:text-[#B6B9AF] max-w-2xl leading-relaxed">
              Structured NCERT textbook companion, interactive scientific diagrams, practical laboratory trainer, and 4-level competency bank engineered for the 2027 CBSE Board Examinations.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onSelectChapter(1)}
              className="px-4 py-2.5 text-xs sm:text-sm font-medium rounded-[3px] bg-[#B43A32] dark:bg-[#E18B79] text-[#FFFFFF] dark:text-[#202522] hover:bg-[#972F28] dark:hover:bg-[#EAA394] transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
            >
              Begin Chapter 01
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onOpenQuestionBank}
              className="px-4 py-2.5 text-xs sm:text-sm font-medium rounded-[3px] border border-[#D5D2C8] dark:border-[#444A44] bg-[#FFFFFF] dark:bg-[#323934] text-[#22231F] dark:text-[#F0EFE8] hover:border-[#77796C] dark:hover:border-[#B6B9AF] transition-colors whitespace-nowrap cursor-pointer"
            >
              Competency Question Bank
            </button>
            <button
              type="button"
              onClick={onOpenExamTrends}
              className="px-3 py-2.5 text-xs sm:text-sm font-medium text-[#22231F] dark:text-[#F0EFE8] hover:text-[#B43A32] dark:hover:text-[#E18B79] underline underline-offset-4 whitespace-nowrap cursor-pointer"
            >
              10-Year Analysis & Sample Papers
            </button>
          </div>
        </div>

        {/* Competency Weightage Column */}
        <div className="lg:col-span-4 bg-[#F7F6F1]/85 dark:bg-[#2E3531]/85 p-6 flex flex-col justify-between space-y-5">
          <div className="text-xs font-semibold text-[#22231F] dark:text-[#F0EFE8] border-b border-[#D5D2C8] dark:border-[#444A44] pb-2.5">
            2027 CBSE Question Paper Design
          </div>
          <div className="space-y-4">
            {COMPETENCY_WEIGHTAGE.map((item) => (
              <div key={item.competency} className="space-y-1.5">
                <div className="flex items-center justify-between gap-3 text-xs">
                  <span className="font-medium text-[#22231F] dark:text-[#F0EFE8]">{item.competency}</span>
                  <span className="font-mono font-semibold text-[#B43A32] dark:text-[#E18B79] tabular-nums shrink-0">
                    {item.weightage}%
                  </span>
                </div>
                <div className="h-[2px] w-full bg-[#D5D2C8] dark:bg-[#444A44]">
                  <div
                    className="h-full bg-[#B43A32] dark:bg-[#E18B79]"
                    style={{ width: `${item.weightage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <p className="font-reading text-xs text-[#77796C] dark:text-[#B6B9AF] leading-relaxed pt-1">
            Half of all board marks assess application, experimental interpretation, data graphs, and analytical synthesis.
          </p>
        </div>
      </section>

      {/* 4-Column KPI Grid */}
      <section className="grid grid-cols-2 lg:grid-cols-4 border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] bg-[#FFFFFF]/92 dark:bg-[#252B28]/90 backdrop-blur-[6px] divide-y lg:divide-y-0 lg:divide-x divide-[#D5D2C8] dark:divide-[#444A44]">
        <div className="p-5 space-y-1.5">
          <div className="text-xs text-[#77796C] dark:text-[#B6B9AF]">Chapters Mastered</div>
          <div className="text-2xl font-display font-bold font-mono tabular-nums text-[#22231F] dark:text-[#F0EFE8]">
            {String(completedChaptersCount).padStart(2, '0')} / 13
          </div>
          <div className="h-[2px] w-full bg-[#D5D2C8] dark:bg-[#444A44]">
            <div
              className="h-full bg-[#B43A32] dark:bg-[#E18B79]"
              style={{ width: `${(completedChaptersCount / 13) * 100}%` }}
            />
          </div>
          <div className="text-xs text-[#77796C] dark:text-[#B6B9AF]">Across 5 CBSE Units</div>
        </div>

        <div className="p-5 space-y-1.5 border-l border-[#D5D2C8] dark:border-[#444A44] lg:border-l-0">
          <div className="text-xs text-[#77796C] dark:text-[#B6B9AF]">5-MCQ Drills Attempted</div>
          <div className="text-2xl font-display font-bold font-mono tabular-nums text-[#22231F] dark:text-[#F0EFE8]">
            {String(totalMcqAttempted).padStart(2, '0')} / 13
          </div>
          <div className="h-[2px] w-full bg-[#D5D2C8] dark:bg-[#444A44]">
            <div
              className="h-full bg-[#B43A32] dark:bg-[#E18B79]"
              style={{ width: `${(totalMcqAttempted / 13) * 100}%` }}
            />
          </div>
          <div className="text-xs text-[#77796C] dark:text-[#B6B9AF]">Board-pattern assessments</div>
        </div>

        <div className="p-5 space-y-1.5">
          <div className="text-xs text-[#77796C] dark:text-[#B6B9AF]">MCQ Accuracy Score</div>
          <div className="text-2xl font-display font-bold font-mono tabular-nums text-[#22231F] dark:text-[#F0EFE8]">
            {totalMcqCorrect} / {Math.max(1, totalMcqAttempted * 5)}
          </div>
          <div className="h-[2px] w-full bg-[#D5D2C8] dark:bg-[#444A44]">
            <div
              className="h-full bg-[#416C65] dark:bg-[#7BB5AB]"
              style={{
                width: `${totalMcqAttempted === 0 ? 0 : Math.round((totalMcqCorrect / (totalMcqAttempted * 5)) * 100)}%`,
              }}
            />
          </div>
          <div className="text-xs text-[#77796C] dark:text-[#B6B9AF]">
            {totalMcqAttempted === 0
              ? 'Complete a drill to score'
              : `${Math.round((totalMcqCorrect / (totalMcqAttempted * 5)) * 100)}% cumulative`}
          </div>
        </div>

        <div className="p-5 space-y-1.5 border-l border-[#D5D2C8] dark:border-[#444A44] lg:border-l-0">
          <div className="text-xs text-[#77796C] dark:text-[#B6B9AF]">Flagged Weak Concepts</div>
          <div className="text-2xl font-display font-bold font-mono tabular-nums text-[#22231F] dark:text-[#F0EFE8]">
            {String(weakConceptsCount).padStart(2, '0')}
          </div>
          <div className="h-[2px] w-full bg-[#D5D2C8] dark:bg-[#444A44]" />
          <div className="text-xs text-[#77796C] dark:text-[#B6B9AF]">Captured from MCQ drills</div>
        </div>
      </section>

      {/* Unit Marks Distribution & Syllabus Eligibility Rules */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-[#FFFFFF]/92 dark:bg-[#252B28]/90 backdrop-blur-[6px] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-[#D5D2C8] dark:border-[#444A44] pb-3">
            <h2 className="text-lg font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
              Unit-Wise Marks Distribution (Theory: 80)
            </h2>
            <span className="text-xs font-mono text-[#77796C] dark:text-[#B6B9AF]">Code 086</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#D5D2C8] dark:border-[#444A44] text-xs text-[#77796C] dark:text-[#B6B9AF]">
                  <th className="py-2 pr-3 font-medium">Unit</th>
                  <th className="py-2 pr-3 font-medium">Subject Area</th>
                  <th className="py-2 pr-3 font-medium">Chapters</th>
                  <th className="py-2 text-right font-medium">Marks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D5D2C8] dark:divide-[#444A44]">
                {UNIT_BLUEPRINT.map((u) => (
                  <tr key={u.id}>
                    <td className="py-2.5 pr-3 font-medium text-[#22231F] dark:text-[#F0EFE8]">
                      Unit {u.id}: {u.name}
                    </td>
                    <td className="py-2.5 pr-3 text-[#77796C] dark:text-[#B6B9AF]">{u.subjectArea}</td>
                    <td className="py-2.5 pr-3 text-[#77796C] dark:text-[#B6B9AF] font-mono text-xs">
                      Ch. {u.chapterNumbers.join(', ')}
                    </td>
                    <td className="py-2.5 text-right font-mono font-semibold text-[#22231F] dark:text-[#F0EFE8] tabular-nums">
                      {u.marks}
                    </td>
                  </tr>
                ))}
                <tr className="bg-[#F7F6F1] dark:bg-[#323934] font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                  <td className="py-2.5 px-2" colSpan={3}>
                    Total Theory Paper (+ 20 Internal Assessment = 100)
                  </td>
                  <td className="py-2.5 px-2 text-right font-mono tabular-nums">80</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#FFFFFF]/92 dark:bg-[#252B28]/90 backdrop-blur-[6px] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-[#D5D2C8] dark:border-[#444A44] pb-3">
            <h2 className="text-lg font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
              2026–27 Syllabus Eligibility Rules
            </h2>
            <span className="text-xs font-mono text-[#B43A32] dark:text-[#E18B79]">Board Scope</span>
          </div>
          <div className="space-y-3">
            {FORMATIVE_ONLY_TOPICS.map((item) => (
              <div
                key={item.topic}
                className="bg-[#F7F6F1] dark:bg-[#323934] border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px] p-3.5 space-y-1"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#22231F] dark:text-[#F0EFE8]">{item.topic}</span>
                  <span className="font-mono text-[#B43A32] dark:text-[#E18B79] font-medium">
                    {item.status}
                  </span>
                </div>
                <p className="font-reading text-xs text-[#77796C] dark:text-[#B6B9AF] leading-relaxed">
                  {item.boardGuidance}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Complete 13-Chapter Directory */}
      <section id="chapters-directory" className="space-y-4">
        <div className="bg-[#FFFFFF]/88 dark:bg-[#252B28]/86 backdrop-blur-[6px] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] p-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-display font-bold text-[#22231F] dark:text-[#F0EFE8]">
              Curriculum Index — 13 Prescribed Chapters
            </h2>
            <p className="font-reading text-xs text-[#77796C] dark:text-[#B6B9AF] mt-1">
              Select a chapter to inspect NCERT Master Notes, Interactive Diagrams, Practicals, Numericals, and MCQ Drills.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px]">
            {(['All', 'Chemistry', 'Biology', 'Physics', 'Environmental Science'] as const).map((subj) => (
              <button
                key={subj}
                type="button"
                onClick={() => setSubjectFilter(subj)}
                className={`px-3 py-1.5 text-xs font-medium rounded-[2px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  subjectFilter === subj
                    ? 'bg-[#22231F] dark:bg-[#F0EFE8] text-[#FFFFFF] dark:text-[#202522]'
                    : 'text-[#77796C] dark:text-[#B6B9AF] hover:text-[#22231F] dark:hover:text-[#F0EFE8]'
                }`}
              >
                {subj === 'Environmental Science' ? 'Environment' : subj}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredChapters.map((ch) => {
            const p = progressMap[ch.number];
            const isComplete = p?.revisionComplete;
            const mcqScoreText =
              p?.mcqAttempted && p.mcqScore !== null ? `MCQ ${p.mcqScore}/5` : 'MCQ Pending';

            return (
              <button
                key={ch.number}
                type="button"
                onClick={() => onSelectChapter(ch.number)}
                className={`text-left bg-[#FFFFFF]/92 dark:bg-[#252B28]/90 backdrop-blur-[6px] border border-[#D5D2C8] dark:border-[#444A44] ${getSubjectTopRuleClass(
                  ch.subjectArea
                )} rounded-[3px] p-5 hover:border-[#22231F] dark:hover:border-[#F0EFE8] transition-colors flex flex-col justify-between gap-4 group cursor-pointer`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className={`font-medium ${getSubjectTextClass(ch.subjectArea)}`}>
                      Unit {ch.unitId} · {ch.subjectArea}
                    </span>
                    {isComplete && (
                      <span className="inline-flex items-center gap-1 text-[#416C65] dark:text-[#7BB5AB] font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Ready
                      </span>
                    )}
                  </div>

                  <div className="flex items-baseline gap-2.5">
                    <span className={`font-mono text-sm font-semibold tabular-nums ${getSubjectTextClass(ch.subjectArea)}`}>
                      {String(ch.number).padStart(2, '0')}
                    </span>
                    <h3 className="text-base font-display font-semibold text-[#22231F] dark:text-[#F0EFE8] group-hover:text-[#B43A32] dark:group-hover:text-[#E18B79] transition-colors">
                      {ch.title}
                    </h3>
                  </div>

                  <p className="font-reading text-xs text-[#77796C] dark:text-[#B6B9AF] line-clamp-2 leading-relaxed">
                    {ch.bigPicture.about}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#D5D2C8] dark:border-[#444A44] flex items-center justify-between text-xs text-[#77796C] dark:text-[#B6B9AF]">
                  <span className="font-mono tabular-nums">
                    {p?.notesRead ? 'Notes Complete' : 'Notes Unread'} · {mcqScoreText}
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium text-[#B43A32] dark:text-[#E18B79]">
                    Open <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
