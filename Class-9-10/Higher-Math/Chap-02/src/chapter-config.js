/* Higher Math Chapter 2 (বীজগাণিতিক রাশি) Shared Config & Pocket Formula Drawer */
window.NCTB_CHAPTER = {
  mode: 'math',
  storagePrefix: 'nctb:c9-10:hmath:ch02:',
  drawerIcon: '📈',
  drawerLabel: 'বীজগাণিতিক রাশি কার্ড',
  drawerTitle: '📈 উচ্চতর গণিত অধ্যায় ২: বীজগাণিতিক রাশি — সূত্র কার্ড',
  drawer: [
    {
      title: '📐 বহুপদী, মাত্রা ও ভাগ সূত্র',
      body: `• <b>বহুপদী শর্ত:</b> চলকের ঘাত সর্বদা অঋণাত্মক পূর্ণসংখ্যা (<span class="m">0, 1, 2, ...</span>)।<br>
        • <b>গুণফলের মাত্রা:</b> <span class="m">deg(P·Q) = deg(P) + deg(Q)</span> · <b>ভাগফলের মাত্রা:</b> <span class="m">deg(P) − deg(Q)</span><br>
        • <b>ভাগ সূত্র:</b> <span class="m">P(x) = F(x)Q(x) + R(x)</span> (<span class="m">R = 0</span> অথবা <span class="m">deg(R) &lt; deg(Q)</span>)।`
    },
    {
      title: '⚡ ভাগশেষ ও উৎপাদক উপপাদ্য',
      body: `• <span class="m">P(x)</span>-কে <span class="m">(x − a)</span> দিয়ে ভাগ করলে ভাগশেষ = <b><span class="m">P(a)</span></b>; <span class="m">(ax − b)</span> দিয়ে ভাগ করলে <b><span class="m">P(b/a)</span></b>!<br>
        • <b>উৎপাদক উপপাদ্য:</b> <span class="m">P(a) = 0 ⇔ (x − a)</span> হলো <span class="m">P(x)</span>-এর একটি উৎপাদক।`
    },
    {
      title: '🔄 সমমাত্রিক, প্রতিসম ও চক্রক্রমিক রাশি',
      body: `• <b>সমমাত্রিক:</b> প্রতিটি পদের মোট মাত্রা সমান।<br>
        • <b>প্রতিসম:</b> যেকোনো ২ চলক অদলবদল করলে রাশি অপরিবর্তিত থাকে।<br>
        • <b>চক্রক্রমিক:</b> <span class="m">a → b → c → a</span> চক্রাকারে বসালে অপরিবর্তিত! (প্রতিটি প্রতিসম রাশি চক্রক্রমিক, কিন্তু বিপরীতটি সবসময় সত্য নয়!)`
    },
    {
      title: '🧩 আংশিক ভগ্নাংশের ৫টি কাঠামো',
      body: `• একঘাত ভিন্ন: <span class="m">A/(x−a) + B/(x−b)</span><br>
        • অপ্রকৃত (লব ≥ হর মাত্রা): আগে ভাগফল <span class="m">Q(x) + ...</span><br>
        • পুনরাবৃত্ত <span class="m">(x−a)²</span>: <span class="m">A/(x−a) + B/(x−a)²</span><br>
        • অ-উৎপাদকীয় দ্বিঘাত <span class="m">(x²+k)</span>: <span class="m">(Bx+C)/(x²+k)</span>`
    }
  ]
};
