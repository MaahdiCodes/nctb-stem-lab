/* General Math Chapter 7 (ব্যাবহারিক জ্যামিতি) Shared Config & Pocket Formula Drawer */
window.NCTB_CHAPTER = {
  mode: 'math',
  storagePrefix: 'nctb:c9-10:math:ch07:',
  drawerIcon: '📐',
  drawerLabel: 'অঙ্কন কার্ড',
  drawerTitle: '📐 অধ্যায় ৭: ব্যাবহারিক জ্যামিতি — অঙ্কন কৌশল কার্ড',
  drawer: [
    {
      title: '🔺 ত্রিভুজ অঙ্কনের শর্ত ও কম্পাস কোণ (পৃ. ১৩৬–১৩৮)',
      body: `<b>নির্দিষ্ট ত্রিভুজের ৩টি স্বাধীন উপাত্ত:</b> SSS, SAS, ASA, AAS, RHS (সমকোণী)।<br>
        <b>ত্রিভুজ অসমতা:</b> <span class="m">|a − b| &lt; c &lt; a + b</span> এবং সমকোণী ত্রিভুজে সূক্ষ্মকোণদ্বয়ের সমষ্টি <span class="m">90°</span>।<br>
        <b>কম্পাসে কোণ:</b> ১টি চাপ = <span class="m">60°</span> · ২টি চাপ = <span class="m">120°</span> · <span class="m">60°</span>-এর অর্ধেক = <span class="m">30°</span> · <span class="m">60°</span> ও <span class="m">120°</span>-এর মাঝে = <span class="m">90°</span> · <span class="m">90°</span>-এর অর্ধেক = <span class="m">45°</span>।`
    },
    {
      title: '📏 সম্পাদ্য ১, ২ ও ৩ — ত্রিভুজের ৩ বড় কৌশল (পৃ. ১৩৮–১৪৩)',
      body: `<b>সম্পাদ্য ১ (ভূমি a, ∠x, সমষ্টি s):</b> <span class="m">BD = s</span> কেটে <span class="m">C,D</span> যোগ; <span class="m">C</span> বিন্দুতে <span class="m">∠DCA = ∠BDC</span> আঁকলে <span class="m">AC = AD ⇒ AB + AC = s</span>।<br>
        <b>সম্পাদ্য ২ (ভূমি a, ∠x, অন্তর d):</b> <span class="m">BD = d</span> কেটে <span class="m">C,D</span> যোগ; <span class="m">∠DCA = ∠ADC</span> (বড় বাহু সংলগ্ন) আঁকলে <span class="m">|AB − AC| = d</span>।<br>
        <b>সম্পাদ্য ৩ (পরিসীমা p, ∠x, ∠y):</b> <span class="m">DF = p</span> নিয়ে দুই প্রান্তে <span class="m">½∠x</span> ও <span class="m">½∠y</span> এঁকে <span class="m">A</span> বিন্দুতে আবার ওই অর্ধকোণ কপি করলে <span class="m">△ABC</span> মিলে যায়!`
    },
    {
      title: '▱ চতুর্ভুজ ও সামান্তরিক অঙ্কন — সম্পাদ্য ৪ ও ৫ (পৃ. ১৪৪–১৪৭)',
      body: `<b>নির্দিষ্ট চতুর্ভুজ:</b> <b>৫টি</b> স্বাধীন উপাত্ত (৪ বাহু ১ কোণ · ৪ বাহু ১ কর্ণ · ৩ বাহু ২ কর্ণ · ৩ বাহু ২ অন্তর্ভুক্ত কোণ · ২ বাহু ৩ কোণ)।<br>
        <b>বিশেষ চতুর্ভুজের ন্যূনতম উপাত্ত:</b> সামান্তরিক = <b>৩টি</b> · আয়ত = <b>২টি</b> · রম্বস = <b>২টি</b> · বর্গ = <b>১টি</b>!<br>
        <b>সম্পাদ্য ৪ (কর্ণ a, b ও ∠x):</b> <span class="m">AC = a</span>-এর মধ্যবিন্দু <span class="m">O</span>-তে <span class="m">∠x</span> এঁকে দুই পাশে <span class="m">½b</span> কাটো।<br>
        <b>সম্পাদ্য ৫ (কর্ণ a, b ও বাহু c):</b> <span class="m">AB = c</span> থেকে <span class="m">½a</span> ও <span class="m">½b</span> চাপে <span class="m">O</span> নির্ণয় করে সমান বর্ধিত করো।`
    },
    {
      title: '⏢ ট্রাপিজিয়াম, রম্বস ও বর্গের স্মার্ট নিয়ম (পৃ. ১৪৭–১৫১)',
      body: `<b>ট্রাপিজিয়াম (a &gt; b, ∠x, ∠y):</b> <span class="m">AB = a</span> থেকে <span class="m">AE = b</span> কেটে <span class="m">E</span>-তে <span class="m">EC ∥ AY</span> ও <span class="m">C</span>-তে <span class="m">CD ∥ BA</span> আঁকো।<br>
        <b>রম্বস:</b> চার বাহু সমান, কর্ণদ্বয় পরস্পরকে <b>সমকোণে সমদ্বিখণ্ডিত</b> করে। পরিসীমা <span class="m">p</span> হলে বাহু = <span class="m">p/4</span>।<br>
        <b>বর্গক্ষেত্র:</b> প্রতিটি কোণ <span class="m">90°</span>, কর্ণ = <span class="m">√2 × বাহু</span>, পরিসীমা <span class="m">p</span> হলে বাহু = <span class="m">p/4</span>।`
    }
  ]
};
