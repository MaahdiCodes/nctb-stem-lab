# NCTB Interactive STEM Learning Platform (Classes 5–10)

Playful, motion-rich, 100% offline-ready Bangla interactive lessons for **NCTB Classes 5–10** (Chemistry, Physics, Math, and Science).

## Completed Chapters
- **Class 9–10 Chemistry · Chapter 1 (`রসায়নের ধারণা`)** — 8 interactive lessons + chapter hub (`Class-9-10/Chemistry/Chap-01/`)
- **Class 9–10 Chemistry · Chapter 10 (`খনিজ সম্পদ: ধাতু ও অধাতু`)** — 13 interactive lessons + chapter hub (`Class-9-10/Chemistry/Chap-10/`)

## Repository Layout

```text
Platform/                               # Unified Git repo (MaahdiCodes/nctb-stem-lab)
├── index.html                          # Master hub linking Classes 5–10 → Subjects → Chapters
├── DESIGN_GUIDE.md                     # Typography, motion, SVG banding & pedagogy standards
├── core/                               # Shared engine (common.css, motion.js, common.js)
├── Class-5/ ... Class-8/               # Science & Math folders ready for upcoming books
└── Class-9-10/
    ├── Chemistry/
    │   ├── Basics/                     # Shared chemistry foundations
    │   ├── Chap-01/                    # রসায়নের ধারণা (built via node build.mjs)
    │   └── Chap-10/                    # খনিজ সম্পদ: ধাতু ও অধাতু (built via node build.mjs)
    ├── Physics/
    └── Math/
```

> Raw NCTB textbook PDFs live outside this repository in `../Source-Docs/`.

## Rebuilding a Chapter (Self-Contained Offline HTML)

```powershell
cd Class-9-10\Chemistry\Chap-01
node build.mjs
```

Every built `.html` file inlines `core/` CSS & JS so students can open and study any lesson completely offline on mobile or desktop.
