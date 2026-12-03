import { SubjectArea } from './curriculum';

export interface SourceRegisterEntry {
  year: string;
  paperSet: string;
  syllabusEdition: string;
  officialSourceLabel: string;
  officialUrl: string;
  markingSchemeStatus: string;
  verificationStatus: 'Verified Official Archive' | 'Term-Wise Pandemic Format' | 'Cancelled / No Theory Paper';
  notes: string;
}

export interface RepetitionPatternEntry {
  conceptOrPattern: string;
  chapterNumber: number;
  chapterTitle: string;
  subjectArea: SubjectArea;
  yearsObserved: string;
  typicalMarks: string;
  repetitionLevel: 'Level A – Near-Exact' | 'Level B – Concept Variation' | 'Level C – Pattern Structure';
  whyRepeated: string;
  expectedUnderstanding: string;
  practiceVariations: string;
}

export interface ChapterFrequencyMetric {
  chapterNumber: number;
  chapterTitle: string;
  subjectArea: SubjectArea;
  activeYearsAppeared: number; // out of 9 active exam years (2016-2020, 2022-2025)
  availablePaperPresence: string;
  typicalMarksBand: string;
  dominantFormats: string[];
  hasDiagrams: boolean;
  hasNumericals: boolean;
  hasExperiments: boolean;
  hasCompetency: boolean;
  underTestedConcepts: string[];
}

export interface PatternEvolutionEntry {
  period: string;
  totalMarks: string;
  structure: string;
  competencyShare: string;
  keyShifts: string;
  relevanceTo2027: 'High — Active Framework' | 'Partial — Transition Era' | 'Outdated Format';
}

export interface PriorityConceptItem {
  id: string;
  tier: 'Priority 1 — Strong Preparation Priority' | 'Priority 2 — Important Preparation Priority' | 'Priority 3 — Additional Syllabus Coverage';
  subjectArea: SubjectArea;
  chapterNumber: number;
  chapterTitle: string;
  concept: string;
  historicalEvidence: string;
  yearsObserved: string;
  previousFormats: string;
  potential2027Formats: string;
  rationale: string;
  evidenceConfidence: 'High Evidence' | 'Moderate Evidence' | 'Limited Evidence';
}

export interface PredictedBankItem {
  id: string;
  subjectArea: SubjectArea;
  chapterNumber: number;
  chapterTitle: string;
  concept: string;
  marks: 1 | 2 | 3 | 4 | 5;
  questionType:
    | 'MCQ'
    | 'Assertion-Reason'
    | 'Very Short Answer'
    | 'Short Answer'
    | 'Case-Based'
    | 'Long Answer'
    | 'Numerical'
    | 'Diagram-Based'
    | 'Experimental';
  difficulty: 'Foundation' | 'Application' | 'Analytical';
  inclusionBasis: 'Recurring Historical Concept' | 'Newer Competency Assessment Pattern';
  question: string;
  options?: string[];
  answerOutline: string[];
}

export interface SamplePaperQuestion {
  qNo: number;
  section: 'Section A — Biology' | 'Section B — Chemistry' | 'Section C — Physics';
  marks: 1 | 2 | 3 | 4 | 5;
  questionType: 'MCQ' | 'Assertion-Reason' | 'VSA' | 'SA' | 'Case-Based' | 'LA';
  chapterNumber: number;
  chapterTitle: string;
  competencyTag: 'Knowledge & Understanding' | 'Application' | 'Analysis & Evaluation';
  prompt: string;
  assertion?: string;
  reason?: string;
  options?: string[];
  internalChoicePrompt?: string;
  diagramHint?: string;
  answerKey: {
    summaryAnswer: string;
    markingPoints: string[];
    keywords: string[];
    alternativeNote?: string;
  };
}

export interface SamplePaperDefinition {
  id: 'paper-1' | 'paper-2' | 'paper-3';
  fileName: string;
  title: string;
  subtitle: string;
  purpose: string;
  timeAllowed: string;
  maxMarks: number;
  totalQuestions: number;
  generalInstructions: string[];
  questions: SamplePaperQuestion[];
}

export interface SubjectAnalysisSummary {
  subjectArea: SubjectArea;
  boardMarksWeight: string;
  sectionMapping: string;
  highWeightageTopics: string[];
  recurringMechanismsAndLaws: string[];
  practicalAndDiagramFocus: string[];
  commonTraps: string[];
  ncertPriorityFocus: string;
}

export interface PreparationStrategyItem {
  id: string;
  title: string;
  principle: string;
  actionChecklist: string[];
}

