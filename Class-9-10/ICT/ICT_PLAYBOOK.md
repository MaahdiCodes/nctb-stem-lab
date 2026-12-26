# Class 9–10 ICT (`তথ্য ও যোগাযোগ প্রযুক্তি`) — Complete 6-Chapter Master Playbook

This playbook enables **any new chat or session** to build Class 9–10 ICT chapters autonomously directly to the **Playful STEM 2.0 Standard**.

---

## 1. Source Textbook & Page Offset
- **PDF Path (outside git):** `Source-Docs/Class-9-10/Secondary (BV)-2026_Class 9-10_ICT_compressed.pdf` (140 total PDF pages, image-based — render with `pymupdf` at `dpi=120`, inspect with `read_file`).
- **Exact Page Offset:** `pdf_idx = textbook_page + 4`
  - Example: Chapter 1 textbook pages `1..14` → `pdf_idx 5..18`.

---

## 2. Complete 6-Chapter ICT Master Blueprint

| # | Status | Folder & Prefix | Bangla Title | Textbook Pages | Accent Color | Planned Interactive Labs & Core Coverage |
|---|---|---|---|---|---|---|
| **1** | ✅ Live | `Chap-01`<br>`nctb:c9-10:ict:ch01:` | তথ্য ও যোগাযোগ প্রযুক্তি ও আমাদের বাংলাদেশ | 1–14 | `#0284c7` | 4 lessons (19★): Interactive ICT Pioneers Timeline & Qubit Lab, Digital Bangladesh E-Services Dashboard (E-Purji, E-MTS, E-Porcha, Telemedicine, E-Ticketing), E-Commerce COD + Social Media + ITU IDI/UN EGDI & Bangladesh Satellite-1 Lab; all 6 official MCQs & 7 Short Qs. |
| **2** | ✅ Live | `Chap-02`<br>`nctb:c9-10:ict:ch02:` | কম্পিউটার রক্ষণাবেক্ষণ ও সাইবার নিরাপত্তা | 15–41 | `#dc2626` | 5 lessons (24★): PC Maintenance & regedit Lab, Cyber Shield + Password Strength + 2FA OTP Simulator, Digital Balance & Copyright/RTI 2009 Lab, Hardware Troubleshooting Workbench (RAM/Heat Sink/CMOS/Earthing/HDD/Printer); all 6 official MCQs & 7 Short Qs. |
| **3** | ✅ Live | `Chap-03`<br>`nctb:c9-10:ict:ch03:` | ইন্টারনেট ও ওয়েব পরিচিতি | 42–51 | `#7c3aed` | 4 lessons (19★): Digital Content & 5 E-Book Formats Explorer, HTTP Request/Response & Download/Upload Live Simulator, Interactive URL Dissector & Mini Web Browser; all 5 official MCQs & 3+2 Short Qs. |
| **4** | ⏳ Pending | `Chap-04`<br>`nctb:c9-10:ict:ch04:` | আমার লেখালেখি ও হিসাব | 52–63 | `#059669` | Live Bangla Word-Processor Formatting & Shortcut Playground (`Ctrl+B/I/U/S/Z/P`, tables, margins), Interactive Live Mini-Spreadsheet Lab (edit cells `A1..C4`, click `=SUM()`, `=AVERAGE()`, `=A1*B1` and watch live recalculation & bar chart!); Sample MCQs & Short Qs. |
| **5** | ⏳ Pending | `Chap-05`<br>`nctb:c9-10:ict:ch05:` | মাল্টিমিডিয়া ও গ্রাফিক্স | 64–109 | `#ea580c` | Multimedia 5-Media Studio (Text, Graphics, Audio, Video, Animation), Interactive Presentation Slide Designer, Live Raster (Pixel/Photoshop Layers & RGB/CMYK) vs Vector (Illustrator Anchor/Bezier Path) Graphics Studio; Sample MCQs & Short Qs. |
| **6** | ⏳ Pending | `Chap-06`<br>`nctb:c9-10:ict:ch06:` | প্রোগ্রামিংয়ের মাধ্যমে সমস্যার সমাধান | 110–134 | `#4f46e5` | Interactive Algorithm & Flowchart Builder (Oval/Parallelogram/Rectangle/Diamond), Live Step-by-Step Code Tracer (Variables, Data Types, Input/Output, `if-else` Branching & `for/while` Loop Dry-Run Simulator); Sample MCQs & Short Qs. |

---

## 3. Playful STEM 2.0 Build Standards (Mandatory From Day 1!)
- `mode: 'math'`, `drawerIcon: '💻'`, `storagePrefix: 'nctb:c9-10:ict:chXX:'`
- Concept lessons: `maxStars: 5` (`lX-mission`, `lX-(sort|match|order)`, `solve`, `quiz`, `lX-teach`), `>= 2` `.coach` blocks, `#predBoxX` (`.pred-btn`), `L.mission` with 3 goals, tactile mini-game, `.mn` mnemonic + `>= 2` `.flip` cards, `<div class="bridge-body">`, `L.win('lX-teach', ...)`, zero `L.star(`.
- Practice lesson: `maxStars: 4` (`lN-match` trap-catcher right after `L.rapidCheck`, `solve`, `quiz`, `lN-cert`), `>= 2` `.coach` blocks, `.fc.flipped` flashcards (never `.fc.flip`), `<div class="bridge-body">`, all official textbook MCQs & Short/Exercise Qs.
- Hub (`src/index.html`): `Array.isArray(arr)`, exact star budget (`5*concepts + 4`), `✅ ` prefix on completed lessons.
- NEVER name any JS variable or object property `L`.
- Build with `node build.mjs`, validate with `node Platform\tools\validate-chapter.mjs Class-9-10/ICT/Chap-XX` (`Errors: 0`), run Playful STEM 2.0 audit (`issues: 0`), update `ICT/index.html`, `ICT_PLAYBOOK.md`, `Platform/catalog.json`, `Platform/index.html`, and commit & push after EVERY chapter!
