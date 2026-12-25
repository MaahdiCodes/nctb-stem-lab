/* Higher Math Chapter 7 (অসীম ধারা) Shared Config & Pocket Formula Drawer */
window.NCTB_CHAPTER = {
  mode: 'math',
  storagePrefix: 'nctb:c9-10:hmath:ch07:',
  drawerIcon: '♾️',
  drawerLabel: 'অসীম ধারা সূত্র কার্ড',
  drawerTitle: '♾️ উচ্চতর গণিত অধ্যায় ৭: অসীম ধারা — পকেট সূত্র কার্ড',
  drawer: [
    {
      title: '🔢 অনুক্রম ও আংশিক সমষ্টি (পৃ. ১৩৬–১৩৮)',
      body: `• <b>অনুক্রম:</b> স্বাভাবিক সংখ্যা <span class="m">n</span>-এর ফাংশন <span class="m">{uₙ}</span>; পদগুলো কমা দিয়ে আলাদা।<br>
        • <b>অসীম ধারা:</b> অনুক্রমের পদগুলো <span class="m">+</span> চিহ্ন দিয়ে যুক্ত: <span class="m">u₁ + u₂ + u₃ + …</span><br>
        • <b>n-তম আংশিক সমষ্টি:</b> <span class="m">Sₙ = u₁ + u₂ + … + uₙ</span>।`
    },
    {
      title: '♾️ অসীম গুণোত্তর ধারার অসীমতক সমষ্টি (পৃ. ১৩৯)',
      body: `• ধারা: <span class="m">a + ar + ar² + …</span> (n-তম পদ = <b><span class="m">arⁿ⁻¹</span></b>)<br>
        • <b>অসীমতক সমষ্টি থাকার একমাত্র শর্ত:</b> <b><span class="m">|r| &lt; 1</span></b> অর্থাৎ <b><span class="m">−1 &lt; r &lt; 1</span></b>!<br>
        • তখন <b><span class="m">S∞ = a / (1 − r)</span></b>!<br>
        • <span class="m">|r| ≥ 1</span> (<span class="m">r ≥ 1</span> বা <span class="m">r ≤ −1</span>) হলে <b>কোনো অসীমতক সমষ্টি নেই!</b>`
    },
    {
      title: '🔁 পৌনঃপুনিক (আবৃত) দশমিক → ভগ্নাংশ (পৃ. ১৪০–১৪১)',
      body: `• আবৃত অংশটিকে অসীম গুণোত্তর ধারা হিসেবে লেখো!<br>
        • <span class="m">0.5̇ = 0.5 + 0.05 + …</span> (<span class="m">a = 0.5, r = 0.1</span>) ⇒ <span class="m">0.5 / 0.9 = 5/9</span><br>
        • <span class="m">0.1̇2̇ = 0.12 + 0.0012 + …</span> (<span class="m">r = 0.01</span>) ⇒ <span class="m">12/99 = 4/33</span>`
    },
    {
      title: '⚡ বোর্ডের ২ সুপার-কৌশল (পৃ. ১৪২–১৪৪)',
      body: `• <b><span class="m">1/(ax+b) + 1/(ax+b)² + …</span>:</b> শর্ত <span class="m">|1/(ax+b)| &lt; 1 ⟺ |ax+b| &gt; 1</span> ⇒ <span class="m">ax+b &gt; 1</span> অথবা <span class="m">ax+b &lt; −1</span>!<br>
        • <b><span class="m">d + dd + ddd + …</span> (n পদ):</b> <b><span class="m">(d/9)[ 10(10ⁿ − 1)/9 − n ]</span></b>!`
    }
  ]
};
