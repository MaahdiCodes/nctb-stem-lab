# Class 9–10 General Math (`সাধারণ গণিত`) — Complete 17-Chapter Master Playbook

This playbook enables **any new chat or session** to build Class 9–10 General Math chapters autonomously from a single user command (e.g. `"proceed with next math chapter"`, `"build math chapter 2"`, or `"build math chapters 2 to 4"`).

---

## 1. Source Textbook & Page Offset
- **PDF Path (outside git):** `Source-Docs/Class-9-10/Secondary (BV)-2026_Class 9-10_Math_compressed.pdf` (362 total PDF pages, image-based — render with `pymupdf` at `dpi=130`, then inspect with `read_file`).
- **Exact Page Offset:** `pdf_idx = textbook_page + 4`
  - Example: Chapter 2 textbook pages `21..42` → `pdf_idx 25..46`.
  - **Exercise Answers:** Textbook pages `345..354` → `pdf_idx 349..358`. Always render and read the target chapter's answer page(s) before writing `L.solve()` and `L.quiz()` answers!
- **One-liner to render any chapter range to scratch PNGs:**
  ```powershell
  python -c "import pymupdf, os; doc=pymupdf.open('Source-Docs/Class-9-10/Secondary (BV)-2026_Class 9-10_Math_compressed.pdf'); out='<SCRATCH_DIR>/gmath_chXX'; os.makedirs(out, exist_ok=True); [doc[p+4].get_pixmap(dpi=130).save(f'{out}/p{p:03d}.png') for p in range(START_PAGE, END_PAGE+1)]; print('Rendered', END_PAGE-START_PAGE+1, 'pages')"
  ```

---

## 2. Complete 17-Chapter General Math Master Blueprint

Track status right here (`✅ Live` vs `⏳ Pending`). When the user says **"proceed with next math chapter"** (without specifying a number), automatically pick the first `⏳ Pending` chapter below!

