/* General Math Chapter 9 (ত্রিকোণমিতিক অনুপাত) Shared Config & Pocket Formula Drawer */
window.NCTB_CHAPTER = {
  mode: 'math',
  storagePrefix: 'nctb:c9-10:math:ch09:',
  drawerIcon: '🔺',
  drawerLabel: 'ত্রিকোণমিতি কার্ড',
  drawerTitle: '🔺 অধ্যায় ৯: ত্রিকোণমিতিক অনুপাত — সূত্র ও মান কার্ড',
  drawer: [
    {
      title: '📐 ৬টি অনুপাত ও বিপরীত সম্পর্ক (পৃ. ১৭৭–১৭৮)',
      body: `<b><span class="m">sin θ</span></b> = বিপরীত / অতিভুজ · <b><span class="m">cos θ</span></b> = সন্নিহিত / অতিভুজ · <b><span class="m">tan θ</span></b> = বিপরীত / সন্নিহিত।<br>
        <b>বিপরীত:</b> <span class="m">cosec θ = 1/sin θ</span> · <span class="m">sec θ = 1/cos θ</span> · <span class="m">cot θ = 1/tan θ</span>।<br>
        <b>ভাগফল:</b> <span class="m">tan θ = sin θ / cos θ</span> এবং <span class="m">cot θ = cos θ / sin θ</span>।`
    },
    {
      title: '⚡ ৩টি পিথাগোরীয় অভেদাবলি (পৃ. ১৭৯)',
      body: `<b>১.</b> <span class="m">sin²θ + cos²θ = 1</span> ⇒ <span class="m">sin²θ = 1 − cos²θ</span>, <span class="m">cos²θ = 1 − sin²θ</span>।<br>
        <b>২.</b> <span class="m">sec²θ − tan²θ = 1</span> ⇒ <span class="m">(sec θ + tan θ)(sec θ − tan θ) = 1</span>।<br>
        <b>৩.</b> <span class="m">cosec²θ − cot²θ = 1</span> ⇒ <span class="m">(cosec θ + cot θ)(cosec θ − cot θ) = 1</span>।`
    },
    {
      title: '🎯 আদর্শ কোণের মান (0°, 30°, 45°, 60°, 90°)',
      body: `<b><span class="m">sin</span>:</b> <span class="m">0, ½, 1/√2, √3/2, 1</span> (সূত্র: <span class="m">√(0/4)..√(4/4)</span>)।<br>
        <b><span class="m">cos</span>:</b> <span class="m">1, √3/2, 1/√2, ½, 0</span> (উল্টো ক্রম!)।<br>
        <b><span class="m">tan</span>:</b> <span class="m">0, 1/√3, 1, √3, অসংজ্ঞায়িত</span>।`
    },
    {
      title: '🔄 পূরক কোণ ও সমীকরণ কৌশল (পৃ. ১৮৮–১৯৫)',
      body: `<b>পূরক কোণ:</b> <span class="m">sin(90°−θ) = cos θ</span> · <span class="m">cos(90°−θ) = sin θ</span> · <span class="m">tan(90°−θ) = cot θ</span> · <span class="m">sec(90°−θ) = cosec θ</span>।<br>
        <b>সমীকরণ:</b> দ্বিঘাত সমীকরণে <span class="m">sin²θ = 1−cos²θ</span> বসিয়ে এক চলকে এনে উৎপাদকে বিশ্লেষণ করো (সূক্ষ্মকোণ <span class="m">0° &lt; θ &lt; 90°</span> যাচাই করো)।`
    }
  ]
};
