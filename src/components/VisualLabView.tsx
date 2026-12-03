import React, { useState } from 'react';
import { ChapterData, ChapterProgress } from '../types/curriculum';
import { InteractiveDiagrams } from './InteractiveDiagrams';
import { getSubjectTextClass } from '../utils/subjectTheme';
import { Eye } from 'lucide-react';

interface VisualLabViewProps {
  chapters: ChapterData[];
  onUpdateProgress: (chapterNumber: number, updater: (prev: ChapterProgress) => ChapterProgress) => void;
  onOpenChapter: (num: number) => void;
}

export const VisualLabView: React.FC<VisualLabViewProps> = ({
  chapters,
  onUpdateProgress,
  onOpenChapter,
}) => {
  const [selectedChapterNum, setSelectedChapterNum] = useState<number>(9);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  const activeChapter = chapters.find((c) => c.number === selectedChapterNum) ?? chapters[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-[#22231F] dark:text-[#F0EFE8]">
              Scientific Visual Learning & Diagram Lab
            </h1>
            <p className="font-reading text-sm text-[#77796C] dark:text-[#B6B9AF] mt-1">
              Interactive ray optics, Ohm’s law circuits, human physiology, chemical cells, and trophic pyramids across all 13 NCERT chapters.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenChapter(activeChapter.number)}
            className="px-4 py-2 text-xs font-medium rounded-[3px] border border-[#D5D2C8] dark:border-[#444A44] bg-[#FFFFFF] dark:bg-[#323934] text-[#22231F] dark:text-[#F0EFE8] hover:border-[#77796C] whitespace-nowrap cursor-pointer"
          >
            Open Chapter {String(activeChapter.number).padStart(2, '0')}
          </button>
        </div>

        {/* Chapter Diagram Selector */}
        <div className="flex flex-wrap gap-1.5 pt-2">
          {chapters.map((ch) => {
            const active = ch.number === activeChapter.number;
            return (
              <button
                key={ch.number}
                type="button"
                onClick={() => setSelectedChapterNum(ch.number)}
                className={`px-3 py-1.5 text-xs font-medium rounded-[2px] border transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#B43A32] dark:bg-[#E18B79] text-[#FFFFFF] dark:text-[#202522] border-[#B43A32] dark:border-[#E18B79]'
                    : 'bg-[#F7F6F1] dark:bg-[#323934] text-[#22231F] dark:text-[#F0EFE8] border-[#D5D2C8] dark:border-[#444A44] hover:border-[#77796C]'
                }`}
              >
                <span className="font-mono mr-1">{String(ch.number).padStart(2, '0')}.</span>
                {ch.title.split('–')[0].split('and')[0].trim()}
              </button>
            );
          })}
        </div>
      </div>

      <InteractiveDiagrams
        diagram={activeChapter.diagram}
        onDiagramComplete={() =>
          onUpdateProgress(activeChapter.number, (prev) => ({ ...prev, diagramDone: true }))
        }
      />

      {/* Diagram-to-Concept Reasoning Questions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] p-5 space-y-3">
          <div className={`text-xs font-mono font-semibold ${getSubjectTextClass(activeChapter.subjectArea)}`}>
            Indirect Diagram Question · Chapter {String(activeChapter.number).padStart(2, '0')}
          </div>
          <p className="font-reading text-sm font-medium text-[#22231F] dark:text-[#F0EFE8] leading-relaxed">
            {activeChapter.diagram.indirectQuestion.question}
          </p>
          <button
            type="button"
            onClick={() =>
              setRevealed((p) => ({
                ...p,
                [`ind-${activeChapter.number}`]: !p[`ind-${activeChapter.number}`],
              }))
            }
            className="px-3.5 py-1.5 text-xs font-medium rounded-[3px] bg-[#22231F] dark:bg-[#F0EFE8] text-[#FFFFFF] dark:text-[#202522] hover:opacity-90 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            {revealed[`ind-${activeChapter.number}`] ? 'Hide Answer' : 'Reveal Reasoning'}
          </button>
          {revealed[`ind-${activeChapter.number}`] && (
            <p className="font-reading text-sm text-[#22231F] dark:text-[#F0EFE8] bg-[#F7F6F1] dark:bg-[#323934] border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px] p-3.5 leading-relaxed">
              {activeChapter.diagram.indirectQuestion.answer}
            </p>
          )}
        </div>

        <div className="bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] p-5 space-y-3">
          <div className="text-xs font-mono font-semibold text-[#B43A32] dark:text-[#E18B79]">
            High-Difficulty Visual Challenge · Chapter {String(activeChapter.number).padStart(2, '0')}
          </div>
          <p className="font-reading text-sm font-medium text-[#22231F] dark:text-[#F0EFE8] leading-relaxed">
            {activeChapter.diagram.difficultQuestion.question}
          </p>
          <button
            type="button"
            onClick={() =>
              setRevealed((p) => ({
                ...p,
                [`diff-${activeChapter.number}`]: !p[`diff-${activeChapter.number}`],
              }))
            }
            className="px-3.5 py-1.5 text-xs font-medium rounded-[3px] bg-[#22231F] dark:bg-[#F0EFE8] text-[#FFFFFF] dark:text-[#202522] hover:opacity-90 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            {revealed[`diff-${activeChapter.number}`] ? 'Hide Answer' : 'Reveal Multi-Step Solution'}
          </button>
          {revealed[`diff-${activeChapter.number}`] && (
            <p className="font-reading text-sm text-[#22231F] dark:text-[#F0EFE8] bg-[#F7F6F1] dark:bg-[#323934] border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px] p-3.5 leading-relaxed">
              {activeChapter.diagram.difficultQuestion.answer}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
