/* Higher Math Chapter 10 (দ্বিপদী বিস্তৃতি) Shared Config & Pocket Formula Drawer */
window.NCTB_CHAPTER = {
  mode: 'math',
  storagePrefix: 'nctb:c9-10:hmath:ch10:',
  drawerIcon: '🔺',
  drawerLabel: 'দ্বিপদী সূত্র কার্ড',
  drawerTitle: '🔺 উচ্চতর গণিত অধ্যায় ১০: দ্বিপদী বিস্তৃতি — পকেট সূত্র কার্ড',
  drawer: [
    {
      title: '🔺 প্যাসকেলের ত্রিভুজ ও পদসংখ্যা (অনু. ১০.১)',
      body: `• <span class="m">(a + b)ⁿ</span>-এর বিস্তৃতিতে মোট পদসংখ্যা = <b><span class="m">n + 1</span></b>!<br>
        • প্যাসকেলের প্রতিটি সংখ্যা = ঠিক ওপরের দুটি সংখ্যার যোগফল (<span class="m">ⁿCᵣ = ⁿ⁻¹Cᵣ₋₁ + ⁿ⁻¹Cᵣ</span>)।<br>
        • <span class="m">n</span>-তম সারির সহগগুলোর যোগফল = <b><span class="m">2ⁿ</span></b>! (<span class="m">n=5 ⇒ 1, 5, 10, 10, 5, 1</span>)`
    },
    {
      title: '🧮 ফ্যাক্টোরিয়াল ও দ্বিপদী সহগ ⁿCᵣ (পৃ. ২৩৩)',
      body: `• <b><span class="m">ⁿCᵣ = n! / (r!(n − r)!)</span></b> · <span class="m">0! = 1</span> · <span class="m">ⁿC₀ = ⁿCₙ = 1</span> · <span class="m">ⁿC₁ = n</span><br>
        • <b>প্রতিসমতা সূত্র:</b> <b><span class="m">ⁿCᵣ = ⁿC_{n−r}</span></b> ⇒ <span class="m">ⁿCₐ = ⁿC_b (a ≠ b) ⇒ <b>n = a + b</b></span>!`
    },
    {
      title: '🎯 সাধারণ পদ, মধ্যপদ ও x-মুক্ত পদ (অনু. ১০.২)',
      body: `• <b>(r + 1)-তম (সাধারণ) পদ:</b> <b><span class="m">T_{r+1} = ⁿCᵣ · aⁿ⁻ʳ · bʳ</span></b> (মনে রেখো: ৪র্থ পদে <span class="m">r = 3</span>!)<br>
        • <b>মধ্যপদ (<span class="m">n</span> জোড়):</b> ১টি মধ্যপদ — <b><span class="m">(n/2 + 1)</span></b>-তম পদ (<span class="m">r = n/2</span>)!<br>
        • <b>x-মুক্ত পদ:</b> সাধারণ পদে <span class="m">x</span>-এর মোট ঘাত <b><span class="m">= 0</span></b> বসিয়ে <span class="m">r</span> বের করো!`
    },
    {
      title: '📊 আসন্ন মান নির্ণয় (উদা. ৭ ও অনু. ১০.২)',
      body: `• <span class="m">(1.99)⁵ = (2 − 0.01)⁵</span> · <span class="m">(0.99)⁸ = (1 − 0.01)⁸</span><br>
        • <span class="m">(2 + x/4)⁶</span>-এ <span class="m">x = −0.01</span> বসালে <b><span class="m">(1.9975)⁶</span></b> পাওয়া যায়!`
    }
  ]
};
