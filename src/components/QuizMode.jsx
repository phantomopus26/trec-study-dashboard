import { useState, useMemo, useCallback } from 'react';
import { CheckCircle, XCircle, RotateCw, Shuffle, ArrowRight, Trophy, AlertTriangle } from 'lucide-react';
import { QUIZZES } from '../data/quizzes';
import { COURSES } from '../data/courses';

const courseMap = Object.fromEntries(COURSES.map((c) => [c.id, c]));

function shuffleArray(arr) {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export default function QuizMode() {
  const [selectedCourse, setSelectedCourse] = useState('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [answers, setAnswers] = useState([]); // { questionId, selectedIndex, correctIndex, correct }
  const [isShuffled, setIsShuffled] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(0);

  const filteredQuestions = useMemo(() => {
    const base =
      selectedCourse === 'all'
        ? [...QUIZZES]
        : QUIZZES.filter((q) => q.course === selectedCourse);
    if (isShuffled) {
      return shuffleArray(base);
    }
    return base;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCourse, isShuffled, shuffleSeed]);

  const currentQuestion = filteredQuestions[currentIndex] || null;
  const course = currentQuestion ? courseMap[currentQuestion.course] : null;
  const totalQuestions = filteredQuestions.length;

  const score = useMemo(
    () => answers.filter((a) => a.correct).length,
    [answers]
  );

  const handleCourseChange = useCallback((courseId) => {
    setSelectedCourse(courseId);
    setCurrentIndex(0);
    setSelectedOption(null);
    setAnswers([]);
    setQuizFinished(false);
  }, []);

  const handleShuffle = useCallback(() => {
    setIsShuffled((s) => !s);
    setShuffleSeed((s) => s + 1);
    setCurrentIndex(0);
    setSelectedOption(null);
    setAnswers([]);
    setQuizFinished(false);
  }, []);

  const handleSelectOption = useCallback(
    (optionIndex) => {
      if (selectedOption !== null) return; // already answered
      setSelectedOption(optionIndex);
      const correct = optionIndex === currentQuestion.correctIndex;
      setAnswers((prev) => [
        ...prev,
        {
          questionId: currentQuestion.id,
          question: currentQuestion.question,
          options: currentQuestion.options,
          selectedIndex: optionIndex,
          correctIndex: currentQuestion.correctIndex,
          correct,
          course: currentQuestion.course,
        },
      ]);
    },
    [selectedOption, currentQuestion]
  );

  const handleNext = useCallback(() => {
    if (currentIndex + 1 >= totalQuestions) {
      setQuizFinished(true);
    } else {
      setCurrentIndex((i) => i + 1);
      setSelectedOption(null);
    }
  }, [currentIndex, totalQuestions]);

  const handleRestart = useCallback(() => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setAnswers([]);
    setQuizFinished(false);
    if (isShuffled) {
      setShuffleSeed((s) => s + 1);
    }
  }, [isShuffled]);

  // Empty state
  if (filteredQuestions.length === 0) {
    return (
      <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-8 text-center">
        <AlertTriangle size={32} className="text-slate-500 mx-auto mb-3" />
        <p className="text-slate-400">No quiz questions available for this course.</p>
      </div>
    );
  }

  // Summary screen
  if (quizFinished) {
    const percentage = Math.round((score / totalQuestions) * 100);
    const wrongAnswers = answers.filter((a) => !a.correct);
    const passed = percentage >= 70;

    return (
      <div className="space-y-4">
        {/* Course filter (still visible) */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => handleCourseChange('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              selectedCourse === 'all'
                ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                : 'bg-slate-800 text-slate-400 border border-slate-700 hover:border-slate-600'
            }`}
          >
            All ({QUIZZES.length})
          </button>
          {COURSES.map((c) => {
            const count = QUIZZES.filter((q) => q.course === c.id).length;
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

        {/* Results card */}
        <div className="rounded-xl border border-slate-700 bg-slate-800/60 p-8">
          <div className="text-center mb-6">
            <Trophy
              size={48}
              className={`mx-auto mb-3 ${passed ? 'text-yellow-400' : 'text-slate-500'}`}
            />
            <h2 className="text-2xl font-bold text-slate-100 mb-1">Quiz Complete</h2>
            <p className="text-slate-400 text-sm">
              {selectedCourse === 'all' ? 'All Courses' : courseMap[selectedCourse]?.shortTitle}
            </p>
          </div>

          <div className="flex items-center justify-center gap-8 mb-6">
            <div className="text-center">
              <p className="text-4xl font-bold text-slate-100">
                {score}
                <span className="text-slate-500 text-2xl">/{totalQuestions}</span>
              </p>
              <p className="text-sm text-slate-400 mt-1">Correct</p>
            </div>
            <div className="text-center">
              <p
                className={`text-4xl font-bold ${
                  passed ? 'text-emerald-400' : 'text-red-400'
                }`}
              >
                {percentage}%
              </p>
              <p className="text-sm text-slate-400 mt-1">
                {passed ? 'Passing' : 'Needs Work'}
              </p>
            </div>
          </div>

          {/* Restart / Shuffle buttons */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <button
              onClick={handleRestart}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-blue-500/20 text-blue-400 border border-blue-500/30 hover:bg-blue-500/30 transition-colors"
            >
              <RotateCw size={16} />
              Restart Quiz
            </button>
            <button
              onClick={handleShuffle}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-slate-700/50 text-slate-300 border border-slate-600 hover:bg-slate-700 transition-colors"
            >
              <Shuffle size={16} />
              Shuffle & Restart
            </button>
          </div>

          {/* Wrong answers review */}
          {wrongAnswers.length > 0 && (
            <div className="border-t border-slate-700 pt-6">
              <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2">
                <XCircle size={16} className="text-red-400" />
                Missed Questions ({wrongAnswers.length})
              </h3>
              <div className="space-y-4">
                {wrongAnswers.map((a, idx) => {
                  const qCourse = courseMap[a.course];
                  return (
                    <div
                      key={idx}
                      className="rounded-lg border border-slate-700 bg-slate-800/40 p-4"
                    >
                      <div className="flex items-start gap-2 mb-3">
                        {qCourse && (
                          <span
                            className="text-xs font-medium px-2 py-0.5 rounded-full shrink-0"
                            style={{
                              color: qCourse.color,
                              backgroundColor: `${qCourse.color}15`,
                            }}
                          >
                            {qCourse.shortTitle}
                          </span>
                        )}
                        <p className="text-sm text-slate-200">{a.question}</p>
                      </div>
                      <div className="space-y-1 ml-1">
                        <p className="text-sm text-red-400 flex items-center gap-2">
                          <XCircle size={14} className="shrink-0" />
                          <span>
                            Your answer: {a.options[a.selectedIndex]}
                          </span>
                        </p>
                        <p className="text-sm text-emerald-400 flex items-center gap-2">
                          <CheckCircle size={14} className="shrink-0" />
                          <span>
                            Correct answer: {a.options[a.correctIndex]}
                          </span>
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Quiz question screen
  return (
    <div className="space-y-4">
      {/* Score and progress hint */}
      <p className="text-xs text-slate-500 text-center">
        Score: {score}/{answers.length} correct
        {selectedOption !== null ? ' · Click Next to continue' : ' · Select an answer'}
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
          All ({QUIZZES.length})
        </button>
        {COURSES.map((c) => {
          const count = QUIZZES.filter((q) => q.course === c.id).length;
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

      {/* Question card */}
      <div className="rounded-xl border border-slate-700 bg-slate-800/60 p-6">
        {/* Course badge and question number */}
        <div className="flex items-center justify-between mb-4">
          {course && (
            <span
              className="text-xs font-medium px-2 py-0.5 rounded-full"
              style={{
                color: course.color,
                backgroundColor: `${course.color}15`,
              }}
            >
              {course.shortTitle}
            </span>
          )}
          <span className="text-xs text-slate-500">
            Question {currentIndex + 1} of {totalQuestions}
          </span>
        </div>

        {/* Question text */}
        <h3 className="text-lg font-semibold text-slate-100 leading-relaxed mb-6">
          {currentQuestion.question}
        </h3>

        {/* Option cards */}
        <div className="space-y-3">
          {currentQuestion.options.map((option, idx) => {
            const isSelected = selectedOption === idx;
            const isCorrect = idx === currentQuestion.correctIndex;
            const answered = selectedOption !== null;

            let borderColor = 'border-slate-700';
            let bgColor = 'bg-slate-800/40';
            let textColor = 'text-slate-200';
            let hoverClasses = 'hover:border-slate-500 hover:bg-slate-700/50 cursor-pointer';

            if (answered) {
              hoverClasses = 'cursor-default';
              if (isCorrect) {
                borderColor = 'border-emerald-500/50';
                bgColor = 'bg-emerald-500/10';
                textColor = 'text-emerald-300';
              } else if (isSelected && !isCorrect) {
                borderColor = 'border-red-500/50';
                bgColor = 'bg-red-500/10';
                textColor = 'text-red-300';
              } else {
                textColor = 'text-slate-500';
              }
            }

            return (
              <button
                key={idx}
                onClick={() => handleSelectOption(idx)}
                disabled={answered}
                className={`w-full text-left rounded-lg border ${borderColor} ${bgColor} ${textColor} ${hoverClasses} p-4 transition-all duration-200 flex items-center gap-3`}
              >
                <span
                  className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border ${
                    answered && isCorrect
                      ? 'border-emerald-500/50 text-emerald-400 bg-emerald-500/20'
                      : answered && isSelected && !isCorrect
                      ? 'border-red-500/50 text-red-400 bg-red-500/20'
                      : 'border-slate-600 text-slate-400 bg-slate-700/50'
                  }`}
                >
                  {answered && isCorrect ? (
                    <CheckCircle size={16} />
                  ) : answered && isSelected && !isCorrect ? (
                    <XCircle size={16} />
                  ) : (
                    String.fromCharCode(65 + idx)
                  )}
                </span>
                <span className="text-sm leading-relaxed">{option}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm text-slate-400 tabular-nums font-medium">
            {currentIndex + 1} of {totalQuestions}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleShuffle}
            className={`p-2 rounded-lg transition-colors ${
              isShuffled
                ? 'text-yellow-400 bg-yellow-500/10 border border-yellow-500/20'
                : 'text-slate-500 hover:text-slate-300 hover:bg-slate-700/50'
            }`}
            title={isShuffled ? 'Unshuffle' : 'Shuffle questions'}
          >
            <Shuffle size={16} />
          </button>
          <button
            onClick={handleRestart}
            className="p-2 rounded-lg text-slate-500 hover:text-slate-300 hover:bg-slate-700/50 transition-colors"
            title="Restart quiz"
          >
            <RotateCw size={16} />
          </button>
        </div>

        <button
          onClick={handleNext}
          disabled={selectedOption === null}
          className="flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-30 disabled:cursor-not-allowed bg-blue-500/20 text-blue-400 border border-blue-500/30 hover:bg-blue-500/30"
        >
          {currentIndex + 1 >= totalQuestions ? 'Finish' : 'Next'}
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
