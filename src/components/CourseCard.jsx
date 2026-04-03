import { useState } from 'react';
import { ChevronDown, ChevronUp, CheckCircle2, Circle } from 'lucide-react';
import { STAGES } from '../data/courses';
import ChapterTracker from './ChapterTracker';
import ProgressBar from './ProgressBar';

export default function CourseCard({ course, chapterStages, examPassed, onChapterChange, onExamToggle }) {
  const [expanded, setExpanded] = useState(false);

  const totalChapters = course.chapters.length;
  const completedChapters = course.chapters.filter(
    (ch) => chapterStages[ch.id] === STAGES.COMPLETE
  ).length;
  const inProgressChapters = course.chapters.filter(
    (ch) => chapterStages[ch.id] === STAGES.IN_PROGRESS
  ).length;

  // Progress: chapters worth 80%, exam worth 20%
  const chapterProgress = totalChapters > 0 ? completedChapters / totalChapters : 0;
  const examProgress = examPassed ? 1 : 0;
  const overallPct = Math.round((chapterProgress * 80 + examProgress * 20));

  const isFullyComplete = completedChapters === totalChapters && examPassed;

  return (
    <div
      className={`rounded-xl border overflow-hidden transition-all duration-200 shadow-md shadow-black/20 ${
        isFullyComplete
          ? 'border-emerald-700/40 bg-emerald-900/10'
          : 'border-slate-700/60 bg-slate-800/35'
      }`}
      style={{ borderLeftWidth: 3, borderLeftColor: course.color }}
    >
      {/* Header row */}
      <button
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
        className="w-full flex items-center gap-4 px-4 py-3.5 hover:bg-slate-700/25 transition-colors text-left"
      >
        {/* Color dot */}
        <div
          className="w-2.5 h-2.5 rounded-full shrink-0"
          style={{ backgroundColor: course.color, boxShadow: `0 0 0 2px ${course.color}50, 0 0 0 3px transparent` }}
        />

        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-slate-100 text-sm leading-snug">{course.title}</h3>
          <p className="text-xs text-slate-500 mt-0.5">
            {course.hours} hrs ·{' '}
            <span className={completedChapters === totalChapters ? 'text-emerald-500' : 'text-slate-400'}>
              {completedChapters}/{totalChapters} chapters
            </span>
            {inProgressChapters > 0 && (
              <span className="text-yellow-500/80"> · {inProgressChapters} in progress</span>
            )}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span
            className="text-sm font-bold tabular-nums"
            style={{ color: overallPct === 100 ? '#22c55e' : course.color }}
          >
            {overallPct}%
          </span>
          {expanded ? (
            <ChevronUp size={16} className="text-slate-500" />
          ) : (
            <ChevronDown size={16} className="text-slate-500" />
          )}
        </div>
      </button>

      {/* Progress bar — always visible */}
      <div className="px-4 pb-3.5">
        <ProgressBar value={overallPct} color={course.color} />
      </div>

      {/* Expanded chapter list */}
      {expanded && (
        <div className="border-t border-slate-700/40 pt-1 pb-2 space-y-0.5 bg-slate-900/20">
          {course.chapters.map((ch) => (
            <ChapterTracker
              key={ch.id}
              chapter={ch}
              stage={chapterStages[ch.id] ?? STAGES.NOT_STARTED}
              onChange={onChapterChange}
            />
          ))}

          {/* Course exam toggle */}
          <div className="mx-3 mt-2 pt-2 border-t border-slate-700/40">
            <button
              onClick={() => onExamToggle(course.id)}
              className={`flex items-center gap-2 w-full py-2 px-1 rounded-lg transition-colors ${
                examPassed
                  ? 'text-emerald-400 hover:bg-emerald-500/10'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/40'
              }`}
            >
              {examPassed ? (
                <CheckCircle2 size={17} className="text-emerald-400 shrink-0" />
              ) : (
                <Circle size={17} className="text-slate-600 shrink-0" />
              )}
              <span className="text-sm font-medium">
                Course Final Exam{examPassed ? ' — Passed' : ''}
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
