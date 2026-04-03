import { STAGES, STAGE_LABELS, STAGE_COLORS } from '../data/courses';

export default function ChapterTracker({ chapter, stage, onChange }) {
  const nextStage = () => {
    const next = (stage + 1) % 3;
    onChange(chapter.id, next);
  };

  return (
    <button
      onClick={nextStage}
      aria-label={`${chapter.title} — ${STAGE_LABELS[stage]}. Click to advance stage`}
      className="flex items-center gap-3 w-full text-left px-3 py-2 rounded-lg hover:bg-slate-700/40 transition-colors group"
      title="Click to advance stage"
    >
      {/* Stage dots */}
      <div className="flex gap-1 shrink-0">
        {[0, 1, 2].map((s) => (
          <div
            key={s}
            className="w-2 h-2 rounded-full transition-all duration-200"
            style={{
              backgroundColor: s <= stage ? STAGE_COLORS[stage] : '#1e293b',
              boxShadow: s === stage ? `0 0 4px ${STAGE_COLORS[stage]}60` : 'none',
              border: `1px solid ${s <= stage ? STAGE_COLORS[stage] : '#334155'}`,
            }}
          />
        ))}
      </div>

      {/* Chapter title */}
      <span
        className="text-sm text-slate-400 group-hover:text-slate-200 transition-colors flex-1 truncate leading-snug"
        style={stage === STAGES.COMPLETE ? { color: '#94a3b8' } : undefined}
      >
        {chapter.title}
      </span>

      {/* Stage badge */}
      <span
        className="text-xs font-medium shrink-0 px-2 py-0.5 rounded-full"
        style={{
          color: STAGE_COLORS[stage],
          backgroundColor: `${STAGE_COLORS[stage]}18`,
        }}
      >
        {STAGE_LABELS[stage]}
      </span>
    </button>
  );
}
