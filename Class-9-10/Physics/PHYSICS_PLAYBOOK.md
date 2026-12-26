# Class 9–10 Physics (`পদার্থবিজ্ঞান`) — Complete 13-Chapter Master Playbook

This playbook enables **any new chat or session** to build Class 9–10 Physics chapters autonomously directly to the **Playful STEM 2.0 Standard**.

---

## 1. Source Textbook & Page Offset
- **PDF Path (outside git):** `Source-Docs/Class-9-10/Secondary (BV)-2026_Class 9-10_Physics_compressed.pdf` (366 total PDF pages, image-based — render with `pymupdf` at `dpi=120`, then inspect with `read_file`).
- **Exact Page Offset:** `pdf_idx = textbook_page + 4`
  - Example: Chapter 1 textbook pages `1..31` → `pdf_idx 5..35`.
  - Final page of textbook: Page `360` (`pdf_idx = 364`).
- **One-liner to render any chapter range to scratch PNGs:**
  ```powershell
  python -c "import pymupdf, os; doc=pymupdf.open('Source-Docs/Class-9-10/Secondary (BV)-2026_Class 9-10_Physics_compressed.pdf'); out='<SCRATCH_DIR>/physics_chXX'; os.makedirs(out, exist_ok=True); [doc[p+4].get_pixmap(dpi=120).save(f'{out}/p_{p:03d}.png') for p in range(START_PAGE, END_PAGE+1)]; print('Rendered', END_PAGE-START_PAGE+1, 'pages')"
  ```

---

## 2. Complete 13-Chapter Physics Master Blueprint

