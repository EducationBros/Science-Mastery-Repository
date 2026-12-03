import React from 'react';
import { ChapterData, ChapterProgress } from '../types/curriculum';
import { getSubjectTextClass } from '../utils/subjectTheme';
import { CheckCircle2, RotateCcw } from 'lucide-react';

interface ProgressTrackerViewProps {
  chapters: ChapterData[];
  progressMap: Record<number, ChapterProgress>;
  onOpenChapter: (num: number) => void;
  onToggleRevision: (num: number) => void;
  onResetAllProgress: () => void;
}

export const ProgressTrackerView: React.FC<ProgressTrackerViewProps> = ({
  chapters,
  progressMap,
  onOpenChapter,
  onToggleRevision,
  onResetAllProgress,
}) => {
  const allWeakConcepts = chapters.flatMap((ch) =>
    (progressMap[ch.number]?.weakConcepts ?? []).map((concept) => ({
      chapterNumber: ch.number,
      chapterTitle: ch.title,
      concept,
    }))
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-[#22231F] dark:text-[#F0EFE8]">
            Chapter-Wise Revision & Performance Tracker
          </h1>
          <p className="font-reading text-sm text-[#77796C] dark:text-[#B6B9AF] mt-1">
            Monitor Master Notes, Interactive Diagrams, Lab Manuals, 5-MCQ Drills, and flagged weak concepts across all 13 chapters.
          </p>
        </div>
        <button
          type="button"
          onClick={onResetAllProgress}
          className="px-3.5 py-2 text-xs font-medium rounded-[3px] border border-[#D5D2C8] dark:border-[#444A44] bg-[#FFFFFF] dark:bg-[#323934] text-[#22231F] dark:text-[#F0EFE8] hover:border-[#77796C] inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset All Progress
        </button>
      </div>

      {/* Weak Concepts Revisit Section */}
      <section className="bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] p-6 space-y-3">
        <h2 className="text-lg font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
          Weak Concepts to Revisit
        </h2>
        {allWeakConcepts.length === 0 ? (
          <p className="font-reading text-sm text-[#77796C] dark:text-[#B6B9AF]">
            No missed concepts flagged yet. Attempt the 5-MCQ Board Drills inside chapters—any missed question tags will appear here automatically for targeted revision.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {allWeakConcepts.map((item, idx) => (
              <button
                key={`${item.chapterNumber}-${idx}`}
                type="button"
                onClick={() => onOpenChapter(item.chapterNumber)}
                className="text-left p-3.5 rounded-[2px] border border-[#B43A32]/40 dark:border-[#E18B79]/40 bg-[#F7F6F1] dark:bg-[#323934] hover:border-[#B43A32] dark:hover:border-[#E18B79] transition-colors space-y-1 cursor-pointer"
              >
                <div className="text-xs font-mono font-semibold text-[#B43A32] dark:text-[#E18B79]">
                  Ch. {String(item.chapterNumber).padStart(2, '0')}: {item.chapterTitle}
                </div>
                <div className="text-sm font-medium text-[#22231F] dark:text-[#F0EFE8]">
                  {item.concept}
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Complete 13-Chapter Progress Table */}
      <section className="bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] p-6 space-y-4">
        <h2 className="text-lg font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
          13-Chapter Completion Matrix
        </h2>
        <div className="overflow-x-auto border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px]">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F7F6F1] dark:bg-[#323934] border-b border-[#D5D2C8] dark:border-[#444A44] text-xs text-[#77796C] dark:text-[#B6B9AF]">
                <th className="py-2.5 px-3.5 font-semibold">Chapter</th>
                <th className="py-2.5 px-3.5 font-semibold">Notes</th>
                <th className="py-2.5 px-3.5 font-semibold">Diagrams</th>
                <th className="py-2.5 px-3.5 font-semibold">Practicals</th>
                <th className="py-2.5 px-3.5 font-semibold">5-MCQ Score</th>
                <th className="py-2.5 px-3.5 font-semibold">Board Ready</th>
                <th className="py-2.5 px-3.5 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D5D2C8] dark:divide-[#444A44]">
              {chapters.map((ch) => {
                const p = progressMap[ch.number];
                return (
                  <tr key={ch.number} className="hover:bg-[#F7F6F1]/70 dark:hover:bg-[#323934]/60">
                    <td className="py-3 px-3.5 font-medium text-[#22231F] dark:text-[#F0EFE8]">
                      <span className={`font-mono mr-2 ${getSubjectTextClass(ch.subjectArea)}`}>
                        {String(ch.number).padStart(2, '0')}.
                      </span>
                      {ch.title}
                      <div className="text-xs text-[#77796C] dark:text-[#B6B9AF] font-normal">
                        Unit {ch.unitId} · {ch.subjectArea}
                      </div>
                    </td>
                    <td className="py-3 px-3.5 text-xs">
                      {p?.notesRead ? (
                        <span className="text-[#416C65] dark:text-[#7BB5AB] font-semibold">Done</span>
                      ) : (
                        <span className="text-[#77796C] dark:text-[#B6B9AF]">Pending</span>
                      )}
                    </td>
                    <td className="py-3 px-3.5 text-xs">
                      {p?.diagramDone ? (
                        <span className="text-[#416C65] dark:text-[#7BB5AB] font-semibold">Verified</span>
                      ) : (
                        <span className="text-[#77796C] dark:text-[#B6B9AF]">Pending</span>
                      )}
                    </td>
                    <td className="py-3 px-3.5 text-xs">
                      {p?.practicalsDone ? (
                        <span className="text-[#416C65] dark:text-[#7BB5AB] font-semibold">Reviewed</span>
                      ) : (
                        <span className="text-[#77796C] dark:text-[#B6B9AF]">Pending</span>
                      )}
                    </td>
                    <td className="py-3 px-3.5 font-mono text-xs tabular-nums">
                      {p?.mcqAttempted && p.mcqScore !== null ? (
                        <span className="font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                          {p.mcqScore} / 5
                        </span>
                      ) : (
                        <span className="text-[#77796C] dark:text-[#B6B9AF]">Not attempted</span>
                      )}
                    </td>
                    <td className="py-3 px-3.5">
                      <button
                        type="button"
                        onClick={() => onToggleRevision(ch.number)}
                        className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-[2px] border cursor-pointer ${
                          p?.revisionComplete
                            ? 'bg-[#416C65]/15 dark:bg-[#7BB5AB]/15 border-[#416C65] dark:border-[#7BB5AB] text-[#22231F] dark:text-[#F0EFE8]'
                            : 'bg-[#FFFFFF] dark:bg-[#323934] border-[#D5D2C8] dark:border-[#444A44] text-[#77796C] dark:text-[#B6B9AF]'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {p?.revisionComplete ? 'Ready' : 'Mark Ready'}
                      </button>
                    </td>
                    <td className="py-3 px-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => onOpenChapter(ch.number)}
                        className="text-xs font-medium text-[#B43A32] dark:text-[#E18B79] hover:underline whitespace-nowrap cursor-pointer"
                      >
                        Open Chapter
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
