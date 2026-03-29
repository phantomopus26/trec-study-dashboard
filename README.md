# TREC Sales Agent License — Study Dashboard

Interactive study tracker for the Texas Real Estate Commission (TREC) Sales Agent License exam. Built for use with [Claude Code](https://docs.anthropic.com/en/docs/claude-code).

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## What's Inside

| Path | Description |
|------|-------------|
| `CLAUDE.md` | Project context for Claude Code (read this first) |
| `src/components/` | React dashboard UI components |
| `src/data/courses.js` | Six course structures with chapters |
| `src/data/flashcards.js` | QC'd exam flashcards |
| `src/data/mnemonics.js` | Memory aids (OLD CAR, BLT, PETE, etc.) |
| `src/data/corrections.js` | Exam-accuracy corrections log |
| `docs/study-guide.md` | Comprehensive content summary |
| `docs/answer-key.md` | Self-test answers (kept separate) |
| `docs/exam-info.md` | Exam structure, deadlines, tips |

## Using with Claude Code

This repo includes a `CLAUDE.md` file that gives Claude Code full context on the project — course structure, exam-accuracy rules, known issues, and architectural decisions. Open the repo in Claude Code and it will pick up the context automatically.

Example tasks you can ask Claude Code:
- "Add a flashcard quiz mode to the dashboard"
- "Fix the spacing between course cards"
- "Add more flashcards for the Real Estate Finance course"
- "Implement spaced repetition for the flashcards"

## Tech Stack

- React 18 + Vite
- Tailwind CSS
- localStorage for progress persistence
- Zero backend — fully client-side

## Course Coverage

1. Principles of Real Estate 1 (30 hrs)
2. Principles of Real Estate 2 (30 hrs)
3. Law of Agency (30 hrs)
4. Law of Contracts (30 hrs)
5. Promulgated Contract Forms (30 hrs)
6. Real Estate Finance (30 hrs)

Source: Champions School of Real Estate 2025 (180-hour pre-licensing program)

## License

Private — personal study use only.