| # | Status | Folder & Prefix | Bangla Title | Textbook Pages | Accent Color | Planned Interactive Labs & Core Coverage |
|---|---|---|---|---|---|---|
| **1** | ✅ Live | `Chap-01`<br>`nctb:c9-10:phys:ch01:` | ভৌত রাশি এবং তাদের পরিমাপ | 1–31 | `#2563eb` | History & Scope Timeline (Bose-Einstein, Planck, JC Bose, 4 Fundamental Forces), 7 SI Base Quantities & Cosmic-to-Quantum Prefix Zoomer (`10⁻¹⁸..10¹⁸`), Dimensional Builder (`[M L T]`), Live Interactive **Vernier Caliper & Screw Gauge Simulator**, 3D Box Error Propagation Lab; Sample MCQs 1–6 & CQs 1–2 (5 lessons, 24★). |
| **2** | ✅ Live | `Chap-02`<br>`nctb:c9-10:phys:ch02:` | গতি | 32–61 | `#0284c7` | Curved Track Distance vs Displacement & 5-Motion Animator, 4-Segment `v-t` Slope Analyzer & `km/h ↔ m/s` Converter, Live Kinematics Track with **Bus-vs-Cow Braking Challenge (CQ #2)**, Galileo Vacuum-vs-Air Free-Fall Tower + Synchronized `v-t`/`h-t` Graphs & Upward Throw; Sample MCQs 1–5 & CQs 1–2 (5 lessons, 24★). |
| **3** | ✅ Live | `Chap-03`<br>`nctb:c9-10:phys:ch03:` | বল | 62–97 | `#ea580c` | Balanced/Unbalanced `F_net = ma` Car Simulator (MCQ 6–7 & CQ 1 presets), Elastic & Inelastic Head-On Momentum Collision Lab (Equal-Mass Marble Swap & CQ 2 Car vs Truck), Universal Gravity (`1/r²`) & Table-Pulley (`a = Mg/(M+m)`) Simulator, Inclined Book Friction Tester (`μ_s = tan θ`); Sample MCQs 1–7 & CQs 1–2 (5 lessons, 24★). |
| **4** | ✅ Live | `Chap-04`<br>`nctb:c9-10:phys:ch04:` | কাজ, ক্ষমতা ও শক্তি | 98–126 | `#059669` | Work (`+W / −W`) & Free-Fall Energy Bar Lab, Swinging Pendulum Conservation (`E_p + E_k = const`) Animator, Nuclear Fission (`²³⁵U`) Chain-Reaction & Control Rod Simulator + `E = mc²` Calculator, Water-Pump Motor Power & Efficiency (`η`) Lab (CQ 2 two-motor showdown); Sample MCQs 1–6 & CQs 1–2 (5 lessons, 24★). |
| **5** | ✅ Live | `Chap-05`<br>`nctb:c9-10:phys:ch05:` | পদার্থের অবস্থা ও চাপ | 127–158 | `#0891b2` | Multi-Liquid Depth Pressure Tank (`P = hρg`), Archimedes Float/Sink Tank (River vs Sea vs Mercury) & Pascal Hydraulic Car-Lift (`F₂ = F₁·A₂/A₁`), Torricelli Barometer & Everest/Weather Simulator, Fahim's Rubber-Band Hooke's Law & Elastic Limit Lab (CQ #2); Sample MCQs 1–5 & CQs 1–2 (5 lessons, 24★). |
| **6** | ✅ Live | `Chap-06`<br>`nctb:c9-10:phys:ch06:` | বস্তুর ওপর তাপের প্রভাব | 159–185 | `#dc2626` | Triple-Scale Live Thermometer (`°C ↔ °F ↔ K`), Thermal Expansion & Winter Copper Wire Snap Lab (CQ #1 & `β=2α, γ=3α`), Calorimetry Mixing Beaker (`m₁s₁(T₁−T) = m₂s₂(T−T₂)`), Interactive Ice-to-Steam Latent Heat Curve (Fig 6.10, MCQs 3–5); Sample MCQs 1–5 & CQs 1–2 (5 lessons, 24★). |
| **7** | ✅ Live | `Chap-07`<br>`nctb:c9-10:phys:ch07:` | তরঙ্গ ও শব্দ | 186–209 | `#7c3aed` | Pendulum/Spring SHM Lab (`T=2π√(l/g)`), Dual Transverse/Longitudinal & `v=fλ` Oscilloscope, Bell-Jar Vacuum + Medium Speed Race (`v∝√T`), Echo Cliff/Tank & Farhan's Winter/Summer Lab (MCQ 4–5, CQ 2–3); Sample MCQs 1–5 & CQs 1–3 (5 lessons, 24★). |
| **8** | ✅ Live | `Chap-08`<br>`nctb:c9-10:phys:ch08:` | আলোর প্রতিফলন | 210–240 | `#d97706` | Laser Protractor & Smooth/Rough Reflection Lab (CQ 1 60° trap), Plane & 90°/Parallel Mirror Lab, Live Concave Mirror 6-Position Ray-Diagram Builder (`f=R/2`, Fig 8.31 MCQs 4–5), Convex Rear-View & CQ 2 Magnification (`m=l'/l`, 3.51× → 6×) Lab; Sample MCQs 1–5 & CQs 1–2 (5 lessons, 24★). |
| **9** | ✅ Live | `Chap-09`<br>`nctb:c9-10:phys:ch09:` | আলোর প্রতিসরণ | 241–269 | `#0d9488` | Snell's Law Laser Lab (`n₁sinθ₁=n₂sinθ₂`, Water/Glass/Diamond & Fig 9.04b), Critical Angle & Optical Fiber TIR Lab (Fig 9.30 `90°`, Core 1.50/Clad 1.45), Live Convex Lens Ray Builder, Concave Lens & Shiuli's `−2D` Spectacle Power Lab (CQ 1); Sample MCQs 1–5 & CQ 1 (5 lessons, 24★). |
| **10** | ✅ Live | `Chap-10`<br>`nctb:c9-10:phys:ch10:` | স্থির বিদ্যুৎ | 270–297 | `#4f46e5` | Gold-Leaf Electroscope & Rima's Comb Lab (CQ 1), Coulomb Force & 3-Charge Balance Lab (CQ 2 `q₁=+4C`, Fig 10.18), Two-Sphere Potential Flow (Fig 10.17 `5V→3V`) & Dipole (`V=0, E≠0`) Lab, Capacitor Energy (`½CV²`, MCQ 5 `7.2×10⁻⁴ J`) & Lightning Arrester Lab; Sample MCQs 1–5 & CQs 1–2 (5 lessons, 24★). |
| **11** | ✅ Live | `Chap-11`<br>`nctb:c9-10:phys:ch11:` | চল বিদ্যুৎ | 298–328 | `#ca8a04` | Ohm's Law Circuit (`V=IR`) & Wire Resistivity Lab (`R=ρl/A`, CQ 1খ), Series/Parallel/Mixed Fig 11.19 Simulator (MCQs 5–6), Alvi vs Alif Electricity Bill (CQ 1) & `484 Ω` Bulb Verifier (CQ 2), High-Voltage `I²R` Loss & Home Consumer Unit (`5A/15A/30A`, Fig 11.17); Sample MCQs 1–6 & CQs 1–2 (5 lessons, 24★). |
| **12** | ✅ Live | `Chap-12`<br>`nctb:c9-10:phys:ch12:` | বিদ্যুতের চৌম্বক ক্রিয়া | 329–345 | `#be123c` | Straight-Wire & Iron-Nail Solenoid Electromagnet Lab (CQ 2), Animated DC Motor (Commutator) & Faraday Magnet-Coil Induction Lab, Step-Up/Step-Down & DC-Trap Transformer Lab (Fig 12.14 MCQs 4–5, Fig 12.15 CQ 1); Sample MCQs 1–5 & CQs 1–2 (4 lessons, 19★). |
| **13** | ✅ Live | `Chap-13`<br>`nctb:c9-10:phys:ch13:` | তেজস্ক্রিয়তা ও ইলেকট্রনিকস | 346–360 | `#475569` | α-β-γ Shielding (Paper/Al/Lead, Fig 13.01) & Tanmoy's Half-Life Decay Lab (CQ 1 `T½ = 450 yr`), Analog-vs-Digital Noise & 4-Bit Binary Lab (Fig 13.04), Silicon Crystal Doping (Phosphorus n-type / Boron p-type) & Temp-Resistance Lab; Sample MCQs 1–4 & CQ 1 (4 lessons, 19★). |

---

## 3. Playful STEM 2.0 Build Standards (Mandatory From Day 1!)
Every Physics chapter is authored **directly to Playful STEM 2.0**:
- `mode: 'math'`, `drawerIcon: '⚡'`, `storagePrefix: 'nctb:c9-10:phys:chXX:'`
- Concept lessons: `maxStars: 5` (`lX-mission`, `lX-(sort|match|order)`, `solve`, `quiz`, `lX-teach`), `>= 2` `.coach` blocks, locked `#predBoxX` prediction gate (`.pred-btn`), `L.mission` with 3 explicit goals, tactile mini-game (`L.sort` / `L.match` / `L.order`), `.mn` rhythmic Bangla mnemonic + `>= 2` `.flip` cards, `<div class="bridge-body">` inside `<details class="bridge">`, `#teachBtn` awarding `L.win('lX-teach', ...)`, zero stray `L.star()`.
- Practice lesson: `maxStars: 4` (`lN-match` Board Trap-Catcher right after `L.rapidCheck`, `solve`, `quiz`, `lN-cert`), `>= 2` `.coach` blocks, `.fc.flipped` flashcards (never `.fc.flip`), `<div class="bridge-body">`, all official textbook MCQs + CQs + Short Qs.
- Hub (`src/index.html`): `Array.isArray(arr)`, exact star budget (`5*concepts + 4`), `✅ ` prefix on completed lessons.
- NEVER name any JS variable or object property `L` (avoids false-positive `validate-chapter.mjs` scan on `L.*`).
- Always run `node build.mjs`, `node Platform\tools\validate-chapter.mjs Class-9-10/Physics/Chap-XX` (`Errors: 0`), programmatic Playful STEM 2.0 audit (`issues: 0`), update `Physics/index.html`, `Platform/catalog.json`, `Platform/index.html`, `PHYSICS_PLAYBOOK.md`, and commit & push after EVERY chapter!
