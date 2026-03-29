import { STAGES, STAGE_LABELS, STAGE_COLORS } from '../data/courses';

export default function ChapterTracker({ chapter, stage, onChange }) {
  const nextStage = () => {
    const next = (stage + 1) % 3;
    onChange(chapter.id, next);
  };

  return (
    <button
      onClick={nextStage}
      className="flex items-center gap-3 w-full text-left px-3 py-2 rounded-lg hover:bg-slate-700/50 transition-colors group"
    >
      {/* Stage indicator dots */}
      <div className="flex gap-1 shrink-0">
        {[0, 1, 2].map((s) => (
          <div
            key={s}
            className="w-2.5 h-2.5 rounded-full transition-colors duration-300"
            style={{
              backgroundColor: s <= stage ? STAGE_COLORS[stage] : '#334155',
            }}
          />
        ))}
      </div>

      {/* Chapter title */}
      <span className="text-sm text-slate-300 group-hover:text-slate-100 transition-colors flex-1 truncate">
        {chapter.title}
      </span>

      {/* Stage label */}
      <span
        className="text-xs font-medium shrink-0 px-2 py-0.5 rounded-full"
        style={{
          color: STAGE_COLORS[stage],
          backgroundColor: `${STAGE_COLORS[stage]}15`,
        }}
      >
        {STAGE_LABELS[stage]}
      </span>
    </button>
  );
}
