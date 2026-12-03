import React, { useState } from 'react';
import { ChapterData, SubjectArea } from '../types/curriculum';
import { INTERNAL_ASSESSMENT, OFFICIAL_RESOURCES } from '../data/syllabus';
import {
  CHAPTER_FREQUENCY_METRICS,
  OFFICIAL_SOURCE_REGISTER,
  PATTERN_EVOLUTION,
  PREPARATION_STRATEGY,
  PRIORITY_FRAMEWORK,
  REPETITION_INTELLIGENCE,
  RESEARCH_METADATA,
  SUBJECT_ANALYSIS,
} from '../data/researchIntelligence';
import { PDF_DELIVERABLES, downloadDeliverablePdf } from '../utils/pdfGenerator';
import { getSubjectDotColor, getSubjectTextClass, getSubjectTopRuleClass } from '../utils/subjectTheme';
import { SamplePapersView } from './SamplePapersView';
import { Download, ExternalLink, FileText } from 'lucide-react';

interface ExamTrendsViewProps {
  chapters: ChapterData[];
  onOpenChapter: (num: number) => void;
}

type IntelligenceTab =
  | 'overview'
  | 'repetition'
  | 'strategy'
  | 'sample-papers'
  | 'sources-pdfs';

const EVOLUTION_CHART_SERIES = [
  { era: '2016–17 (SA-II)', recallPct: 80, competencyPct: 20 },
  { era: '2018–19 (80m)', recallPct: 72, competencyPct: 28 },
  { era: '2020 (Objective)', recallPct: 65, competencyPct: 35 },
  { era: '2023–24 (NEP 50%)', recallPct: 50, competencyPct: 50 },
  { era: '2025–27 (3-Section)', recallPct: 50, competencyPct: 50 },
];

