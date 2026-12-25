/* Higher Math Chapter 5 (সমীকরণ) Shared Config & Pocket Formula Drawer */
window.NCTB_CHAPTER = {
  mode: 'math',
  storagePrefix: 'nctb:c9-10:hmath:ch05:',
  drawerIcon: '📈',
  drawerLabel: 'সমীকরণ সূত্র কার্ড',
  drawerTitle: '📈 উচ্চতর গণিত অধ্যায় ৫: সমীকরণ — পকেট সূত্র কার্ড',
  drawer: [
    {
      title: '🎯 দ্বিঘাত সূত্র ও নিশ্চায়ক D = b² − 4ac',
      body: `• <b>আদর্শ রূপ:</b> <span class="m">ax² + bx + c = 0</span> (<span class="m">a ≠ 0</span>) ⇒ <b><span class="m">x = (−b ± √(b² − 4ac)) / 2a</span></b><br>
        • <span class="m">D &gt; 0</span> ও পূর্ণবর্গ ⇒ মূলদ্বয় <b>বাস্তব, অসমান ও মূলদ</b>।<br>
        • <span class="m">D &gt; 0</span> ও অপূর্ণবর্গ ⇒ মূলদ্বয় <b>বাস্তব, অসমান ও অমূলদ</b>।<br>
        • <span class="m">D = 0</span> ⇒ মূলদ্বয় <b>বাস্তব ও সমান</b> (<span class="m">x = −b/2a, −b/2a</span>)।<br>
        • <span class="m">D &lt; 0</span> ⇒ <b>বাস্তব মূল নেই</b>!`
    },
    {
      title: '🔎 বর্গমূলযুক্ত সমীকরণ ও অবান্তর মূল (Ex 5.2)',
      body: `• উভয় পক্ষে বর্গ করলে নতুন <b>অবান্তর মূল (Extraneous Root)</b> ঢুকে পড়তে পারে!<br>
        • তাই প্রতিটি প্রাপ্ত মান মূল সমীকরণে বসিয়ে <b>শুদ্ধি পরীক্ষা (বামপক্ষ = ডানপক্ষ)</b> বাধ্যতামূলক।<br>
        • বর্গমূল চিহ্ন <span class="m">√(·)</span> সর্বদা <b>অঋণাত্মক (≥ 0)</b> মান দেয়!`
    },
    {
      title: '⚡ সূচকীয় সমীকরণ (Ex 5.3 & 5.6)',
      body: `• <span class="m">a &gt; 0, a ≠ 1</span> হলে <b><span class="m">aˣ = aᵐ ⟺ x = m</span></b>; এবং <b><span class="m">aˣ = 1 ⟺ x = 0</span></b>।<br>
        • ভিত্তি অসমান হলে (<span class="m">aˣ = bˣ, a ≠ b</span>) ⇒ <span class="m">(a/b)ˣ = 1 ⇒ x = 0</span>!<br>
        • দ্বিঘাত প্রতিস্থাপনে <span class="m">p = aˣ</span> ধরলে সর্বদা <b><span class="m">p &gt; 0</span></b> (ঋণাত্মক <span class="m">p</span> বর্জনীয়!)।`
    },
    {
      title: '📊 দুই চলক ও লেখচিত্র (Ex 5.4, 5.5, 5.7)',
      body: `• <span class="m">x² + y²</span> ও <span class="m">xy</span> থাকলে <span class="m">(x ± y)² = x² + y² ± 2xy</span> ব্যবহার করো!<br>
        • লেখচিত্রে <span class="m">y = ax² + bx + c</span>-এর <b>X-অক্ষের ছেদবিন্দুর ভুজ (<span class="m">x</span>-মান)</b>-ই সমীকরণের মূল!<br>
        • <span class="m">a &gt; 0</span> ⇒ পরাবৃত্ত ঊর্ধ্বমুখী (∪); <span class="m">a &lt; 0</span> ⇒ নিম্নমুখী (∩); শীর্ষবিন্দু <span class="m">x = −b/(2a)</span>।`
    }
  ]
};
