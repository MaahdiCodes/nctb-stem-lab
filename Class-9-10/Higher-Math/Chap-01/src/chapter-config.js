/* Higher Math Chapter 1 (সেট ও ফাংশন) Shared Config & Pocket Formula Drawer */
window.NCTB_CHAPTER = {
  mode: 'math',
  storagePrefix: 'nctb:c9-10:hmath:ch01:',
  drawerIcon: '📈',
  drawerLabel: 'সেট ও ফাংশন কার্ড',
  drawerTitle: '📈 উচ্চতর গণিত অধ্যায় ১: সেট ও ফাংশন — সূত্র কার্ড',
  drawer: [
    {
      title: '🔵 সেট প্রক্রিয়া, শক্তি সেট ও ডি মর্গ্যান',
      body: `• <b>উপসেট ও শক্তি সেট:</b> <span class="m">n(A) = m ⇒ n(P(A)) = 2ᵐ</span> (সদস্য <span class="m">2n</span> হলে <span class="m">2²ⁿ = 4ⁿ</span>!)<br>
        • <b>ডি মর্গ্যানের সূত্র:</b> <span class="m">(A ∪ B)' = A' ∩ B'</span> এবং <span class="m">(A ∩ B)' = A' ∪ B'</span><br>
        • <b>অন্তর সেট:</b> <span class="m">A \\ B = A ∩ B'</span> · <span class="m">A \\ (A \\ A) = A</span>`
    },
    {
      title: '♾️ সমতুল, অনন্ত সেট ও ভেনচিত্রের সূত্র',
      body: `• <b>অনন্ত সেট:</b> <span class="m">A</span> অনন্ত ⇔ <span class="m">A</span> তার কোনো প্রকৃত উপসেটের সাথে সমতুল (<span class="m">N ~ 2N</span>)!<br>
        • <b>২ সেট:</b> <span class="m">n(A ∪ B) = n(A) + n(B) − n(A ∩ B)</span><br>
        • <b>৩ সেট:</b> <span class="m">n(A∪B∪C) = n(A)+n(B)+n(C) − n(A∩B)−n(B∩C)−n(C∩A) + n(A∩B∩C)</span>`
    },
    {
      title: '🎯 এক-এক, সার্বিক ও বিপরীত ফাংশন',
      body: `• <b>এক-এক (One-One):</b> <span class="m">f(x₁) = f(x₂) ⇒ x₁ = x₂</span><br>
        • <b>সার্বিক (Onto):</b> কোডোমেন = রেঞ্জ (<span class="m">B = রেঞ্জ f</span>)<br>
        • <b>বিপরীত ফাংশন (<span class="m">f⁻¹</span>):</b> ফাংশনটি <b>এক-এক ও সার্বিক</b> হলেই কেবল <span class="m">f⁻¹</span> বিদ্যমান! <span class="m">y = f(x)</span> থেকে <span class="m">x</span> বের করে চলক বদলাও।`
    },
    {
      title: '📉 ডোমেন নিয়ম ও উল্লম্ব রেখা পরীক্ষা',
      body: `• <b>বর্গমূলের ভেতর:</b> <span class="m">√(g(x))</span> হলে <span class="m">g(x) ≥ 0</span>; ভগ্নাংশের হরে <span class="m">h(x) ≠ 0</span>!<br>
        • <b>বৃত্ত:</b> <span class="m">(x−p)² + (y−q)² = r²</span> (কেন্দ্র <span class="m">(p,q)</span>, ব্যাসার্ধ <span class="m">r</span>) — ফাংশন নয়!<br>
        • <b>উল্লম্ব রেখা পরীক্ষা:</b> Y-অক্ষের সমান্তরাল রেখা লেখচিত্রকে <b>সর্বাধিক ১ বিন্দুতে</b> ছেদ করলে সেটি ফাংশন!`
    }
  ]
};
