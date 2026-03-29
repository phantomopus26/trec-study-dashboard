import { useState, useMemo } from 'react';
import { BookOpen, RotateCcw, GraduationCap, LayoutDashboard } from 'lucide-react';
import { STAGES } from '../data/courses';
import CourseCard from './CourseCard';
import ExamCountdown from './ExamCountdown';
import MnemonicsPanel from './MnemonicsPanel';
import ProgressBar from './ProgressBar';
import FlashcardViewer from './FlashcardViewer';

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
    <div className="min-h-screen bg-surface-900">
      {/* Header */}
      <header className="border-b border-slate-700/50 bg-slate-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BookOpen size={24} className="text-blue-400" />
            <div>
              <h1 className="text-lg font-bold text-slate-100">TREC Study Dashboard</h1>
              <p className="text-xs text-slate-400">
                Texas Sales Agent License · 180-Hour Pre-Licensing Program
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Tab navigation */}
            <nav className="flex items-center gap-1 bg-slate-800 rounded-lg p-1 border border-slate-700/50">
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  activeTab === 'dashboard'
                    ? 'bg-slate-700 text-slate-100'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <LayoutDashboard size={14} />
                Progress
              </button>
              <button
                onClick={() => setActiveTab('flashcards')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  activeTab === 'flashcards'
                    ? 'bg-slate-700 text-slate-100'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <GraduationCap size={14} />
                Flashcards
              </button>
            </nav>

            <button
              onClick={() => {
                if (window.confirm('Reset all progress? This cannot be undone.')) {
                  onReset();
                }
              }}
              className="text-xs text-slate-500 hover:text-red-400 transition-colors flex items-center gap-1"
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
            <div className="space-y-6">
              {/* Overall progress card */}
              <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-5">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-sm font-medium text-slate-400 uppercase tracking-wide">
                    Overall Progress
                  </h2>
                  <span className="text-2xl font-bold tabular-nums text-emerald-400">
                    {overallPct}%
                  </span>
                </div>
                <ProgressBar value={overallPct} color="#22c55e" height={10} />
                <div className="flex gap-6 mt-3 text-xs text-slate-400">
                  <span>
                    <strong className="text-slate-200">{completedChapters}</strong>/{totalChapters} chapters
                  </span>
                  <span>
                    <strong className="text-slate-200">{completedCourses}</strong>/{courses.length} courses complete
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
        ) : (
          /* Flashcards tab */
          <div className="max-w-3xl mx-auto">
            <FlashcardViewer />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-700/30 mt-12 py-4">
        <p className="text-center text-xs text-slate-600">
          © {new Date().getFullYear()} Virtus Advisors LLC · TREC Exam Prep Study Tool
        </p>
      </footer>
    </div>
  );
}
