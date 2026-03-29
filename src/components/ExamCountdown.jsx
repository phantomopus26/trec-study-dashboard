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
      setDaysLeft(Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24))));
    };
    calc();
    const interval = setInterval(calc, 60000);
    return () => clearInterval(interval);
  }, [examDate]);

  const urgencyColor =
    daysLeft === null
      ? 'text-slate-400'
      : daysLeft <= 7
        ? 'text-red-400'
        : daysLeft <= 21
          ? 'text-yellow-400'
          : 'text-emerald-400';

  return (
    <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-5">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-slate-400 uppercase tracking-wide flex items-center gap-2">
          <Calendar size={16} />
          Exam Countdown
        </h3>
        <button
          onClick={() => setEditing(!editing)}
          className="text-xs text-blue-400 hover:text-blue-300 transition-colors"
        >
          {editing ? 'Done' : 'Set Date'}
        </button>
      </div>

      {editing && (
        <input
          type="date"
          value={examDate || ''}
          onChange={(e) => onExamDateChange(e.target.value || null)}
          className="mb-3 w-full rounded-lg bg-slate-700 border border-slate-600 px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-blue-500"
        />
      )}

      {daysLeft !== null ? (
        <div className="text-center">
          <span className={`text-4xl font-bold tabular-nums ${urgencyColor}`}>
            {daysLeft}
          </span>
          <p className="text-sm text-slate-400 mt-1">
            {daysLeft === 0 ? 'Exam day!' : daysLeft === 1 ? 'day remaining' : 'days remaining'}
          </p>
        </div>
      ) : (
        <p className="text-center text-sm text-slate-500">
          No exam date set
        </p>
      )}
    </div>
  );
}
