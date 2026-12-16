/* General Math Chapter 3 (বীজগাণিতিক রাশি) Shared Config & Pocket Formula Drawer */
window.NCTB_CHAPTER = {
  mode: 'math',
  storagePrefix: 'nctb:c9-10:math:ch03:',
  drawerIcon: '📐',
  drawerLabel: 'সূত্র কার্ড',
  drawerTitle: '📐 অধ্যায় ৩: বীজগাণিতিক রাশির সূত্র ও ভিত্তি কার্ড',
  drawer: [
    {
      title: '🟦 বর্গ সূত্র ও অনুসিদ্ধান্ত (পৃ. ৪৪–৪৫)',
      body: `<b>মূল সূত্র:</b> <span class="m">(a ± b)² = a² ± 2ab + b²</span> · <span class="m">a² − b² = (a+b)(a−b)</span><br>
        <b>অনুসিদ্ধান্ত:</b> <span class="m">a² + b² = (a+b)² − 2ab = (a−b)² + 2ab</span><br>
        <span class="m">(a+b)² = (a−b)² + 4ab</span> · <span class="m">ab = ((a+b)/2)² − ((a−b)/2)²</span><br>
        <b>৩-পদ বর্গ:</b> <span class="m">(a+b+c)² = a² + b² + c² + 2(ab + bc + ca)</span>`
    },
    {
      title: '🧊 ঘন সূত্র ও অনুসিদ্ধান্ত (পৃ. ৫০–৫১)',
      body: `<b>বিস্তৃতি:</b> <span class="m">(a ± b)³ = a³ ± 3a²b + 3ab² ± b³ = a³ ± b³ ± 3ab(a ± b)</span><br>
        <b>মান নির্ণয়:</b> <span class="m">a³ + b³ = (a+b)³ − 3ab(a+b)</span> · <span class="m">a³ − b³ = (a−b)³ + 3ab(a−b)</span><br>
        <b>উৎপাদক:</b> <span class="m">a³ ± b³ = (a ± b)(a² ∓ ab + b²)</span><br>
        <b>বিশেষ:</b> <span class="m">a + b + c = 0 ⇒ a³ + b³ + c³ = 3abc</span>`
    },
    {
      title: '🎯 উৎপাদক ও ভাগশেষ উপপাদ্য (পৃ. ৫৫–৬১)',
      body: `<b>মধ্যপদ:</b> <span class="m">x² + (a+b)x + ab = (x+a)(x+b)</span>; <span class="m">ax²+bx+c</span>-এ <span class="m">ac</span>-এর গুণনীয়ক সমষ্টি <span class="m">= b</span>।<br>
        <b>ভাগশেষ উপপাদ্য:</b> <span class="m">f(x)</span>-কে <span class="m">(x − a)</span> দ্বারা ভাগ করলে ভাগশেষ <span class="m">= f(a)</span>; <span class="m">(ax + b)</span> দ্বারা ভাগ করলে <span class="m">f(−b/a)</span>।<br>
        <b>উৎপাদক উপপাদ্য:</b> <span class="m">f(a) = 0 ⇔ (x − a)</span> একটি উৎপাদক (শূন্যায়ন পদ্ধতি)।`
    },
    {
      title: '💰 বাস্তব সমস্যার সূত্র (পৃ. ৬৪–৬৫)',
      body: `<b>কাজ ও দূরত্ব:</b> <span class="m">W = qnx</span> · <span class="m">d = vt</span> · স্রোতের অনুকূলে <span class="m">u + v</span>, প্রতিকূলে <span class="m">u − v</span>।<br>
        <b>নল ও চৌবাচ্চা:</b> <span class="m">Q(t) = Q₀ ± qt</span>।<br>
        <b>লাভ-ক্ষতি:</b> <span class="m">S = C(1 ± r)</span> · <b>সরল মুনাফা:</b> <span class="m">I = Pnr</span>, <span class="m">A = P(1 + nr)</span>।<br>
        <b>চক্রবৃদ্ধি সবৃদ্ধিমূল:</b> <span class="m">C = P(1 + r)ⁿ</span> (২ বছরে পার্থক্য <span class="m">= Pr²</span>)।`
    }
  ]
};
