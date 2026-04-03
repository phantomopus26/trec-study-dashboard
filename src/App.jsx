import { useState, useEffect, useCallback } from 'react';
import { COURSES, STAGES } from './data/courses';
import { loadState, saveState } from './storage';
import Dashboard from './components/Dashboard';

function buildInitialState() {
  const chapters = {};
  const exams = {};
  COURSES.forEach((course) => {
    exams[course.id] = false;
    course.chapters.forEach((ch) => {
      chapters[ch.id] = STAGES.NOT_STARTED;
    });
  });
  return { chapters, exams, examDate: null };
}

export default function App() {
  const [state, setState] = useState(() => {
    const saved = loadState();
    if (saved && saved.chapters) {
      // Merge saved state with current course data: keep progress for matching
      // IDs, initialize new/missing ones to defaults
      const fresh = buildInitialState();
      return {
        ...saved,
        chapters: { ...fresh.chapters, ...Object.fromEntries(
          Object.entries(saved.chapters).filter(([id]) => id in fresh.chapters)
        ) },
        exams: { ...fresh.exams, ...Object.fromEntries(
          Object.entries(saved.exams).filter(([id]) => id in fresh.exams)
        ) },
      };
    }
    return buildInitialState();
  });

  // Persist on every state change
  useEffect(() => {
    saveState(state);
  }, [state]);

  const setChapterStage = useCallback((chapterId, stage) => {
    setState((prev) => ({
      ...prev,
      chapters: { ...prev.chapters, [chapterId]: stage },
    }));
  }, []);

  const toggleExam = useCallback((courseId) => {
    setState((prev) => ({
      ...prev,
      exams: { ...prev.exams, [courseId]: !prev.exams[courseId] },
    }));
  }, []);

  const setExamDate = useCallback((dateStr) => {
    setState((prev) => ({ ...prev, examDate: dateStr }));
  }, []);

  const resetAll = useCallback(() => {
    const fresh = buildInitialState();
    setState(fresh);
  }, []);

  return (
    <Dashboard
      state={state}
      courses={COURSES}
      onChapterChange={setChapterStage}
      onExamToggle={toggleExam}
      onExamDateChange={setExamDate}
      onReset={resetAll}
    />
  );
}
