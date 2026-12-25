/* Higher Math Chapter 6 (অসমতা) Shared Config & Pocket Formula Drawer */
window.NCTB_CHAPTER = {
  mode: 'math',
  storagePrefix: 'nctb:c9-10:hmath:ch06:',
  drawerIcon: '↔️',
  drawerLabel: 'অসমতা সূত্র কার্ড',
  drawerTitle: '↔️ উচ্চতর গণিত অধ্যায় ৬: অসমতা — পকেট সূত্র কার্ড',
  drawer: [
    {
      title: '⚖️ অসমতার ৪ মৌলিক বিধি (পৃ. ১২৩–১২৪)',
      body: `• <span class="m">a &gt; b ⟺ a − b &gt; 0</span> এবং <span class="m">a &lt; b ⟺ b &gt; a</span>।<br>
        • <b>যোগ/বিয়োগ:</b> <span class="m">a &gt; b ⇒ a ± c &gt; b ± c</span> (চিহ্ন অপরিবর্তিত)।<br>
        • <b>ধনাত্মক গুণ/ভাগ (<span class="m">c &gt; 0</span>):</b> <span class="m">ac &gt; bc</span> এবং <span class="m">a/c &gt; b/c</span> (চিহ্ন ঠিক থাকে)।<br>
        • <b>⚠️ ঋণাত্মক গুণ/ভাগ (<span class="m">c &lt; 0</span>):</b> <b><span class="m">ac &lt; bc</span></b> এবং <b><span class="m">a/c &lt; b/c</span></b> (<b>অসমতার দিক উল্টে যায়!</b>)`
    },
    {
      title: '⭕ সংখ্যারেখা বনাম খোলা/ভরাট বৃত্ত (অনু. ৬.১)',
      body: `• <b><span class="m">&lt;</span> বা <span class="m">&gt;</span> (কঠোর অসমতা):</b> <b>খোলা বৃত্ত (○)</b> — প্রান্তবিন্দুটি সমাধান সেটে নেই!<br>
        • <b><span class="m">≤</span> বা <span class="m">≥</span> (অকঠোর অসমতা):</b> <b>ভরাট বৃত্ত (●)</b> — প্রান্তবিন্দুটিও সমাধান সেটে আছে!<br>
        • <b><span class="m">a(x + b) &lt; c</span>:</b> <span class="m">a &gt; 0</span> হলে <span class="m">x &lt; c/a − b</span>; <span class="m">a &lt; 0</span> হলে <span class="m">x &gt; c/a − b</span>!`
    },
    {
      title: '✈️ বাস্তব সমস্যার বাংলা সংকেত (অনু. ৬.২)',
      body: `• <b>"অনূর্ধ্ব / সর্বোচ্চ / বেশি নয়"</b> ⇒ <b><span class="m">≤</span></b><br>
        • <b>"কমপক্ষে / ন্যূনতম / কম নয়"</b> ⇒ <b><span class="m">≥</span></b><br>
        • <b>"অপেক্ষা কম / ছোট"</b> ⇒ <b><span class="m">&lt;</span></b> ; <b>"অপেক্ষা বেশি / বড়"</b> ⇒ <b><span class="m">&gt;</span></b><br>
        • <b>বায়ুপ্রবাহ:</b> প্রতিকূলে বেগ = <span class="m">v − w</span> (সময় বেশি লাগে), অনুকূলে বেগ = <span class="m">v + w</span>!`
    },
    {
      title: '🗺️ দুই চলকের অর্ধতল ছায়াচিত্র (অনু. ৬.৩)',
      body: `• প্রথমে সীমানারেখা <b><span class="m">ax + by + c = 0</span></b> আঁকো (<span class="m">≤, ≥</span> ⇒ টানা রেখা; <span class="m">&lt;, &gt;</span> ⇒ ড্যাশ রেখা)।<br>
        • মূলবিন্দু <b><span class="m">(0, 0)</span></b> বসাও: সত্য হলে মূলবিন্দুর দিক ছায়া, মিথ্যা হলে বিপরীত দিক ছায়া!<br>
        • রেখাটি <span class="m">(0, 0)</span> দিয়ে গেলে (যেমন <span class="m">y ≤ 2x</span>) অন্য বিন্দু যেমন <b><span class="m">(1, 0)</span></b> বসিয়ে পরীক্ষা করো!`
    }
  ]
};
