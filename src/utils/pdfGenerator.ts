import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import {
  CHAPTER_FREQUENCY_METRICS,
  OFFICIAL_SOURCE_REGISTER,
  PATTERN_EVOLUTION,
  PREDICTED_QUESTION_BANK,
  PREPARATION_STRATEGY,
  PRIORITY_FRAMEWORK,
  REPETITION_INTELLIGENCE,
  RESEARCH_METADATA,
  SUBJECT_ANALYSIS,
} from '../data/researchIntelligence';
import { SAMPLE_PAPERS } from '../data/samplePapers';
import { SamplePaperDefinition } from '../types/research';

export type DeliverableId =
  | 'analysis-report'
  | 'predicted-bank'
  | 'paper-1'
  | 'paper-2'
  | 'paper-3'
  | 'answer-keys'
  | 'source-register';

export interface DeliverableSpec {
  id: DeliverableId;
  fileName: string;
  title: string;
  description: string;
}

export const PDF_DELIVERABLES: DeliverableSpec[] = [
  {
    id: 'analysis-report',
    fileName: 'CBSE_10Y_Science_Analysis_Report.pdf',
    title: '10-Year Examination Analysis Report',
    description: 'Executive summary, 2016–2027 pattern evolution, repetition intelligence, 13-chapter frequency matrix, subject analysis, Priority 1–3 framework & strategy.',
  },
  {
    id: 'predicted-bank',
    fileName: 'CBSE_Science_Predicted_Question_Bank.pdf',
    title: '2027 Predicted Question Bank',
    description: 'Chapter-wise original predicted board questions across all 13 rationalised chapters with separate marking-scheme answer outlines.',
  },
  {
    id: 'paper-1',
    fileName: 'CBSE_Science_Sample_Paper_1.pdf',
    title: 'Sample Paper 01 — Foundation Practice',
    description: '39 compulsory questions, 80 marks, 3-section subject layout (Biology 30m, Chemistry 25m, Physics 25m). Question paper only.',
  },
  {
    id: 'paper-2',
    fileName: 'CBSE_Science_Sample_Paper_2.pdf',
    title: 'Sample Paper 02 — Competency Practice',
    description: '39 compulsory questions focused on experimental setups, data tables, Assertion-Reason, and real-world case analysis.',
  },
  {
    id: 'paper-3',
    fileName: 'CBSE_Science_Sample_Paper_3.pdf',
    title: 'Sample Paper 03 — Board Simulation',
    description: '39 compulsory questions replicating 2027 CBSE Board examination rigour, sign conventions, and multi-step synthesis.',
  },
  {
    id: 'answer-keys',
    fileName: 'CBSE_Science_Answer_Keys.pdf',
    title: 'Sample Papers 1–3 Answer Keys & Marking Schemes',
    description: 'Complete separate examiner answers, step-wise mark allocations, keywords, and internal-choice solutions for Papers 1, 2, and 3.',
  },
  {
    id: 'source-register',
    fileName: 'CBSE_Official_Source_Register.pdf',
    title: 'Official CBSE & NCERT Source Register',
    description: 'Year-by-year archive register (2016–2027), verification status, syllabus notes, and official CBSE/NCERT portal references.',
  },
];

const INK: [number, number, number] = [34, 35, 31];
const STONE: [number, number, number] = [119, 121, 108];
const RED: [number, number, number] = [180, 58, 50];
const RULE: [number, number, number] = [213, 210, 200];
const SURFACE_ALT: [number, number, number] = [247, 246, 241];

const MARGIN_X = 16;
const PAGE_WIDTH = 210;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_X * 2;
const PAGE_BOTTOM = 280;

