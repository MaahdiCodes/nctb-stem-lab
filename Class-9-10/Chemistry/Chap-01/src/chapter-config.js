/* Chapter 1 (রসায়নের ধারণা) Shared Config, Pocket Basics Drawer & Authentic GHS Pictogram SVGs */
window.NCTB_CHAPTER = {
  storagePrefix: 'nctb:c9-10:chem:ch01:',
  drawer: [
    {
      title: '🧪 রসায়ন ও দৈনন্দিন বিক্রিয়া',
      body: `<b>রসায়ন:</b> পদার্থের গঠন, ধর্ম ও পারস্পরিক রূপান্তর।<br>
        🥭 <b>কাঁচা আম</b> (সাক্সিনিক/ম্যালেয়িক এসিড) → <b>পাকা আম</b> (গ্লুকোজ ও ফ্রুক্টোজ)<br>
        🕯️ <b>দহন:</b> হাইড্রোকার্বন + O2 -> CO2 + H2O + আলো + তাপ<br>
        💊 <b>এসিডিটি:</b> HCl প্রশমিত করে Al(OH)3 ও Mg(OH)2 (এন্টাসিড)`
    },
    {
      title: '📜 ইতিহাস ও জনক',
      body: `🥉 <b>ব্রোঞ্জ (খ্রি.পূ. ৩৫০০):</b> কপার + টিন<br>
        ⚛️ <b>ডেমোক্রিটাস (খ্রি.পূ. ৩৮০):</b> অ্যাটম (অবিভাজ্য) · <b>কোনাডা:</b> অণু<br>
        🔤 <b>উৎপত্তি:</b> কিমি (Chemi) → আল-কিমিয়া → আলকেমি → Chemistry<br>
        🏛️ <b>জাবির-ইবনে-হাইয়ান:</b> প্রথম ল্যাব চর্চা · <b>ল্যাভয়সিয়ে:</b> আধুনিক রসায়নের জনক`
    },
    {
      title: '🔬 গবেষণার ৬টি ধাপ',
      body: `<b>১.</b> বিষয়বস্তু নির্ধারণ<br>
        <b>২.</b> বই/পূর্বের গবেষণাপত্র থেকে ধারণা ও অনুমান<br>
        <b>৩.</b> প্রয়োজনীয় বস্তু, যন্ত্রপাতি ও প্রণালি নির্ধারণ<br>
        <b>৪.</b> পরীক্ষণ → <b>৫.</b> তথ্য সংগ্রহ ও বিশ্লেষণ → <b>৬.</b> ফলাফল ও আলোচনা`
    },
    {
      title: '☣️ ৮টি GHS সাংকেতিক চিহ্ন',
      body: `💥 <b>বিস্ফোরক:</b> TNT, পার-অক্সাইড, নাইট্রোগ্লিসারিন<br>
        🔥 <b>দাহ্য:</b> অ্যালকোহল, ইথার · ☠️ <b>বিষাক্ত:</b> বেনজিন, মিথানল<br>
        ✖️ <b>উত্তেজক:</b> ডাস্ট, লঘু এসিড/ক্ষার · 🩺 <b>স্বাস্থ্য ঝুঁকি:</b> বেনজিন, টলুইন<br>
        ☢️ <b>তেজস্ক্রিয়:</b> ইউরেনিয়াম, রেডিয়াম · 🌳 <b>পরিবেশ:</b> লেড, মার্কারি · 🧪 <b>ক্ষত:</b> গাঢ় HCl, H2SO4, NaOH`
    }
  ]
};

