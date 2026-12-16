/* General Math Chapter 2 (সেট ও ফাংশন) Shared Config & Pocket Formula Drawer */
window.NCTB_CHAPTER = {
  mode: 'math',
  storagePrefix: 'nctb:c9-10:math:ch02:',
  drawerIcon: '📐',
  drawerLabel: 'সূত্র কার্ড',
  drawerTitle: '📐 অধ্যায় ২: সেট ও ফাংশনের সূত্র ও ভিত্তি কার্ড',
  drawer: [
    {
      title: '📦 সেট, উপসেট ও শক্তি সেট (পৃ. ২১–২৮)',
      body: `<b>প্রকাশ পদ্ধতি:</b> তালিকা পদ্ধতি <span class="m">{2, 4, 6}</span> ও সেট গঠন পদ্ধতি <span class="m">{x : x জোড়, x ≤ 6}</span>।<br>
        <b>উপসেট ও প্রকৃত উপসেট:</b> উপাদান সংখ্যা <span class="m">n</span> হলে মোট উপসেট = <b><span class="m">2ⁿ</span></b> এবং প্রকৃত উপসেট = <b><span class="m">2ⁿ − 1</span></b>।<br>
        <b>ফাঁকা সেট:</b> <span class="m">∅</span> বা <span class="m">{}</span> যেকোনো সেটের উপসেট; <span class="m">P(∅) = {∅}</span>-এর উপাদান <span class="m">2⁰ = 1</span>টি!<br>
        <b>শক্তি সেট:</b> <span class="m">P(A)</span>-এর উপাদান সংখ্যা সর্বদা <b><span class="m">2ⁿ</span></b>।`
    },
    {
      title: '🔵 সেট প্রক্রিয়া ও ডি-মর্গান বিধি (পৃ. ২৫–৩১)',
      body: `<b>সংযোগ (Union):</b> <span class="m">A ∪ B = {x : x ∈ A অথবা x ∈ B}</span><br>
        <b>ছেদ (Intersection):</b> <span class="m">A ∩ B = {x : x ∈ A এবং x ∈ B}</span> (নিশ্ছেদ হলে <span class="m">A ∩ B = ∅</span>)<br>
        <b>অন্তর ও পূরক:</b> <span class="m">A \\ B = {x : x ∈ A, x ∉ B}</span> এবং <span class="m">A' = Aᶜ = U \\ A</span><br>
        <b>ডি-মর্গান বিধি:</b> <span class="m">(A ∪ B)' = A' ∩ B'</span> এবং <span class="m">(A ∩ B)' = A' ∪ B'</span><br>
        <b>ভেনচিত্র গণনা:</b> <span class="m">n(A ∪ B) = n(A) + n(B) − n(A ∩ B)</span>`
    },
    {
      title: '⚡ ক্রমজোড় ও কার্তেসীয় গুণজ (পৃ. ২৮–৩২)',
      body: `<b>ক্রমজোড় সমতা:</b> <span class="m">(x, y) = (a, b) ⇔ x = a</span> এবং <span class="m">y = b</span>।<br>
        <b>কার্তেসীয় গুণজ:</b> <span class="m">A × B = {(x, y) : x ∈ A এবং y ∈ B}</span>।<br>
        <b>উপাদান সংখ্যা:</b> <span class="m">n(A × B) = n(A) × n(B)</span> (সাধারণত <span class="m">A × B ≠ B × A</span>)।<br>
        <b>ভাগশেষ কৌশল:</b> <span class="m">a</span> ও <span class="m">b</span>-কে ভাগ করলে প্রতি ক্ষেত্রে <span class="m">r</span> অবশিষ্ট থাকলে নির্ণেয় সংখ্যা = <span class="m">r</span> অপেক্ষা বড় <span class="m">(a − r)</span> ও <span class="m">(b − r)</span>-এর সাধারণ গুণনীয়ক।`
    },
    {
      title: '📈 অন্বয়, ফাংশন, ডোমেন-রেঞ্জ ও লেখচিত্র (পৃ. ৩২–৪২)',
      body: `<b>অন্বয় (Relation):</b> <span class="m">A</span> হতে <span class="m">B</span>-তে অন্বয় <span class="m">R ⊆ A × B</span> (অশূন্য উপসেট)।<br>
        <b>ফাংশন (Function):</b> প্রতিটি <span class="m">x</span>-এর জন্য <b>ঠিক একটিমাত্র</b> <span class="m">y</span> থাকলে <span class="m">y = f(x)</span> ফাংশন (<span class="m">x</span> স্বাধীন চলক, <span class="m">y</span> অধীন চলক)।<br>
        <b>ডোমেন ও রেঞ্জ:</b> ক্রমজোড়ের প্রথম উপাদানগুলোর সেট = <b>ডোমেন</b>, দ্বিতীয় উপাদানগুলোর সেট = <b>রেঞ্জ</b>।<br>
        <b>স্থানাঙ্ক:</b> <span class="m">(x, y)</span>-এ <span class="m">x</span> = ভুজ (abscissa), <span class="m">y</span> = কোটি (ordinate)।`
    }
  ]
};