| # | Status | Folder & Prefix | Bangla Title | Textbook Pages | Accent Color | Lessons | Planned Interactive Labs & Core Coverage |
|---|---|---|---|---|---|---|---|
| **1** | ✅ Live | `Chap-01`<br>`nctb:c9-10:math:ch01:` | বাস্তব সংখ্যা | 1–20 | `#2563eb` | 8 | Real Number Tree, `√n` contradiction proof machine, long-division recurring generator, `99...00...` converter, LCM similar aligner + carry/borrow, fraction mul/div pipeline, division `√` & rounding microscope, Ex 1 + CQ 5. |
| **2** | ✅ Live | `Chap-02`<br>`nctb:c9-10:math:ch02:` | সেট ও ফাংশন | 21–42 | `#7c3aed` | 8 | Set Builder ↔ Roster converter, Interactive 2- & 3-Circle Venn Diagram (`∪, ∩, \, A'`, De Morgan's Laws), Power Set `2ⁿ` builder, Cartesian Product `A×B` grid, Relation vs Function arrow-diagram validator, Domain/Range/Codomain & `f(x)` evaluator + Inverse `f⁻¹(x)`, Ex 2.1 & 2.2 + CQs. |
| **3** | ✅ Live | `Chap-03`<br>`nctb:c9-10:math:ch03:` | বীজগাণিতিক রাশি | 43–74 | `#0f766e` | 9 | Geometric Area Tiles for `(a+b)²`, `(a−b)²`, `a²−b²`; Cubic Identity Lab `(a±b)³`, `a³±b³`; Value-finding `x ± 1/x` chain calculator; Middle-Term & Remainder/Factor Theorem (`f(a)=0`) Factorizer; Word Problems (rate, pipe, boat, profit-loss) interactive modeler; Ex 3.1–3.5 + CQs. |
| **4** | ✅ Live | `Chap-04`<br>`nctb:c9-10:math:ch04:` | সূচক ও লগারিদম | 75–92 | `#db2777` | 7 | Exponent Laws (`aᵐ·aⁿ`, `a⁰=1`, `a⁻ⁿ`, `ⁿ√a`) live simplifier; Exponential Equation solver (`aˣ = aʸ`); Log ↔ Exponent bridge (`aˣ=N ⇔ logₐN=x`); Log Laws (`log MN`, `log M/N`, `log Mʳ`, base change); Scientific Notation `a×10ⁿ` + Characteristic (পূর্ণক) & Mantissa (অংশক) lab; Ex 4.1–4.3 + CQs. |
| **5** | ✅ Live | `Chap-05`<br>`nctb:c9-10:math:ch05:` | এক চলকবিশিষ্ট সমীকরণ | 93–110 | `#ea580c` | 7 | Identity vs Equation sorter; Interactive Balance Scale for linear solving; Fractional & radical equation step-by-step solver; Quadratic factoring & `ax²+bx+c=0` intuition; Word problems (digits, ages, geometry, boats, speed) simulator; Ex 5.1 & 5.2 + CQs. |
| **6** | ✅ Live | `Chap-06`<br>`nctb:c9-10:math:ch06:` | রেখা, কোণ ও ত্রিভুজ | 111–135 | `#0284c7` | 8 | Point/Line/Ray & Angle Types (complementary, supplementary, vertical, parallel-transversal live angle protractor); Triangle Congruence (`SSS, SAS, ASA, RHS`) interactive matcher; Step-by-step Theorems 1–16 visual proof theater (angle sum `180°`, exterior angle, triangle inequality, midsegment); Ex 6.1–6.3 + CQs. |
| **7** | ✅ Live | `Chap-07`<br>`nctb:c9-10:math:ch07:` | ব্যাবহারিক জ্যামিতি | 136–151 | `#16a34a` | 6 | Slow-Mo Animated Compass & Ruler SVG Constructions (`🐢 ধীরগতিতে`): Constructions 1–3 (Triangles from base/angle/sum-diff/perimeter) & Constructions 4–7 (Quadrilaterals, Parallelograms, Trapeziums) with step-by-step arc replay + Ex 7.1 & 7.2 + CQs. |
| **8** | ✅ Live | `Chap-08`<br>`nctb:c9-10:math:ch08:` | বৃত্ত | 152–173 | `#dc2626` | 8 | Circle Anatomy Explorer (chord, arc, sector, tangent); Animated Theorems 17–27 proof theater (perpendicular from center bisects chord, central angle = `2 ×` inscribed angle, cyclic quadrilateral opposite angles `= 180°`, tangent `⊥` radius); Animated Circle Constructions (circumcircle, incircle, excircle, tangent); Ex 8.1–8.5 + CQs. |
| **9** | ✅ Live | `Chap-09`<br>`nctb:c9-10:math:ch09:` | ত্রিকোণমিতিক অনুপাত | 174–196 | `#d97706` | 8 | Interactive Right-Triangle `sin/cos/tan/cot/sec/cosec` Ratio Explorer (drag angle `θ`!); Pythagorean Identities `sin²θ+cos²θ=1`, `sec²θ−tan²θ=1`, `cosec²θ−cot²θ=1` proof builder; `0°, 30°, 45°, 60°, 90°` Hand-Trick & Magic Table Trainer; Trigonometric Equation Solver (`θ` finder); Ex 9.1 & 9.2 + CQs. |
| **10** | ✅ Live | `Chap-10`<br>`nctb:c9-10:math:ch10:` | দূরত্ব ও উচ্চতা | 197–204 | `#0891b2` | 6 | Angle of Elevation (উন্নতি কোণ) vs Angle of Depression (অবনতি কোণ) interactive eye-line lab; Broken Tree / Tower / River-Width / Two-Station `30°–60°` live SVG calculators (`tan θ`, `sin θ`, `cos θ`); Ex 10 + Board CQs. |
| **11** | ✅ Live | `Chap-11`<br>`nctb:c9-10:math:ch11:` | বীজগাণিতিক অনুপাত ও সমানুপাত | 205–223 | `#4f46e5` | 7 | Ratio & Continued Proportion (`a:b = b:c ⇒ b²=ac`); 5 Golden Transformations visualizer (ব্যস্তকরণ, একান্তরকরণ, যোজন, বিয়োজন, যোজন-বিয়োজন `Componendo-Dividendo`); `k`-method proof machine; Proportional division word problems; Ex 11.1 & 11.2 + CQs. |
| **12** | ✅ Live | `Chap-12`<br>`nctb:c9-10:math:ch12:` | দুই চলকবিশিষ্ট সরল সহসমীকরণ | 224–248 | `#9333ea` | 8 | Consistency Classifier (`a₁/a₂`, `b₁/b₂`, `c₁/c₂` → unique / infinite / no solution with live intersecting/parallel lines!); 4 Solving Machines: Substitution (প্রতিস্থাপন), Elimination (অপনয়ন), Cross-Multiplication (আড়গুণন), and Live Graphical Intersection Plotter; Word problems; Ex 12.1–12.4 + CQs. |
| **13** | ✅ Live | `Chap-13`<br>`nctb:c9-10:math:ch13:` | সসীম ধারা | 249–265 | `#059669` | 7 | Sequence vs Series; Arithmetic Series (সমান্তর ধারা) live staircase (`a+(n−1)d`, `Sₙ = n/2[2a+(n−1)d]`); Geometric Series (গুণোত্তর ধারা) exponential tree (`arⁿ⁻¹`, `Sₙ`); Sum of `n`, `n²`, `n³` visual proof blocks; Ex 13.1 & 13.2 + CQs. |
| **14** | ✅ Live | `Chap-14`<br>`nctb:c9-10:math:ch14:` | অনুপাত, সদৃশতা ও প্রতিসমতা | 266–284 | `#e11d48` | 7 | Thales / Basic Proportionality Theorem live parallel slider; Similar Triangles (`AAA, SAS, SSS`) zoom & ratio lab; Area ratio `= (side ratio)²`; Line Symmetry & Rotational Symmetry mirror/spinner lab; Ex 14.1–14.3 + CQs. |
| **15** | ✅ Live | `Chap-15`<br>`nctb:c9-10:math:ch15:` | ক্ষেত্রফল সম্পর্কিত উপপাদ্য ও সম্পাদ্য | 285–293 | `#ca8a04` | 6 | Same-base Parallelogram & Triangle shear-area visualizer (Theorems 36–39); Animated Visual Proof of Pythagoras Theorem (`a²+b²=c²`) + Converse; Area-equal constructions (triangle ↔ parallelogram ↔ quadrilateral); Ex 15 + CQs. |
| **16** | ✅ Live | `Chap-16`<br>`nctb:c9-10:math:ch16:` | পরিমিতি | 294–325 | `#0d9488` | 9 | Triangle Areas (Heron's `√s(s−a)(s−b)(s−c)`, equilateral, isosceles, `½ab sinC`); Quadrilateral & Regular Polygon Area lab; Circle, Arc Length & Sector Area (`θ/360 · πr²`) slice lab; 3D Solid Unfolder (Rectangular Box, Cube, Cylinder `2πrh`, `πr²h` surface area & volume); Ex 16.1–16.4 + CQs. |
| **17** | ✅ Live | `Chap-17`<br>`nctb:c9-10:math:ch17:` | পরিসংখ্যান | 326–344 | `#475569` | 7 | Grouped Frequency Table builder; Live Mean (সংক্ষিপ্ত পদ্ধতি `a + (Σfᵢuᵢ/n)×h`), Median (`L + (n/2 − Fᶜ)h/fₘ`), and Mode (`L + f₁/(f₁+f₂) × h`) interactive calculators; Live SVG Chart Lab: Histogram (আয়তলেখ), Frequency Polygon (গণসংখ্যা বহুভুজ), and Ogive Curve (অজিভ রেখা); Ex 17 + Board CQs. |

---

## 3. Exact Autonomous Execution Workflow (Run Per Chapter)

When the user says **"proceed with math chapter X"** or **"next math chapter"** (or a range like **"build math chapters 2 to 4"**), execute these **8 steps in order** for each chapter:

1. **Identify Target Chapter:** Look up its row in Section 2 above (pages, color, prefix, planned labs).
2. **Read Every Textbook Page + Exercise Answers:**
   - Render `START_PAGE..END_PAGE` (`pdf_idx = page + 4`) AND the chapter's answer page(s) from `p.345–354` (`pdf_idx 349..358`) using `pymupdf` at `dpi=130` to scratch PNGs.
   - Read all rendered PNGs with `read_file` in parallel batches so 100% of textbook definitions, examples, "কাজ", theorems/constructions, exercises, MCQs, and sample CQs are covered accurately.
3. **Create Chapter Directory `Platform/Class-9-10/Math/Chap-XX/`:**
   - `build.mjs` — copy structure from `Chap-01/build.mjs` and update the Bangla `<meta name="description">`.
   - `src/chapter-config.js` — MUST set:
     ```js
     window.NCTB_CHAPTER = {
       mode: 'math',
       storagePrefix: 'nctb:c9-10:math:chXX:',
       drawerIcon: '📐',
       drawerLabel: 'সূত্র কার্ড',
       drawerTitle: '📐 অধ্যায় XX: <Title> — সূত্র ও ভিত্তি কার্ড',
       drawer: [ /* 4 crisp formula/concept cards */ ]
     };
     ```
   - `src/index.html` — Chapter Hub matching `Chap-01/src/index.html` (with custom SVG hero art, progress meter, `▶ শুরু করো`, **`⚡ ৩-মিনিট বেসিক চেক`** button linking to the Practice lesson, and 3-stage lesson tiles).
   - `src/lesson-01-*.html` .. `src/lesson-XX-practice.html` — Each lesson MUST include:
     - `<main><section>...</section></main>` multi-page stepper structure
     - `L.init({ id, title, tag, color, maxStars, next })` at the top of the final `<script>`
     - Interactive visual SVG lab(s) inside `.lab-stage` (with `🐢 ধীরগতিতে` Slow-Mo on multi-step proofs/constructions/mechanisms)
     - Active `L.solve()` calculation/construction drills (never passive-only!)
     - Smart `L.quiz()` with 4-tuple items `[question, [correct, ...wrong], explanation, wrongHint]`
     - Collapsible `<details class="bridge">` (🎓 কলেজ ও ভার্সিটি ব্রিজ)
     - Feynman Teach-Back (`.teach` card with `#teachBtn` + `#teachOut`)
   - Final Practice Lesson (`lesson-XX-practice.html`):
     - **`L.rapidCheck(box, stringArray, title)`** (array of HTML strings — NEVER objects!)
     - All official NCTB textbook MCQs (+ bonus board MCQs)
     - All official Creative Questions (সৃজনশীল) & key Proofs with expandable step-by-step solutions
     - Active `L.solve()` mastery drill + 12–16 clickable Flip Flashcards
4. **Build Offline Self-Contained HTMLs:**
   ```powershell
   node Platform\Class-9-10\Math\Chap-XX\build.mjs
   ```
5. **Run Universal Static Validator (Zero Errors Required!):**
   ```powershell
   node Platform\tools\validate-chapter.mjs Class-9-10/Math/Chap-XX
   ```
   Fix ANY error immediately until it outputs `Errors: 0`.
6. **Update 5 Metadata Files:**
   - `Platform/Class-9-10/Math/index.html` — flip chapter `XX` from `status: 'soon'` to `status: 'live'` with `lessons`, `href: 'Chap-XX/index.html'`, `prefix: 'nctb:c9-10:math:chXX:'`, `tier: 'পেইড'`.
   - `Platform/catalog.json` — flip chapter `chXX` to `"status": "live"`, add `"lessons"`, `"storagePrefix"`, `"path"`.
   - `Platform/index.html` — update `📐 সাধারণ গণিত` badge (`X / ১৭ অধ্যায় →`, or `১৭ / ১৭ অধ্যায় ✓ →` when finished).
   - `Platform/Class-9-10/Math/MATH_PLAYBOOK.md` — change that chapter's status in Section 2 from `⏳ Pending` to `✅ Live`.
   - `AGENTS.md` — update `Next Up` to the next pending chapter.
7. **Commit & Push `Platform/` to GitHub (`origin main`):**
   ```powershell
   git -C Platform add Class-9-10/Math catalog.json index.html
   git -C Platform commit -m "Add Class 9-10 General Math Chapter XX (<Title>)"
   git -C Platform push origin main
   ```
8. **Report Concise Summary:** List clickable file links, highlight key interactive labs built, confirm `Errors: 0` + commit hash, and state which chapter is next!

---

## 4. Non-Negotiable Technical Guardrails (Zero Bugs!)
- **Exact `common.js` APIs:** Only call exported methods of `L`: `init, show, f, fmtTree, BN, atoms, at, ball, col, mix, tone, good, bad, pop, fanfare, confetti, win, star, showToast, say, shake, shuffle, clamp, visible, draggable, drag, svgPt, quiz, sort, order, match, steps, bars, balancer, cell, solve, rapidCheck, $, h, M`. (Never invent `L.header`, `L.feynman`, `L.markDone`, `L.bn`!)
- **Math Typography Helpers (`Platform/core/common.css`):**
  - `.m` — crisp math inline font (`Fredoka` + `Noto Sans Bengali`)
  - `<span class="rep">3</span>` — centered recurring decimal dot above digit
  - `<span class="frac"><i>p</i><u>q</u></span>` — stacked inline fraction
  - `√<span class="rad">2</span>` — crisp square-root overbar
- **High-Contrast Buttons:** `common.css` sets `button.on { color: #fff; }`. Any custom button class overriding `.on` with a light background MUST explicitly declare dark `color` on BOTH `.cls.on` and `.cls.on:hover:not(:disabled)`.
- **`motion.js` Safety:** `M.flyArc` `trail` MUST be an SVG `<g>` layer or `null` (NEVER boolean `true`). `M.choreo(() => isSlow)` returns `{ at(ms, fn), track(cancel), clear() }`.
- **Reference Gold-Standard Template:** Always consult `Platform/Class-9-10/Math/Chap-01/` as the canonical template for General Math chapters!

## Playful Math 2.0 Standard (✅ Complete across all 17/17 chapters!)
Every upgraded or newly authored Math lesson meets this 7-point playful standard (matching Chemistry's interactivity bar):
1. **Friendly Coach (`.coach`):** A warm subject mascot opens Page 1 with a playful preview and closes the final page with a teaser for the next lesson.
2. **Locked Prediction Gate (Page 1):** Students commit to an intuition check first; buttons lock after answering and reveal an animated verdict before the lab.
3. **Mission-Driven SVG Lab (`L.mission` + `L.drag` / `M.flyArc` / `M.choreo`):** Every concept lab has 3 explicit goal checkpoints via `L.mission(box, missions, key, starLabel)` (awarding 1 star upon completing all goals), using direct manipulation (`L.drag` with `L.clamp` + button fallback) or Slow-Mo choreography (`🐢 ধীরগতিতে`).
4. **Tactile Mini-Game in Every Lesson:** At least one hands-on `L.sort` (using `buckets` + 4-tuples `[text, bid, why, hint]`), `L.match` (`pairs`), or `L.order` (`items`) game per lesson — including a trap-catcher warmup in the Practice lesson.
5. **Memory Aids:** At least 1 `.mn` rhythmic Bangla mnemonic + 2 `.flip` active-recall cards before `L.solve()`.
6. **Verified NCTB Practice & Bridge:** Preserve all NCTB textbook examples, `L.solve()`, `L.quiz()` (4-tuples with hints), `<details class="bridge">` (with `.bridge-body`), and `.teach` Feynman card.
7. **Exact Star-Budget Sync:** `L.init({ maxStars })` and the chapter hub `src/index.html` `LESSONS` array MUST match the exact count of non-`'done'` star keys awarded in each lesson.
