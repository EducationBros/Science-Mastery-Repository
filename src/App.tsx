import React, { useEffect, useState } from 'react';
import { ALL_CHAPTERS, getChapterByNumber } from './data/chaptersIndex';
import { ChapterProgress } from './types/curriculum';
import { OFFICIAL_RESOURCES } from './data/syllabus';
import { DashboardView } from './components/DashboardView';
import { ChapterView } from './components/ChapterView';
import { VisualLabView } from './components/VisualLabView';
import { QuestionBankView } from './components/QuestionBankView';
import { ExamTrendsView } from './components/ExamTrendsView';
import { ProgressTrackerView } from './components/ProgressTrackerView';
import { Menu, Moon, Sun, X } from 'lucide-react';

type ActiveRoute =
  | { view: 'dashboard' }
  | { view: 'chapter'; chapterNumber: number }
  | { view: 'visual-lab' }
  | { view: 'question-bank' }
  | { view: 'exam-trends' }
  | { view: 'progress' };

type ThemeMode = 'light' | 'dark';

const STORAGE_KEY = 'cbse_science_086_2027_progress_v1';
const THEME_STORAGE_KEY = 'cbse_science_086_theme_v1';

const createEmptyProgress = (): ChapterProgress => ({
  notesRead: false,
  diagramDone: false,
  practicalsDone: false,
  mcqAttempted: false,
  mcqScore: null,
  mcqSelectedAnswers: {},
  competencyRevealedIds: [],
  numericalSolvedIds: [],
  weakConcepts: [],
  revisionComplete: false,
});

const createInitialProgressMap = (): Record<number, ChapterProgress> => {
  const map: Record<number, ChapterProgress> = {};
  for (let i = 1; i <= 13; i++) {
    map[i] = createEmptyProgress();
  }
  return map;
};

