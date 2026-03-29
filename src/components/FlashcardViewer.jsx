import { useState, useMemo, useCallback } from 'react';
import { ChevronLeft, ChevronRight, RotateCw, Shuffle, BookOpen } from 'lucide-react';
import { FLASHCARDS } from '../data/flashcards';
import { COURSES } from '../data/courses';

const courseMap = Object.fromEntries(COURSES.map((c) => [c.id, c]));

export default function FlashcardViewer() {
  const [selectedCourse, setSelectedCourse] = useState('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [shuffled, setShuffled] = useState(false);

  const filteredCards = useMemo(() => {
    const cards =
      selectedCourse === 'all'
        ? [...FLASHCARDS]
        : FLASHCARDS.filter((fc) => fc.course === selectedCourse);
    if (shuffled) {
      // Fisher-Yates shuffle (creates new array)
      const arr = [...cards];
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    }
    return cards;
  }, [selectedCourse, shuffled]);

  const card = filteredCards[currentIndex] || null;
  const course = card ? courseMap[card.course] : null;

  const goTo = useCallback(
    (idx) => {
      setFlipped(false);
      setCurrentIndex(Math.max(0, Math.min(idx, filteredCards.length - 1)));
    },
    [filteredCards.length]
  );

  const prev = () => goTo(currentIndex - 1);
  const next = () => goTo(currentIndex + 1);

  const handleShuffle = () => {
    setShuffled((s) => !s);
    setCurrentIndex(0);
    setFlipped(false);
  };

  // Reset index when course changes
  const handleCourseChange = (courseId) => {
    setSelectedCourse(courseId);
    setCurrentIndex(0);
    setFlipped(false);
  };

  if (!card) {
    return (
      <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-8 text-center">
        <BookOpen size={32} className="text-slate-500 mx-auto mb-3" />
        <p className="text-slate-400">No flashcards available for this course.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Course filter */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => handleCourseChange('all')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
            selectedCourse === 'all'
              ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
              : 'bg-slate-800 text-slate-400 border border-slate-700 hover:border-slate-600'
          }`}
        >
          All ({FLASHCARDS.length})
        </button>
        {COURSES.map((c) => {
          const count = FLASHCARDS.filter((fc) => fc.course === c.id).length;
          if (count === 0) return null;
          return (
            <button
              key={c.id}
              onClick={() => handleCourseChange(c.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                selectedCourse === c.id
                  ? 'border'
                  : 'bg-slate-800 text-slate-400 border border-slate-700 hover:border-slate-600'
              }`}
              style={
                selectedCourse === c.id
                  ? {
                      backgroundColor: `${c.color}20`,
                      color: c.color,
                      borderColor: `${c.color}40`,
                    }
                  : undefined
              }
            >
              {c.shortTitle} ({count})
            </button>
          );
        })}
      </div>

      {/* Flashcard */}
      <div
        onClick={() => setFlipped(!flipped)}
        className="relative cursor-pointer rounded-xl border border-slate-700 bg-slate-800/50 min-h-[280px] flex flex-col justify-center p-8 hover:border-slate-600 transition-all duration-200 select-none"
      >
        {/* Course badge */}
        {course && (
          <span
            className="absolute top-4 left-4 text-xs font-medium px-2 py-0.5 rounded-full"
            style={{
              color: course.color,
              backgroundColor: `${course.color}15`,
            }}
          >
            {course.shortTitle}
          </span>
        )}

        {/* Flip indicator */}
        <span className="absolute top-4 right-4 text-xs text-slate-500">
          {flipped ? 'Answer' : 'Question'} · Click to flip
        </span>

        {/* Card content */}
        <div className="text-center max-w-2xl mx-auto">
          {!flipped ? (
            <h3 className="text-lg font-semibold text-slate-100 leading-relaxed">
              {card.front}
            </h3>
          ) : (
            <div className="space-y-3">
              <p className="text-base text-slate-200 leading-relaxed whitespace-pre-line">
                {card.back}
              </p>
              {card.examTip && (
                <div className="mt-4 px-4 py-2 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                  <p className="text-sm text-yellow-400">
                    <strong>Exam Tip:</strong> {card.examTip}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <button
          onClick={prev}
          disabled={currentIndex === 0}
          className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm text-slate-400 hover:text-slate-200 hover:bg-slate-700/50 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <ChevronLeft size={16} />
          Previous
        </button>

        <div className="flex items-center gap-3">
          <span className="text-sm text-slate-400 tabular-nums">
            {currentIndex + 1} / {filteredCards.length}
          </span>
          <button
            onClick={handleShuffle}
            className={`p-2 rounded-lg transition-colors ${
              shuffled
                ? 'text-yellow-400 bg-yellow-500/10'
                : 'text-slate-500 hover:text-slate-300 hover:bg-slate-700/50'
            }`}
            title={shuffled ? 'Unshuffle' : 'Shuffle'}
          >
            <Shuffle size={16} />
          </button>
          <button
            onClick={() => setFlipped(!flipped)}
            className="p-2 rounded-lg text-slate-500 hover:text-slate-300 hover:bg-slate-700/50 transition-colors"
            title="Flip card"
          >
            <RotateCw size={16} />
          </button>
        </div>

        <button
          onClick={next}
          disabled={currentIndex >= filteredCards.length - 1}
          className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm text-slate-400 hover:text-slate-200 hover:bg-slate-700/50 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
        >
          Next
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
