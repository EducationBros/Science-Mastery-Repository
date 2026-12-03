import { UnitId } from '../types/curriculum';

export interface UnitBlueprint {
  id: UnitId;
  name: string;
  subjectArea: string;
  marks: number;
  chapterNumbers: number[];
  syllabusNote?: string;
}

export const OFFICIAL_RESOURCES = [
  {
    label: 'NCERT Textbooks (Class X Science)',
    url: 'https://ncert.nic.in/textbook.php',
  },
  {
    label: 'NCERT CIET Class 10 Resources',
    url: 'https://ciet.ncert.gov.in/science10',
  },
  {
    label: 'CBSE Academic Portal',
    url: 'https://cbseacademic.nic.in/',
  },
  {
    label: 'CBSE Curriculum 2026–27 (Code 086)',
    url: 'https://cbseacademic.nic.in/curriculum_2027.html',
  },
];

export const UNIT_BLUEPRINT: UnitBlueprint[] = [
  {
    id: 'I',
    name: 'Chemical Substances – Nature and Behaviour',
    subjectArea: 'Chemistry',
    marks: 25,
    chapterNumbers: [1, 2, 3, 4],
    syllabusNote: 'Periodic Classification of Elements is designated for Formative Assessment only and excluded from the 2027 Board Theory paper.',
  },
  {
    id: 'II',
    name: 'World of the Living',
    subjectArea: 'Biology',
    marks: 25,
    chapterNumbers: [5, 6, 7, 8],
    syllabusNote: 'Heredity remains examinable in Board Theory; Evolution-related topics in NCERT older editions are Formative Assessment only.',
  },
  {
    id: 'III',
    name: 'Natural Phenomena',
    subjectArea: 'Physics',
    marks: 12,
    chapterNumbers: [9, 10],
  },
  {
    id: 'IV',
    name: 'Effects of Current',
    subjectArea: 'Physics',
    marks: 13,
    chapterNumbers: [11, 12],
    syllabusNote: 'Electric Motor, Electromagnetic Induction, and Electric Generator are Formative Assessment only; Field patterns, Solenoid, Fleming Left-Hand Rule, AC/DC, and Domestic Circuits remain in the Board Exam.',
  },
  {
    id: 'V',
    name: 'Natural Resources',
    subjectArea: 'Environmental Science',
    marks: 5,
    chapterNumbers: [13],
  },
];

export const COMPETENCY_WEIGHTAGE = [
  {
    competency: 'Demonstrate Knowledge and Understanding',
    weightage: 50,
    description: 'NCERT definitions, balanced equations, laws, biological pathways, and labeled structures.',
  },
  {
    competency: 'Application of Knowledge / Concepts',
    weightage: 30,
    description: 'Numerical problem-solving, daily-life phenomena, pH/reactivity predictions, and circuit/ray setups.',
  },
  {
    competency: 'Formulate, Analyze, Evaluate and Create',
    weightage: 20,
    description: 'Case studies, experimental inferences, V-I / data table analysis, and Assertion-Reason logic.',
  },
];

export const INTERNAL_ASSESSMENT = [
  { component: 'Periodic Assessment (Pen-Paper)', marks: 5 },
  { component: 'Multiple Assessments (Quizzes / Oral / Concept Maps)', marks: 5 },
  { component: 'Portfolio (Classwork & Lab Record)', marks: 5 },
  { component: 'Subject Enrichment (Practical Lab Skills)', marks: 5 },
];

export const FORMATIVE_ONLY_TOPICS = [
  {
    topic: 'Periodic Classification of Elements',
    unit: 'Unit I (Chemistry)',
    status: 'Formative Assessment Only',
    boardGuidance: 'Do not prepare Dobereiner, Newlands, Mendeleev, or Modern Periodic Table trends for the 80-mark Board Theory paper.',
  },
  {
    topic: 'Evolution (Speciation, Fossils, Homologous/Analogous Organs)',
    unit: 'Unit II (Chapter 8)',
    status: 'Formative Assessment Only',
    boardGuidance: 'Heredity (Mendel laws, monohybrid/dihybrid crosses, sex determination) is fully examinable; only Evolution subsections are excluded from Theory.',
  },
  {
    topic: 'Electric Motor, Electromagnetic Induction & Electric Generator',
    unit: 'Unit IV (Chapter 12)',
    status: 'Formative Assessment Only',
    boardGuidance: 'Magnetic field lines, straight conductor, circular loop, solenoid, Fleming Left-Hand Rule, AC vs DC, and domestic circuits remain in the Board syllabus.',
  },
];
