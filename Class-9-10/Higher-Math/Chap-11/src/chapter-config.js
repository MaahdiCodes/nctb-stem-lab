/* Higher Math Chapter 11 (স্থানাঙ্ক জ্যামিতি) Shared Config & Pocket Formula Drawer */
window.NCTB_CHAPTER = {
  mode: 'math',
  storagePrefix: 'nctb:c9-10:hmath:ch11:',
  drawerIcon: '🗺️',
  drawerLabel: 'স্থানাঙ্ক সূত্র কার্ড',
  drawerTitle: '🗺️ উচ্চতর গণিত অধ্যায় ১১: স্থানাঙ্ক জ্যামিতি — পকেট সূত্র কার্ড',
  drawer: [
    {
      title: '📏 দূরত্ব সূত্র ও সমদূরবর্তী বিন্দু (অনু. ১১.১)',
      body: `• <span class="m">A(x₁, y₁)</span> ও <span class="m">B(x₂, y₂)</span>-এর দূরত্ব: <b><span class="m">AB = √((x₂ − x₁)² + (y₂ − y₁)²)</span></b><br>
        • মূলবিন্দু <span class="m">(0, 0)</span> থেকে দূরত্ব = <b><span class="m">√(x² + y²)</span></b>!<br>
        • সমরেখ (দূরত্বে): <b><span class="m">AB + BC = AC</span></b> (ত্রিভুজ গঠন সম্ভব নয়)।`
    },
    {
      title: '📐 বহুভুজের ক্ষেত্রফল — শ্যুলেস সূত্র (অনু. ১১.২)',
      body: `• শীর্ষবিন্দুগুলো <b>ঘড়ির কাঁটার বিপরীত দিকে</b> সাজিয়ে ১ম বিন্দু শেষে পুনরাবৃত্তি করো!<br>
        • <b><span class="m">ক্ষেত্রফল = ½ |(x₁y₂ + x₂y₃ + … + xₙy₁) − (y₁x₂ + y₂x₃ + … + yₙx₁)|</span></b><br>
        • হেরনের সূত্র: <span class="m">√(s(s−a)(s−b)(s−c))</span>, যেখানে <span class="m">s = (a+b+c)/2</span> (অর্ধপরিসীমা)।`
    },
    {
      title: '📈 সরলরেখার ঢাল m (অনু. ১১.৩)',
      body: `• <b><span class="m">m = (y₂ − y₁) / (x₂ − x₁) = tanθ</span></b> (ওঠা / হাঁটা!)<br>
        • <span class="m">m &gt; 0</span> ⇒ সূক্ষ্মকোণ; <span class="m">m &lt; 0</span> ⇒ স্থূলকোণ (<span class="m">m = −1 ⇒ 135°</span>); <span class="m">m = 0</span> ⇒ X-অক্ষের সমান্তরাল!<br>
        • <b>সমান্তরাল:</b> <span class="m">m₁ = m₂</span> · <b>লম্ব:</b> <span class="m">m₁ · m₂ = −1</span> · <b>সমরেখ:</b> <span class="m">m_{AB} = m_{BC}</span>!`
    },
    {
      title: '✏️ সরলরেখার সমীকরণ (অনু. ১১.৪)',
      body: `• <b>ঢাল-ছেদক:</b> <b><span class="m">y = mx + c</span></b> (<span class="m">c</span> = Y-অক্ষের ছেদক)<br>
        • <b>এক-বিন্দু ও ঢাল:</b> <b><span class="m">y − y₁ = m(x − x₁)</span></b><br>
        • <b>দুই-বিন্দুগামী:</b> <b><span class="m">(y − y₁)/(x − x₁) = (y₁ − y₂)/(x₁ − x₂)</span></b>`
    }
  ]
};
