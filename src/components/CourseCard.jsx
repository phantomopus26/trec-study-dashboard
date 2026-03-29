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

  return (
    <div
      className="rounded-xl border border-slate-700/80 bg-slate-800/40 overflow-hidden transition-all duration-200"
      style={{ borderLeftWidth: 3, borderLeftColor: course.color }}
    >
      {/* Header */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-4 p-4 hover:bg-slate-700/30 transition-colors"
      >
        <div className="flex-1 text-left">
          <h3 className="font-semibold text-slate-100">{course.title}</h3>
          <p className="text-xs text-slate-400 mt-0.5">
            {course.hours} hrs · {completedChapters}/{totalChapters} chapters
            {inProgressChapters > 0 && ` · ${inProgressChapters} in progress`}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="text-sm font-medium tabular-nums" style={{ color: course.color }}>
            {overallPct}%
          </span>
          {expanded ? (
            <ChevronUp size={18} className="text-slate-400" />
          ) : (
            <ChevronDown size={18} className="text-slate-400" />
          )}
        </div>
      </button>

      {/* Progress bar (always visible) */}
      <div className="px-4 pb-3">
        <ProgressBar value={overallPct} color={course.color} />
      </div>

      {/* Expanded chapter list */}
      {expanded && (
        <div className="border-t border-slate-700/50 px-2 py-2 space-y-0.5">
          {course.chapters.map((ch) => (
            <ChapterTracker
              key={ch.id}
              chapter={ch}
              stage={chapterStages[ch.id] ?? STAGES.NOT_STARTED}
              onChange={onChapterChange}
            />
          ))}

          {/* Course exam toggle */}
          <div className="border-t border-slate-700/30 mt-2 pt-2 px-3">
            <button
              onClick={() => onExamToggle(course.id)}
              className="flex items-center gap-2 w-full py-2 hover:text-emerald-400 transition-colors"
            >
              {examPassed ? (
                <CheckCircle2 size={18} className="text-emerald-400" />
              ) : (
                <Circle size={18} className="text-slate-500" />
              )}
              <span className={`text-sm font-medium ${examPassed ? 'text-emerald-400' : 'text-slate-400'}`}>
                Course Final Exam {examPassed ? '— Passed' : ''}
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