export function sanitizePdfText(input: string): string {
  const map: Record<string, string> = {
    '₀': '0',
    '₁': '1',
    '₂': '2',
    '₃': '3',
    '₄': '4',
    '₅': '5',
    '₆': '6',
    '₇': '7',
    '₈': '8',
    '₉': '9',
    '⁰': '^0',
    '¹': '^1',
    '²': '^2',
    '³': '^3',
    '⁴': '^4',
    '⁵': '^5',
    '⁶': '^6',
    '⁷': '^7',
    '⁸': '^8',
    '⁹': '^9',
    '⁺': '+',
    '⁻': '-',
    '½': '1/2',
    '→': ' -> ',
    '⇌': ' <=> ',
    '⇒': ' => ',
    '↑': ' (gas)',
    '↓': ' (ppt)',
    'Δ': 'Heat',
    'Ω': ' Ohm',
    'ρ': 'rho',
    '∝': ' proportional to ',
    '≈': '~',
    '≤': '<=',
    '≥': '>=',
    '×': ' x ',
    '−': '-',
    '–': '-',
    '—': ' - ',
    '≡': '===',
    '°': ' deg ',
    '₹': 'Rs. ',
    '′': "'",
    '’': "'",
    '‘': "'",
    '“': '"',
    '”': '"',
    '•': '*',
    '·': ' | ',
    '∞': 'infinity',
    '…': '...',
  };

  return input
    .split('')
    .map((ch) => (map[ch] !== undefined ? map[ch] : ch))
    .join('')
    .replace(/\s{2,}/g, ' ')
    .replace(/ ?\n ?/g, '\n')
    .trim();
}

function initDoc(title: string, subtitle: string): { doc: jsPDF; y: number } {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  // Top institutional red rule
  doc.setDrawColor(...RED);
  doc.setLineWidth(0.8);
  doc.line(MARGIN_X, 13, PAGE_WIDTH - MARGIN_X, 13);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...STONE);
  doc.text(
    sanitizePdfText(`CBSE CLASS 10 SCIENCE (CODE 086) · CUTOFF: ${RESEARCH_METADATA.cutoffDate}`),
    MARGIN_X,
    18.5
  );

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(...INK);
  const titleLines = doc.splitTextToSize(sanitizePdfText(title), CONTENT_WIDTH);
  doc.text(titleLines, MARGIN_X, 26);

  let y = 26 + titleLines.length * 6.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(...STONE);
  const subLines = doc.splitTextToSize(sanitizePdfText(subtitle), CONTENT_WIDTH);
  doc.text(subLines, MARGIN_X, y);
  y += subLines.length * 4.5 + 3;

  doc.setDrawColor(...RULE);
  doc.setLineWidth(0.3);
  doc.line(MARGIN_X, y, PAGE_WIDTH - MARGIN_X, y);
  return { doc, y: y + 6 };
}

function ensureSpace(doc: jsPDF, y: number, needed = 18): number {
  if (y + needed > PAGE_BOTTOM) {
    doc.addPage();
    return 18;
  }
  return y;
}

function addHeading(doc: jsPDF, y: number, heading: string): number {
  y = ensureSpace(doc, y, 14);
  doc.setDrawColor(...RED);
  doc.setLineWidth(0.5);
  doc.line(MARGIN_X, y, MARGIN_X + 18, y);
  y += 4.5;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(...INK);
  const lines = doc.splitTextToSize(sanitizePdfText(heading), CONTENT_WIDTH);
  doc.text(lines, MARGIN_X, y);
  return y + lines.length * 5 + 2;
}

function addSubHeading(doc: jsPDF, y: number, subheading: string): number {
  y = ensureSpace(doc, y, 10);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...RED);
  const lines = doc.splitTextToSize(sanitizePdfText(subheading), CONTENT_WIDTH);
  doc.text(lines, MARGIN_X, y);
  return y + lines.length * 4.5 + 1.5;
}

