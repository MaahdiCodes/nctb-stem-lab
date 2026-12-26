# Class 9–10 Higher Math (`উচ্চতর গণিত`) — Complete 14-Chapter Master Playbook

This playbook enables **any new chat or session** to build Class 9–10 Higher Math chapters autonomously directly to the **Playful Math 2.0 Standard**.

---

## 1. Source Textbook & Page Offset
- **PDF Path (outside git):** `Source-Docs/Class-9-10/Secondary (BV)-2026_Class 9-10_Higher Math_compressed.pdf` (342 total PDF pages, image-based — render with `pymupdf` at `dpi=120–130`, then inspect with `read_file`).
- **Exact Page Offset:** `pdf_idx = textbook_page + 4`
  - Example: Chapter 1 textbook pages `1..37` → `pdf_idx 5..41`.
  - **Exercise Answers:** Textbook pages `317..327` → `pdf_idx 321..331`. Always render and read the target chapter's answer page(s) before writing `L.solve()` and `L.quiz()` answers!
- **One-liner to render any chapter range to scratch PNGs:**
  ```powershell
  python -c "import pymupdf, os; doc=pymupdf.open('Source-Docs/Class-9-10/Secondary (BV)-2026_Class 9-10_Higher Math_compressed.pdf'); out='<SCRATCH_DIR>/hmath_chXX'; os.makedirs(out, exist_ok=True); [doc[p+4].get_pixmap(dpi=120).save(f'{out}/p{p:03d}.png') for p in range(START_PAGE, END_PAGE+1)]; print('Rendered', END_PAGE-START_PAGE+1, 'pages')"
  ```

---

## 2. Complete 14-Chapter Higher Math Master Blueprint

| # | Status | Folder & Prefix | Bangla Title | Textbook Pages | Accent Color | Planned Interactive Labs & Core Coverage |
|---|---|---|---|---|---|---|
| **1** | ✅ Live | `Chap-01`<br>`nctb:c9-10:hmath:ch01:` | সেট ও ফাংশন | 1–37 | `#7c3aed` | Universal/Subset/Power Set/De Morgan proofs, Equivalent & Infinite sets (`1-1` bijection), 2- & 3-set Cardinality `n(A∪B)` / `n(A∪B∪C)` Venn Lab, Relations/Functions, One-One (`এক-এক`), Onto (`সার্বিক`), Bijection & Inverse `f⁻¹(x)` lab, Vertical & Horizontal Line Test Grapher; Ex 1.1 & 1.2 + CQs (7 lessons, 34★). |
| **2** | ✅ Live | `Chap-02`<br>`nctb:c9-10:hmath:ch02:` | বীজগাণিতিক রাশি | 38–62 | `#0f766e` | Polynomials (multi-variable, degree, leading coeff), Division Algorithm, Remainder & Factor Theorems, Homogeneous / Symmetric / Cyclic expressions (`a³+b³+c³−3abc`, cyclic factoring), Partial Fractions (`আংশিক ভগ্নাংশ`) 5-case live splitter; Ex 2 + CQs (6 lessons, 29★). |
| **3** | ✅ Live | `Chap-03`<br>`nctb:c9-10:hmath:ch03:` | জ্যামিতি | 63–81 | `#0284c7` | Orthogonal Projection (`লম্ব অভিক্ষেপ`), Obtuse & Acute extensions of Pythagoras (Theorems 3–4), Apollonius Theorem (`AB²+AC²=2(AD²+BD²)`), Circumcenter/Centroid/Orthocenter & Euler Line (`অয়লার রেখা`), Nine-Point Circle (`নববিন্দু বৃত্ত`), Brahmagupta & Ptolemy's Theorem (`টলেমির উপপাদ্য`); Ex 3.1 & 3.2 + CQs (5 lessons, 24★). |
| **4** | ✅ Live | `Chap-04`<br>`nctb:c9-10:hmath:ch04:` | জ্যামিতিক অঙ্কন | 82–95 | `#16a34a` | Slow-Mo Animated Compass & Ruler SVG Constructions (`🐢 ধীরগতিতে`): Constructions 1–4 (Triangles from altitude, vertical angle + sum/diff, median) & Constructions 5–8 (Circles passing through points & touching circle/line) + Tangents; Ex 4 + CQs (4 lessons, 19★). |
| **5** | ✅ Live | `Chap-05`<br>`nctb:c9-10:hmath:ch05:` | সমীকরণ | 96–122 | `#ea580c` | Quadratic Formula `(-b±√(b²−4ac))/2a` & Discriminant (`নিশ্চায়ক D`) live parabola root explorer, Radical equations (extraneous root detector!), Exponential simultaneous equations, 2-variable quadratic systems & Graphical solver; Ex 5.1–5.7 + CQs (6 lessons, 29★). |
| **6** | ✅ Live | `Chap-06`<br>`nctb:c9-10:hmath:ch06:` | অসমতা | 123–135 | `#db2777` | Inequality laws (flip-sign trap when multiplying by negative!), Number-line solution interval plotter (`open` vs `closed` circles), Linear inequalities in 1 variable, Word problems & 2-variable half-plane shading; Ex 6.1–6.3 + CQs (4 lessons, 19★). |
| **7** | ✅ Live | `Chap-07`<br>`nctb:c9-10:hmath:ch07:` | অসীম ধারা | 136–145 | `#059669` | Sequence vs Infinite Series, Partial Sum `Sₙ` convergence visualizer, Infinite Geometric Series `S∞ = a / (1 − r)` for `|r| < 1` (live visual convergence bar!), Condition of convergence for `x`, Recurring decimals via infinite GP; Ex 7 + CQs (4 lessons, 19★). |
| **8** | ✅ Live | `Chap-08`<br>`nctb:c9-10:hmath:ch08:` | ত্রিকোণমিতি | 146–192 | `#d97706` | Radian vs Degree (`180° = π rad`, `s = rθ`), 4-Quadrant Unit Circle ASTC Explorer (`All Students Take Calculus`), Negative & Allied Angles (`n·90° ± θ`), Standard Values & Trigonometric Identities, Trig Equations (`0 ≤ θ ≤ 2π`), Sine/Cosine/Tan wave grapher; Ex 8.1–8.3 + CQs (6 lessons, 29★). |
| **9** | ✅ Live | `Chap-09`<br>`nctb:c9-10:hmath:ch09:` | সূচকীয় ও লগারিদমীয় ফাংশন | 193–222 | `#be123c` | Rational/Real Exponents & Surd laws, Logarithmic identities & Base-change proofs, Exponential (`y = aˣ`), Logarithmic (`y = logₐx`), and Absolute-value/Domain-Range live grapher (mirror across `y = x`!); Ex 9.1 & 9.2 + CQs (5 lessons, 24★). |
| **10** | ✅ Live | `Chap-10`<br>`nctb:c9-10:hmath:ch10:` | দ্বিপদী বিস্তৃতি | 223–238 | `#4f46e5` | Interactive Pascal's Triangle (`প্যাসকেলের ত্রিভুজ`) live builder, `ⁿCᵣ` Combinatorial Binomial Theorem `(1+x)ⁿ` & `(a+x)ⁿ`, General Term `T_{r+1}`, Middle Term & `x`-free term finder; Ex 10.1 & 10.2 + CQs (4 lessons, 19★). |
| **11** | ✅ Live | `Chap-11`<br>`nctb:c9-10:hmath:ch11:` | স্থানাঙ্ক জ্যামিতি | 239–270 | `#0891b2` | Interactive Cartesian Plane: Distance Formula `√((x₂−x₁)²+(y₂−y₁)²)`, Triangle/Polygon Area (Shoelace/Determinant formula!), Collinearity & Slope (`ঢাল m = (y₂−y₁)/(x₂−x₁)`), Parallel/Perpendicular lines, Straight-line equations `y = mx + c` & `x/a + y/b = 1`, Intersection solver; Ex 11.1–11.4 + CQs (5 lessons, 24★). |
| **12** | ✅ Live | `Chap-12`<br>`nctb:c9-10:hmath:ch12:` | সমতলীয় ভেক্টর | 271–286 | `#9333ea` | Directed line segments & Equal/Opposite/Zero vectors, Live Triangle & Parallelogram Law Vector Adder (tip-to-tail!), Scalar multiplication & Midpoint/Section proofs (triangle midsegment, diagonals of parallelogram/trapezium via vectors); Ex 12 + CQs (4 lessons, 19★). |
| **13** | ✅ Live | `Chap-13`<br>`nctb:c9-10:hmath:ch13:` | ঘন জ্যামিতি | 287–305 | `#0d9488` | 3D Solid Unfolder & Volume/Surface Labs: Prism (`প্রিজম`), Pyramid (`পিরামিড`), Right Circular Cone (`সমবৃত্তভূমিক কোণক`, slant height `l = √(r²+h²)`), Sphere (`গোলক`, `4πr²`, `⁴⁄₃πr³`), Hemisphere & Capsule composites; Ex 13 + CQs (4 lessons, 19★). |
| **14** | ✅ Live | `Chap-14`<br>`nctb:c9-10:hmath:ch14:` | সম্ভাবনা | 306–316 | `#475569` | Live Coin Toss, Dice Roll & Marble Bag Simulator (`P(E) = favorable / total`), Law of Large Numbers Empirical Convergence Graph, Animated Probability Tree (`2–3` coins, coin+die, weighted journeys), Complementary Events `1 − P(E)`, Without-replacement draws; Ex 14 + Sample MCQs & CQs (4 lessons, 19★). |

