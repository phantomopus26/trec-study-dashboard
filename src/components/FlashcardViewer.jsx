import { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, RotateCw, Shuffle, BookOpen } from 'lucide-react';
import { FLASHCARDS } from '../data/flashcards';
import { COURSES } from '../data/courses';

const courseMap = Object.fromEntries(COURSES.map((c) => [c.id, c]));

export default function FlashcardViewer() {
  const [selectedCourse, setSelectedCourse] = useState('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [shuffled, setShuffled] = useState(false);
  const cardRef = useRef(null);

  // Build (optionally shuffled) card list
  const filteredCards = useMemo(() => {
    const base =
      selectedCourse === 'all'
        ? [...FLASHCARDS]
        : FLASHCARDS.filter((fc) => fc.course === selectedCourse);
    if (shuffled) {
      const arr = [...base];
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    }
    return base;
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

  const handleCourseChange = (courseId) => {
    setSelectedCourse(courseId);
    setCurrentIndex(0);
    setFlipped(false);
  };

  // Keyboard shortcuts: Space = flip, ArrowLeft = prev, ArrowRight = next
  // Use refs so the listener registers once and never re-attaches on card change
  const indexRef = useRef(currentIndex);
  indexRef.current = currentIndex;
  const lengthRef = useRef(filteredCards.length);
  lengthRef.current = filteredCards.length;

  useEffect(() => {
    const handleKey = (e) => {
      // Ignore if focus is on an input/button to avoid double-firing
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
      if (e.key === ' ' || e.code === 'Space') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setFlipped(false);
        setCurrentIndex((prev) => Math.max(0, prev - 1));
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setFlipped(false);
        setCurrentIndex((prev) => Math.min(prev + 1, lengthRef.current - 1));
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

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
      {/* Keyboard hint */}
      <p className="text-xs text-slate-500 text-center">
        Space to flip · ← → to navigate
      </p>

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

      {/* Flip card — 3D CSS animation */}
      <div
        ref={cardRef}
        role="button"
        tabIndex={0}
        onClick={() => setFlipped((f) => !f)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setFlipped((f) => !f);
          }
        }}
        className="flip-card cursor-pointer select-none"
        style={{ minHeight: '280px' }}
      >
        <div className={`flip-card-inner${flipped ? ' is-flipped' : ''}`} style={{ minHeight: '280px' }}>
          {/* Front */}
          <div className="flip-card-front rounded-xl border border-slate-700 bg-slate-800/60 flex flex-col justify-center p-8 hover:border-slate-600 transition-colors">
            {course && (
              <span
                className="absolute top-4 left-4 text-xs font-medium px-2 py-0.5 rounded-full"
                style={{
                  color: course.color,
                  backgroundColor: `${course.color}15`,
                  position: 'absolute',
                }}
              >
                {course.shortTitle}
              </span>
            )}
            <span className="absolute top-4 right-4 text-xs text-slate-500" style={{ position: 'absolute' }}>
              Question · click or space to flip
            </span>
            <h3 className="text-lg font-semibold text-slate-100 leading-relaxed text-center max-w-2xl mx-auto">
              {card.front}
            </h3>
          </div>

          {/* Back */}
          <div className="flip-card-back rounded-xl border border-blue-500/30 bg-slate-800/70 flex flex-col justify-center p-8">
            {course && (
              <span
                className="text-xs font-medium px-2 py-0.5 rounded-full mb-4 self-start"
                style={{
                  color: course.color,
                  backgroundColor: `${course.color}15`,
                }}
              >
                {course.shortTitle}
              </span>
            )}
            <span
              className="text-xs text-blue-400 self-end mb-2"
              style={{ position: 'absolute', top: '1rem', right: '1rem' }}
            >
              Answer · click or space to flip
            </span>
            <div className="space-y-3 max-w-2xl mx-auto w-full">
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
          </div>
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
          <span className="text-sm text-slate-400 tabular-nums font-medium">
            {currentIndex + 1} of {filteredCards.length}
          </span>
          <button
            onClick={handleShuffle}
            className={`p-2 rounded-lg transition-colors ${
              shuffled
                ? 'text-yellow-400 bg-yellow-500/10 border border-yellow-500/20'
                : 'text-slate-500 hover:text-slate-300 hover:bg-slate-700/50'
            }`}
            title={shuffled ? 'Unshuffle' : 'Shuffle cards'}
          >
            <Shuffle size={16} />
          </button>
          <button
            onClick={() => setFlipped((f) => !f)}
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
