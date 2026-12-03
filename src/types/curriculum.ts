export type SubjectArea = 'Chemistry' | 'Biology' | 'Physics' | 'Environmental Science';

export type UnitId = 'I' | 'II' | 'III' | 'IV' | 'V';

export type DifficultyLevel =
  | 'Level 1 – Foundation'
  | 'Level 2 – Application'
  | 'Level 3 – Analytical'
  | 'Level 4 – Advanced Board Challenge';

export type DiagramInteractiveType =
  | 'electrolysis-water'
  | 'ph-chlor-alkali'
  | 'copper-refining'
  | 'soap-micelle'
  | 'human-heart'
  | 'nephron'
  | 'neuron-reflex'
  | 'flower-reproduction'
  | 'mendel-sex-determination'
  | 'ray-optics-simulator'
  | 'human-eye-defects'
  | 'ohms-law-circuit'
  | 'magnetic-solenoid-lhr'
  | 'trophic-energy-pyramid';

export interface ComparisonTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface NcertDefinition {
  term: string;
  statement: string;
  sourceRef: string;
}

export interface MasterNotesSection {
  ncertChapterRef: string;
  coreConcepts: {
    heading: string;
    points: string[];
  }[];
  definitions: NcertDefinition[];
  comparisons: ComparisonTable[];
  everydayApplications: string[];
  frequentlyConfused: {
    misconception: string;
    clarification: string;
  }[];
}

export interface DiagramLabel {
  id: number;
  name: string;
  role: string;
}

export interface DiagramModule {
  id: DiagramInteractiveType;
  title: string;
  processExplanation: string;
  sourceRef: string;
  labels: DiagramLabel[];
  indirectQuestion: {
    question: string;
    answer: string;
  };
  difficultQuestion: {
    question: string;
    answer: string;
  };
}

export interface ChemicalEquationItem {
  name: string;
  equation: string;
  type: string;
  conditions: string;
  observation: string;
}

export interface PhysicsFormulaItem {
  name: string;
  formula: string;
  variables: string;
  siUnit: string;
  conditions: string;
  commonMistake: string;
}

export interface BiologyPathwayItem {
  title: string;
  pathway: string;
  keyAgents: string;
  outcome: string;
}

export interface PracticalExperiment {
  title: string;
  sourceRef: string;
  objective: string;
  apparatus: string[];
  principle: string;
  variables: string;
  procedureSummary: string;
  expectedObservation: string;
  inference: string;
  precautions: string[];
  practicalQuestion: {
    question: string;
    answer: string;
  };
}

export interface NumericalProblem {
  id: string;
  tier: 'Basic' | 'Board Standard' | 'Indirect' | 'Multi-Step' | 'Graph / Table';
  problem: string;
  expectedNumericValue?: number;
  expectedUnit?: string;
  given: string[];
  formula: string;
  substitution: string;
  calculation: string;
  finalAnswer: string;
}

export interface CompetencyQuestion {
  id: string;
  level: DifficultyLevel;
  category:
    | 'Real-Life Application'
    | 'Cause & Effect'
    | 'Experimental Interpretation'
    | 'Assertion & Reason'
    | 'Data / Graph Interpretation'
    | 'Integrated Concept'
    | 'Case-Based Challenge';
  question: string;
  assertion?: string;
  reason?: string;
  dataTable?: {
    headers: string[];
    rows: string[][];
  };
  answer: string;
  conceptTag: string;
}

export interface McqQuestion {
  id: string;
  slotLabel:
    | 'Q1 · Direct NCERT Concept'
    | 'Q2 · Principle, Formula or Reaction'
    | 'Q3 · Assertion & Reason'
    | 'Q4 · Statement / Matching'
    | 'Q5 · Indirect, Diagram or Case-Based';
  question: string;
  assertion?: string;
  reason?: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  conceptTag: string;
}

export interface PyqTrendRow {
  category:
    | 'Repeated Concepts'
    | 'Important Diagrams'
    | 'Numerical Patterns'
    | 'Practical Questions'
    | 'Competency Questions'
    | 'Important NCERT Topics';
  analysis: string;
  evidenceSource: string;
}

export interface ChapterData {
  number: number;
  slug: string;
  title: string;
  unitId: UnitId;
  unitName: string;
  subjectArea: SubjectArea;
  examStatus: string;
  formativeOnlyNotes?: string;
  bigPicture: {
    about: string;
    whyImportant: string;
    realWorldConnection: string;
    keyTakeaway: string;
  };
  masterNotes: MasterNotesSection;
  diagram: DiagramModule;
  formulaReactionSheet: {
    chemistryEquations?: ChemicalEquationItem[];
    physicsFormulas?: PhysicsFormulaItem[];
    biologyPathways?: BiologyPathwayItem[];
    memoryRule: string;
  };
  practicals: PracticalExperiment[];
  recap30Sec: {
    essentialPoints: string[];
    keywords: string[];
    memoryTrick: string;
    conceptConnection: string;
  };
  numericals: NumericalProblem[];
  competencyBank: CompetencyQuestion[];
  mcqDrill: [McqQuestion, McqQuestion, McqQuestion, McqQuestion, McqQuestion];
  pyqTrends: {
    sourceSummary: string;
    rows: PyqTrendRow[];
    priorityFocus: string[];
  };
}

export interface ChapterProgress {
  notesRead: boolean;
  diagramDone: boolean;
  practicalsDone: boolean;
  mcqAttempted: boolean;
  mcqScore: number | null;
  mcqSelectedAnswers: Record<string, number>;
  competencyRevealedIds: string[];
  numericalSolvedIds: string[];
  weakConcepts: string[];
  revisionComplete: boolean;
}
