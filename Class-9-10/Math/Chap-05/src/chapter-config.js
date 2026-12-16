/* General Math Chapter 5 (এক চলকবিশিষ্ট সমীকরণ) Shared Config & Pocket Formula Drawer */
window.NCTB_CHAPTER = {
  mode: 'math',
  storagePrefix: 'nctb:c9-10:math:ch05:',
  drawerIcon: '📐',
  drawerLabel: 'সূত্র কার্ড',
  drawerTitle: '📐 অধ্যায় ৫: এক চলকবিশিষ্ট সমীকরণের সূত্র ও ভিত্তি কার্ড',
  drawer: [
    {
      title: '⚖️ সমীকরণ বনাম অভেদ ও ঘাত (পৃ. ৯৩–৯৫)',
      body: `<b>সমীকরণের ঘাত:</b> চলকের সর্বোচ্চ ঘাত (যেমন <span class="m">a²x + b = 0</span>-এ <span class="m">x</span> চলক হলে ঘাত <b>1</b>)।<br>
        <b>মূল সংখ্যা:</b> ঘাত <span class="m">n</span> হলে সর্বাধিক <span class="m">n</span>টি মূল থাকে (যেমন <span class="m">(x − 4)² = 0</span>-এর মূল <b>২টি</b>: <span class="m">4, 4</span>, সমাধান সেট <span class="m">{4}</span>)।<br>
        <b>অভেদ (Identity):</b> চলকের সকল মানের জন্য সত্য (<span class="m">≡</span>); সকল অভেদই সমীকরণ, কিন্তু সকল সমীকরণ অভেদ নয়।`
    },
    {
      title: '🔧 একঘাত ও ভগ্নাংশ সমীকরণ (পৃ. ৯৫–১০০)',
      body: `<b>পক্ষান্তর ও আড়গুণন:</b> পক্ষ বদলালে <span class="m">+ ↔ −</span> এবং <span class="m">× ↔ ÷</span> হয়।<br>
        <b>সম-লব কৌশল:</b> <span class="m">N/D₁ = N/D₂</span> (যেখানে <span class="m">D₁ ≠ D₂</span>) হলে অবশ্যই <b><span class="m">N = 0</span></b>!<br>
        <b>অগ্রহণযোগ্য মূল (Extraneous):</b> যে মানে কোনো ভগ্নাংশের হর <span class="m">0</span> হয় (যেমন <span class="m">z = 1</span> হলে <span class="m">z − 1 = 0</span>), তা সমাধান সেটে থাকবে না (<span class="m">S = ∅</span> হতে পারে!)।`
    },
    {
      title: '⚡ দ্বিঘাত সমীকরণ ও শূন্য-গুণফল বিধি (পৃ. ১০১–১০৪)',
      body: `<b>আদর্শ রূপ:</b> <span class="m">ax² + bx + c = 0</span> (<span class="m">a ≠ 0</span>)।<br>
        <b>শূন্য-গুণফল বিধি:</b> <span class="m">ab = 0 ⇔ a = 0</span> অথবা <span class="m">b = 0</span>।<br>
        <b>সতর্কতা:</b> <span class="m">y² = √3y</span>-কে কখনো <span class="m">y</span> দিয়ে ভাগ করবে না! পক্ষান্তর করে <span class="m">y(y − √3) = 0 ⇒ S = {0, √3}</span>।`
    },
    {
      title: '📐 বাস্তব সমস্যার দ্রুত মডেল (পৃ. ৯৮–১০৯)',
      body: `<b>দুই অঙ্কের সংখ্যা:</b> দশক <span class="m">x</span>, একক <span class="m">y</span> ⇒ সংখ্যা <b><span class="m">10x + y</span></b>; স্থান বিনিময়ে <b><span class="m">10y + x</span></b>।<br>
        <b>আয়তের ভিতরে রাস্তা (<span class="m">x</span> মি. চওড়া):</b> রাস্তা বাদে ক্ষেত্রফল = <b><span class="m">(L − 2x)(W − 2x)</span></b>।<br>
        <b>বৃত্তের জ্যা:</b> ব্যাসার্ধ <span class="m">r</span>, কেন্দ্র হতে জ্যা-এর দূরত্ব <span class="m">d</span>, অর্ধ-জ্যা <span class="m">h</span> ⇒ <b><span class="m">h² + d² = r²</span></b>।`
    }
  ]
};
