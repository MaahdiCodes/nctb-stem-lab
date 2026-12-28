# Class 9–10 Accounting (হিসাববিজ্ঞান) — Master Playbook (NCTB 2026)

- **Source PDF:** `Source-Docs/Class-9-10/Secondary (BV)-2026_Class 9-10_Accounting_compressed.pdf` (222 pages)
- **PDF Index Offset:** **`pdf_idx = textbook_page + 4`** (verified: `pdf_idx 5` = textbook page 1; `pdf_idx 4` = সূচিপত্র; Answer Key `উত্তরমালা` = textbook pages 214–216 → `pdf_idx 218–220`)
- **Storage Prefix Convention:** `nctb:c9-10:acc:chXX:`
- **Theme Identity:** Rich Emerald/Teal & Warm Gold Ledger aesthetic (`drawerIcon: '📒'`, `mode: 'math'`)
- **Build & Validate:**
  ```powershell
  node Platform\Class-9-10\Accounting\Chap-XX\build.mjs
  node Platform\tools\validate-chapter.mjs Class-9-10/Accounting/Chap-XX
  ```

## 12-Chapter Roadmap & Status

| Ch | Title (বাংলা) | Pages | Accent | Lessons | Status | Core Interactive Labs |
| :-: | :--- | :---: | :---: | :---: | :---: | :--- |
| 1 | হিসাববিজ্ঞান পরিচিতি | ১–৭ | `#0f766e` | 4 | ✅ Live | Accounting Timeline (1494 Luca Pacioli), Information System Stakeholder Radar, Green Ethics & Accountability Lab, Practice (10 MCQs + 5 Short Qs) |
| 2 | লেনদেন | ৮–২৬ | `#0284c7` | 5 | ⏳ Pending | Event vs Transaction Filter, Live Accounting Equation Scale (`A = L + E`), Source Document Inspector (চালান, ক্যাশ মেমো, ভাউচার, ডেবিট/ক্রেডিট নোট) |
| 3 | দু তরফা দাখিলা পদ্ধতি | ২৭–৩৯ | `#7c3aed` | 4 | ⏳ Pending | Dual-Effect Debit-Credit Seesaw, Accounting Cycle Wheel (হিসাবচক্র ১০ ধাপ), Single-Entry Profit Calculator |
| 4 | মূলধন ও মুনাফা জাতীয় লেনদেন | ৪০–৫০ | `#d97706` | 4 | ⏳ Pending | Capital vs Revenue Sorter, Deferred Revenue Expense Lab (বিলম্বিত মুনাফা জাতীয় ব্যয়), Impact on Income Statement vs Balance Sheet |
| 5 | হিসাব | ৫১–৬১ | `#059669` | 4 | ⏳ Pending | 5-Head Account Classifier (`A, L, E, R, Ex`), Modern Dr/Cr Rule Engine, T-Form vs Running Balance Lab |
| 6 | জাবেদা | ৬২–৮১ | `#2563eb` | 5 | ⏳ Pending | Interactive Journal Entry Builder (সাধারণ জাবেদা), Trade vs Cash Discount Lab, Special Journals (ক্রয়/বিক্রয়/ফেরত জাবেদা) |
| 7 | খতিয়ান | ৮২–১০৬ | `#4f46e5` | 5 | ⏳ Pending | Journal-to-Ledger Posting Flow (`M.flyArc`), T-Account & Running-Balance Balancing Lab (ব্যালেন্স c/d ও b/d) |
| 8 | নগদান বই | ১০৭–১২৮ | `#0891b2` | 5 | ⏳ Pending | Single / Double / Triple Column Cash Book Lab, Contra Entry (কন্ট্রা দাখিলা C) Visualizer, Petty Cash Book |
| 9 | রেওয়ামিল | ১২৯–১৪৩ | `#ea580c` | 4 | ⏳ Pending | Trial Balance Dr/Cr Builder, Error Detective (করণিক ভুল বনাম নীতিগত ভুল), Suspense Account (অনিশ্চিত হিসাব) Lab |
| 10 | আর্থিক বিবরণী | ১৪৪–১৭৯ | `#be123c` | 6 | ⏳ Pending | Multi-Step Income Statement Lab, Owner's Equity Statement, Classified Balance Sheet + Adjustment Simulator (সমন্বয় দাখিলা) |
| 11 | পণ্যের ক্রয়মূল্য, উৎপাদন ব্যয় ও বিক্রয়মূল্য | ১৮০–১৯৪ | `#9333ea` | 4 | ⏳ Pending | Cost Sheet Stacker (মুখ্য ব্যয় → কারখানা ব্যয় → উৎপাদন ব্যয় → মোট ব্যয় → বিক্রয়মূল্য), Tender/Profit Margin Calculator |
| 12 | পারিবারিক ও আত্মকর্মসংস্থানমূলক উদ্যোগের হিসাব | ১৯৫–২১৩ | `#16a34a` | 4 | ⏳ Pending | Family Receipt & Payment Lab, Income-Expenditure Surplus Builder, Family Balance Sheet & Self-Employment Tracker |