function addParagraph(doc: jsPDF, y: number, text: string, fontSize = 9, bold = false, color = INK): number {
  const safe = sanitizePdfText(text);
  const paragraphs = safe.split('\n');
  doc.setFont('helvetica', bold ? 'bold' : 'normal');
  doc.setFontSize(fontSize);
  doc.setTextColor(...color);

  for (const para of paragraphs) {
    if (!para.trim()) {
      y += 2;
      continue;
    }
    const lines = doc.splitTextToSize(para, CONTENT_WIDTH);
    for (const line of lines) {
      y = ensureSpace(doc, y, 5);
      doc.text(line, MARGIN_X, y);
      y += fontSize * 0.44;
    }
    y += 1.5;
  }
  return y;
}

function finalizeFooters(doc: jsPDF, docLabel: string) {
  const total = doc.getNumberOfPages();
  for (let i = 1; i <= total; i++) {
    doc.setPage(i);
    doc.setDrawColor(...RULE);
    doc.setLineWidth(0.25);
    doc.line(MARGIN_X, 285, PAGE_WIDTH - MARGIN_X, 285);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...STONE);
    doc.text(sanitizePdfText(`${docLabel} · CBSE Science (086) 2027 Preparation`), MARGIN_X, 289.5);
    doc.text(`Page ${i} of ${total}`, PAGE_WIDTH - MARGIN_X, 289.5, { align: 'right' });
  }
}

