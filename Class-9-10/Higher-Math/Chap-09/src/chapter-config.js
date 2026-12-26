/* Higher Math Chapter 9 (সূচকীয় ও লগারিদমীয় ফাংশন) Shared Config & Pocket Formula Drawer */
window.NCTB_CHAPTER = {
  mode: 'math',
  storagePrefix: 'nctb:c9-10:hmath:ch09:',
  drawerIcon: '📈',
  drawerLabel: 'সূচক ও লগ সূত্র কার্ড',
  drawerTitle: '📈 উচ্চতর গণিত অধ্যায় ৯: সূচকীয় ও লগারিদমীয় ফাংশন — সূত্র কার্ড',
  drawer: [
    {
      title: '⚡ মূলদ ও ভগ্নাংশ সূচক (অনু. ৯.১)',
      body: `• <span class="m">a^(1/n) = ⁿ√a</span> · <span class="m">a^(m/n) = (ⁿ√a)ᵐ = ⁿ√(aᵐ)</span> (<span class="m">a &gt; 0</span>)<br>
        • <span class="m">aˣ = bʸ = cᶻ = k</span> এবং <span class="m">b² = ac</span> ⇒ <b><span class="m">1/x + 1/z = 2/y</span></b>!<br>
        • <span class="m">a^(1/x) = b^(1/y) = c^(1/z)</span> এবং <span class="m">abc = 1</span> ⇒ <b><span class="m">x + y + z = 0</span></b>!`
    },
    {
      title: '🔗 লগারিদম ও ভিত্তি পরিবর্তন (অনু. ৯.২)',
      body: `• <span class="m">aˣ = N ⟺ logₐN = x</span> (<span class="m">a &gt; 0, a ≠ 1, N &gt; 0</span>)<br>
        • <b>ভিত্তি পরিবর্তন:</b> <b><span class="m">logₐP = log_b P × logₐb</span></b> · <span class="m">logₐb = 1 / log_b a</span><br>
        • <b>বিশেষ অভেদ:</b> <b><span class="m">x^(logₐy) = y^(logₐx)</span></b> · <span class="m">log_(√a) b = 2 logₐb</span>!`
    },
    {
      title: '🪞 সূচকীয় ও লগ ফাংশন (y = x দর্পণ!)',
      body: `• <b><span class="m">y = aˣ</span> (<span class="m">a &gt; 0, a ≠ 1</span>):</b> ডোমেইন <b><span class="m">ℝ</span></b>, রেঞ্জ <b><span class="m">(0, ∞)</span></b>, বিন্দু <b><span class="m">(0, 1)</span></b>!<br>
        • <b><span class="m">y = logₐx</span> বা <span class="m">ln x</span>:</b> ডোমেইন <b><span class="m">(0, ∞)</span></b>, রেঞ্জ <b><span class="m">ℝ</span></b>, বিন্দু <b><span class="m">(1, 0)</span></b>!<br>
        • <b><span class="m">y = ln((a+x)/(a−x))</span>:</b> ডোমেইন <b><span class="m">(−a, a)</span></b>, রেঞ্জ <b><span class="m">ℝ</span></b>!`
    },
    {
      title: '📐 পরমমান ফাংশন |x| (অনু. ৯.২ নং ৬)',
      body: `• <span class="m">|x| = x</span> (<span class="m">x ≥ 0</span>), <span class="m">−x</span> (<span class="m">x &lt; 0</span>) ⇒ V-আকৃতির লেখচিত্র!<br>
        • <span class="m">f(x) = x + |x|</span>: <span class="m">x ≤ 0</span> হলে <span class="m">0</span>, <span class="m">x &gt; 0</span> হলে <span class="m">2x</span>।<br>
        • সিগনাম <span class="m">|x|/x</span> (<span class="m">x ≠ 0</span>), <span class="m">0</span> (<span class="m">x = 0</span>): ডোমেইন <span class="m">ℝ</span>, রেঞ্জ <b><span class="m">{−1, 0, 1}</span></b>!`
    }
  ]
};
