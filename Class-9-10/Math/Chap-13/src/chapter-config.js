/* General Math Chapter 13 (সসীম ধারা) Shared Config & Pocket Formula Drawer */
window.NCTB_CHAPTER = {
  mode: 'math',
  storagePrefix: 'nctb:c9-10:math:ch13:',
  drawerIcon: '∑',
  drawerLabel: 'ধারা সূত্র কার্ড',
  drawerTitle: '∑ অধ্যায় ১৩: সসীম ধারা — সূত্র কার্ড',
  drawer: [
    {
      title: '🪜 সমান্তর ধারা (AP) — পৃ. ২৫০–২৫৫',
      body: `<b>সাধারণ অন্তর:</b> <span class="m">d = দ্বিতীয় পদ − প্রথম পদ</span><br>
        <b><span class="m">n</span>-তম পদ:</b> <span class="m">a + (n − 1)d</span><br>
        <b>প্রথম <span class="m">n</span> পদের সমষ্টি:</b> <span class="m">Sₙ = (n/2){2a + (n − 1)d} = (n/2)(a + p)</span><br>
        <b>শর্টকাট (বিজোড় পদ):</b> <span class="m">S₂ₖ₋₁ = (2k − 1) × মধ্যপদ Tₖ</span> (যেমন <span class="m">S₃₃ = 33·T₁₇</span>)!`
    },
    {
      title: '🧱 স্বাভাবিক সংখ্যার সমষ্টি, বর্গ ও ঘন — পৃ. ২৫৫–২৫৮',
      body: `<b>১ + ২ + ... + n:</b> <span class="m">n(n + 1) / 2</span><br>
        <b>১² + ২² + ... + n²:</b> <span class="m">n(n + 1)(2n + 1) / 6</span><br>
        <b>১³ + ২³ + ... + n³:</b> <span class="m">{n(n + 1) / 2}² = (Σn)²</span>!`
    },
    {
      title: '🚀 গুণোত্তর ধারা (GP) — পৃ. ২৫৯–২৬৩',
      body: `<b>সাধারণ অনুপাত:</b> <span class="m">r = দ্বিতীয় পদ / প্রথম পদ</span><br>
        <b><span class="m">n</span>-তম পদ:</b> <span class="m">a · rⁿ⁻¹</span><br>
        <b>সমষ্টি (<span class="m">r &gt; 1</span>):</b> <span class="m">Sₙ = a(rⁿ − 1) / (r − 1)</span><br>
        <b>সমষ্টি (<span class="m">r &lt; 1</span>):</b> <span class="m">Sₙ = a(1 − rⁿ) / (1 − r)</span>`
    },
    {
      title: '⚡ লগ ও অদ্ভুত ধারার বোর্ড ট্রিক',
      body: `<b><span class="m">log 2 + log 4 + log 8 + ...</span></b> = <span class="m">log 2 + 2 log 2 + 3 log 2 + ...</span> — এটি <b>সমান্তর ধারা</b> (<span class="m">d = log 2</span>)!<br>
        <b><span class="m">a, b, c</span> সমান্তর হলে:</b> <span class="m">b = (a + c)/2</span>; <b>গুণোত্তর হলে:</b> <span class="m">b² = ac</span>।`
    }
  ]
};