---

## 3. Playful Math 2.0 Build Standards (Mandatory From Day 1!)
Every Higher Math chapter is authored **directly to Playful Math 2.0**:
- `mode: 'math'`, `drawerIcon: '📈'`, `storagePrefix: 'nctb:c9-10:hmath:chXX:'`
- Concept lessons: `maxStars: 5` (`lX-mission`, `lX-(sort|match|order)`, `solve`, `quiz`, `lX-teach`), `>= 2` `.coach` blocks, locked `#predBoxX` prediction gate (`.pred-btn`), `L.mission` with 3 explicit goals, tactile mini-game (`L.sort` / `L.match` / `L.order`), `.mn` rhythmic Bangla mnemonic + `>= 2` `.flip` cards, `<div class="bridge-body">` inside `<details class="bridge">`, `#teachBtn` awarding `L.win('lX-teach', ...)`, zero stray `L.star()`.
- Practice lesson: `maxStars: 4` (`lN-match` Board Trap-Catcher right after `L.rapidCheck`, `solve`, `quiz`, `lN-cert`), `>= 2` `.coach` blocks, `.fc.flipped` flashcards (never `.fc.flip`), `<div class="bridge-body">`, all official textbook MCQs + CQs.
- Hub (`src/index.html`): `Array.isArray(arr)`, exact star budget (`5*concepts + 4`), `✅ ` prefix on completed lessons.
- Always run `node build.mjs`, `node Platform\tools\validate-chapter.mjs Class-9-10/Higher-Math/Chap-XX` (`Errors: 0`), programmatic Playful Math 2.0 audit (`issues: 0`), update `Higher-Math/index.html`, `Platform/catalog.json`, `Platform/index.html`, `HIGHER_MATH_PLAYBOOK.md`, and commit & push after EVERY chapter!