/* Crisp authentic NCTB textbook yellow-diamond GHS hazard pictograms */
window.GHS_SVG = (kind, size = 64) => {
  const icons = {
    explosive: `
      <circle cx="44" cy="54" r="7" fill="#18181b"/>
      <path d="M44 54 L28 38 M44 54 L36 30 M44 54 L48 26 M44 54 L60 32 M44 54 L68 44 M44 54 L66 56 M44 54 L56 66" stroke="#18181b" stroke-width="2.6" stroke-linecap="round"/>
      <polygon points="56,37 64,33 61,41" fill="#18181b"/>
      <polygon points="34,39 29,31 39,34" fill="#18181b"/>
      <polygon points="62,48 72,47 65,54" fill="#18181b"/>
      <circle cx="52" cy="31" r="2.2" fill="#18181b"/><circle cx="67" cy="39" r="2.2" fill="#18181b"/>
    `,
    flammable: `
      <path d="M50 24 C56 36 65 42 63 55 C62 63 56 68 50 68 C42 68 36 62 37 53 C38 45 43 42 45 36 C45 41 48 43 50 40 C52 36 48 30 50 24 Z" fill="#18181b"/>
      <path d="M50 47 C53 52 56 56 54 62 C52 65 48 65 46 61 C45 57 48 53 50 47 Z" fill="#fde047"/>
      <line x1="33" y1="70" x2="67" y2="70" stroke="#18181b" stroke-width="3.2" stroke-linecap="round"/>
    `,
    toxic: `
      <path d="M36 44 C36 34 42 29 50 29 C58 29 64 34 64 44 C64 50 60 54 57 55 V60 H43 V55 C40 54 36 50 36 44 Z" fill="#18181b"/>
      <circle cx="44" cy="44" r="3.4" fill="#fde047"/><circle cx="56" cy="44" r="3.4" fill="#fde047"/>
      <polygon points="50,48 48,52 52,52" fill="#fde047"/>
      <line x1="46" y1="56" x2="46" y2="60" stroke="#fde047" stroke-width="1.5"/>
      <line x1="50" y1="56" x2="50" y2="60" stroke="#fde047" stroke-width="1.5"/>
      <line x1="54" y1="56" x2="54" y2="60" stroke="#fde047" stroke-width="1.5"/>
      <line x1="33" y1="62" x2="67" y2="71" stroke="#18181b" stroke-width="3.6" stroke-linecap="round"/>
      <line x1="67" y1="62" x2="33" y2="71" stroke="#18181b" stroke-width="3.6" stroke-linecap="round"/>
    `,
    irritant: `
      <line x1="36" y1="36" x2="64" y2="64" stroke="#18181b" stroke-width="9" stroke-linecap="butt"/>
      <line x1="64" y1="36" x2="36" y2="64" stroke="#18181b" stroke-width="9" stroke-linecap="butt"/>
    `,
    health: `
      <circle cx="50" cy="34" r="7.5" fill="#18181b"/>
      <path d="M34 69 C34 52 40 44 50 44 C60 44 66 52 66 69 Z" fill="#18181b"/>
      <polygon points="50,47 52,54 59,51 54,57 60,62 52,61 50,68 48,61 40,62 46,57 41,51 48,54" fill="#fde047"/>
    `,
    radioactive: `
      <circle cx="50" cy="52" r="5" fill="#18181b"/>
      <path d="M50 52 L39 33 A22 22 0 0 1 61 33 Z" fill="#18181b"/>
      <path d="M50 52 L71 52 A22 22 0 0 1 60 70 Z" fill="#18181b"/>
      <path d="M50 52 L40 70 A22 22 0 0 1 29 52 Z" fill="#18181b"/>
      <circle cx="50" cy="52" r="7.2" fill="none" stroke="#fde047" stroke-width="2.2"/>
    `,
    environment: `
      <path d="M39 63 V44 M39 50 L31 43 M39 48 L47 41 M39 44 L36 35 M39 44 L44 36" stroke="#18181b" stroke-width="2.6" stroke-linecap="round" fill="none"/>
      <path d="M26 64 Q48 61 73 65" stroke="#18181b" stroke-width="2.4" fill="none"/>
      <path d="M50 59 C56 54 63 54 68 59 C63 64 56 64 50 59 Z" fill="#18181b"/>
      <polygon points="67,59 73,55 73,63" fill="#18181b"/>
      <circle cx="55" cy="58" r="1.4" fill="#fde047"/>
    `,
    corrosive: `
      <g transform="rotate(-32 45 38)"><rect x="33" y="33" width="24" height="8" rx="3" fill="#fff" stroke="#18181b" stroke-width="2.2"/><rect x="35" y="35" width="12" height="4" fill="#18181b"/></g>
      <circle cx="38" cy="50" r="2.2" fill="#18181b"/><circle cx="38" cy="57" r="2.2" fill="#18181b"/>
      <path d="M29 64 H48 V69 H29 Z" fill="#18181b"/>
      <path d="M35 64 Q38 67 41 64" fill="#fde047"/>
      <path d="M52 57 H66 C69 57 70 60 68 62 L66 63 C68 65 67 68 64 68 H52 Z" fill="#18181b"/>
      <path d="M55 53 L57 48 M59 54 L61 48 M63 53 L65 49" stroke="#18181b" stroke-width="2" stroke-linecap="round"/>
    `
  };
  return `<svg viewBox="0 0 100 100" width="${size}" height="${size}" style="width:${size}px;height:${size}px;display:inline-block;vertical-align:middle" aria-hidden="true">
    <polygon points="50,6 94,50 50,94 6,50" fill="#fde68a" stroke="#18181b" stroke-width="4.5" stroke-linejoin="round"/>
    ${icons[kind] || ''}
  </svg>`;
};
