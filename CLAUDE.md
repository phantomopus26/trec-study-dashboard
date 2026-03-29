# TREC Sales Agent License — Study Dashboard

## Project Overview
This is an interactive React study dashboard for the Texas Real Estate Commission (TREC) Sales Agent License exam. The student (Val) is using Champions School of Real Estate 2025 course materials (180-hour pre-licensing program) and aims to pass the Pearson VUE exam on the first attempt.

## Tech Stack
- **Framework:** React 18 + Vite
- **Styling:** Tailwind CSS (utility classes only)
- **Storage:** localStorage (originally used Claude.ai persistent storage; migrated to localStorage for standalone use)
- **No backend required** — fully client-side SPA

## Project Structure
```
src/
  components/
    Dashboard.jsx       # Main dashboard with all six courses
    CourseCard.jsx       # Individual course progress card
    ChapterTracker.jsx   # Three-stage chapter progress tracker
    MnemonicsPanel.jsx   # Quick-reference mnemonics sidebar
    ExamCountdown.jsx    # Countdown timer to exam date
    ProgressBar.jsx      # Reusable progress bar component
  data/
    courses.js           # Course structure (chapters, key topics)
    flashcards.js        # Exam-ready flashcard content (QC'd)
    mnemonics.js         # Memory aids and mnemonics
    corrections.js       # Exam-accuracy corrections log
  styles/
    index.css            # Tailwind imports + custom dark mode vars
  App.jsx
  main.jsx
docs/
  study-guide.md         # Comprehensive study guide content
  answer-key.md          # Separate answer key (for self-testing)
  exam-info.md           # Exam structure, tips, deadlines
```

## Six Required Pre-Licensing Courses
1. **Principles of Real Estate 1** (30 hrs) — Property rights, estates, ownership, legal descriptions, contracts intro
2. **Principles of Real Estate 2** (30 hrs) — Appraisal, financing principles, property management, transfer of title, math
3. **Law of Agency** (30 hrs) — Agency relationships, fiduciary duties, TREC rules, disclosures, intermediary
4. **Law of Contracts** (30 hrs) — Contract law, elements, statute of frauds, remedies, DTPA
5. **Promulgated Contract Forms** (30 hrs) — TREC forms, addenda, case studies, paragraph-by-paragraph
6. **Real Estate Finance** (30 hrs) — Mortgage market, loan types (FHA/VA/Conv), underwriting, foreclosure

## Critical Exam-Accuracy Rules (MUST preserve)
These corrections were identified during QC and are exam-critical:

- **State exam structure:** 30 scored state questions (NOT 40)
- **Earnest money / option fee deadline:** 3 days after effective date (NOT 2nd working day)
- **Recovery Trust Account limits:** $125,000 per lawsuit / $250,000 per license number
- **Statute of Frauds:** A contract does NOT need to be in writing to be *valid* — writing is required only for *enforceability*
- **Bundle of Rights:** Four specific rights per exam prep book
- **Community Property:** Income on separate property = community property; appreciation in value is NOT
- **Intermediary:** Only a broker can serve this role; broker alone (without appointments) cannot give advice
- **Deed of Trust:** BLT mnemonic (Borrower, Lender, Trustee); trustee has two specific jobs
- **Highest and Best Use:** Must be included in appraisal flashcards
- **Sales Comparison Approach:** Requires 3–5 arm's-length sales no more than 6 months old

## Dashboard Features
- **Chapter-level progress tracking** — Three stages per chapter: Not Started → In Progress → Complete
- **Course final exam toggles** — Mark each course exam as passed
- **Overall progress percentage** — Calculated from all chapters + exams
- **Exam countdown timer** — Days remaining until scheduled exam date
- **Dark mode** — Default theme with dark background
- **Mnemonics quick-reference panel** — Collapsible sidebar with memory aids
- **LocalStorage persistence** — Progress saves across browser sessions (key: `trec-dashboard-v2`)

## Commands
```bash
npm install          # Install dependencies
npm run dev          # Start dev server (localhost:5173)
npm run build        # Production build
npm run preview      # Preview production build
```

## Style Guidelines
- Dark mode default with clean borders between elements
- Minimal texture, professional look
- Course cards should have clear visual separation
- Progress indicators use green (complete), yellow (in progress), gray (not started)
- Responsive layout for desktop and mobile

## Known Issues / TODO
- [ ] Dashboard UI needs improved texture and cleaner borders between elements
- [ ] Complete QC pass on all flashcard content
- [ ] Add quiz/self-test mode to the dashboard
- [ ] Consider adding spaced repetition scheduling
- [ ] Mobile responsive polish

## Source Materials
The six Champions School of Real Estate 2025 textbook PDFs are the authoritative source for all content. They are NOT included in this repo (copyrighted). The student has them separately.