export const ExamTrendsView: React.FC<ExamTrendsViewProps> = ({ chapters, onOpenChapter }) => {
  const [activeTab, setActiveTab] = useState<IntelligenceTab>('overview');
  const [selectedChapter, setSelectedChapter] = useState<number>(1);
  const [repLevelFilter, setRepLevelFilter] = useState<string>('All');
  const [repSubjectFilter, setRepSubjectFilter] = useState<'All' | SubjectArea>('All');
  const [priorityTierFilter, setPriorityTierFilter] = useState<string>('All');

  const active = chapters.find((c) => c.number === selectedChapter) ?? chapters[0];

  const filteredRepetition = REPETITION_INTELLIGENCE.filter((item) => {
    const lvlOk = repLevelFilter === 'All' || item.repetitionLevel === repLevelFilter;
    const subjOk = repSubjectFilter === 'All' || item.subjectArea === repSubjectFilter;
    return lvlOk && subjOk;
  });

  const filteredPriority =
    priorityTierFilter === 'All'
      ? PRIORITY_FRAMEWORK
      : PRIORITY_FRAMEWORK.filter((p) => p.tier === priorityTierFilter);

  const handleDownloadAllPdfs = () => {
    PDF_DELIVERABLES.forEach((item, index) => {
      setTimeout(() => {
        downloadDeliverablePdf(item.id);
      }, index * 320);
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Header Banner */}
      <div className="bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <div className="text-xs font-mono text-[#77796C] dark:text-[#B6B9AF]">
              Research Cutoff: {RESEARCH_METADATA.cutoffDate} · {RESEARCH_METADATA.researchPeriod}
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-[#22231F] dark:text-[#F0EFE8]">
              10-Year CBSE Science Analysis, Sample Papers & Board Intelligence
            </h1>
            <p className="font-reading text-sm text-[#77796C] dark:text-[#B6B9AF] leading-relaxed">
              Evidence-based examination intelligence covering pattern evolution (2016–2027), recurring concepts, 13-chapter frequency metrics, 3 full-length 80-mark sample papers, and downloadable PDF deliverables.
            </p>
          </div>

          <button
            type="button"
            onClick={() => downloadDeliverablePdf('analysis-report')}
            className="px-4 py-2 text-xs font-medium rounded-[3px] bg-[#B43A32] dark:bg-[#E18B79] text-[#FFFFFF] dark:text-[#202522] hover:bg-[#972F28] dark:hover:bg-[#EAA394] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Download 10Y Report PDF
          </button>
        </div>

        {/* Sub-Navigation Segmented Tabs */}
        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F7F6F1] dark:bg-[#323934] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] pt-1">
          {(
            [
              { id: 'overview', label: '01. Overview & Charts' },
              { id: 'repetition', label: '02. Repetition & Frequency' },
              { id: 'strategy', label: '03. Subject & Priority Strategy' },
              { id: 'sample-papers', label: '04. Sample Papers (1–3) & Keys' },
              { id: 'sources-pdfs', label: '05. Source Register & 7 PDFs' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-2 text-xs font-medium rounded-[2px] transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#22231F] dark:bg-[#F0EFE8] text-[#FFFFFF] dark:text-[#202522]'
                  : 'text-[#77796C] dark:text-[#B6B9AF] hover:text-[#22231F] dark:hover:text-[#F0EFE8]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* ================= TAB 01: OVERVIEW & VISUAL CHARTS ================= */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Scope & Transparency Callout */}
          <div className="bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D5D2C8] dark:border-[#444A44] pb-2.5">
              <h2 className="text-base font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                Executive Scope & Methodological Disclosure
              </h2>
              <span className="text-xs font-mono text-[#B43A32] dark:text-[#E18B79]">
                Target: 2027 CBSE Board (Code 086)
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-reading">
              <div className="bg-[#F7F6F1] dark:bg-[#323934] border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px] p-3.5 space-y-1">
                <div className="font-mono text-[#77796C] dark:text-[#B6B9AF]">Exam Cycle Denominator</div>
                <div className="font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                  9 Active Written Cycles (2016–2025)
                </div>
                <div className="text-[#77796C] dark:text-[#B6B9AF]">
                  2021 was cancelled (no theory paper); 2022 Term-1 & Term-2 combined as 1 cycle; regional paper sets normalised per year.
                </div>
              </div>
              <div className="bg-[#F7F6F1] dark:bg-[#323934] border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px] p-3.5 space-y-1">
                <div className="font-mono text-[#77796C] dark:text-[#B6B9AF]">Active 3-Section Blueprint</div>
                <div className="font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                  39 Questions · 80 Marks · 3 Hours
                </div>
                <div className="text-[#77796C] dark:text-[#B6B9AF]">
                  Section A Biology (30m, Q1–Q16), Section B Chemistry (25m, Q17–Q29), Section C Physics (25m, Q30–Q39).
                </div>
              </div>
              <div className="bg-[#F7F6F1] dark:bg-[#323934] border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px] p-3.5 space-y-1">
                <div className="font-mono text-[#77796C] dark:text-[#B6B9AF]">2026–27 Syllabus Scope</div>
                <div className="font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                  13 Prescribed Chapters Only
                </div>
                <div className="text-[#77796C] dark:text-[#B6B9AF]">
                  Periodic Classification, Evolution, and Motor/EMI/Generator excluded from Board Theory assessment.
                </div>
              </div>
            </div>
            <p className="text-xs font-reading text-[#77796C] dark:text-[#B6B9AF] leading-relaxed">
              <span className="font-semibold text-[#22231F] dark:text-[#F0EFE8]">Transparency Note: </span>
              {RESEARCH_METADATA.limitationDisclosure}
            </p>
          </div>

          {/* Visual Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Chart 1: Competency Weightage Evolution (SVG) */}
            <div className="lg:col-span-6 bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-[#D5D2C8] dark:border-[#444A44] pb-3">
                <h3 className="text-base font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                  Competency vs Direct Recall Evolution (2016–2027)
                </h3>
                <span className="text-xs font-mono text-[#77796C] dark:text-[#B6B9AF]">% Weight</span>
              </div>

              <div className="w-full overflow-x-auto">
                <svg
                  viewBox="0 0 500 220"
                  className="w-full h-auto text-[#22231F] dark:text-[#F0EFE8]"
                  role="img"
                  aria-label="Bar chart showing competency assessment rising from 20 percent in 2016 to 50 percent in 2027"
                >
                  {/* Gridlines */}
                  {[0, 25, 50, 75, 100].map((tick) => {
                    const x = 145 + (tick / 100) * 325;
                    return (
                      <g key={tick}>
                        <line
                          x1={x}
                          y1={16}
                          x2={x}
                          y2={182}
                          stroke="currentColor"
                          strokeOpacity={0.14}
                          strokeWidth={1}
                        />
                        <text
                          x={x}
                          y={198}
                          textAnchor="middle"
                          fontSize="10"
                          fontFamily="IBM Plex Mono, monospace"
                          fill="currentColor"
                          opacity={0.65}
                        >
                          {tick}%
                        </text>
                      </g>
                    );
                  })}

                  {EVOLUTION_CHART_SERIES.map((row, idx) => {
                    const y = 26 + idx * 32;
                    const recallW = (row.recallPct / 100) * 325;
                    const compW = (row.competencyPct / 100) * 325;
                    return (
                      <g key={row.era}>
                        <text
                          x={6}
                          y={y + 13}
                          fontSize="10.5"
                          fontFamily="Inter, sans-serif"
                          fill="currentColor"
                        >
                          {row.era}
                        </text>
                        {/* Recall bar */}
                        <rect
                          x={145}
                          y={y}
                          width={recallW}
                          height={18}
                          className="fill-[#77796C] dark:fill-[#B6B9AF]"
                          opacity={0.42}
                        />
                        {/* Competency bar */}
                        <rect
                          x={145 + recallW}
                          y={y}
                          width={compW}
                          height={18}
                          className="fill-[#B43A32] dark:fill-[#E18B79]"
                        />
                        <text
                          x={145 + recallW + compW / 2}
                          y={y + 12.5}
                          textAnchor="middle"
                          fontSize="9.5"
                          fontFamily="IBM Plex Mono, monospace"
                          className="fill-[#FFFFFF] dark:fill-[#202522]"
                          fontWeight={600}
                        >
                          {row.competencyPct}%
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="flex flex-wrap items-center gap-5 text-xs text-[#77796C] dark:text-[#B6B9AF] pt-1">
                <div className="inline-flex items-center gap-2">
                  <span className="w-3 h-3 bg-[#77796C]/45 dark:bg-[#B6B9AF]/45 inline-block" />
                  <span>Direct Knowledge & Recall (%)</span>
                </div>
                <div className="inline-flex items-center gap-2">
                  <span className="w-3 h-3 bg-[#B43A32] dark:bg-[#E18B79] inline-block" />
                  <span>Application, Analysis & Case Competency (%)</span>
                </div>
              </div>
            </div>

            {/* Chart 2: 80-Mark Section & Question Format Split */}
            <div className="lg:col-span-6 bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-[#D5D2C8] dark:border-[#444A44] pb-3">
                <h3 className="text-base font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                  2026–27 Question Paper Distribution (80 Marks · 39 Qs)
                </h3>
                <span className="text-xs font-mono text-[#77796C] dark:text-[#B6B9AF]">SQP Pattern</span>
              </div>

              {/* Stacked Bar 1: By Subject Section */}
              <div className="space-y-2">
                <div className="text-xs font-medium text-[#77796C] dark:text-[#B6B9AF]">
                  Subject-Section Allocation (Total 80 Marks)
                </div>
                <div className="h-8 w-full flex border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px] overflow-hidden text-xs font-mono font-semibold">
                  <div
                    style={{ width: '37.5%' }}
                    className="bg-[#76566E] dark:bg-[#C39CB9] text-[#FFFFFF] dark:text-[#202522] flex items-center justify-center"
                  >
                    Sec A Biology (30m)
                  </div>
                  <div
                    style={{ width: '31.25%' }}
                    className="bg-[#416C65] dark:bg-[#7BB5AB] text-[#FFFFFF] dark:text-[#202522] flex items-center justify-center"
                  >
                    Sec B Chem (25m)
                  </div>
                  <div
                    style={{ width: '31.25%' }}
                    className="bg-[#A16A38] dark:bg-[#D6A06E] text-[#FFFFFF] dark:text-[#202522] flex items-center justify-center"
                  >
                    Sec C Physics (25m)
                  </div>
                </div>
              </div>

              {/* Format Breakdown Bars */}
              <div className="space-y-2.5 pt-1">
                <div className="text-xs font-medium text-[#77796C] dark:text-[#B6B9AF]">
                  Question-Type Marks Breakdown across Sections A–C
                </div>
                {[
                  { label: '1-Mark Objective (16 MCQ + 4 Assertion-Reason)', marks: 20, count: '20 Qs' },
                  { label: '2-Mark Very Short Answer (VSA)', marks: 12, count: '6 Qs' },
                  { label: '3-Mark Short Answer (SA)', marks: 21, count: '7 Qs' },
                  { label: '4-Mark Case / Source-Based Questions', marks: 12, count: '3 Qs' },
                  { label: '5-Mark Long Answer (LA)', marks: 15, count: '3 Qs' },
                ].map((f) => (
                  <div key={f.label} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#22231F] dark:text-[#F0EFE8]">{f.label}</span>
                      <span className="font-mono font-semibold text-[#B43A32] dark:text-[#E18B79] tabular-nums">
                        {f.count} · {f.marks}m ({Math.round((f.marks / 80) * 100)}%)
                      </span>
                    </div>
                    <div className="h-2 w-full bg-[#F7F6F1] dark:bg-[#323934] border border-[#D5D2C8] dark:border-[#444A44]">
                      <div
                        className="h-full bg-[#B43A32] dark:bg-[#E18B79]"
                        style={{ width: `${(f.marks / 80) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Chart 3: Chapter Presence & Assessment Element Matrix */}
          <div className="bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D5D2C8] dark:border-[#444A44] pb-3">
              <div>
                <h3 className="text-base font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                  Chapter Presence Across 9 Active Exam Cycles & Question Element Matrix
                </h3>
                <p className="text-xs text-[#77796C] dark:text-[#B6B9AF] mt-0.5">
                  Reflects verified active annual cycles (2016–2020, 2022–2025; excludes cancelled 2021).
                </p>
              </div>
              <span className="text-xs font-mono text-[#77796C] dark:text-[#B6B9AF]">13 Chapters</span>
            </div>

            <div className="space-y-2.5">
              {CHAPTER_FREQUENCY_METRICS.map((c) => (
                <div
                  key={c.chapterNumber}
                  className="grid grid-cols-1 md:grid-cols-12 items-center gap-3 py-2 border-b border-[#D5D2C8]/60 dark:border-[#444A44]/60 last:border-b-0 text-xs"
                >
                  <div className="md:col-span-4 flex items-center gap-2">
                    <span className="font-mono text-[#77796C] dark:text-[#B6B9AF]">
                      {String(c.chapterNumber).padStart(2, '0')}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenChapter(c.chapterNumber)}
                      className="text-left font-medium text-[#22231F] dark:text-[#F0EFE8] hover:text-[#B43A32] dark:hover:text-[#E18B79] hover:underline cursor-pointer"
                    >
                      {c.chapterTitle}
                    </button>
                  </div>

                  <div className="md:col-span-4 flex items-center gap-3">
                    <div className="flex-1 h-3 bg-[#F7F6F1] dark:bg-[#323934] border border-[#D5D2C8] dark:border-[#444A44]">
                      <div
                        className={`h-full ${getSubjectDotColor(c.subjectArea)}`}
                        style={{ width: `${(c.activeYearsAppeared / 9) * 100}%` }}
                      />
                    </div>
                    <span className="font-mono font-semibold tabular-nums text-[#22231F] dark:text-[#F0EFE8] w-10 text-right">
                      {c.activeYearsAppeared}/9
                    </span>
                  </div>

                  <div className="md:col-span-2 font-mono text-[#77796C] dark:text-[#B6B9AF]">
                    {c.typicalMarksBand}
                  </div>

                  <div className="md:col-span-2 flex flex-wrap gap-2 font-mono text-[11px] text-[#77796C] dark:text-[#B6B9AF]">
                    {c.hasDiagrams && <span>[Diag]</span>}
                    {c.hasNumericals && <span>[Num]</span>}
                    {c.hasExperiments && <span>[Exp]</span>}
                    {c.hasCompetency && <span>[Comp]</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pattern Evolution Table */}
          <div className="bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] p-6 space-y-4">
            <h3 className="text-base font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
              Examination Pattern Evolution (2016–2027)
            </h3>
            <div className="overflow-x-auto border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px]">
              <table className="w-full text-left border-collapse text-xs sm:text-sm font-reading">
                <thead>
                  <tr className="bg-[#F7F6F1] dark:bg-[#323934] border-b border-[#D5D2C8] dark:border-[#444A44] text-xs text-[#77796C] dark:text-[#B6B9AF]">
                    <th className="py-2.5 px-3 font-semibold">Period</th>
                    <th className="py-2.5 px-3 font-semibold">Marks</th>
                    <th className="py-2.5 px-3 font-semibold">Paper Structure</th>
                    <th className="py-2.5 px-3 font-semibold">Competency Share</th>
                    <th className="py-2.5 px-3 font-semibold">Key Pattern Shift & 2027 Relevance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D5D2C8] dark:divide-[#444A44]">
                  {PATTERN_EVOLUTION.map((row) => (
                    <tr key={row.period}>
                      <td className="py-3 px-3 font-display font-semibold text-[#22231F] dark:text-[#F0EFE8] align-top">
                        {row.period}
                      </td>
                      <td className="py-3 px-3 font-mono text-xs text-[#22231F] dark:text-[#F0EFE8] align-top">
                        {row.totalMarks}
                      </td>
                      <td className="py-3 px-3 text-[#22231F]/85 dark:text-[#F0EFE8]/85 align-top">
                        {row.structure}
                      </td>
                      <td className="py-3 px-3 font-mono text-xs text-[#B43A32] dark:text-[#E18B79] align-top">
                        {row.competencyShare}
                      </td>
                      <td className="py-3 px-3 text-[#77796C] dark:text-[#B6B9AF] align-top space-y-1">
                        <div className="text-[#22231F]/85 dark:text-[#F0EFE8]/85">{row.keyShifts}</div>
                        <div className="font-mono text-[11px] font-semibold text-[#B43A32] dark:text-[#E18B79]">
                          {row.relevanceTo2027}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Internal Assessment 20 Marks */}
          <div className="bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] p-6 space-y-3">
            <h3 className="text-base font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
              Internal Assessment Structure (20 Marks)
            </h3>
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
      )}

      {/* ================= TAB 02: REPETITION & CHAPTER FREQUENCY ================= */}
      {activeTab === 'repetition' && (
        <div className="space-y-6">
          {/* Repetition Intelligence Table */}
          <div className="bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D5D2C8] dark:border-[#444A44] pb-4">
              <div>
                <h2 className="text-lg font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                  Frequently Repeated Concepts & Question Patterns (Levels A–C)
                </h2>
                <p className="text-xs font-reading text-[#77796C] dark:text-[#B6B9AF] mt-0.5">
                  Level A: Near-Exact Core Logic · Level B: Concept Variation · Level C: Recurring Assessment Structure
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={repSubjectFilter}
                  onChange={(e) => setRepSubjectFilter(e.target.value as 'All' | SubjectArea)}
                  className="px-3 py-1.5 text-xs font-medium rounded-[3px] border border-[#D5D2C8] dark:border-[#444A44] bg-[#FFFFFF] dark:bg-[#323934] text-[#22231F] dark:text-[#F0EFE8]"
                >
                  <option value="All">All Subjects</option>
                  <option value="Chemistry">Chemistry</option>
                  <option value="Biology">Biology</option>
                  <option value="Physics">Physics</option>
                  <option value="Environmental Science">Environment</option>
                </select>
                <select
                  value={repLevelFilter}
                  onChange={(e) => setRepLevelFilter(e.target.value)}
                  className="px-3 py-1.5 text-xs font-medium rounded-[3px] border border-[#D5D2C8] dark:border-[#444A44] bg-[#FFFFFF] dark:bg-[#323934] text-[#22231F] dark:text-[#F0EFE8]"
                >
                  <option value="All">All Repetition Levels</option>
                  <option value="Level A – Near-Exact">Level A – Near-Exact</option>
                  <option value="Level B – Concept Variation">Level B – Concept Variation</option>
                  <option value="Level C – Pattern Structure">Level C – Pattern Structure</option>
                </select>
              </div>
            </div>

            <div className="overflow-x-auto border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px]">
              <table className="w-full text-left border-collapse text-xs sm:text-sm font-reading">
                <thead>
                  <tr className="bg-[#F7F6F1] dark:bg-[#323934] border-b border-[#D5D2C8] dark:border-[#444A44] text-xs text-[#77796C] dark:text-[#B6B9AF]">
                    <th className="py-2.5 px-3 font-semibold">Chapter & Concept</th>
                    <th className="py-2.5 px-3 font-semibold">Repetition Level</th>
                    <th className="py-2.5 px-3 font-semibold">Observed Years & Marks</th>
                    <th className="py-2.5 px-3 font-semibold">Expected Understanding & Variations</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D5D2C8] dark:divide-[#444A44]">
                  {filteredRepetition.map((r, i) => (
                    <tr key={i}>
                      <td className="py-3 px-3 align-top space-y-1">
                        <div className={`text-xs font-medium ${getSubjectTextClass(r.subjectArea)}`}>
                          Ch. {String(r.chapterNumber).padStart(2, '0')} · {r.subjectArea}
                        </div>
                        <div className="font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                          {r.conceptOrPattern}
                        </div>
                        <div className="text-xs text-[#77796C] dark:text-[#B6B9AF]">{r.whyRepeated}</div>
                      </td>
                      <td className="py-3 px-3 align-top font-mono text-xs text-[#B43A32] dark:text-[#E18B79] whitespace-nowrap">
                        {r.repetitionLevel}
                      </td>
                      <td className="py-3 px-3 align-top font-mono text-xs text-[#22231F] dark:text-[#F0EFE8] space-y-1">
                        <div>{r.yearsObserved}</div>
                        <div className="text-[#77796C] dark:text-[#B6B9AF]">{r.typicalMarks}</div>
                      </td>
                      <td className="py-3 px-3 align-top text-[#22231F]/85 dark:text-[#F0EFE8]/85 space-y-1">
                        <div>{r.expectedUnderstanding}</div>
                        <div className="text-xs text-[#77796C] dark:text-[#B6B9AF]">
                          <span className="font-semibold">Variations: </span>
                          {r.practiceVariations}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Chapter-Wise Under-Tested & Dominant Formats */}
          <div className="bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] p-6 space-y-4">
            <h2 className="text-lg font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
              Chapter-Wise Frequency & Important Low-Attention Concepts
            </h2>
            <div className="overflow-x-auto border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px]">
              <table className="w-full text-left border-collapse text-xs sm:text-sm font-reading">
                <thead>
                  <tr className="bg-[#F7F6F1] dark:bg-[#323934] border-b border-[#D5D2C8] dark:border-[#444A44] text-xs text-[#77796C] dark:text-[#B6B9AF]">
                    <th className="py-2.5 px-3 font-semibold">Chapter</th>
                    <th className="py-2.5 px-3 font-semibold">Presence & Marks</th>
                    <th className="py-2.5 px-3 font-semibold">Dominant Formats</th>
                    <th className="py-2.5 px-3 font-semibold">Under-Tested Syllabus Concepts (High Discriminator Potential)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D5D2C8] dark:divide-[#444A44]">
                  {CHAPTER_FREQUENCY_METRICS.map((c) => (
                    <tr key={c.chapterNumber}>
                      <td className="py-3 px-3 align-top">
                        <div className={`text-xs font-medium ${getSubjectTextClass(c.subjectArea)}`}>
                          Ch. {String(c.chapterNumber).padStart(2, '0')} · {c.subjectArea}
                        </div>
                        <div className="font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                          {c.chapterTitle}
                        </div>
                      </td>
                      <td className="py-3 px-3 align-top font-mono text-xs text-[#22231F] dark:text-[#F0EFE8] space-y-1">
                        <div>{c.activeYearsAppeared}/9 active cycles</div>
                        <div className="text-[#B43A32] dark:text-[#E18B79]">{c.typicalMarksBand}</div>
                      </td>
                      <td className="py-3 px-3 align-top text-xs text-[#77796C] dark:text-[#B6B9AF]">
                        {c.dominantFormats.join(' · ')}
                      </td>
                      <td className="py-3 px-3 align-top text-xs text-[#22231F]/85 dark:text-[#F0EFE8]/85">
                        {c.underTestedConcepts.join('; ')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Per-Chapter Trend Inspector (Preserved Interactive Feature) */}
          <div className="bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D5D2C8] dark:border-[#444A44] pb-4">
              <div className="space-y-1">
                <h2 className="text-lg font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                  Chapter {String(active.number).padStart(2, '0')}: {active.title} — Detailed PYQ Focus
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
        </div>
      )}

      {/* ================= TAB 03: SUBJECT & PRIORITY STRATEGY ================= */}
      {activeTab === 'strategy' && (
        <div className="space-y-6">
          {/* Subject-Wise Deep Analytical Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {SUBJECT_ANALYSIS.map((subj) => (
              <div
                key={subj.subjectArea}
                className={`bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] ${getSubjectTopRuleClass(
                  subj.subjectArea
                )} rounded-[3px] p-6 space-y-4`}
              >
                <div className="space-y-1 border-b border-[#D5D2C8] dark:border-[#444A44] pb-3">
                  <div className={`text-xs font-medium ${getSubjectTextClass(subj.subjectArea)}`}>
                    {subj.sectionMapping}
                  </div>
                  <h2 className="text-lg font-display font-bold text-[#22231F] dark:text-[#F0EFE8]">
                    {subj.subjectArea} — {subj.boardMarksWeight}
                  </h2>
                </div>

                <div className="space-y-3 text-xs sm:text-sm font-reading">
                  <div>
                    <div className="font-display font-semibold text-xs text-[#22231F] dark:text-[#F0EFE8] mb-1">
                      High-Weightage Topics
                    </div>
                    <ul className="pl-4 list-disc space-y-1 text-[#22231F]/85 dark:text-[#F0EFE8]/85 text-xs">
                      {subj.highWeightageTopics.map((t, idx) => (
                        <li key={idx}>{t}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="font-display font-semibold text-xs text-[#22231F] dark:text-[#F0EFE8] mb-1">
                      Recurring Principles, Laws & Practical Focus
                    </div>
                    <ul className="pl-4 list-disc space-y-1 text-[#77796C] dark:text-[#B6B9AF] text-xs">
                      {subj.recurringMechanismsAndLaws.map((m, idx) => (
                        <li key={idx}>{m}</li>
                      ))}
                      {subj.practicalAndDiagramFocus.map((p, idx) => (
                        <li key={`p-${idx}`}>{p}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-[#F7F6F1] dark:bg-[#323934] border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px] p-3 space-y-1">
                    <div className="font-mono text-[11px] font-semibold text-[#B43A32] dark:text-[#E18B79]">
                      Common Examiner Traps
                    </div>
                    <ul className="pl-4 list-disc space-y-0.5 text-xs text-[#22231F]/85 dark:text-[#F0EFE8]/85">
                      {subj.commonTraps.map((trap, idx) => (
                        <li key={idx}>{trap}</li>
                      ))}
                    </ul>
                    <div className="pt-1.5 text-xs text-[#77796C] dark:text-[#B6B9AF]">
                      <span className="font-semibold text-[#22231F] dark:text-[#F0EFE8]">NCERT Focus: </span>
                      {subj.ncertPriorityFocus}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Priority 1-3 Evidence-Based Framework */}
          <div className="bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D5D2C8] dark:border-[#444A44] pb-4">
              <div>
                <h2 className="text-lg font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                  2027 Preparation Priority Matrix (Evidence-Based Estimates)
                </h2>
                <p className="text-xs font-reading text-[#77796C] dark:text-[#B6B9AF] mt-0.5">
                  Priorities reflect historical recurrence and syllabus concentration—never guarantees of exact board questions.
                </p>
              </div>
              <select
                value={priorityTierFilter}
                onChange={(e) => setPriorityTierFilter(e.target.value)}
                className="px-3 py-1.5 text-xs font-medium rounded-[3px] border border-[#D5D2C8] dark:border-[#444A44] bg-[#FFFFFF] dark:bg-[#323934] text-[#22231F] dark:text-[#F0EFE8]"
              >
                <option value="All">All Priority Tiers (1–3)</option>
                <option value="Priority 1 — Strong Preparation Priority">Priority 1 — Strong Priority</option>
                <option value="Priority 2 — Important Preparation Priority">Priority 2 — Important Priority</option>
                <option value="Priority 3 — Additional Syllabus Coverage">Priority 3 — Additional Coverage</option>
              </select>
            </div>

            <div className="overflow-x-auto border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px]">
              <table className="w-full text-left border-collapse text-xs sm:text-sm font-reading">
                <thead>
                  <tr className="bg-[#F7F6F1] dark:bg-[#323934] border-b border-[#D5D2C8] dark:border-[#444A44] text-xs text-[#77796C] dark:text-[#B6B9AF]">
                    <th className="py-2.5 px-3 font-semibold">Tier & Confidence</th>
                    <th className="py-2.5 px-3 font-semibold">Chapter & Concept</th>
                    <th className="py-2.5 px-3 font-semibold">Historical Evidence</th>
                    <th className="py-2.5 px-3 font-semibold">Potential 2027 Formats & Rationale</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D5D2C8] dark:divide-[#444A44]">
                  {filteredPriority.map((item) => (
                    <tr key={item.id}>
                      <td className="py-3 px-3 align-top space-y-1">
                        <div className="font-mono text-xs font-semibold text-[#B43A32] dark:text-[#E18B79]">
                          {item.tier.split('—')[0].trim()}
                        </div>
                        <div className="font-mono text-[11px] text-[#77796C] dark:text-[#B6B9AF]">
                          {item.evidenceConfidence}
                        </div>
                      </td>
                      <td className="py-3 px-3 align-top space-y-1">
                        <div className={`text-xs font-medium ${getSubjectTextClass(item.subjectArea)}`}>
                          Ch. {String(item.chapterNumber).padStart(2, '0')} · {item.chapterTitle}
                        </div>
                        <div className="font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                          {item.concept}
                        </div>
                      </td>
                      <td className="py-3 px-3 align-top text-xs text-[#22231F]/85 dark:text-[#F0EFE8]/85 space-y-1">
                        <div>{item.historicalEvidence}</div>
                        <div className="font-mono text-[11px] text-[#77796C] dark:text-[#B6B9AF]">
                          Years: {item.yearsObserved}
                        </div>
                      </td>
                      <td className="py-3 px-3 align-top text-xs text-[#22231F]/85 dark:text-[#F0EFE8]/85 space-y-1">
                        <div className="font-medium text-[#22231F] dark:text-[#F0EFE8]">
                          {item.potential2027Formats}
                        </div>
                        <div className="text-[#77796C] dark:text-[#B6B9AF]">{item.rationale}</div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 7-Point Board Preparation Strategy */}
          <div className="bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] p-6 space-y-4">
            <h2 className="text-lg font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
              2027 Strategic Preparation Roadmap (7 Action Pillars)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {PREPARATION_STRATEGY.map((s, idx) => (
                <div
                  key={s.id}
                  className="bg-[#F7F6F1] dark:bg-[#323934] border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px] p-4 space-y-2"
                >
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-xs font-bold text-[#B43A32] dark:text-[#E18B79]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-sm font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                      {s.title}
                    </h3>
                  </div>
                  <p className="font-reading text-xs text-[#77796C] dark:text-[#B6B9AF] leading-relaxed">
                    {s.principle}
                  </p>
                  <ul className="pl-4 list-disc text-xs font-reading text-[#22231F]/85 dark:text-[#F0EFE8]/85 space-y-1">
                    {s.actionChecklist.map((chk, cIdx) => (
                      <li key={cIdx}>{chk}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ================= TAB 04: SAMPLE PAPERS 1-3 & ANSWER KEYS ================= */}
      {activeTab === 'sample-papers' && <SamplePapersView />}

      {/* ================= TAB 05: OFFICIAL SOURCE REGISTER & 7 PDF DELIVERABLES ================= */}
      {activeTab === 'sources-pdfs' && (
        <div className="space-y-6">
          {/* 7 PDF Deliverables Export Centre */}
          <div className="bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D5D2C8] dark:border-[#444A44] pb-4">
              <div>
                <h2 className="text-lg font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                  Downloadable Examination Deliverables (7 PDFs)
                </h2>
                <p className="text-xs font-reading text-[#77796C] dark:text-[#B6B9AF] mt-0.5">
                  Client-side generated Swiss-formatted A4 PDF documents ready for offline study and timed mock exams.
                </p>
              </div>
              <button
                type="button"
                onClick={handleDownloadAllPdfs}
                className="px-4 py-2 text-xs font-medium rounded-[3px] bg-[#B43A32] dark:bg-[#E18B79] text-[#FFFFFF] dark:text-[#202522] hover:bg-[#972F28] dark:hover:bg-[#EAA394] inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Download All 7 PDFs
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {PDF_DELIVERABLES.map((pdf) => (
                <div
                  key={pdf.id}
                  className="bg-[#F7F6F1] dark:bg-[#323934] border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px] p-4 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#B43A32] dark:text-[#E18B79]">
                      <FileText className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{pdf.fileName}</span>
                    </div>
                    <h3 className="text-sm font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                      {pdf.title}
                    </h3>
                    <p className="text-xs font-reading text-[#77796C] dark:text-[#B6B9AF] leading-relaxed">
                      {pdf.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => downloadDeliverablePdf(pdf.id)}
                    className="w-full px-3 py-2 text-xs font-medium rounded-[3px] border border-[#D5D2C8] dark:border-[#444A44] bg-[#FFFFFF] dark:bg-[#292F2B] text-[#22231F] dark:text-[#F0EFE8] hover:border-[#22231F] dark:hover:border-[#F0EFE8] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Export PDF
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Official CBSE Source Register Table */}
          <div className="bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D5D2C8] dark:border-[#444A44] pb-4">
              <div>
                <h2 className="text-lg font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                  Official CBSE & NCERT Source Register (2016–2027)
                </h2>
                <p className="text-xs font-reading text-[#77796C] dark:text-[#B6B9AF] mt-0.5">
                  Strict institutional source verification register accounting for regular annual cycles, term-wise 2022 split, and 2021 cancellation.
                </p>
              </div>
              <button
                type="button"
                onClick={() => downloadDeliverablePdf('source-register')}
                className="px-3.5 py-2 text-xs font-medium rounded-[3px] border border-[#D5D2C8] dark:border-[#444A44] bg-[#FFFFFF] dark:bg-[#323934] text-[#22231F] dark:text-[#F0EFE8] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                CBSE_Official_Source_Register.pdf
              </button>
            </div>

            <div className="overflow-x-auto border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px]">
              <table className="w-full text-left border-collapse text-xs sm:text-sm font-reading">
                <thead>
                  <tr className="bg-[#F7F6F1] dark:bg-[#323934] border-b border-[#D5D2C8] dark:border-[#444A44] text-xs text-[#77796C] dark:text-[#B6B9AF]">
                    <th className="py-2.5 px-3 font-semibold">Year</th>
                    <th className="py-2.5 px-3 font-semibold">Paper Set & Syllabus</th>
                    <th className="py-2.5 px-3 font-semibold">Verification & Marking Scheme</th>
                    <th className="py-2.5 px-3 font-semibold">Official Portal & Methodological Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D5D2C8] dark:divide-[#444A44]">
                  {OFFICIAL_SOURCE_REGISTER.map((src) => (
                    <tr key={src.year}>
                      <td className="py-3 px-3 font-mono font-semibold text-[#22231F] dark:text-[#F0EFE8] align-top whitespace-nowrap">
                        {src.year}
                      </td>
                      <td className="py-3 px-3 align-top space-y-1">
                        <div className="font-medium text-[#22231F] dark:text-[#F0EFE8]">{src.paperSet}</div>
                        <div className="text-xs text-[#77796C] dark:text-[#B6B9AF]">{src.syllabusEdition}</div>
                      </td>
                      <td className="py-3 px-3 align-top space-y-1">
                        <div className="font-mono text-xs text-[#B43A32] dark:text-[#E18B79]">
                          {src.verificationStatus}
                        </div>
                        <div className="text-xs text-[#77796C] dark:text-[#B6B9AF]">
                          {src.markingSchemeStatus}
                        </div>
                      </td>
                      <td className="py-3 px-3 align-top space-y-1">
                        <a
                          href={src.officialUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#B43A32] dark:text-[#E18B79] hover:underline"
                        >
                          {src.officialSourceLabel}
                          <ExternalLink className="w-3 h-3" />
                        </a>
                        <div className="text-xs text-[#77796C] dark:text-[#B6B9AF]">{src.notes}</div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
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
        </div>
      )}
    </div>
  );
};
