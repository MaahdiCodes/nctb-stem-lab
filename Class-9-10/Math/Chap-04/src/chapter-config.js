/* General Math Chapter 4 (সূচক ও লগারিদম) Shared Config & Pocket Formula Drawer */
window.NCTB_CHAPTER = {
  mode: 'math',
  storagePrefix: 'nctb:c9-10:math:ch04:',
  drawerIcon: '📐',
  drawerLabel: 'সূত্র কার্ড',
  drawerTitle: '📐 অধ্যায় ৪: সূচক ও লগারিদমের সূত্র ও ভিত্তি কার্ড',
  drawer: [
    {
      title: '⚡ সূচকের মূল বিধি ও n-তম মূল (পৃ. ৭৬–৮০)',
      body: `<b>গুণ ও ভাগ:</b> <span class="m">aᵐ × aⁿ = aᵐ⁺ⁿ</span> · <span class="m">aᵐ / aⁿ = aᵐ⁻ⁿ</span><br>
        <b>ঘাতের ঘাত ও বণ্টন:</b> <span class="m">(aᵐ)ⁿ = aᵐⁿ</span> · <span class="m">(ab)ⁿ = aⁿbⁿ</span> · <span class="m">(a/b)ⁿ = aⁿ/bⁿ</span><br>
        <b>শূন্য ও ঋণাত্মক সূচক:</b> <span class="m">a⁰ = 1 (a ≠ 0)</span> · <span class="m">a⁻ⁿ = 1/aⁿ</span><br>
        <b>n-তম মূল:</b> <span class="m">ⁿ√a = a^(1/n)</span> · <b>সমীকরণ:</b> <span class="m">aˣ = aʸ ⇒ x = y (a &gt; 0, a ≠ 1)</span>`
    },
    {
      title: '🔄 লগারিদমের সংজ্ঞা ও মৌলিক বিধি (পৃ. ৮২–৮৪)',
      body: `<b>সেতু:</b> <span class="m">aˣ = N ⇔ x = logₐN</span> (<span class="m">a &gt; 0, a ≠ 1, N &gt; 0</span>)<br>
        <b>শূন্য ও এক লগ:</b> <span class="m">logₐ1 = 0</span> · <span class="m">logₐa = 1</span><br>
        <b>গুণ, ভাগ ও ঘাত:</b> <span class="m">logₐ(MN) = logₐM + logₐN</span> · <span class="m">logₐ(M/N) = logₐM − logₐN</span> · <span class="m">logₐMʳ = r logₐM</span><br>
        <b>ভিত্তি পরিবর্তন:</b> <span class="m">logₐM = log_b M × logₐb</span> · <span class="m">logₐb = 1 / log_b a</span>`
    },
    {
      title: '🚀 বৈজ্ঞানিক রূপ ও লগ পদ্ধতি (পৃ. ৮৭)',
      body: `<b>বৈজ্ঞানিক (আদর্শ) রূপ:</b> <span class="m">a × 10ⁿ</span>, যেখানে <b><span class="m">1 ≤ a &lt; 10</span></b> এবং <span class="m">n ∈ ℤ</span>।<br>
        <b>স্বাভাবিক লগ (Napier):</b> ভিত্তি <span class="m">e ≈ 2.71828</span> (<span class="m">logₑx = ln x</span>)।<br>
        <b>সাধারণ লগ (Briggs):</b> ভিত্তি <span class="m">10</span> (<span class="m">log₁₀x</span>); ভিত্তি না থাকলে সংখ্যার ক্ষেত্রে <span class="m">10</span> ও বীজগণিতীয় রাশিতে <span class="m">e</span> ধরা হয়।`
    },
    {
      title: '🎯 সাধারণ লগের পূর্ণক ও অংশক (পৃ. ৮৮–৯০)',
      body: `<b>পূর্ণ অংশ থাকলে (mটি অঙ্ক):</b> পূর্ণক = <b><span class="m">m − 1</span></b> (যেমন <span class="m">6237</span> → <span class="m">4 − 1 = 3</span>)।<br>
        <b>পূর্ণ অংশ না থাকলে (দশমিকের পর kটি শূন্য):</b> পূর্ণক = <b><span class="m">−(k + 1)</span></b> (যেমন <span class="m">0.0035</span> → <span class="m">−3 = 3̄</span>)।<br>
        <b>অংশক (Mantissa):</b> সর্বদা <span class="m">0 ≤ অংশক &lt; 1</span> (অঋণাত্মক!); তাই ঋণাত্মক পূর্ণকের ওপর বার চিহ্ন (<span class="m">3̄.92221</span>) দেওয়া হয়।`
    }
  ]
};
