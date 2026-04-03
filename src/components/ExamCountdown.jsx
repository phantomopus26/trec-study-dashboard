import { useState, useEffect } from 'react';
import { Calendar } from 'lucide-react';

export default function ExamCountdown({ examDate, onExamDateChange }) {
  const [daysLeft, setDaysLeft] = useState(null);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    if (!examDate) {
      setDaysLeft(null);
      return;
    }
    const calc = () => {
      const diff = new Date(examDate) - new Date();
      setDaysLeft(Math.ceil(diff / (1000 * 60 * 60 * 24)));
    };
    calc();
    const interval = setInterval(calc, 60000);
    return () => clearInterval(interval);
  }, [examDate]);

  const urgencyColor =
    daysLeft === null
      ? 'text-slate-500'
      : daysLeft <= 7
        ? 'text-red-400'
        : daysLeft <= 21
          ? 'text-yellow-400'
          : 'text-emerald-400';

  const urgencyBg =
    daysLeft === null
      ? ''
      : daysLeft <= 7
        ? 'bg-red-500/5 border-red-700/30'
        : daysLeft <= 21
          ? 'bg-yellow-500/5 border-yellow-700/30'
          : 'bg-emerald-500/5 border-emerald-700/30';

  return (
    <div className={`rounded-xl border bg-slate-800/40 p-5 shadow-md shadow-black/20 ${urgencyBg || 'border-slate-700/60'}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest flex items-center gap-2">
          <Calendar size={14} className="text-slate-500" />
          Exam Countdown
        </h3>
        <button
          onClick={() => setEditing(!editing)}
          className="text-xs text-blue-400 hover:text-blue-300 transition-colors px-2 py-0.5 rounded hover:bg-blue-500/10"
        >
          {editing ? 'Done' : 'Set Date'}
        </button>
      </div>

      {editing && (
        <input
          type="date"
          value={examDate || ''}
          onChange={(e) => onExamDateChange(e.target.value || null)}
          className="mb-4 w-full rounded-lg bg-slate-700/60 border border-slate-600/60 px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30"
        />
      )}

      {daysLeft !== null ? (
        <div className="text-center py-2">
          <span className={`text-5xl font-bold tabular-nums ${urgencyColor}`}>
            {daysLeft < 0 ? '—' : daysLeft}
          </span>
          <p className="text-sm text-slate-500 mt-2">
            {daysLeft < 0
              ? 'Exam date has passed'
              : daysLeft === 0
                ? 'Exam day — good luck!'
                : daysLeft === 1
                  ? 'day remaining'
                  : 'days remaining'}
          </p>
        </div>
      ) : (
        <p className="text-center text-sm text-slate-600 py-4">
          No exam date set
        </p>
      )}
    </div>
  );
}
