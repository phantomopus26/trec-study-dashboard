import { useState, useMemo } from 'react';
import { BookOpen, RotateCcw, GraduationCap, LayoutDashboard, ClipboardList } from 'lucide-react';
import { STAGES } from '../data/courses';
import CourseCard from './CourseCard';
import ExamCountdown from './ExamCountdown';
import MnemonicsPanel from './MnemonicsPanel';
import ProgressBar from './ProgressBar';
import FlashcardViewer from './FlashcardViewer';
import QuizMode from './QuizMode';

export default function Dashboard({ state, courses, onChapterChange, onExamToggle, onExamDateChange, onReset }) {
  const [activeTab, setActiveTab] = useState('dashboard');

  // Overall progress calculation
  const { overallPct, completedCourses, totalChapters, completedChapters } = useMemo(() => {
    let total = 0;
    let completed = 0;
    let coursesComplete = 0;

    courses.forEach((course) => {
      const chCount = course.chapters.length;
      total += chCount;
      const done = course.chapters.filter(
        (ch) => state.chapters[ch.id] === STAGES.COMPLETE
      ).length;
      completed += done;
      if (done === chCount && state.exams[course.id]) {
        coursesComplete++;
      }
    });

    const examsPassed = Object.values(state.exams).filter(Boolean).length;
    // Weight: 80% chapters, 20% exams
    const chapterPart = total > 0 ? (completed / total) * 80 : 0;
    const examPart = (examsPassed / courses.length) * 20;
    const pct = Math.round(chapterPart + examPart);

    return {
      overallPct: pct,
      completedCourses: coursesComplete,
      totalChapters: total,
      completedChapters: completed,
    };
  }, [state, courses]);

  return (
    <div className="min-h-screen bg-[#0a0e1a]">
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-slate-700/60 bg-[#0d1221]/90 backdrop-blur-sm shadow-md shadow-black/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-blue-500/15 border border-blue-500/25 flex items-center justify-center">
              <BookOpen size={18} className="text-blue-400" />
            </div>
            <div>
              <h1 className="text-base font-bold text-slate-100 leading-tight">TREC Study Dashboard</h1>
              <p className="text-xs text-slate-500">
                Texas Sales Agent License · 180-Hour Pre-Licensing
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Tab navigation */}
            <nav className="flex flex-wrap items-center gap-1 bg-slate-800/80 rounded-lg p-1 border border-slate-700/60">
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                  activeTab === 'dashboard'
                    ? 'bg-slate-700 text-slate-100 shadow-sm'
                    : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                <LayoutDashboard size={13} />
                Progress
              </button>
              <button
                onClick={() => setActiveTab('flashcards')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                  activeTab === 'flashcards'
                    ? 'bg-slate-700 text-slate-100 shadow-sm'
                    : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                <GraduationCap size={13} />
                Flashcards
              </button>
              <button
                onClick={() => setActiveTab('quizzes')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                  activeTab === 'quizzes'
                    ? 'bg-slate-700 text-slate-100 shadow-sm'
                    : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                <ClipboardList size={13} />
                Quizzes
              </button>
            </nav>

            <button
              onClick={() => {
                if (window.confirm('Reset all progress? This cannot be undone.')) {
                  onReset();
                }
              }}
              className="text-xs text-slate-600 hover:text-red-400 transition-colors flex items-center gap-1 px-2 py-1.5 rounded-md hover:bg-red-500/10"
            >
              <RotateCcw size={12} />
              Reset
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {activeTab === 'dashboard' ? (
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-6">
            {/* Left column — progress + courses */}
            <div className="space-y-5">
              {/* Overall progress card */}
              <div className="rounded-xl border border-slate-700/70 bg-slate-800/40 p-5 shadow-lg shadow-black/20">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
                    Overall Progress
                  </h2>
                  <span className="text-2xl font-bold tabular-nums text-emerald-400">
                    {overallPct}%
                  </span>
                </div>
                <ProgressBar value={overallPct} color="#22c55e" height={10} />
                <div className="flex gap-6 mt-3 text-xs text-slate-500">
                  <span>
                    <strong className="text-slate-300">{completedChapters}</strong>
                    <span className="text-slate-600">/{totalChapters}</span> chapters
                  </span>
                  <span>
                    <strong className="text-slate-300">{completedCourses}</strong>
                    <span className="text-slate-600">/{courses.length}</span> courses complete
                  </span>
                </div>
              </div>

              {/* Course cards */}
              <div className="space-y-3">
                {courses.map((course) => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    chapterStages={state.chapters}
                    examPassed={state.exams[course.id]}
                    onChapterChange={onChapterChange}
                    onExamToggle={onExamToggle}
                  />
                ))}
              </div>
            </div>

            {/* Right column — countdown + mnemonics */}
            <aside className="space-y-4">
              <ExamCountdown
                examDate={state.examDate}
                onExamDateChange={onExamDateChange}
              />
              <MnemonicsPanel />
            </aside>
          </div>
        ) : activeTab === 'flashcards' ? (
          /* Flashcards tab */
          <div className="max-w-3xl mx-auto">
            <div className="rounded-xl border border-slate-700/70 bg-slate-800/40 p-6 shadow-lg shadow-black/20">
              <FlashcardViewer />
            </div>
          </div>
        ) : (
          /* Quizzes tab */
          <div className="max-w-3xl mx-auto">
            <div className="rounded-xl border border-slate-700/70 bg-slate-800/40 p-6 shadow-lg shadow-black/20">
              <QuizMode />
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 mt-12 py-4">
        <p className="text-center text-xs text-slate-700">
          © {new Date().getFullYear()} Virtus Advisors LLC · TREC Exam Prep Study Tool
        </p>
      </footer>
    </div>
  );
}