export default function App() {
  const [route, setRoute] = useState<ActiveRoute>({ view: 'dashboard' });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // Ignore storage failure
    }
    return 'light';
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage failure
    }
  }, [theme]);

  const [progressMap, setProgressMap] = useState<Record<number, ChapterProgress>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Record<number, ChapterProgress>;
        return { ...createInitialProgressMap(), ...parsed };
      }
    } catch {
      // Ignore storage parse failure
    }
    return createInitialProgressMap();
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progressMap));
    } catch {
      // Ignore storage quota error
    }
  }, [progressMap]);

  const updateChapterProgress = (
    chapterNumber: number,
    updater: (prev: ChapterProgress) => ChapterProgress
  ) => {
    setProgressMap((prev) => ({
      ...prev,
      [chapterNumber]: updater(prev[chapterNumber] ?? createEmptyProgress()),
    }));
  };

  const openChapter = (num: number) => {
    setRoute({ view: 'chapter', chapterNumber: num });
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateView = (view: Exclude<ActiveRoute['view'], 'chapter'>) => {
    setRoute({ view });
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToChaptersDirectory = () => {
    setRoute({ view: 'dashboard' });
    setMobileMenuOpen(false);
    setTimeout(() => {
      const el = document.getElementById('chapters-directory');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 60);
  };

  const handleResetProgress = () => {
    setProgressMap(createInitialProgressMap());
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const activeChapter =
    route.view === 'chapter' ? getChapterByNumber(route.chapterNumber) : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-[#F1F0E9] dark:bg-[#202522] text-[#22231F] dark:text-[#F0EFE8] transition-colors">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-[#FFFFFF] dark:bg-[#292F2B] border-b border-[#D5D2C8] dark:border-[#444A44]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigateView('dashboard')}
            className="text-base sm:text-lg font-display font-bold tracking-tight text-[#22231F] dark:text-[#F0EFE8] whitespace-nowrap shrink-0 cursor-pointer"
          >
            CBSE Science 086
          </button>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#77796C] dark:text-[#B6B9AF]">
            <button
              type="button"
              onClick={() => navigateView('dashboard')}
              className={`hover:text-[#22231F] dark:hover:text-[#F0EFE8] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                route.view === 'dashboard'
                  ? 'text-[#B43A32] dark:text-[#E18B79] underline underline-offset-8 decoration-2'
                  : ''
              }`}
            >
              Dashboard
            </button>
            <button
              type="button"
              onClick={scrollToChaptersDirectory}
              className={`hover:text-[#22231F] dark:hover:text-[#F0EFE8] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                route.view === 'chapter'
                  ? 'text-[#B43A32] dark:text-[#E18B79] underline underline-offset-8 decoration-2'
                  : ''
              }`}
            >
              Chapters
            </button>
            <button
              type="button"
              onClick={() => navigateView('visual-lab')}
              className={`hover:text-[#22231F] dark:hover:text-[#F0EFE8] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                route.view === 'visual-lab'
                  ? 'text-[#B43A32] dark:text-[#E18B79] underline underline-offset-8 decoration-2'
                  : ''
              }`}
            >
              Visual Lab
            </button>
            <button
              type="button"
              onClick={() => navigateView('question-bank')}
              className={`hover:text-[#22231F] dark:hover:text-[#F0EFE8] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                route.view === 'question-bank'
                  ? 'text-[#B43A32] dark:text-[#E18B79] underline underline-offset-8 decoration-2'
                  : ''
              }`}
            >
              Question Bank
            </button>
            <button
              type="button"
              onClick={() => navigateView('exam-trends')}
              className={`hover:text-[#22231F] dark:hover:text-[#F0EFE8] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                route.view === 'exam-trends'
                  ? 'text-[#B43A32] dark:text-[#E18B79] underline underline-offset-8 decoration-2'
                  : ''
              }`}
            >
              Exam Trends
            </button>
          </nav>

          {/* Zone 3: 1 primary CTA + mobile drawer trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigateView('progress')}
              className="hidden sm:inline-flex px-4 py-2 text-xs font-medium bg-[#B43A32] dark:bg-[#E18B79] text-[#FFFFFF] dark:text-[#202522] rounded-[3px] hover:bg-[#972F28] dark:hover:bg-[#EAA394] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Revision Tracker
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              aria-label="Toggle menu"
              className="md:hidden p-2 rounded-[3px] border border-[#D5D2C8] dark:border-[#444A44] text-[#22231F] dark:text-[#F0EFE8]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#D5D2C8] dark:border-[#444A44] bg-[#FFFFFF] dark:bg-[#292F2B] px-4 py-3 flex flex-col gap-2 text-sm font-medium text-[#22231F] dark:text-[#F0EFE8]">
            <button type="button" onClick={() => navigateView('dashboard')} className="text-left py-2">
              Dashboard
            </button>
            <button type="button" onClick={scrollToChaptersDirectory} className="text-left py-2">
              All 13 Chapters
            </button>
            <button type="button" onClick={() => navigateView('visual-lab')} className="text-left py-2">
              Visual Lab
            </button>
            <button type="button" onClick={() => navigateView('question-bank')} className="text-left py-2">
              Question Bank
            </button>
            <button type="button" onClick={() => navigateView('exam-trends')} className="text-left py-2">
              Exam Trends
            </button>
            <button
              type="button"
              onClick={() => navigateView('progress')}
              className="mt-1 px-4 py-2 text-xs font-medium bg-[#B43A32] dark:bg-[#E18B79] text-[#FFFFFF] dark:text-[#202522] rounded-[3px] text-center"
            >
              Revision Tracker
            </button>
          </div>
        )}
      </header>

      {/* Editorial Utility Sub-Bar (outside header, provides theme switch on every view) */}
      <div className="border-b border-[#D5D2C8] dark:border-[#444A44] bg-[#F7F6F1] dark:bg-[#292F2B]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-4 text-xs text-[#77796C] dark:text-[#B6B9AF]">
          <div className="font-mono tabular-nums truncate">
            NCERT Class X Science · CBSE 2026–27 Examination System · 80 Marks Theory / 20 Internal
          </div>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-[3px] border border-[#D5D2C8] dark:border-[#444A44] bg-[#FFFFFF] dark:bg-[#323934] text-[#22231F] dark:text-[#F0EFE8] hover:border-[#77796C] dark:hover:border-[#B6B9AF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {theme === 'light' ? (
              <>
                <Moon className="w-3.5 h-3.5" />
                <span>Dark Edition</span>
              </>
            ) : (
              <>
                <Sun className="w-3.5 h-3.5" />
                <span>Warm Paper</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1">
        {route.view === 'dashboard' && (
          <DashboardView
            chapters={ALL_CHAPTERS}
            progressMap={progressMap}
            onSelectChapter={openChapter}
            onOpenExamTrends={() => navigateView('exam-trends')}
            onOpenQuestionBank={() => navigateView('question-bank')}
          />
        )}

        {route.view === 'chapter' && activeChapter && (
          <ChapterView
            key={activeChapter.number}
            chapter={activeChapter}
            progress={progressMap[activeChapter.number] ?? createEmptyProgress()}
            onUpdateProgress={updateChapterProgress}
            onNavigateChapter={openChapter}
            onBackToChapters={scrollToChaptersDirectory}
          />
        )}

        {route.view === 'visual-lab' && (
          <VisualLabView
            chapters={ALL_CHAPTERS}
            onUpdateProgress={updateChapterProgress}
            onOpenChapter={openChapter}
          />
        )}

        {route.view === 'question-bank' && (
          <QuestionBankView chapters={ALL_CHAPTERS} onOpenChapter={openChapter} />
        )}

        {route.view === 'exam-trends' && (
          <ExamTrendsView chapters={ALL_CHAPTERS} onOpenChapter={openChapter} />
        )}

        {route.view === 'progress' && (
          <ProgressTrackerView
            chapters={ALL_CHAPTERS}
            progressMap={progressMap}
            onOpenChapter={openChapter}
            onToggleRevision={(num) =>
              updateChapterProgress(num, (prev) => ({
                ...prev,
                revisionComplete: !prev.revisionComplete,
              }))
            }
            onResetAllProgress={handleResetProgress}
          />
        )}
      </main>

      {/* Quiet Swiss Editorial Footer */}
      <footer className="bg-[#FFFFFF] dark:bg-[#292F2B] border-t border-[#D5D2C8] dark:border-[#444A44] mt-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#77796C] dark:text-[#B6B9AF]">
          <div>
            CBSE Class 10 Science (086) · 2026–27 Board Examination Preparation · Aligned with NCERT Class X Science & Lab Manual
          </div>
          <div className="flex flex-wrap gap-4">
            {OFFICIAL_RESOURCES.map((r) => (
              <a
                key={r.url}
                href={r.url}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#22231F] dark:hover:text-[#F0EFE8] underline underline-offset-4"
              >
                {r.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
