import { useState } from 'react';
import { Brain, ChevronDown, ChevronRight } from 'lucide-react';
import { MNEMONICS } from '../data/mnemonics';
import { COURSES } from '../data/courses';

const courseMap = Object.fromEntries(COURSES.map((c) => [c.id, c]));

function MnemonicCard({ item }) {
  const [open, setOpen] = useState(false);
  const course = courseMap[item.course];

  return (
    <div className={`rounded-lg border overflow-hidden transition-colors ${open ? 'border-slate-600/60 bg-slate-800/50' : 'border-slate-700/40 bg-slate-800/25 hover:border-slate-600/50'}`}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-2 px-3 py-2.5 text-left"
      >
        {open ? (
          <ChevronDown size={13} className="text-slate-500 shrink-0" />
        ) : (
          <ChevronRight size={13} className="text-slate-500 shrink-0" />
        )}
        <span className="font-mono font-bold text-sm text-yellow-400">{item.mnemonic}</span>
        <span className="text-xs text-slate-400 flex-1 truncate ml-1">— {item.meaning}</span>
      </button>

      {open && (
        <div className="px-3 pb-3 pt-0.5 space-y-1.5 border-t border-slate-700/40">
          {item.breakdown.map((b, i) => (
            <div key={i} className="flex items-start gap-2.5 text-xs">
              <span className="font-mono font-bold text-yellow-400 w-4 text-center shrink-0 mt-px">{b.letter}</span>
              <span className="text-slate-300 leading-relaxed">{b.word}</span>
            </div>
          ))}
          {course && (
            <div className="mt-2.5">
              <span
                className="inline-block text-xs px-2 py-0.5 rounded-full"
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
    <div className="rounded-xl border border-slate-700/60 bg-slate-800/40 overflow-hidden shadow-md shadow-black/20">
      <button
        onClick={() => setCollapsed(!collapsed)}
        aria-expanded={!collapsed}
        className="w-full flex items-center gap-2.5 px-4 py-3.5 hover:bg-slate-700/25 transition-colors"
      >
        <Brain size={16} className="text-yellow-400 shrink-0" />
        <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest flex-1 text-left">
          Mnemonics
        </h3>
        <span className="text-xs text-slate-600">{collapsed ? 'Show' : 'Hide'}</span>
      </button>

      {!collapsed && (
        <div className="px-3 pb-3 space-y-1.5 border-t border-slate-700/40">
          <div className="pt-2">
            {MNEMONICS.map((m) => (
              <div key={m.id} className="mb-1.5">
                <MnemonicCard item={m} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
