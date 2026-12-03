import React, { useState } from 'react';
import { ChapterData } from '../types/curriculum';
import { INTERNAL_ASSESSMENT, OFFICIAL_RESOURCES } from '../data/syllabus';
import { ExternalLink } from 'lucide-react';

interface ExamTrendsViewProps {
  chapters: ChapterData[];
  onOpenChapter: (num: number) => void;
}

export const ExamTrendsView: React.FC<ExamTrendsViewProps> = ({ chapters, onOpenChapter }) => {
  const [selectedChapter, setSelectedChapter] = useState<number>(1);
  const active = chapters.find((c) => c.number === selectedChapter) ?? chapters[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] p-6 space-y-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-[#22231F] dark:text-[#F0EFE8]">
            Previous-Year CBSE Question Trends & 2027 Examination Blueprint
          </h1>
          <p className="font-reading text-sm text-[#77796C] dark:text-[#B6B9AF] mt-1">
            Chapter-wise priority analysis grounded in verifiable CBSE Board Question Papers, Official CBSE Sample Question Papers (SQPs), and NCERT textbooks.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 pt-1 text-xs">
          {OFFICIAL_RESOURCES.map((res) => (
            <a
              key={res.url}
              href={res.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[#B43A32] dark:text-[#E18B79] font-medium hover:underline"
            >
              {res.label}
              <ExternalLink className="w-3 h-3" />
            </a>
          ))}
        </div>
      </div>

      {/* Chapter Trend Selector */}
      <div className="bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D5D2C8] dark:border-[#444A44] pb-4">
          <div className="space-y-1">
            <h2 className="text-xl font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
              Chapter {String(active.number).padStart(2, '0')}: {active.title} — Trend Report
            </h2>
            <p className="text-xs font-mono text-[#77796C] dark:text-[#B6B9AF]">
              {active.pyqTrends.sourceSummary}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <select
              value={selectedChapter}
              onChange={(e) => setSelectedChapter(Number(e.target.value))}
              className="px-3 py-2 text-xs font-medium rounded-[3px] border border-[#D5D2C8] dark:border-[#444A44] bg-[#FFFFFF] dark:bg-[#323934] text-[#22231F] dark:text-[#F0EFE8]"
            >
              {chapters.map((ch) => (
                <option key={ch.number} value={ch.number}>
                  {String(ch.number).padStart(2, '0')}. {ch.title}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => onOpenChapter(active.number)}
              className="px-3.5 py-2 text-xs font-medium rounded-[3px] bg-[#B43A32] dark:bg-[#E18B79] text-[#FFFFFF] dark:text-[#202522] hover:bg-[#972F28] whitespace-nowrap cursor-pointer"
            >
              Study Chapter
            </button>
          </div>
        </div>

        <div className="overflow-x-auto border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px]">
          <table className="w-full text-left border-collapse text-sm font-reading">
            <thead>
              <tr className="bg-[#F7F6F1] dark:bg-[#323934] border-b border-[#D5D2C8] dark:border-[#444A44] text-xs text-[#77796C] dark:text-[#B6B9AF]">
                <th className="py-2.5 px-3.5 font-semibold">Category</th>
                <th className="py-2.5 px-3.5 font-semibold">Observed / Sample Paper Trend</th>
                <th className="py-2.5 px-3.5 font-semibold">Source & Year Attribution</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D5D2C8] dark:divide-[#444A44]">
              {active.pyqTrends.rows.map((row, idx) => (
                <tr key={idx}>
                  <td className="py-3 px-3.5 font-display font-semibold text-[#22231F] dark:text-[#F0EFE8] align-top whitespace-nowrap">
                    {row.category}
                  </td>
                  <td className="py-3 px-3.5 text-[#22231F]/85 dark:text-[#F0EFE8]/85 align-top">
                    {row.analysis}
                  </td>
                  <td className="py-3 px-3.5 font-mono text-xs text-[#77796C] dark:text-[#B6B9AF] align-top">
                    {row.evidenceSource}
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
            {active.pyqTrends.priorityFocus.map((pt, i) => (
              <li key={i}>{pt}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Internal Assessment 20 Marks Breakdown */}
      <div className="bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] p-6 space-y-3">
        <h2 className="text-lg font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
          Internal Assessment Structure (20 Marks)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px] divide-y sm:divide-y-0 sm:divide-x divide-[#D5D2C8] dark:divide-[#444A44]">
          {INTERNAL_ASSESSMENT.map((ia) => (
            <div key={ia.component} className="bg-[#F7F6F1] dark:bg-[#323934] p-4 space-y-1">
              <div className="text-xs text-[#77796C] dark:text-[#B6B9AF] font-medium">{ia.component}</div>
              <div className="text-xl font-bold font-mono tabular-nums text-[#22231F] dark:text-[#F0EFE8]">
                {ia.marks} Marks
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
