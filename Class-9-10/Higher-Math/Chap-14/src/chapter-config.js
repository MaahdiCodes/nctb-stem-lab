/* Higher Math Chapter 14 (সম্ভাবনা) Shared Config & Pocket Formula Drawer */
window.NCTB_CHAPTER = {
  mode: 'math',
  storagePrefix: 'nctb:c9-10:hmath:ch14:',
  drawerIcon: '🎲',
  drawerLabel: 'সম্ভাবনা সূত্র কার্ড',
  drawerTitle: '🎲 উচ্চতর গণিত অধ্যায় ১৪: সম্ভাবনা — পকেট সূত্র কার্ড',
  drawer: [
    {
      title: '🎯 মৌলিক সূত্র ও সীমা (পৃ. ৩০৭–৩০৮)',
      body: `• <b>যুক্তিভিত্তিক সম্ভাবনা:</b> <span class="m">P(E) = অনুকূল ফলাফল / সমগ্র সম্ভাব্য ফলাফল</span><br>
        • <b>সীমা:</b> যেকোনো ঘটনা <span class="m">A</span>-এর জন্য <b><span class="m">0 ≤ P(A) ≤ 1</span></b>!<br>
        • <b>নিশ্চিত ঘটনা:</b> <span class="m">P = 1</span> · <b>অসম্ভব ঘটনা:</b> <span class="m">P = 0</span><br>
        • <b>পূরক ঘটনা ("না ঘটা"):</b> <b><span class="m">P(A′) = 1 − P(A)</span></b>!`
    },
    {
      title: '📊 তথ্যভিত্তিক (Empirical) সম্ভাবনা (পৃ. ৩০৯–৩১০)',
      body: `• <b>আপেক্ষিক গণসংখ্যা:</b> <span class="m">P(E) ≈ ঘটনা ঘটার সংখ্যা / মোট পরীক্ষণের সংখ্যা</span><br>
        • পরীক্ষণ সংখ্যা (<span class="m">N</span>) যত বাড়ে, আপেক্ষিক গণসংখ্যা প্রকৃত সম্ভাবনার তত কাছাকাছি যায়!<br>
        • <b>পরস্পর বিচ্ছিন্ন <span class="m">A, B</span>:</b> <span class="m">P(A অথবা B) = P(A) + P(B)</span>।`
    },
    {
      title: '🌳 Probability Tree ও নমুনাক্ষেত্র (পৃ. ৩১০–৩১৪)',
      body: `• <b><span class="m">n</span>টি মুদ্রা নিক্ষেপ:</b> মোট নমুনা বিন্দু = <b><span class="m">2ⁿ</span></b> (<span class="m">2→4, 3→8, 4→16</span>)<br>
        • <b>১টি ছক্কা + ১টি মুদ্রা:</b> মোট নমুনা বিন্দু = <span class="m">6 × 2 = <b>12</b></span><br>
        • <b>স্বাধীন ধাপ (উদা. ৯):</b> শাখা বরাবর সম্ভাবনা <b>গুণ</b> হয়: <span class="m">P(A ও B) = P(A) × P(B)</span>!`
    },
    {
      title: '⚠️ "কমপক্ষে" বনাম "বড়োজোর" শর্টকাট (পৃ. ৩১১–৩১৫)',
      body: `• <b>কমপক্ষে ১টি T (৩ মুদ্রা):</b> <span class="m">1 − P(HHH) = 1 − 1/8 = <b>7/8</b></span><br>
        • <b>বড়োজোর ২টি T (৩ মুদ্রা):</b> <span class="m">1 − P(TTT) = 1 − 1/8 = <b>7/8</b></span><br>
        • <b>প্রতিস্থাপন না করে (নমুনা ৫গ):</b> প্রতিবার বল তোলার পর <b>লব ও হর উভয়ই ১ করে কমে</b>!`
    }
  ]
};
