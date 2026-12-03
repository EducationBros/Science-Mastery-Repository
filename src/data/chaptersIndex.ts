import { CHEMISTRY_CHAPTERS } from './chemistryChapters';
import { BIOLOGY_CHAPTERS } from './biologyChapters';
import { PHYSICS_CHAPTERS } from './physicsChapters';
import { ENVIRONMENT_CHAPTER } from './environmentChapter';
import { ChapterData } from '../types/curriculum';

export const ALL_CHAPTERS: ChapterData[] = [
  ...CHEMISTRY_CHAPTERS,
  ...BIOLOGY_CHAPTERS,
  ...PHYSICS_CHAPTERS,
  ENVIRONMENT_CHAPTER,
];

export function getChapterByNumber(num: number): ChapterData | undefined {
  return ALL_CHAPTERS.find((c) => c.number === num);
}