function runTable(doc: jsPDF, y: number, head: string[], body: string[][]): number {
  autoTable(doc, {
    startY: y,
    margin: { left: MARGIN_X, right: MARGIN_X, bottom: 20 },
    head: [head.map(sanitizePdfText)],
    body: body.map((row) => row.map(sanitizePdfText)),
    theme: 'grid',
    styles: {
      font: 'helvetica',
      fontSize: 7.8,
      textColor: INK,
      lineColor: RULE,
      lineWidth: 0.2,
      cellPadding: 2.2,
      overflow: 'linebreak',
    },
    headStyles: {
      fillColor: SURFACE_ALT,
      textColor: INK,
      fontStyle: 'bold',
    },
    alternateRowStyles: {
      fillColor: [253, 253, 250],
    },
  });
  const finalY = (doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY;
  return (finalY ?? y) + 6;
}

export function generateAnalysisReportPdf(): void {
  const { doc, y: startY } = initDoc(
    '10-Year CBSE Class 10 Science Examination Analysis (2016–2025)',
    'Evidence-Based Examination Intelligence Report for 2027 Board Readiness (Subject Code 086)'
  );
  let y = startY;

  y = addHeading(doc, y, '1. Executive Summary, Scope & Methodological Transparency');
  y = addParagraph(
    doc,
    y,
    `Research Period: ${RESEARCH_METADATA.researchPeriod}\nResearch Cutoff Date: ${RESEARCH_METADATA.cutoffDate}\nTarget Examination: ${RESEARCH_METADATA.targetExam}\nActive Blueprint: ${RESEARCH_METADATA.activeSamplePattern}`
  );
  y = addParagraph(
    doc,
    y,
    `Scope & Limitation Disclosure: ${RESEARCH_METADATA.limitationDisclosure}`,
    8.5,
    false,
    STONE
  );

  y = addHeading(doc, y, '2. Evolution of CBSE Class 10 Science Paper Pattern (2016–2027)');
  y = runTable(
    doc,
    y,
    ['Period', 'Marks', 'Structure', 'Competency Share', 'Key Shifts & 2027 Relevance'],
    PATTERN_EVOLUTION.map((p) => [
      p.period,
      p.totalMarks,
      p.structure,
      p.competencyShare,
      `${p.keyShifts} [${p.relevanceTo2027}]`,
    ])
  );

  y = addHeading(doc, y, '3. Frequently Repeated Concepts & Question Patterns (Levels A–C)');
  y = runTable(
    doc,
    y,
    ['Ch.', 'Concept / Pattern', 'Level', 'Observed Years', 'Marks & Expected Understanding'],
    REPETITION_INTELLIGENCE.map((r) => [
      `Ch.${r.chapterNumber} (${r.subjectArea})`,
      r.conceptOrPattern,
      r.repetitionLevel,
      r.yearsObserved,
      `${r.typicalMarks}: ${r.expectedUnderstanding}`,
    ])
  );

  y = addHeading(doc, y, '4. Chapter-Wise Frequency Matrix & Low-Attention Concepts (13 Chapters)');
  y = runTable(
    doc,
    y,
    ['Chapter', 'Active Cycles', 'Marks Band', 'Formats & Elements', 'Under-Tested Concepts to Watch'],
    CHAPTER_FREQUENCY_METRICS.map((c) => [
      `${c.chapterNumber}. ${c.chapterTitle} (${c.subjectArea})`,
      `${c.activeYearsAppeared}/9`,
      c.typicalMarksBand,
      `${c.dominantFormats.join(', ')} [Diag:${c.hasDiagrams ? 'Y' : 'N'} Num:${c.hasNumericals ? 'Y' : 'N'} Exp:${c.hasExperiments ? 'Y' : 'N'}]`,
      c.underTestedConcepts.join('; '),
    ])
  );

  y = addHeading(doc, y, '5. Subject-Wise Deep Analytical Summary');
  for (const subj of SUBJECT_ANALYSIS) {
    y = addSubHeading(doc, y, `${subj.subjectArea} — ${subj.boardMarksWeight}`);
    y = addParagraph(doc, y, `Paper Section: ${subj.sectionMapping}`);
    y = addParagraph(doc, y, `High-Weightage Topics: ${subj.highWeightageTopics.join(' | ')}`);
    y = addParagraph(doc, y, `Practical & Diagram Focus: ${subj.practicalAndDiagramFocus.join(' | ')}`);
    y = addParagraph(doc, y, `Common Student Traps: ${subj.commonTraps.join(' | ')}`);
    y = addParagraph(doc, y, `NCERT Priority: ${subj.ncertPriorityFocus}`, 8.5, false, STONE);
  }

  y = addHeading(doc, y, '6. Evidence-Based 2027 Priority Framework (Priorities 1–3)');
  y = addParagraph(
    doc,
    y,
    'Disclaimer: Priorities reflect verified historical presence, syllabus rationalisation concentration, and CBSE 2026–27 competency design—not guarantees of exact future questions.',
    8.5,
    false,
    STONE
  );
  y = runTable(
    doc,
    y,
    ['Priority Tier', 'Chapter & Subject', 'Concept', 'Evidence & Confidence', 'Potential 2027 Formats'],
    PRIORITY_FRAMEWORK.map((p) => [
      p.tier,
      `Ch.${p.chapterNumber} ${p.chapterTitle} (${p.subjectArea})`,
      p.concept,
      `${p.yearsObserved} · ${p.evidenceConfidence}`,
      `${p.potential2027Formats}. ${p.rationale}`,
    ])
  );

  y = addHeading(doc, y, '7. Strategic Preparation Roadmap for 2027 Board Examination');
  for (const s of PREPARATION_STRATEGY) {
    y = addSubHeading(doc, y, s.title);
    y = addParagraph(doc, y, s.principle);
    for (const item of s.actionChecklist) {
      y = addParagraph(doc, y, `* ${item}`, 8.5, false, STONE);
    }
  }

  finalizeFooters(doc, 'CBSE_10Y_Science_Analysis_Report.pdf');
  doc.save('CBSE_10Y_Science_Analysis_Report.pdf');
}

export function generatePredictedQuestionBankPdf(): void {
  const { doc, y: startY } = initDoc(
    '2027 CBSE Class 10 Science Predicted Question Bank',
    'Original NCERT-Aligned Competency & High-Frequency Practice Questions Across All 13 Prescribed Chapters'
  );
  let y = startY;

  y = addParagraph(
    doc,
    y,
    'Instructions: Attempt all questions independently using balanced equations, SI units, and New Cartesian sign conventions before consulting the Marking Scheme & Answer Key section starting on a new page.',
    8.8,
    false,
    STONE
  );

  y = addHeading(doc, y, 'Part I — Predicted Practice Questions');
  PREDICTED_QUESTION_BANK.forEach((item, idx) => {
    y = ensureSpace(doc, y, 22);
    y = addSubHeading(
      doc,
      y,
      `Q${idx + 1}. [${item.subjectArea} · Ch.${item.chapterNumber} ${item.chapterTitle}] (${item.marks} Marks | ${item.questionType} | ${item.difficulty})`
    );
    y = addParagraph(doc, y, `Basis: ${item.inclusionBasis} · Focus: ${item.concept}`, 8, false, STONE);
    y = addParagraph(doc, y, item.question, 9.2, false, INK);
    if (item.options && item.options.length > 0) {
      for (const opt of item.options) {
        y = addParagraph(doc, y, `   ${opt}`, 8.5, false, INK);
      }
    }
    y += 1.5;
  });

  doc.addPage();
  y = 18;
  y = addHeading(doc, y, 'Part II — Answer Outlines & Marking Keys');
  PREDICTED_QUESTION_BANK.forEach((item, idx) => {
    y = ensureSpace(doc, y, 16);
    y = addSubHeading(doc, y, `Answer Q${idx + 1} (${item.marks} Marks — Ch.${item.chapterNumber} ${item.chapterTitle})`);
    for (const pt of item.answerOutline) {
      y = addParagraph(doc, y, `* ${pt}`, 8.8, false, INK);
    }
    y += 1;
  });

  finalizeFooters(doc, 'CBSE_Science_Predicted_Question_Bank.pdf');
  doc.save('CBSE_Science_Predicted_Question_Bank.pdf');
}

function renderSamplePaperQuestionList(doc: jsPDF, paper: SamplePaperDefinition, startY: number): number {
  let y = startY;
  y = addHeading(doc, y, 'General Instructions');
  for (const inst of paper.generalInstructions) {
    y = addParagraph(doc, y, `* ${inst}`, 8.6, false, INK);
  }
  y = addParagraph(
    doc,
    y,
    `Time Allowed: ${paper.timeAllowed} | Maximum Marks: ${paper.maxMarks} | Total Compulsory Questions: ${paper.totalQuestions}`,
    8.8,
    true,
    RED
  );

  const sections: SamplePaperDefinition['questions'][number]['section'][] = [
    'Section A — Biology',
    'Section B — Chemistry',
    'Section C — Physics',
  ];

  for (const sec of sections) {
    const secQs = paper.questions.filter((q) => q.section === sec);
    const secMarks = secQs.reduce((s, q) => s + q.marks, 0);
    y = addHeading(doc, y, `${sec} (${secMarks} Marks · ${secQs.length} Questions)`);

    for (const q of secQs) {
      y = ensureSpace(doc, y, 22);
      y = addSubHeading(
        doc,
        y,
        `Q${q.qNo}. [${q.marks} Mark${q.marks > 1 ? 's' : ''} · ${q.questionType} · Ch.${q.chapterNumber}]`
      );
      y = addParagraph(doc, y, q.prompt, 9, false, INK);
      if (q.assertion && q.reason) {
        y = addParagraph(doc, y, `Assertion (A): ${q.assertion}\nReason (R): ${q.reason}`, 8.8, false, INK);
      }
      if (q.options && q.options.length > 0) {
        for (const opt of q.options) {
          y = addParagraph(doc, y, `   ${opt}`, 8.5, false, INK);
        }
      }
      if (q.diagramHint) {
        y = addParagraph(doc, y, `[Diagram Note: ${q.diagramHint}]`, 8, false, STONE);
      }
      if (q.internalChoicePrompt) {
        y = addParagraph(doc, y, q.internalChoicePrompt, 8.8, true, INK);
      }
      y += 1.5;
    }
  }

  y = ensureSpace(doc, y, 12);
  y = addParagraph(
    doc,
    y,
    'End of Question Paper. Refer to CBSE_Science_Answer_Keys.pdf for detailed marking schemes and solutions.',
    8.5,
    true,
    STONE
  );
  return y;
}

export function generateSamplePaperPdf(paperId: 'paper-1' | 'paper-2' | 'paper-3'): void {
  const paper = SAMPLE_PAPERS.find((p) => p.id === paperId) ?? SAMPLE_PAPERS[0];
  const { doc, y } = initDoc(paper.title, `${paper.subtitle} · ${paper.purpose}`);
  renderSamplePaperQuestionList(doc, paper, y);
  finalizeFooters(doc, paper.fileName);
  doc.save(paper.fileName);
}

export function generateAllAnswerKeysPdf(): void {
  const { doc, y: startY } = initDoc(
    'CBSE Class 10 Science — Complete Answer Keys & Marking Schemes',
    'Official-Style Value Points, Step Marking, Balanced Equations & Alternative Solutions for Sample Papers 01, 02 & 03'
  );
  let y = startY;

  SAMPLE_PAPERS.forEach((paper, idx) => {
    if (idx > 0) {
      doc.addPage();
      y = 18;
    }
    y = addHeading(doc, y, `${paper.title} — Marking Scheme (${paper.maxMarks} Marks)`);
    y = runTable(
      doc,
      y,
      ['Q.No & Sec', 'Marks & Ch.', 'Summary Answer & Value Points', 'Keywords / OR Choice'],
      paper.questions.map((q) => [
        `Q${q.qNo}\n${q.section.replace('Section ', 'Sec ')}`,
        `${q.marks}m\nCh.${q.chapterNumber}`,
        `${q.answerKey.summaryAnswer}\n${q.answerKey.markingPoints.join(' ')}`,
        `${q.answerKey.keywords.join(', ')}${q.answerKey.alternativeNote ? `\n\n${q.answerKey.alternativeNote}` : ''}`,
      ])
    );
  });

  finalizeFooters(doc, 'CBSE_Science_Answer_Keys.pdf');
  doc.save('CBSE_Science_Answer_Keys.pdf');
}

export function generateSourceRegisterPdf(): void {
  const { doc, y: startY } = initDoc(
    'Official CBSE & NCERT Source Register (2016–2027)',
    'Verified Examination Archive Mapping, Curriculum Editions, Term-Wise Adjustments & Methodological Notes'
  );
  let y = startY;

  y = addParagraph(
    doc,
    y,
    `Research Cutoff Date: ${RESEARCH_METADATA.cutoffDate}\n${RESEARCH_METADATA.limitationDisclosure}`,
    8.8,
    false,
    STONE
  );

  y = addHeading(doc, y, 'Official Year-by-Year Source Verification Table');
  y = runTable(
    doc,
    y,
    ['Year', 'Paper Set / Blueprint', 'Syllabus Edition', 'Verification Status', 'Official Source & Notes'],
    OFFICIAL_SOURCE_REGISTER.map((s) => [
      s.year,
      s.paperSet,
      s.syllabusEdition,
      `${s.verificationStatus}\n(${s.markingSchemeStatus})`,
      `${s.officialSourceLabel}\n${s.officialUrl}\n${s.notes}`,
    ])
  );

  finalizeFooters(doc, 'CBSE_Official_Source_Register.pdf');
  doc.save('CBSE_Official_Source_Register.pdf');
}

export function downloadDeliverablePdf(id: DeliverableId): void {
  switch (id) {
    case 'analysis-report':
      generateAnalysisReportPdf();
      break;
    case 'predicted-bank':
      generatePredictedQuestionBankPdf();
      break;
    case 'paper-1':
      generateSamplePaperPdf('paper-1');
      break;
    case 'paper-2':
      generateSamplePaperPdf('paper-2');
      break;
    case 'paper-3':
      generateSamplePaperPdf('paper-3');
      break;
    case 'answer-keys':
      generateAllAnswerKeysPdf();
      break;
    case 'source-register':
      generateSourceRegisterPdf();
      break;
  }
}
