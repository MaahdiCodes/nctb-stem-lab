/* General Math Chapter 17 (পরিসংখ্যান) Shared Config & Pocket Formula Drawer */
window.NCTB_CHAPTER = {
  mode: 'math',
  storagePrefix: 'nctb:c9-10:math:ch17:',
  drawerIcon: '📊',
  drawerLabel: 'পরিসংখ্যান সূত্র কার্ড',
  drawerTitle: '📊 অধ্যায় ১৭: পরিসংখ্যান — সম্পূর্ণ সূত্র কার্ড',
  drawer: [
    {
      title: '📋 পরিসর, শ্রেণিসংখ্যা ও ৩ লেখচিত্রের অক্ষ',
      body: `<b>পরিসর</b> = (সর্বোচ্চ মান − সর্বনিম্ন মান) + 1 · <b>শ্রেণিসংখ্যা</b> = পরিসর / শ্রেণিব্যাপ্তি (পূর্ণসংখ্যায় উন্নীত)।<br>
        • <b>আয়তলেখ:</b> X = অবিচ্ছিন্ন শ্রেণিসীমা, Y = গণসংখ্যা<br>
        • <b>গণসংখ্যা বহুভুজ:</b> X = শ্রেণির মধ্যমান, Y = গণসংখ্যা<br>
        • <b>অজিভ রেখা:</b> X = শ্রেণির উচ্চসীমা, Y = ক্রমযোজিত গণসংখ্যা!`
    },
    {
      title: '⚖️ গড় নির্ণয়: সংক্ষিপ্ত ও ভারযুক্ত পদ্ধতি',
      body: `<b>সংক্ষিপ্ত পদ্ধতিতে গড়:</b> <span class="m">x̄ = a + (Σfᵢuᵢ / n) × h</span>, যেখানে <span class="m">uᵢ = (xᵢ − a) / h</span>।<br>
        <b>গুরুত্ব যুক্ত গড়:</b> <span class="m">x̄_w = Σ(xᵢwᵢ) / Σwᵢ</span>।<br>
        <b>মধ্যমান:</b> <span class="m">xᵢ = (নিম্নসীমা + উচ্চসীমা) / 2</span> ⇒ উচ্চসীমা <span class="m">= 2c − a</span>।`
    },
    {
      title: '🎯 মধ্যক (Median) সূত্র',
      body: `<b>অবিন্যস্ত:</b> বিজোড় <span class="m">n</span> ⇒ <span class="m">(n+1)/2</span> তম পদ; জোড় <span class="m">n</span> ⇒ <span class="m">n/2</span> ও <span class="m">(n/2+1)</span> তম পদের গড়।<br>
        <b>শ্রেণিবিন্যস্ত:</b> <b><span class="m">মধ্যক = L + (n/2 − F_c) × (h / f_m)</span></b><br>
        (<span class="m">F_c</span> = মধ্যক শ্রেণির পূর্ববর্তী শ্রেণির ক্রমযোজিত গণসংখ্যা, <span class="m">f_m</span> = মধ্যক শ্রেণির গণসংখ্যা)`
    },
    {
      title: '🏆 প্রচুরক (Mode) ও প্রান্তীয় নিয়ম',
      body: `<b>শ্রেণিবিন্যস্ত প্রচুরক:</b> <b><span class="m">প্রচুরক = L + {f₁ / (f₁ + f₂)} × h</span></b><br>
        <span class="m">f₁ =</span> প্রচুরক শ্রেণি − পূর্ববর্তী শ্রেণি; <span class="m">f₂ =</span> প্রচুরক শ্রেণি − পরবর্তী শ্রেণি।<br>
        <b>সতর্কতা:</b> প্রথম শ্রেণি প্রচুরক হলে আগের গণসংখ্যা <b>0</b>; শেষ শ্রেণি প্রচুরক হলে পরের গণসংখ্যা <b>0</b>!`
    }
  ]
};
