import { useState } from 'react';
import { Brain, ChevronDown, ChevronRight } from 'lucide-react';
import { MNEMONICS } from '../data/mnemonics';
import { COURSES } from '../data/courses';

const courseMap = Object.fromEntries(COURSES.map((c) => [c.id, c]));

function MnemonicCard({ item }) {
  const [open, setOpen] = useState(false);
  const course = courseMap[item.course];

  return (
    <div className="rounded-lg border border-slate-700/50 bg-slate-800/30 overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-2 px-3 py-2.5 hover:bg-slate-700/30 transition-colors text-left"
      >
        {open ? (
          <ChevronDown size={14} className="text-slate-500 shrink-0" />
        ) : (
          <ChevronRight size={14} className="text-slate-500 shrink-0" />
        )}
        <span className="font-mono font-bold text-sm text-yellow-400">{item.mnemonic}</span>
        <span className="text-xs text-slate-400 flex-1 truncate">— {item.meaning}</span>
      </button>

      {open && (
        <div className="px-3 pb-3 space-y-1">
          {item.breakdown.map((b, i) => (
            <div key={i} className="flex items-center gap-2 text-xs">
              <span className="font-mono font-bold text-yellow-400 w-4 text-center">{b.letter}</span>
              <span className="text-slate-300">{b.word}</span>
            </div>
          ))}
          {course && (
            <div className="mt-2 text-xs px-1">
              <span
                className="inline-block px-2 py-0.5 rounded-full"
                style={{
                  color: course.color,
                  backgroundColor: `${course.color}15`,
                }}
              >
                {course.shortTitle}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function MnemonicsPanel() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="rounded-xl border border-slate-700 bg-slate-800/50 overflow-hidden">
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="w-full flex items-center gap-2 p-4 hover:bg-slate-700/30 transition-colors"
      >
        <Brain size={18} className="text-yellow-400" />
        <h3 className="text-sm font-medium text-slate-300 uppercase tracking-wide flex-1 text-left">
          Mnemonics
        </h3>
        <span className="text-xs text-slate-500">{collapsed ? 'Show' : 'Hide'}</span>
      </button>

      {!collapsed && (
        <div className="px-3 pb-3 space-y-2">
          {MNEMONICS.map((m) => (
            <MnemonicCard key={m.id} item={m} />
          ))}
        </div>
      )}
    </div>
  );
}
